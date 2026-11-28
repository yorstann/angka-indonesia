// Grafik untuk ANGKA: satu perender garis kanvas (dengan tooltip) dan satu
// perender daftar batang. Tanpa pustaka: kanvas digambar langsung agar muatan
// pertama tetap kecil dan tidak ada yang dimuat dari jaringan.

const RED = "#9e2b25";
const GRID = "#e3d9c4";

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const stepRaw = span / count;
  const mag = 10 ** Math.floor(Math.log10(stepRaw));
  const norm = stepRaw / mag;
  const step = (norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10) * mag;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const ticks = [];
  for (let v = lo; v <= hi + 1e-9; v += step) ticks.push(v);
  return { ticks, lo, hi };
}

function fmtTick(v) {
  const r = Math.round(v * 100) / 100;
  return Number.isInteger(r) ? String(r) : String(r).replace(".", ",");
}

// Gambar deret [tahun, nilai, estimasi?] ke kanvas. Seri aktif disimpan di
// canvas._angkaSeries sehingga tooltip selalu membaca seri terbaru, dan
// redraw() dapat mengganti seri tanpa memasang listener baru.
export function drawLineChart(canvas, tip, series, opts = {}) {
  const color = opts.color || RED;

  function paint() {
    const s = canvas._angkaSeries;
    const ctx = canvas.getContext("2d");
    const pad = { l: 52, r: 16, t: 14, b: 30 };
    const W = canvas.width;
    const H = canvas.height;
    const values = s.points.map((p) => p[1]);
    let min = Math.min(...values);
    let max = Math.max(...values);
    const padY = (max - min) * 0.15 || 1;
    min -= padY;
    max += padY;
    const { ticks, lo, hi } = niceTicks(min, max, 4);
    const years = s.points.map((p) => p[0]);
    const x0 = years[0];
    const x1 = years[years.length - 1];
    const x = (year) => pad.l + ((year - x0) / (x1 - x0)) * (W - pad.l - pad.r);
    const y = (v) => H - pad.b - ((v - lo) / (hi - lo)) * (H - pad.t - pad.b);

    ctx.clearRect(0, 0, W, H);
    ctx.font = "12px -apple-system, 'Segoe UI', Roboto, sans-serif";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (const t of ticks) {
      const yy = y(t);
      ctx.strokeStyle = GRID;
      ctx.beginPath();
      ctx.moveTo(pad.l, yy);
      ctx.lineTo(W - pad.r, yy);
      ctx.stroke();
      ctx.fillStyle = "#57503f";
      ctx.fillText(fmtTick(t), pad.l - 8, yy);
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    for (const yr of years) {
      ctx.fillStyle = "#57503f";
      ctx.fillText(String(yr), x(yr), H - pad.b + 8);
    }

    ctx.beginPath();
    s.points.forEach(([yr, v], i) => (i === 0 ? ctx.moveTo(x(yr), y(v)) : ctx.lineTo(x(yr), y(v))));
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.lineJoin = "round";
    ctx.stroke();
    ctx.lineTo(x(x1), H - pad.b);
    ctx.lineTo(x(x0), H - pad.b);
    ctx.closePath();
    ctx.fillStyle = color + "1a";
    ctx.fill();

    for (const [yr, v, est] of s.points) {
      ctx.beginPath();
      ctx.arc(x(yr), y(v), 4.5, 0, Math.PI * 2);
      if (est) {
        ctx.fillStyle = "#fffdf6";
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.stroke();
      } else {
        ctx.fillStyle = color;
        ctx.fill();
      }
    }
    // Simpan pemetaan piksel untuk tooltip.
    canvas._angkaX = x;
    canvas._angkaW = W;
  }

  canvas._angkaSeries = series;
  if (!canvas._angkaTipBound) {
    canvas._angkaTipBound = true;
    canvas.addEventListener("mousemove", (ev) => {
      const s = canvas._angkaSeries;
      const rect = canvas.getBoundingClientRect();
      const mx = ((ev.clientX - rect.left) / rect.width) * canvas._angkaW;
      let best = null;
      let bestD = Infinity;
      for (const p of s.points) {
        const d = Math.abs(canvas._angkaX(p[0]) - mx);
        if (d < bestD) {
          bestD = d;
          best = p;
        }
      }
      if (!best || bestD > 34) {
        tip.hidden = true;
        return;
      }
      const label = fmtTick(best[1]) + (s.unit === "%" ? "%" : "");
      tip.textContent = `${best[0]} · ${label}${best[2] ? " (estimasi)" : ""}`;
      tip.style.left = `${(canvas._angkaX(best[0]) / canvas._angkaW) * 100}%`;
      tip.hidden = false;
    });
    canvas.addEventListener("mouseleave", () => {
      tip.hidden = true;
    });
  }
  paint();
  return {
    redraw(next) {
      canvas._angkaSeries = next;
      tip.hidden = true;
      paint();
    },
  };
}

// Daftar batang horizontal dari [{name, value, format}].
export function drawBars(el, rows) {
  el.innerHTML = "";
  const max = Math.max(...rows.map((r) => r.value));
  for (const r of rows) {
    const row = document.createElement("div");
    row.className = "bar-row";
    row.setAttribute("role", "listitem");
    const name = document.createElement("span");
    name.textContent = r.name;
    const track = document.createElement("div");
    track.className = "bar-track";
    const fill = document.createElement("div");
    fill.className = "bar-fill";
    fill.style.width = `${Math.max(2, (r.value / max) * 100).toFixed(1)}%`;
    track.appendChild(fill);
    const val = document.createElement("span");
    val.className = "bar-val";
    val.textContent = r.format ? r.format(r.value) : String(r.value);
    row.append(name, track, val);
    el.appendChild(row);
  }
}
