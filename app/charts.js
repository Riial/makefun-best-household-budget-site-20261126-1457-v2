// Grafik SakuKeluarga: tanpa library, tanpa canvas.
// Aturan v2 (perbaikan cacat #1): pengeluaran per kategori ditampilkan sebagai
// TABEL berkola — nama penuh di kolom sendiri, batang di tengah, nilai
// rata-kanan di kolomnya sendiri. Tidak ada label yang menempel di ujung bar
// dan tidak ada teks yang terpotong, di desktop maupun di HP.

export function rp(n) {
  return "Rp" + Math.round(n).toLocaleString("id-ID");
}

export function pct1(n) {
  return n.toFixed(1).replace(".", ",") + "%";
}

// Tabel pengeluaran per kategori, diurutkan dari yang terbesar.
// rows: hasil categorySummary() — { name, note, budget, spent, remaining, pct }.
export function categoryTable(rows) {
  const max = Math.max(...rows.map((r) => r.spent), 1);
  const body = rows
    .map((r) => {
      const width = Math.max(2, Math.round((r.spent / max) * 100));
      const over = r.remaining < 0;
      const barClass = over ? "over" : r.id === rows[0].id ? "top" : "";
      const sub = over
        ? "LEBIH " + rp(-r.remaining)
        : pct1(r.pct) + " dari budget";
      return (
        '<div class="cat-row' + (over ? " over" : "") + '">' +
        '<div><div class="cat-name">' + esc(r.name) + '</div>' +
        '<div class="cat-note">' + esc(r.note) + '</div></div>' +
        '<div class="cat-bar"><i class="' + barClass + '" style="width:' + width + '%"></i></div>' +
        '<div class="cat-value">' + rp(r.spent) + "<small>" + sub + "</small></div>" +
        "</div>"
      );
    })
    .join("");
  return (
    '<div class="cat-table">' +
    '<div class="cat-head"><span>Kategori</span><span>Terpakai</span><span>Jumlah</span></div>' +
    body +
    "</div>"
  );
}

// Progress bar anggaran/tabungan. pct boleh > 100 (over budget -> merah).
export function progressBar(pct, kind) {
  const clamped = Math.min(100, Math.max(0, pct));
  const cls = kind === "over" ? "over" : kind === "amber" ? "amber" : "";
  return '<div class="progress"><i class="' + cls + '" style="width:' + clamped + '%"></i></div>';
}

// Status anggaran dari persen terpakai: LEBIH (>=100), Hampir habis (>=90), Aman.
export function budgetStatus(pct) {
  if (pct >= 100) return { label: "LEBIH", cls: "over" };
  if (pct >= 90) return { label: "Hampir habis", cls: "soon" };
  return { label: "Aman", cls: "ok" };
}

export function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Tanggal "2026-11-05" -> "5 Nov 2026".
export function fmtDate(iso) {
  const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  const parts = iso.split("-");
  if (parts.length !== 3) return iso;
  return Number(parts[2]) + " " + months[Number(parts[1]) - 1] + " " + parts[0];
}
