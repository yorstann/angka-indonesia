// Penjelajah provinsi ANGKA: pencarian, tabel 38 provinsi yang bisa diurutkan,
// kartu detail per provinsi, dan perbandingan dua provinsi.
// Semua angka provinsi adalah estimasi — situs menampilkannya dengan label itu.

import { PROVINCES } from "./data.js";

const $ = (id) => document.getElementById(id);
const fmtId = (n) => n.toLocaleString("id-ID");
const fmtComma = (n) => String(n).replace(".", ",");

const NATIONAL = { pop: 284.7, pdrb: 78.6, ipm: 75.02, poor: 8.47 };

let sortKey = "pop";
let sortDir = -1;
let selected = null;

function rowCells(p) {
  return [
    p.name,
    `${fmtComma(p.pop)}`,
    `${fmtId(p.pdrb)}`,
    fmtComma(p.ipm),
    fmtComma(p.poor),
  ];
}

function renderRows() {
  const q = $("provinceSearch").value.trim().toLowerCase();
  const rows = $("provinceRows");
  rows.innerHTML = "";
  const filtered = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
  const sorted = [...filtered].sort((a, b) => {
    const av = a[sortKey];
    const bv = b[sortKey];
    if (typeof av === "string") return sortDir * av.localeCompare(bv, "id");
    return sortDir * (av - bv);
  });
  for (const p of sorted) {
    const tr = document.createElement("tr");
    if (selected === p.name) tr.classList.add("selected");
    const cells = rowCells(p);
    cells.forEach((text, i) => {
      const td = document.createElement(i === 0 ? "th" : "td");
      if (i === 0) td.setAttribute("scope", "row");
      else td.className = "num";
      td.textContent = text;
      tr.appendChild(td);
    });
    tr.addEventListener("click", () => showDetail(p.name));
    rows.appendChild(tr);
  }
  const totalPop = filtered.reduce((s, p) => s + p.pop, 0);
  $("provinceNote").textContent = filtered.length === PROVINCES.length
    ? `Menampilkan ${PROVINCES.length} provinsi. Jumlah penduduk 38 provinsi (estimasi): ${fmtComma(Math.round(totalPop * 10) / 10)} juta jiwa; SUPAS 2025 mencatat 284,7 juta jiwa. Selisihnya berasal dari pembulatan estimasi per provinsi.`
    : `Menampilkan ${filtered.length} dari ${PROVINCES.length} provinsi untuk pencarian "${$("provinceSearch").value.trim()}".`;
}

function rankOf(p, key, dir = -1) {
  const sorted = [...PROVINCES].sort((a, b) => dir * (a[key] - b[key]));
  return sorted.findIndex((x) => x.name === p.name) + 1;
}

function verdictLine(p, key, label, betterWhenHigh) {
  const nat = NATIONAL[key];
  const v = p[key];
  const diff = Math.round((v - nat) * 100) / 100;
  const word = (betterWhenHigh && diff > 0) || (!betterWhenHigh && diff < 0) ? "lebih baik" : "di bawah";
  return `${label}: ${fmtComma(v)} vs nasional ${fmtComma(nat)} — ${word} dari rata-rata nasional (selisih ${diff > 0 ? "+" : ""}${fmtComma(diff)}). Peringkat ${rankOf(p, key)} dari 38 provinsi.`;
}

export function showDetail(name) {
  const p = PROVINCES.find((x) => x.name === name);
  if (!p) return;
  selected = name;
  renderRows();
  const box = $("provinceDetail");
  box.innerHTML = "";
  const card = document.createElement("div");
  card.className = "detail-card";
  const h = document.createElement("h3");
  h.textContent = p.name;
  const sub = document.createElement("p");
  sub.innerHTML = "Detail provinsi · angka estimasi · <span class='src'>BPS (estimasi)</span>";
  const grid = document.createElement("div");
  grid.className = "detail-grid";
  const cells = [
    ["Penduduk", `${fmtComma(p.pop)} jt`, `Peringkat ${rankOf(p, "pop")} dari 38`],
    ["PDRB per kapita", `Rp${fmtId(p.pdrb)} jt`, `Nasional Rp${fmtId(NATIONAL.pdrb)} jt`],
    ["IPM", fmtComma(p.ipm), `Nasional ${fmtComma(NATIONAL.ipm)}`],
    ["Kemiskinan", `${fmtComma(p.poor)}%`, `Nasional ${fmtComma(NATIONAL.poor)}%`],
  ];
  for (const [label, val, note] of cells) {
    const c = document.createElement("div");
    c.className = "detail-cell";
    c.innerHTML = `<span>${label}</span><strong>${val}</strong><em>${note}</em>`;
    grid.appendChild(c);
  }
  const lines = document.createElement("div");
  lines.style.marginTop = "14px";
  for (const [key, label, betterHigh] of [
    ["ipm", "IPM", true],
    ["poor", "Kemiskinan", false],
    ["pdrb", "PDRB per kapita", true],
  ]) {
    const line = document.createElement("p");
    line.style.margin = "4px 0";
    line.textContent = verdictLine(p, key, label, betterHigh);
    lines.appendChild(line);
  }
  card.append(h, sub, grid, lines);
  box.appendChild(card);
  card.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

export function renderCompare() {
  const a = $("compareA");
  const b = $("compareB");
  for (const sel of [a, b]) {
    for (const p of PROVINCES) {
      const opt = document.createElement("option");
      opt.value = p.name;
      opt.textContent = p.name;
      sel.appendChild(opt);
    }
  }
  a.value = "Jawa Barat";
  b.value = "DKI Jakarta";
  function draw() {
    const pa = PROVINCES.find((x) => x.name === a.value);
    const pb = PROVINCES.find((x) => x.name === b.value);
    const view = $("compareView");
    view.innerHTML = "";
    if (!pa || !pb || pa.name === pb.name) {
      view.textContent = pa && pb
        ? "Pilih dua provinsi yang berbeda untuk membandingkannya."
        : "";
      return;
    }
    const grid = document.createElement("div");
    grid.className = "compare-grid";
    for (const p of [pa, pb]) {
      const card = document.createElement("div");
      card.className = "compare-card";
      const wins = (p.ipm > (p === pa ? pb : pa).ipm ? 1 : 0)
        + (p.poor < (p === pa ? pb : pa).poor ? 1 : 0)
        + (p.pdrb > (p === pa ? pb : pa).pdrb ? 1 : 0);
      if (wins >= 2) card.classList.add("winner");
      card.innerHTML = `<h4>${p.name}</h4>
        <div class="compare-line"><span>Penduduk</span><strong>${fmtComma(p.pop)} jt</strong></div>
        <div class="compare-line"><span>PDRB per kapita</span><strong>Rp${fmtId(p.pdrb)} jt</strong></div>
        <div class="compare-line"><span>IPM</span><strong>${fmtComma(p.ipm)}</strong></div>
        <div class="compare-line"><span>Kemiskinan</span><strong>${fmtComma(p.poor)}%</strong></div>
        <p class="compare-verdict">${wins >= 2 ? "Unggul pada 2 dari 3 perbandingan (IPM, kemiskinan, PDRB per kapita)." : "Kalah pada perbandingan ini — tapi angka bukan segalanya: lihat detail tiap provinsi di tabel."}</p>`;
      grid.appendChild(card);
    }
    view.appendChild(grid);
  }
  a.addEventListener("change", draw);
  b.addEventListener("change", draw);
  draw();
}

export function initProvinces() {
  $("provinceSearch").addEventListener("input", renderRows);
  document.querySelectorAll("#provinceTable thead button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.sort;
      if (sortKey === key) sortDir = -sortDir;
      else {
        sortKey = key;
        sortDir = key === "name" ? 1 : -1;
      }
      renderRows();
    });
  });
  renderRows();
  renderCompare();
}
