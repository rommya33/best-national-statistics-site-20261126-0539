# NusaData — Statistik Indonesia

[![Best National Statistics Site](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/rommya33/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/rommya33/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

Situs statistik nasional **Indonesia** yang berjalan offline dari file statis,
di desktop dan di ponsel. Setiap angka beserta sumber dan tahunnya — tidak ada
angka yang dikarang.

## Yang ditampilkan

- **Beranda** — Indonesia dalam angka: 281,6 juta penduduk (BPS, 2024),
  PDB US$ 1.396 triliun (Bank Dunia, 2024), IPM 75,02 (BPS, 2024),
  pengangguran 4,76% (BPS, Feb 2025); grafik penduduk 2016–2025, PDB
  2020–2024, lima provinsi terbanyak; pencarian 27 indikator + tabel yang
  bisa diurutkan.
- **Penduduk** — tren 2016–2025 dan 10 provinsi terbanyak (BPS, 2024).
- **Ekonomi** — PDB nominal dan pertumbuhan 2020–2024 (Bank Dunia),
  ketenagakerjaan dan kesejahteraan (BPS, Feb–Mar 2025).
- **Manusia** — IPM 2020–2025, umur harapan hidup, lama sekolah (BPS).
- **Energi & Lingkungan** — bauran listrik 2024 (Ember / Energy Institute),
  akses listrik 99,9%, hutan 47,7%, CO₂ per kapita (Global Carbon Project).
- **Sumber Data** — semua sumber, cara membaca, dan metodologi.

## Cara kerja

- `app/` — situs statis tanpa build step: `index.html` + `style.css` +
  `data.js` (semua angka terverifikasi) + `charts.js` (grafik SVG tanpa
  library) + `app.js` (router hash, pencarian, tabel terurut).
- `main.ts` (Node 22) — menyalin `app/` dan `screenshots/` ke `/output`
  lalu menulis `dossier.json` via `buildDossier` dari
  `vendor/makefun-frontend.ts` (salinan kit, tanpa diubah).
- `screenshots/` — 3 tangkapan nyata: beranda desktop, halaman Ekonomi
  desktop, beranda ponsel.

Jalankan: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`

## Sumber data

BPS (Badan Pusat Statistik) · Bank Dunia, World Development Indicators ·
Ember / Energy Institute via Our World in Data · Global Carbon Project ·
FAO via Bank Dunia. Detail per indikator ada di halaman Sumber Data.

Situs independen — bukan situs resmi pemerintah.
