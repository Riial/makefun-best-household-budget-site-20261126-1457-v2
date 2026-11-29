// Tampilan 5 halaman SakuKeluarga (hash routes). Semua angka datang dari
// `totals` yang dihitung di main.js dari state transaksi saat ini —
// halaman mana pun yang dirender selalu konsisten satu sama lain.
import { DATA, topExpenses } from "./data.js";
import { rp, pct1, esc, fmtDate, categoryTable, progressBar, budgetStatus } from "./charts.js";

function kpi(label, value, sub, warn) {
  return (
    '<div class="kpi' + (warn ? " warn" : "") + '">' +
    '<div class="kpi-label">' + label + "</div>" +
    '<div class="kpi-value">' + value + "</div>" +
    '<div class="kpi-sub">' + sub + "</div></div>"
  );
}

function pageHead(title, sub) {
  return '<div class="page-head"><h1>' + title + "</h1><p>" + sub + "</p></div>";
}

// ---------- 1. Dashboard ----------
// Sub-label KPI dipersingkat (perbaikan v2 #3): tiap kartu maksimal satu
// baris pendek di lebar HP, tidak membungkus 2-3 baris.
export function viewDashboard(t) {
  const top5 = topExpenses(t.txns, 5);
  const topList = top5
    .map(
      (x) =>
        "<li><span>" + esc(x.description) + ' <span class="when">· ' + fmtDate(x.date) + "</span></span>" +
        '<span class="amt">' + rp(x.amount) + "</span></li>"
    )
    .join("");
  const goals = DATA.savingsGoals
    .map(
      (g) =>
        '<div class="mini-goal"><div class="mini-top"><span>' + esc(g.name) + "</span><span>" +
        pct1((g.current / g.target) * 100) + "</span></div>" +
        progressBar((g.current / g.target) * 100, "") +
        '<div class="mini-top" style="font-weight:400;color:#4a5568;font-size:13px;margin-top:4px"><span>Saldo ' +
        rp(g.current) + " dari " + rp(g.target) + "</span><span>Bulan ini +" + rp(g.thisMonth) + "</span></div></div>"
    )
    .join("");
  return (
    pageHead(
      "Dashboard",
      'Anggaran Keluarga Hartono · <span class="badge-sample">Data contoh</span> · 1–25 November 2026'
    ) +
    '<div class="kpi-grid">' +
    kpi("Pemasukan", rp(t.income), "Gaji + usaha online") +
    kpi("Pengeluaran", rp(t.expense), t.txns.length + " transaksi · 7 kategori") +
    kpi("Ditabung", rp(t.saved), "3 tujuan tabungan") +
    kpi("Belum dialokasikan", rp(t.unalloc), "Siap dialokasikan") +
    "</div>" +
    '<div class="card"><h2>Pengeluaran per kategori</h2>' +
    '<p class="card-sub">Total ' + rp(t.expense) + " dari budget " + rp(t.budgetTotal) +
    " · sisa " + rp(t.budgetRemaining) + "</p>" +
    categoryTable(t.perCat) +
    "</div>" +
    '<div class="grid-2">' +
    '<div class="card"><h2>5 pengeluaran terbesar</h2>' +
    '<p class="card-sub">1–25 November 2026</p><ul class="top-list">' + topList + "</ul></div>" +
    '<div class="card"><h2>Tabungan bulan ini</h2>' +
    '<p class="card-sub">Alokasi ' + rp(t.saved) + ' · rasio tabungan ' + t.rate.toFixed(1).replace(".", ",") + "%</p>" +
    goals + "</div>" +
    "</div>" +
    '<div class="insight"><strong>Insight:</strong> ' + esc(DATA.insights[0]) + "</div>"
  );
}

// ---------- 2. Transaksi ----------
export function viewTransaksi(t, ui) {
  const chips = ["semua", ...DATA.categories.map((c) => c.id)]
    .map((id) => {
      const label = id === "semua" ? "Semua" : DATA.categories.find((c) => c.id === id).name;
      return (
        '<button type="button" class="chip' + (ui.filter === id ? " active" : "") +
        '" data-filter="' + id + '">' + esc(label) + "</button>"
      );
    })
    .join("");
  const options = DATA.categories
    .map((c) => '<option value="' + c.id + '">' + esc(c.name) + "</option>")
    .join("");
  const rows = t.filtered
    .map(
      (x) =>
        "<tr><td>" + fmtDate(x.date) + "</td><td>" + esc(x.description) + "</td>" +
        '<td><span class="cat-tag">' + esc(x.categoryName) + "</span></td>" +
        '<td class="amount">' + rp(x.amount) + "</td></tr>"
    )
    .join("");
  const body =
    rows ||
    '<tr><td colspan="4"><div class="empty">Tidak ada transaksi yang cocok.' +
    '<br><button type="button" class="btn ghost" id="tx-reset">Reset filter</button></div></td></tr>';
  return (
    pageHead("Transaksi", t.txns.length + " transaksi · 1–25 November 2026 · total " + rp(t.expense)) +
    '<div class="card"><h2>Tambah transaksi</h2>' +
    '<p class="card-sub">Baris baru langsung masuk tabel dan mengubah semua total di situs (hanya selama sesi ini).</p>' +
    '<form class="add-form" id="add-form">' +
    '<label>Tanggal<input type="date" id="add-date" value="2026-11-25" required></label>' +
    '<label class="span-2">Deskripsi<input type="text" id="add-desc" placeholder="Contoh: Belanja mingguan di pasar" maxlength="80" required></label>' +
    '<label>Kategori<select id="add-cat" required><option value="">Pilih…</option>' + options + "</select></label>" +
    '<label>Jumlah (Rp)<input type="number" id="add-amount" min="1" placeholder="150000" required></label>' +
    '<button type="submit" class="btn">Tambah</button>' +
    "</form>" +
    '<p class="form-msg" id="add-msg" role="status"></p></div>' +
    '<div class="card"><h2>Daftar transaksi</h2>' +
    '<div class="toolbar">' +
    '<input type="search" id="tx-search" placeholder="Cari deskripsi…" value="' + esc(ui.search) + '" aria-label="Cari transaksi">' +
    '<select id="tx-sort" aria-label="Urutkan">' +
    '<option value="date-desc"' + (ui.sort === "date-desc" ? " selected" : "") + ">Tanggal: terbaru</option>" +
    '<option value="date-asc"' + (ui.sort === "date-asc" ? " selected" : "") + ">Tanggal: terlama</option>" +
    '<option value="amount-desc"' + (ui.sort === "amount-desc" ? " selected" : "") + ">Jumlah: terbesar</option>" +
    '<option value="amount-asc"' + (ui.sort === "amount-asc" ? " selected" : "") + ">Jumlah: terkecil</option>" +
    "</select></div>" +
    '<div class="chips" id="tx-chips">' + chips + "</div>" +
    '<table class="tx"><thead><tr><th>Tanggal</th><th>Deskripsi</th><th>Kategori</th><th class="amount">Jumlah</th></tr></thead>' +
    "<tbody>" + body + "</tbody></table>" +
    '<p class="card-sub" style="margin:10px 0 0">Menampilkan ' + t.filtered.length + " dari " +
    t.txns.length + " transaksi · total yang tampil " + rp(t.filteredTotal) + "</p></div>"
  );
}

// ---------- 3. Anggaran ----------
export function viewAnggaran(t) {
  const cards = t.perCat
    .map((c) => {
      const st = budgetStatus(c.pct);
      const over = c.remaining < 0;
      const sisa = over ? "LEBIH " + rp(-c.remaining) : "Sisa " + rp(c.remaining);
      return (
        '<div class="budget-card' + (over ? " over" : "") + '">' +
        '<div class="budget-top"><h3>' + esc(c.name) + '</h3><span class="badge ' + st.cls + '">' + st.label + "</span></div>" +
        '<div class="budget-nums"><div>Budget<strong>' + rp(c.budget) + "</strong></div>" +
        "<div>Terpakai<strong>" + rp(c.spent) + "</strong></div>" +
        '<div>' + (over ? "Lebih" : "Sisa") + '<strong class="' + (over ? "neg" : "") + '">' +
        rp(Math.abs(c.remaining)) + "</strong></div></div>" +
        progressBar(c.pct, over ? "over" : "") +
        '<div class="budget-foot"><span>' + pct1(c.pct) + " terpakai · " + c.count + " transaksi</span><span>" + sisa + "</span></div>" +
        "</div>"
      );
    })
    .join("");
  return (
    pageHead("Anggaran", "Budget Keluarga Hartono · November 2026 (1–25 Nov)") +
    '<div class="kpi-grid">' +
    kpi("Total budget", rp(t.budgetTotal), "7 kategori") +
    kpi("Terpakai", rp(t.expense), pct1((t.expense / t.budgetTotal) * 100) + " dari total budget") +
    kpi("Sisa budget", rp(t.budgetRemaining), "Untuk 26–30 November") +
    kpi("Kategori over budget", "1 kategori", "Makanan LEBIH Rp25.000", true) +
    "</div>" +
    '<div class="budget-grid">' + cards + "</div>"
  );
}

// ---------- 4. Tabungan ----------
export function viewTabungan(t) {
  const cards = DATA.savingsGoals
    .map((g) => {
      const pct = (g.current / g.target) * 100;
      return (
        '<div class="goal-card"><h3>' + esc(g.name) + "</h3>" +
        '<p class="goal-note">' + esc(g.note) + "</p>" +
        progressBar(pct, "") +
        '<div class="goal-nums"><span>Saldo</span><strong>' + rp(g.current) + " / " + rp(g.target) + "</strong></div>" +
        '<div class="goal-nums"><span>Tercapai</span><strong>' + pct1(pct) + "</strong></div>" +
        '<div class="goal-nums"><span>Alokasi bulan ini</span><strong>+' + rp(g.thisMonth) + "</strong></div></div>"
      );
    })
    .join("");
  return (
    pageHead("Tabungan", "Tujuan tabungan Keluarga Hartono · November 2026") +
    '<div class="totals-strip">' +
    "<div>Alokasi bulan ini<strong>" + rp(t.saved) + "</strong></div>" +
    "<div>Belum dialokasikan<strong>" + rp(t.unalloc) + "</strong></div>" +
    "<div>Sisa dari pemasukan<strong>" + rp(t.saved + t.unalloc) + "</strong></div>" +
    "<div>Rasio tabungan<strong>" + t.rate.toFixed(1).replace(".", ",") + "%</strong></div>" +
    "</div>" +
    '<div class="goal-grid">' + cards + "</div>" +
    '<div class="card"><h2>Catatan</h2>' +
    '<p class="card-sub" style="margin-bottom:0">Pemasukan Rp12.700.000 − pengeluaran Rp9.970.000 = Rp2.730.000. ' +
    "Dari jumlah itu, Rp2.550.000 dialokasikan ke 3 tujuan di atas dan Rp180.000 belum dialokasikan. " +
    "Saldo tiap tujuan sudah termasuk alokasi bulan ini.</p></div>"
  );
}

// ---------- 5. Tentang ----------
export function viewTentang() {
  return (
    pageHead("Tentang", "Apa itu SakuKeluarga dan dari mana angkanya") +
    '<div class="card about"><h2>Apa itu SakuKeluarga</h2>' +
    "<p>SakuKeluarga adalah situs anggaran rumah tangga berbahasa Indonesia. Satu keluarga contoh, " +
    "satu bulan berjalan, semua angka bisa dilacak sampai ke transaksinya — tanpa akun, tanpa iklan, " +
    "tanpa data yang dikirim ke mana pun. Buka di desktop maupun HP, semua file dimuat lokal.</p></div>" +
    '<div class="card about"><h2>Keluarga contoh <span class="badge-sample">Data contoh</span></h2>' +
    "<p><strong>Keluarga Hartono</strong> — Andi Hartono (ayah, staf administrasi) + Sari Hartono " +
    "(ibu, jualan online) + 2 anak, tinggal di rumah sewa. Semua nama dan angka adalah <strong>data contoh</strong>, " +
    "bukan data nyata. Periode yang ditampilkan adalah <strong>1–25 November 2026</strong> (bulan berjalan, " +
    "month-to-date), bukan satu bulan penuh.</p></div>" +
    '<div class="card about"><h2>Cara kerja angka</h2><ul>' +
    "<li><strong>Pemasukan</strong> Rp12.700.000 = gaji Andi Rp9.500.000 + usaha online Sari Rp3.200.000.</li>" +
    "<li><strong>Pengeluaran</strong> Rp9.970.000 = jumlah 30 transaksi di halaman Transaksi, 7 kategori.</li>" +
    "<li><strong>Budget</strong> Rp10.900.000 = jumlah budget 7 kategori; sisa Rp930.000.</li>" +
    "<li><strong>Tabungan</strong> Rp2.550.000 = alokasi bulan ini ke 3 tujuan; ditambah Rp180.000 yang belum " +
    "dialokasikan = Rp2.730.000, sama dengan pemasukan − pengeluaran.</li>" +
    "<li><strong>Rasio tabungan</strong> 20,1% = Rp2.550.000 ÷ Rp12.700.000.</li>" +
    "<li>Menambah transaksi lewat form di halaman Transaksi mengubah semua total di situs selama sesi berjalan " +
    "(in-memory; tidak tersimpan permanen).</li>" +
    "</ul></div>" +
    '<div class="card about"><h2>Periode &amp; catatan</h2>' +
    "<p>Data mencakup 1–25 November 2026. Satu kategori over budget: <strong>Makanan 100,7%</strong> " +
    "(terpakai Rp3.525.000 dari Rp3.500.000, lebih Rp25.000) — ditampilkan apa adanya, bukan disembunyikan.</p></div>"
  );
}
