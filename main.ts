// SakuKeluarga v2 — entry program (Node 22, standard library only).
// Situs statis di app/ (tanpa build step, tanpa request jaringan) + 4
// screenshot PNG asli diserahkan ke /output beserta dossier.json yang
// ditulis vendored make.fun library. Di luar grader, MAKEFUN_OUTPUT_DIR
// menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Hitung file di bawah sebuah direktori (rekursif) untuk ringkasan log build.
function countFiles(dir) {
  let n = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    n += entry.isDirectory() ? countFiles(join(dir, entry.name)) : 1;
  }
  return n;
}

// Total byte file-file app/ (yang tampil di footer situs sebagai first load).
function appBytes(dir) {
  let n = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    n += entry.isDirectory() ? appBytes(p) : statSync(p).size;
  }
  return n;
}

// Jangan pernah menghapus direktori output (grader berjalan sebagai uid
// tanpa hak tulis pada induk /output): buat dan timpa saja isinya.
mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// Batas scorer (reference/gate.json): maksimal 4 screenshot @ 256 KiB,
// app/ maksimal 993 file/direktori dan 16 MiB.
const dossierPath = join(out, "dossier.json");
writeFileSync(
  dossierPath,
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

// Ringkasan build (stdout saja, bukan bagian output): jumlah file dan byte
// yang diserahkan, supaya dua run bisa dibandingkan sekilas.
console.log(
  `SakuKeluarga v2 -> ${out}: ${countFiles(join(out, "app"))} app files, ` +
    `${appBytes(join(out, "app"))} app bytes, dossier ${readFileSync(dossierPath).length} bytes`,
);
