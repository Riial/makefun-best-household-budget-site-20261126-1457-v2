// Data contoh Keluarga Hartono — November 2026 (1-25 Nov, month-to-date).
// Semua angka di file ini adalah SATU-SATUNYA sumber angka situs: setiap total,
// persen, dan sisa dihitung dari data di bawah, bukan ditulis manual.
// Keluarga fiktif contoh; situs wajib menampilkan label "Data contoh".

export const DATA = {
  household: {
    name: "Keluarga Hartono",
    members:
      "Andi Hartono (ayah, staf administrasi) + Sari Hartono (ibu, jualan online) + 2 anak",
    note: "Keluarga fiktif contoh, tinggal di rumah sewa. Semua angka adalah DATA CONTOH untuk November 2026 (1-25 Nov), bukan data nyata.",
  },
  period: { label: "November 2026 (1-25 Nov)", coverage: "1-25 November 2026" },

  income: [
    { source: "Gaji Andi Hartono", who: "Andi Hartono", detail: "Staf administrasi, gaji bulanan", date: "2026-11-01", amount: 9500000 },
    { source: "Usaha online Sari", who: "Sari Hartono", detail: "Jualan online, penghasilan bulan ini", date: "2026-11-15", amount: 3200000 },
  ],

  categories: [
    { id: "makanan", name: "Makanan", budget: 3500000, note: "Belanja dapur + makan di luar" },
    { id: "transport", name: "Transport", budget: 1200000, note: "Bensin, tol, parkir" },
    { id: "tagihan", name: "Tagihan & Rumah", budget: 2800000, note: "Sewa, listrik, air, internet, pulsa" },
    { id: "hiburan", name: "Hiburan", budget: 800000, note: "Streaming, bioskop, mainan" },
    { id: "pendidikan", name: "Pendidikan", budget: 1500000, note: "SPP, buku, les" },
    { id: "kesehatan", name: "Kesehatan", budget: 600000, note: "Obat, periksa, vitamin" },
    { id: "lainnya", name: "Lainnya", budget: 500000, note: "Sedekah, perawatan, lain-lain" },
  ],

  // 30 transaksi, 1-25 Nov 2026. Total pengeluaran Rp9.970.000.
  transactions: [
    { id: "t01", date: "2026-11-01", description: "Sewa rumah", category: "tagihan", amount: 1500000 },
    { id: "t02", date: "2026-11-01", description: "Listrik PLN", category: "tagihan", amount: 425000 },
    { id: "t03", date: "2026-11-01", description: "Air PDAM", category: "tagihan", amount: 180000 },
    { id: "t04", date: "2026-11-02", description: "Belanja mingguan di pasar", category: "makanan", amount: 485000 },
    { id: "t05", date: "2026-11-03", description: "SPP anak (2 anak)", category: "pendidikan", amount: 900000 },
    { id: "t06", date: "2026-11-03", description: "Bensin motor", category: "transport", amount: 150000 },
    { id: "t07", date: "2026-11-05", description: "Belanja supermarket", category: "makanan", amount: 620000 },
    { id: "t08", date: "2026-11-05", description: "Internet dan TV kabel", category: "tagihan", amount: 350000 },
    { id: "t09", date: "2026-11-06", description: "Buku dan alat tulis", category: "pendidikan", amount: 185000 },
    { id: "t10", date: "2026-11-07", description: "Bensin mobil", category: "transport", amount: 320000 },
    { id: "t11", date: "2026-11-07", description: "Sedekah", category: "lainnya", amount: 100000 },
    { id: "t12", date: "2026-11-08", description: "Langganan streaming", category: "hiburan", amount: 65000 },
    { id: "t13", date: "2026-11-09", description: "Belanja mingguan di pasar", category: "makanan", amount: 510000 },
    { id: "t14", date: "2026-11-09", description: "Obat dan vitamin", category: "kesehatan", amount: 120000 },
    { id: "t15", date: "2026-11-10", description: "Iuran RT dan keamanan", category: "tagihan", amount: 75000 },
    { id: "t16", date: "2026-11-11", description: "Tol dan parkir", category: "transport", amount: 85000 },
    { id: "t17", date: "2026-11-12", description: "Makan siang keluarga", category: "makanan", amount: 185000 },
    { id: "t18", date: "2026-11-13", description: "Periksa gigi anak", category: "kesehatan", amount: 250000 },
    { id: "t19", date: "2026-11-14", description: "Nonton bioskop keluarga", category: "hiburan", amount: 240000 },
    { id: "t20", date: "2026-11-15", description: "Perawatan motor", category: "lainnya", amount: 175000 },
    { id: "t21", date: "2026-11-16", description: "Belanja supermarket", category: "makanan", amount: 645000 },
    { id: "t22", date: "2026-11-16", description: "Mainan anak", category: "hiburan", amount: 150000 },
    { id: "t23", date: "2026-11-17", description: "Bensin motor", category: "transport", amount: 150000 },
    { id: "t24", date: "2026-11-18", description: "Les bahasa Inggris", category: "pendidikan", amount: 300000 },
    { id: "t25", date: "2026-11-20", description: "Pulsa dan kuota keluarga", category: "tagihan", amount: 200000 },
    { id: "t26", date: "2026-11-21", description: "Masker dan hand sanitizer", category: "kesehatan", amount: 45000 },
    { id: "t27", date: "2026-11-22", description: "Karaoke keluarga", category: "hiburan", amount: 180000 },
    { id: "t28", date: "2026-11-23", description: "Belanja mingguan di pasar", category: "makanan", amount: 530000 },
    { id: "t29", date: "2026-11-24", description: "Bensin mobil", category: "transport", amount: 300000 },
    { id: "t30", date: "2026-11-25", description: "Makan malam di luar", category: "makanan", amount: 550000 },
  ],

  savingsGoals: [
    { id: "darurat", name: "Dana Darurat", target: 10000000, current: 6300000, thisMonth: 1400000, note: "Target 3x pengeluaran bulanan; saldo sudah termasuk alokasi bulan ini" },
    { id: "liburan", name: "Liburan Keluarga", target: 5000000, current: 2800000, thisMonth: 750000, note: "Liburan akhir tahun; saldo sudah termasuk alokasi bulan ini" },
    { id: "dp-rumah", name: "DP Rumah", target: 50000000, current: 12250000, thisMonth: 400000, note: "Tabungan jangka panjang; saldo sudah termasuk alokasi bulan ini" },
  ],

  insights: [
    "Makanan over budget Rp25.000 (100,7%) — satu-satunya kategori yang jebol; pemicunya makan di luar 2x (12 & 25 Nov, total Rp735.000).",
    "Tagihan & Rumah hampir habis (97,5%) karena sewa rumah Rp1.500.000 jatuh di tanggal 1.",
    "Rasio tabungan 20,1% — di atas patokan umum 20% untuk rumah tangga.",
    "Pengeluaran terbesar: Sewa rumah Rp1.500.000, SPP anak Rp900.000, belanja supermarket 16 Nov Rp645.000.",
  ],
};

// ---- Turunan (dihitung, bukan ditulis manual) ----
export function incomeTotal() {
  return DATA.income.reduce((s, i) => s + i.amount, 0);
}

export function expenseTotal(txns) {
  return txns.reduce((s, t) => s + t.amount, 0);
}

export function budgetTotal() {
  return DATA.categories.reduce((s, c) => s + c.budget, 0);
}

// Ringkasan per kategori dari daftar transaksi saat ini (ikut berubah saat
// transaksi ditambahkan lewat form). Diurutkan dari yang paling besar.
export function categorySummary(txns) {
  return DATA.categories
    .map((c) => {
      const spent = txns.filter((t) => t.category === c.id).reduce((s, t) => s + t.amount, 0);
      const count = txns.filter((t) => t.category === c.id).length;
      return {
        id: c.id,
        name: c.name,
        note: c.note,
        budget: c.budget,
        spent,
        count,
        remaining: c.budget - spent,
        pct: (spent / c.budget) * 100,
      };
    })
    .sort((a, b) => b.spent - a.spent);
}

export function savedThisMonth() {
  return DATA.savingsGoals.reduce((s, g) => s + g.thisMonth, 0);
}

// Sisa uang setelah pengeluaran: dialokasikan ke tabungan + belum dialokasikan.
export function unallocated(txns) {
  return incomeTotal() - expenseTotal(txns) - savedThisMonth();
}

export function savingsRate(txns) {
  return (savedThisMonth() / incomeTotal()) * 100;
}

// 5 pengeluaran terbesar, dihitung dari transaksi saat ini.
export function topExpenses(txns, n = 5) {
  return [...txns].sort((a, b) => b.amount - a.amount).slice(0, n);
}

export function categoryName(id) {
  const c = DATA.categories.find((x) => x.id === id);
  return c ? c.name : id;
}
