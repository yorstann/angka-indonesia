// Titik masuk ANGKA: merender bab cerita dan penjelajah provinsi, lalu
// menyalakan penanda navigasi yang mengikuti bagian yang sedang dibaca.

import { renderSeven, renderBars, renderCharts, renderDecade, renderSources } from "./story.js";
import { initProvinces } from "./provinces.js";

renderSeven();
renderBars();
renderCharts();
renderDecade();
renderSources();
initProvinces();

// Penanda navigasi: tautan bagian yang sedang terlihat di layar mendapat
// kelas aktif. IntersectionObserver lebih murah daripada mendengar scroll.
const links = [...document.querySelectorAll(".site-nav a")];
const byId = new Map(links.map((a) => [a.dataset.nav, a]));
const seen = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      for (const a of links) a.classList.remove("active");
      const link = byId.get(entry.target.id);
      if (link) link.classList.add("active");
    }
  },
  { rootMargin: "-30% 0px -60% 0px" },
);
for (const id of byId.keys()) {
  const el = document.getElementById(id);
  if (el) seen.observe(el);
}

// Lompatan awal: modul ini dirender setelah browser memproses jangkar di URL,
// jadi tinggi halaman berubah sesudah lompatan pertama. Terapkan lagi
// lompatan ke bagian yang diminta, seketika, setelah semua konten dirender.
if (location.hash) {
  const target = document.querySelector(location.hash);
  if (target) {
    document.documentElement.style.scrollBehavior = "auto";
    target.scrollIntoView();
  }
}
