# SakuKeluarga — Anggaran Rumah Tangga (v2)

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Riial/makefun-best-household-budget-site-20261126-1457-v2/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Riial/makefun-best-household-budget-site-20261126-1457-v2/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

Situs anggaran rumah tangga berbahasa Indonesia untuk Keluarga Hartono
(data contoh, November 2026, 1–25 Nov): dashboard, transaksi, anggaran,
tabungan, dan tentang. Situs statis tanpa build step dan tanpa request
jaringan — semua file dimuat lokal dari `app/`.

## Yang ada di dalam

- **Dashboard** — 4 kartu KPI, pengeluaran per kategori dalam tabel berkola
  (nama penuh, batang, nilai rata-kanan), 5 pengeluaran terbesar, 3 tujuan
  tabungan, dan insight over-budget.
- **Transaksi** — 30 transaksi dengan filter kategori, pencarian, sort, dan
  form tambah transaksi yang mengubah semua total selama sesi berjalan.
- **Anggaran** — 7 kartu kategori dengan budget, terpakai, sisa, progress bar,
  dan status (Aman / Hampir habis / LEBIH).
- **Tabungan** — 3 tujuan dengan progress, target, saldo, dan alokasi bulan ini.
- **Tentang** — keluarga contoh, disclaimer data contoh, dan cara kerja angka.

## Menjalankan

```sh
node serve.ts
# buka http://localhost:8080
```

## Menyerahkan (entry program)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, stdlib saja) menyalin `app/` + `screenshots/` ke output
dan menulis `dossier.json` lewat `vendor/makefun-frontend.ts`.

## Data

Semua angka berasal dari `app/data.js` (Keluarga Hartono, November 2026,
1–25 Nov): pemasukan Rp12.700.000, pengeluaran Rp9.970.000, tabungan bulan
ini Rp2.550.000, belum dialokasikan Rp180.000. Satu kategori over budget:
Makanan 100,7% (lebih Rp25.000) — ditampilkan apa adanya.
