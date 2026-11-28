# ANGKA — Indonesia dalam Angka · Edisi 2025

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/yorstann/angka-indonesia/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/yorstann/angka-indonesia/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Bukan portal dasbor — sebuah **cerita data editorial** tentang Indonesia, ditulis dari publikasi resmi. Enam bab: penduduk, ekonomi, harga & daya beli, pekerjaan & kemiskinan, manusia, dan satu dekade perubahan (2015 vs 2025) — ditambah penjelajah 38 provinsi dan halaman metodologi & sumber.

Setiap angka membawa sumber dan tahunnya (BPS, Bank Indonesia, Kementerian Kesehatan); angka provinsi adalah estimasi dan selalu diberi label. Desainnya khas koran editorial: kertas krem, tinta hitam, aksen merah bata, judul serif — sengaja berbeda dari portal statistik biru yang beredar.

## Yang bisa dilakukan pengunjung

- Membaca tujuh angka yang perlu diketahui, lalu enam bab dengan grafik garis (PDB/inflasi dengan sakelar seri, kemiskinan, pengangguran, IPM, stunting), batang sektor/pulau/umur, dan kotak "Artinya" di tiap bab.
- Membandingkan 2015 vs 2025 untuk enam indikator, dengan perubahan dan pembacaan tiap indikator.
- Mencari provinsi, mengurutkan tabel 38 provinsi, mengklik baris untuk detail dan perbandingannya dengan angka nasional, serta membandingkan dua provinsi secara langsung.
- Membaca metodologi & sumber, termasuk cara mengutip tiap angka.

## Menjalankan

```bash
node serve.ts
# buka http://localhost:8080
```

## Build dossier

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Situs statis (HTML + CSS + vanilla JS, tanpa dependensi dan tanpa muatan jaringan). Semua grafik digambar dengan kanvas dari data yang tersimpan di dalam berkas situs.
