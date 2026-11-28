// Bab cerita ANGKA: merender daftar tujuh angka, batang pulau/umur/sektor,
// semua grafik garis, dan alat banding satu dekade — semuanya dari data.js.

import { SEVEN, SERIES, SECTORS, ISLANDS, AGE, DECADE, SOURCES } from "./data.js";
import { drawLineChart, drawBars } from "./charts.js";

const $ = (id) => document.getElementById(id);
const fmtId = (n) => n.toLocaleString("id-ID");

export function renderSeven() {
  const list = $("sevenList");
  for (const item of SEVEN) {
    const li = document.createElement("li");
    const big = document.createElement("span");
    big.className = "seven-big";
    big.textContent = item.big;
    const wrap = document.createElement("div");
    const label = document.createElement("div");
    label.className = "seven-label";
    label.textContent = item.label;
    const text = document.createElement("div");
    text.className = "seven-text";
    text.textContent = item.text + " ";
    const src = document.createElement("span");
    src.className = "src";
    src.textContent = `${item.source}, ${item.year}`;
    text.appendChild(src);
    wrap.append(label, text);
    li.append(big, wrap);
    list.appendChild(li);
  }
}

export function renderBars() {
  drawBars($("islandBars"), ISLANDS.map((i) => ({
    name: i.name, value: i.pop, format: (v) => `${fmtId(v)} jt`,
  })));
  drawBars($("ageBars"), AGE.map((a) => ({
    name: a.group, value: a.share, format: (v) => `${String(v).replace(".", ",")}%`,
  })));
  drawBars($("sectorBars"), SECTORS.map((s) => ({
    name: s.name, value: s.share, format: (v) => `${String(v).replace(".", ",")}%`,
  })));
}

export function renderCharts() {
  const growth = drawLineChart($("growthChart"), $("chartTip"), SERIES.gdpGrowth);
  const btnPdb = $("btnPdb");
  const btnInflasi = $("btnInflasi");
  function setSeries(which) {
    const pdb = which === "pdb";
    btnPdb.classList.toggle("active", pdb);
    btnInflasi.classList.toggle("active", !pdb);
    btnPdb.setAttribute("aria-pressed", String(pdb));
    btnInflasi.setAttribute("aria-pressed", String(!pdb));
    growth.redraw(pdb ? SERIES.gdpGrowth : SERIES.inflation);
  }
  btnPdb.addEventListener("click", () => setSeries("pdb"));
  btnInflasi.addEventListener("click", () => setSeries("inflasi"));
  drawLineChart($("inflationChart"), $("inflationTip"), SERIES.inflation);
  drawLineChart($("tptChart"), $("tptTip"), SERIES.unemployment);
  drawLineChart($("povertyChart"), $("povertyTip"), SERIES.poverty);
  drawLineChart($("hdiChart"), $("hdiTip"), SERIES.hdi);
  drawLineChart($("stuntingChart"), $("stuntingTip"), SERIES.stunting, { color: "#1f6f5c" });
}

// Satu dekade: pemilih indikator + tampilan dulu vs kini.
export function renderDecade() {
  const picker = $("decadePicker");
  const view = $("decadeView");
  const srcLine = $("decadeSource");
  let active = 0;

  function fmt(v, unit) {
    if (unit === "US$") return `US$${fmtId(v)}`;
    if (unit === "US$ miliar") return `US$${fmtId(v)} M`;
    return `${String(v).replace(".", ",")}${unit === "% penduduk" || unit === "% angkatan kerja" ? "%" : ""}`;
  }

  function show(i) {
    active = i;
    const d = DECADE[i];
    for (const [j, btn] of [...picker.children].entries()) {
      btn.classList.toggle("active", j === i);
      btn.setAttribute("aria-pressed", String(j === i));
    }
    view.innerHTML = "";
    const cols = document.createElement("div");
    cols.className = "decade-cols";
    const then = document.createElement("div");
    then.innerHTML = `<div class="decade-year">${d.then.year}</div><div class="decade-val">${fmt(d.then.value, d.unit)}</div><div>${d.label} · ${d.unit}</div>`;
    const arrow = document.createElement("div");
    arrow.className = "decade-arrow";
    arrow.textContent = "→";
    arrow.setAttribute("aria-hidden", "true");
    const now = document.createElement("div");
    now.innerHTML = `<div class="decade-year">${d.now.year}</div><div class="decade-val now">${fmt(d.now.value, d.unit)}</div><div>${d.label} · ${d.unit}</div>`;
    cols.append(then, arrow, now);
    const delta = document.createElement("p");
    delta.className = "decade-delta";
    const diff = d.now.value - d.then.value;
    const sign = diff > 0 ? "+" : "";
    delta.textContent = `Perubahan: ${sign}${String(Math.round(diff * 100) / 100).replace(".", ",")} ${d.unit} dalam ${d.now.year - d.then.year} tahun.`;
    const read = document.createElement("p");
    read.className = "decade-read";
    read.textContent = d.read;
    view.append(cols, delta, read);
    srcLine.textContent = `Sumber: ${d.source}.`;
  }

  DECADE.forEach((d, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "decade-btn";
    btn.textContent = d.label;
    btn.addEventListener("click", () => show(i));
    picker.appendChild(btn);
  });
  show(0);
}

export function renderSources() {
  const list = $("sourceList");
  for (const s of SOURCES) {
    const li = document.createElement("li");
    const strong = document.createElement("strong");
    strong.textContent = s.short;
    const p = document.createElement("p");
    p.textContent = s.full;
    li.append(strong, p);
    list.appendChild(li);
  }
}
