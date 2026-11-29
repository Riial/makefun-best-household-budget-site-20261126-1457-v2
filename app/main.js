// SakuKeluarga — router + state (in-memory selama sesi).
// Semua total dihitung ulang dari daftar transaksi saat ini setiap kali
// render, jadi form tambah transaksi otomatis mengubah semua angka situs.
import { DATA, incomeTotal, expenseTotal, budgetTotal, categorySummary, savedThisMonth, unallocated, savingsRate, categoryName } from "./data.js";
import { fmtDate, esc } from "./charts.js";
import { viewDashboard, viewTransaksi, viewAnggaran, viewTabungan, viewTentang } from "./views.js";

const root = document.getElementById("app");
const navLinks = [...document.querySelectorAll(".main-nav a")];
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("main-nav");

// ---- State ----
const state = {
  txns: [...DATA.transactions],
  filter: "semua",
  search: "",
  sort: "date-desc",
  nextId: 31,
};

// ---- Turunan dari state ----
function compute() {
  const expense = expenseTotal(state.txns);
  const saved = savedThisMonth();
  const unalloc = unallocated(state.txns);
  const perCat = categorySummary(state.txns);
  const budget = budgetTotal();
  return {
    txns: state.txns,
    income: incomeTotal(),
    expense,
    saved,
    unalloc,
    rate: savingsRate(state.txns),
    perCat,
    budgetTotal: budget,
    budgetRemaining: budget - expense,
    filtered: filteredTxns(),
    filteredTotal: filteredTxns().reduce((s, t) => s + t.amount, 0),
  };
}

function filteredTxns() {
  let list = state.txns.map((t) => ({ ...t, categoryName: categoryName(t.category) }));
  if (state.filter !== "semua") list = list.filter((t) => t.category === state.filter);
  const q = state.search.trim().toLowerCase();
  if (q) list = list.filter((t) => t.description.toLowerCase().includes(q));
  const byDate = (a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : b.amount - a.amount);
  const byAmount = (a, b) => (a.amount - b.amount) || (a.date < b.date ? -1 : 1);
  if (state.sort === "date-asc") list.sort(byDate);
  else if (state.sort === "date-desc") list.sort((a, b) => -byDate(a, b));
  else if (state.sort === "amount-asc") list.sort(byAmount);
  else list.sort((a, b) => -byAmount(a, b));
  return list;
}

// ---- Router ----
const ROUTES = {
  "/": (t) => viewDashboard(t),
  "/transaksi": (t) => viewTransaksi(t, state),
  "/anggaran": (t) => viewAnggaran(t),
  "/tabungan": (t) => viewTabungan(t),
  "/tentang": () => viewTentang(),
};

function currentRoute() {
  const hash = location.hash.replace(/^#/, "") || "/";
  return ROUTES[hash] ? hash : "/";
}

function render() {
  const route = currentRoute();
  root.innerHTML = ROUTES[route](compute());
  navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + route));
  nav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
  if (route === "/transaksi") bindTransaksi();
  window.scrollTo(0, 0);
}

// ---- Halaman transaksi: form + filter + cari + sort ----
function bindTransaksi() {
  const form = document.getElementById("add-form");
  const msg = document.getElementById("add-msg");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const date = document.getElementById("add-date").value;
    const desc = document.getElementById("add-desc").value.trim();
    const cat = document.getElementById("add-cat").value;
    const amount = Number(document.getElementById("add-amount").value);
    if (!date || !desc || !cat || !Number.isFinite(amount) || amount <= 0) {
      msg.textContent = "Lengkapi semua kolom: tanggal, deskripsi, kategori, dan jumlah lebih dari 0.";
      msg.className = "form-msg err";
      return;
    }
    state.txns.push({ id: "t" + state.nextId++, date, description: desc, category: cat, amount: Math.round(amount) });
    render();
    const after = document.getElementById("add-msg");
    after.textContent =
      "Ditambahkan: " + desc + " — Rp" + Math.round(amount).toLocaleString("id-ID") +
      ". Total pengeluaran sekarang Rp" + expenseTotal(state.txns).toLocaleString("id-ID") + ".";
    after.className = "form-msg ok";
  });

  document.getElementById("tx-search").addEventListener("input", (e) => {
    state.search = e.target.value;
    refreshTableOnly();
  });
  document.getElementById("tx-sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    render();
  });
  document.getElementById("tx-chips").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    state.filter = btn.dataset.filter;
    render();
  });
  const reset = document.getElementById("tx-reset");
  if (reset) reset.addEventListener("click", () => {
    state.filter = "semua";
    state.search = "";
    render();
  });
}

// Mengetik di kolom cari hanya me-render ulang daftar (tanpa kehilangan fokus).
function refreshTableOnly() {
  const t = compute();
  const tbody = root.querySelector("table.tx tbody");
  const count = root.querySelector(".card .card-sub:last-child");
  const rows = t.filtered
    .map(
      (x) =>
        "<tr><td>" + fmtDate(x.date) + "</td><td>" + esc(x.description) + "</td>" +
        '<td><span class="cat-tag">' + esc(x.categoryName) + "</span></td>" +
        '<td class="amount">Rp' + x.amount.toLocaleString("id-ID") + "</td></tr>"
    )
    .join("");
  tbody.innerHTML =
    rows ||
    '<tr><td colspan="4"><div class="empty">Tidak ada transaksi yang cocok.' +
    '<br><button type="button" class="btn ghost" id="tx-reset">Reset filter</button></div></td></tr>';
  const resetBtn = document.getElementById("tx-reset");
  if (resetBtn) resetBtn.addEventListener("click", () => {
    state.filter = "semua";
    state.search = "";
    render();
  });
  if (count) {
    count.textContent =
      "Menampilkan " + t.filtered.length + " dari " + t.txns.length +
      " transaksi · total yang tampil Rp" + t.filteredTotal.toLocaleString("id-ID");
  }
}

// ---- Menu mobile ----
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});

window.addEventListener("hashchange", render);
render();
