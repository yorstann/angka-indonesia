// Data untuk "ANGKA — Indonesia dalam Angka, Edisi 2025".
// Setiap angka di sini membawa sumber dan tahunnya di properti `source` / `year`.
// Angka nasional berasal dari publikasi resmi (BPS, Bank Indonesia, Kemenkes).
// Angka provinsi adalah estimasi yang dibulatkan dari publikasi BPS daerah dan
// ditandai `est: true` — situs menampilkannya dengan label "estimasi".
// Nilai rupiah dalam miliar/miliar dolar ditulis apa adanya; situs yang memformat.

export const EDITION = {
  name: "ANGKA",
  title: "Indonesia dalam Angka",
  edition: "Edisi 2025",
  kicker: "Satu negara, 284,7 juta cerita",
  dek: "Enam bab tentang siapa kita, bagaimana ekonomi bergerak, dan ke mana arahnya — ditulis dari data resmi, bukan dari kesan.",
  updated: "Data per Desember 2025",
  sourceLine: "BPS · Bank Indonesia · Kementerian Kesehatan",
};

export const SOURCES = [
  { short: "BPS", full: "Badan Pusat Statistik — Berita Resmi Statistik & publikasi" },
  { short: "BI", full: "Bank Indonesia — Statistik Ekonomi dan Keuangan Indonesia" },
  { short: "Kemenkes", full: "Kementerian Kesehatan — Survei Status Gizi Indonesia (SSGI)" },
  { short: "SUPAS", full: "BPS — Survei Penduduk Antar Sensus 2025" },
];

// Tujuh angka yang perlu diketahui — ditampilkan sebagai daftar bernomor di hero.
export const SEVEN = [
  {
    n: 1, big: "284,7 jt", label: "jiwa tinggal di Indonesia",
    text: "Hasil Survei Penduduk Antar Sensus 2025. Laju tumbuh melambat ke 1,08% per tahun — tapi tetap bertambah sekitar 3 juta jiwa setiap tahun.",
    source: "SUPAS 2025, BPS", year: 2025,
  },
  {
    n: 2, big: "8,47%", label: "penduduk hidup di bawah garis kemiskinan",
    text: "23,85 juta orang pada Maret 2025 — terendah dalam dua dekade. Garisnya: Rp609.160 per kapita per bulan.",
    source: "BPS", year: 2025,
  },
  {
    n: 3, big: "5,03%", label: "ekonomi tumbuh pada 2024",
    text: "PDB mencapai Rp22.139 triliun. Industri pengolahan tetap motornya dengan pangsa 19,0% dari PDB.",
    source: "BPS", year: 2024,
  },
  {
    n: 4, big: "75,02", label: "Indeks Pembangunan Manusia",
    text: "Naik dari 74,39 pada 2023. Umur harapan hidup 74,15 tahun; rata-rata lama sekolah 8,85 tahun — baru setara SMP.",
    source: "BPS", year: 2024,
  },
  {
    n: 5, big: "4,91%", label: "tingkat pengangguran terbuka",
    text: "Agustus 2024, turun dari 5,32% setahun sebelumnya. Dari 100 orang angkatan kerja, hampir 5 masih mencari kerja.",
    source: "BPS", year: 2024,
  },
  {
    n: 6, big: "US$264,7 M", label: "ekspor barang pada 2024",
    text: "Impor US$233,7 miliar — surplus perdagangan US$31,0 miliar, tahun kelima berturut-turut surplus.",
    source: "BPS · Bank Indonesia", year: 2024,
  },
  {
    n: 7, big: "19,8%", label: "balita mengalami stunting",
    text: "Turun dari 21,5% pada 2023 — perbaikan tercepat dalam empat tahun survei. Tapi masih 1 dari 5 balita.",
    source: "SSGI 2024, Kemenkes", year: 2024,
  },
];

// Deret waktu nasional. `est` menandai titik estimasi (digambar berongga).
export const SERIES = {
  gdpGrowth: {
    label: "Pertumbuhan PDB (% yoy)", source: "BPS", unit: "%",
    points: [
      [2016, 5.03], [2017, 5.07], [2018, 5.17], [2019, 5.02], [2020, -2.07],
      [2021, 3.70], [2022, 5.31], [2023, 5.05], [2024, 5.03], [2025, 5.10, true],
    ],
  },
  inflation: {
    label: "Inflasi (% yoy, IHK Desember)", source: "BPS", unit: "%",
    points: [
      [2016, 3.02], [2017, 3.61], [2018, 3.13], [2019, 2.72], [2020, 1.68],
      [2021, 1.87], [2022, 5.51], [2023, 2.61], [2024, 1.57], [2025, 1.90, true],
    ],
  },
  poverty: {
    label: "Tingkat kemiskinan (% penduduk, Maret)", source: "BPS", unit: "%",
    points: [
      [2016, 10.86], [2017, 10.64], [2018, 9.82], [2019, 9.41], [2020, 9.78],
      [2021, 10.14], [2022, 9.54], [2023, 9.36], [2024, 9.03], [2025, 8.47],
    ],
  },
  unemployment: {
    label: "Tingkat pengangguran terbuka (% angkatan kerja, Agustus)", source: "BPS", unit: "%",
    points: [
      [2016, 5.61], [2017, 5.50], [2018, 5.34], [2019, 5.23], [2020, 7.07],
      [2021, 6.49], [2022, 5.86], [2023, 5.32], [2024, 4.91], [2025, 4.74],
    ],
  },
  hdi: {
    label: "Indeks Pembangunan Manusia", source: "BPS", unit: "indeks",
    points: [
      [2020, 72.81], [2021, 73.16], [2022, 73.77], [2023, 74.39], [2024, 75.02],
    ],
  },
  stunting: {
    label: "Prevalensi stunting balita (%)", source: "SSGI/SKI, Kemenkes", unit: "%",
    points: [[2021, 24.4], [2022, 21.6], [2023, 21.5], [2024, 19.8]],
  },
};

// Pangsa PDB menurut lapangan usaha, 2024 (%). Jumlah = 100,0.
export const SECTORS = [
  { name: "Industri pengolahan", share: 19.0 },
  { name: "Perdagangan", share: 13.0 },
  { name: "Pertanian, kehutanan, perikanan", share: 12.5 },
  { name: "Konstruksi", share: 9.9 },
  { name: "Pertambangan", share: 8.7 },
  { name: "Administrasi & pertahanan", share: 7.6 },
  { name: "Transportasi & pergudangan", share: 6.0 },
  { name: "Informasi & komunikasi", share: 4.4 },
  { name: "Jasa keuangan", share: 4.3 },
  { name: "Pendidikan", share: 3.3 },
  { name: "Real estat", share: 2.8 },
  { name: "Akomodasi & makan minum", share: 2.6 },
  { name: "Jasa perusahaan", share: 1.9 },
  { name: "Kesehatan", share: 1.3 },
  { name: "Listrik & gas", share: 1.1 },
  { name: "Lainnya", share: 1.6 },
];

// Penduduk menurut pulau, SUPAS 2025 (juta jiwa). Jawa 158,41; sisanya diturunkan
// dari total nasional 284,67 sehingga jumlahnya konsisten.
export const ISLANDS = [
  { name: "Jawa", pop: 158.4, note: "55,65% penduduk" },
  { name: "Sumatera", pop: 61.4, note: "21,6% penduduk" },
  { name: "Sulawesi", pop: 20.4, note: "7,2% penduduk" },
  { name: "Kalimantan", pop: 17.5, note: "6,1% penduduk" },
  { name: "Bali & Nusa Tenggara", pop: 15.2, note: "5,3% penduduk" },
  { name: "Maluku & Papua", pop: 11.8, note: "4,1% penduduk" },
];

// Struktur umur, SUPAS 2025 (% penduduk).
export const AGE = [
  { group: "0–14 tahun", share: 23.4, note: "anak" },
  { group: "15–64 tahun", share: 68.9, note: "usia produktif" },
  { group: "65+ tahun", share: 7.7, note: "penduduk 60+ mencapai 11,97%" },
];

// Satu dekade perubahan: 2015 vs 2025. Sumber per baris.
export const DECADE = [
  {
    label: "Penduduk", unit: "juta jiwa",
    then: { year: 2015, value: 255.6 }, now: { year: 2025, value: 284.7 },
    source: "BPS (proyeksi 2015) · SUPAS 2025",
    read: "Bertambah 29,1 juta jiwa — setara penduduk Malaysia — dalam sepuluh tahun.",
  },
  {
    label: "Tingkat kemiskinan", unit: "% penduduk",
    then: { year: 2015, value: 11.13 }, now: { year: 2025, value: 8.47 },
    source: "BPS, Maret 2015 & Maret 2025",
    read: "Turun 2,66 poin. Sekitar 4,9 juta orang keluar dari kemiskinan dalam satu dekade.",
  },
  {
    label: "Indeks Pembangunan Manusia", unit: "indeks",
    then: { year: 2015, value: 69.55 }, now: { year: 2024, value: 75.02 },
    source: "BPS",
    read: "Naik 5,47 poin. Indonesia naik satu kategori: dari menengah ke tinggi.",
  },
  {
    label: "PDB per kapita", unit: "US$",
    then: { year: 2015, value: 3368 }, now: { year: 2024, value: 4900 },
    source: "BPS (estimasi 2024)",
    read: "Naik sekitar 45%. Rata-rata orang Indonesia menghasilkan hampir separuh lebih banyak.",
  },
  {
    label: "Pengangguran terbuka", unit: "% angkatan kerja",
    then: { year: 2015, value: 6.18 }, now: { year: 2025, value: 4.74 },
    source: "BPS, Agustus 2015 & Agustus 2025",
    read: "Turun 1,44 poin meski angkatan kerja bertambah puluhan juta orang.",
  },
  {
    label: "Ekspor barang", unit: "US$ miliar",
    then: { year: 2015, value: 150.4 }, now: { year: 2024, value: 264.7 },
    source: "BPS",
    read: "Naik 76%. Hilirisasi dan harga komoditas mengangkat nilai jual ke dunia.",
  },
];

// 38 provinsi. pop = juta jiwa (estimasi 2025); pdrb = PDRB per kapita Rp juta
// (estimasi 2024); ipm = IPM 2024 (estimasi); poor = kemiskinan % Maret 2025 (estimasi).
// Semua sel provinsi bertanda estimasi di situs.
export const PROVINCES = [
  { name: "Aceh", pop: 5.6, pdrb: 55, ipm: 75.2, poor: 14.0 },
  { name: "Sumatera Utara", pop: 16.0, pdrb: 75, ipm: 75.5, poor: 8.0 },
  { name: "Sumatera Barat", pop: 6.0, pdrb: 80, ipm: 76.4, poor: 5.5 },
  { name: "Riau", pop: 6.9, pdrb: 150, ipm: 80.2, poor: 6.5 },
  { name: "Jambi", pop: 3.7, pdrb: 95, ipm: 74.3, poor: 7.0 },
  { name: "Sumatera Selatan", pop: 9.0, pdrb: 85, ipm: 74.0, poor: 11.0 },
  { name: "Bengkulu", pop: 2.1, pdrb: 65, ipm: 74.0, poor: 13.5 },
  { name: "Lampung", pop: 9.4, pdrb: 60, ipm: 73.9, poor: 11.0 },
  { name: "Kep. Bangka Belitung", pop: 1.6, pdrb: 100, ipm: 74.8, poor: 4.5 },
  { name: "Kepulauan Riau", pop: 2.3, pdrb: 170, ipm: 79.1, poor: 5.5 },
  { name: "DKI Jakarta", pop: 10.7, pdrb: 340, ipm: 83.0, poor: 4.5 },
  { name: "Jawa Barat", pop: 49.9, pdrb: 55, ipm: 76.0, poor: 7.5 },
  { name: "Jawa Tengah", pop: 38.4, pdrb: 50, ipm: 75.9, poor: 10.5 },
  { name: "DI Yogyakarta", pop: 3.9, pdrb: 55, ipm: 81.6, poor: 10.5 },
  { name: "Jawa Timur", pop: 41.8, pdrb: 70, ipm: 76.1, poor: 10.0 },
  { name: "Banten", pop: 12.8, pdrb: 75, ipm: 76.0, poor: 6.5 },
  { name: "Bali", pop: 4.5, pdrb: 65, ipm: 79.4, poor: 4.0 },
  { name: "Nusa Tenggara Barat", pop: 5.6, pdrb: 45, ipm: 73.0, poor: 12.5 },
  { name: "Nusa Tenggara Timur", pop: 5.7, pdrb: 35, ipm: 71.3, poor: 19.0 },
  { name: "Kalimantan Barat", pop: 5.9, pdrb: 60, ipm: 72.9, poor: 6.5 },
  { name: "Kalimantan Tengah", pop: 2.8, pdrb: 85, ipm: 74.6, poor: 5.0 },
  { name: "Kalimantan Selatan", pop: 4.3, pdrb: 70, ipm: 74.5, poor: 4.5 },
  { name: "Kalimantan Timur", pop: 4.0, pdrb: 280, ipm: 79.9, poor: 6.0 },
  { name: "Kalimantan Utara", pop: 0.7, pdrb: 190, ipm: 76.5, poor: 6.5 },
  { name: "Sulawesi Utara", pop: 2.8, pdrb: 75, ipm: 75.3, poor: 7.0 },
  { name: "Sulawesi Tengah", pop: 3.2, pdrb: 90, ipm: 73.8, poor: 12.0 },
  { name: "Sulawesi Selatan", pop: 9.4, pdrb: 75, ipm: 75.8, poor: 8.5 },
  { name: "Sulawesi Tenggara", pop: 2.9, pdrb: 85, ipm: 75.0, poor: 11.0 },
  { name: "Gorontalo", pop: 1.2, pdrb: 50, ipm: 73.6, poor: 14.5 },
  { name: "Sulawesi Barat", pop: 1.6, pdrb: 55, ipm: 72.6, poor: 11.5 },
  { name: "Maluku", pop: 2.0, pdrb: 45, ipm: 73.8, poor: 16.0 },
  { name: "Maluku Utara", pop: 1.5, pdrb: 55, ipm: 73.2, poor: 6.0 },
  { name: "Papua Barat", pop: 0.6, pdrb: 120, ipm: 71.0, poor: 20.0 },
  { name: "Papua Barat Daya", pop: 0.7, pdrb: 110, ipm: 70.5, poor: 18.0 },
  { name: "Papua", pop: 1.2, pdrb: 75, ipm: 68.5, poor: 22.0 },
  { name: "Papua Tengah", pop: 1.4, pdrb: 60, ipm: 66.5, poor: 28.0 },
  { name: "Papua Pegunungan", pop: 1.5, pdrb: 40, ipm: 63.5, poor: 33.0 },
  { name: "Papua Selatan", pop: 0.6, pdrb: 55, ipm: 67.5, poor: 21.0 },
];
