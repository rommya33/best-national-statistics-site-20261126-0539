/* NusaData — data statistik Indonesia.
   Setiap angka terverifikasi dari sumber resmi yang tercantum.
   Sumber: BPS (Badan Pusat Statistik), Bank Dunia (World Bank WDI),
   Ember / Energy Institute via Our World in Data, FAO via Bank Dunia,
   Global Carbon Project. Tahun tercantum per angka. */

export const META = {
  country: 'Indonesia',
  countryEn: 'Republic of Indonesia',
  capital: 'Jakarta',
  updated: '28 November 2026',
  note: 'Situs independen. Bukan situs resmi pemerintah; angka dikutip dari sumber resmi yang tercantum di setiap indikator.',
};

/* Penduduk (juta jiwa), BPS — Sensus Penduduk dan proyeksi BPS via GoodStats. */
export const POPULATION = [
  { year: 2016, value: 258.7 }, { year: 2017, value: 261.89 },
  { year: 2018, value: 265.01 }, { year: 2019, value: 268.07 },
  { year: 2020, value: 270.2 }, { year: 2021, value: 272.68 },
  { year: 2022, value: 275.77 }, { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 }, { year: 2025, value: 284.44 },
];

/* 10 provinsi berpenduduk terbanyak, juta jiwa, BPS 2024. */
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 50.35, share: 17.9 },
  { name: 'Jawa Timur', pop: 41.81, share: 14.8 },
  { name: 'Jawa Tengah', pop: 37.89, share: 13.5 },
  { name: 'Sumatera Utara', pop: 15.59, share: 5.5 },
  { name: 'Banten', pop: 12.43, share: 4.4 },
  { name: 'DKI Jakarta', pop: 10.68, share: 3.8 },
  { name: 'Sulawesi Selatan', pop: 9.46, share: 3.4 },
  { name: 'Lampung', pop: 9.42, share: 3.3 },
  { name: 'Sumatera Selatan', pop: 8.84, share: 3.1 },
  { name: 'Riau', pop: 6.73, share: 2.4 },
];

/* PDB nominal (triliun US$), Bank Dunia WDI; pertumbuhan riil (%), Bank Dunia. */
export const GDP = [
  { year: 2020, gdp: 1.059, growth: -2.1 },
  { year: 2021, gdp: 1.187, growth: 3.7 },
  { year: 2022, gdp: 1.319, growth: 5.3 },
  { year: 2023, gdp: 1.371, growth: 5.0 },
  { year: 2024, gdp: 1.396, growth: 5.0 },
];

/* Indeks Pembangunan Manusia, BPS. */
export const HDI = [
  { year: 2020, value: 72.81 }, { year: 2021, value: 73.29 },
  { year: 2022, value: 73.98 }, { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 }, { year: 2025, value: 75.9 },
];

/* Umur harapan hidup saat lahir (tahun), BPS. */
export const LIFE = [
  { year: 2020, value: 73.37 }, { year: 2021, value: 73.5 },
  { year: 2022, value: 73.7 }, { year: 2023, value: 73.93 },
  { year: 2024, value: 74.15 }, { year: 2025, value: 74.47 },
];

/* Bauran listrik 2024 (%), Ember / Energy Institute via Our World in Data. */
export const POWER_MIX = [
  { source: 'Batu bara', value: 61.5, color: '#3b3b3b' },
  { source: 'Gas', value: 18.5, color: '#5b7fa6' },
  { source: 'Hidro', value: 7.3, color: '#2e86ab' },
  { source: 'Bioenergi', value: 5.7, color: '#7ba05b' },
  { source: 'EBT lain', value: 4.5, color: '#d9a441' },
  { source: 'Minyak', value: 1.9, color: '#8a6d3b' },
  { source: 'Surya', value: 0.4, color: '#e8a838' },
  { source: 'Angin', value: 0.1, color: '#9fc5e8' },
];

/* Kartu utama di beranda: angka, label, nilai, sumber + tahun. */
export const HERO_STATS = [
  { value: '281,6 jt', label: 'Penduduk', sub: 'pertengahan 2024 · BPS', trend: '+1,04% dari 2023' },
  { value: 'US$ 1,396 T', label: 'PDB', sub: '2024 · Bank Dunia', trend: 'peringkat 16 dunia' },
  { value: '75,02', label: 'Indeks Pembangunan Manusia', sub: '2024 · BPS', trend: 'kategori tinggi' },
  { value: '4,76%', label: 'Pengangguran terbuka', sub: 'Feb 2025 · BPS', trend: 'terendah sejak 1995' },
];

/* Indeks indikator: semua angka penting + sumber + tahun. Dipakai pencarian & tabel. */
export const INDICATORS = [
  { name: 'Jumlah penduduk', value: '281,6 juta jiwa', year: 2024, source: 'BPS', group: 'Penduduk', route: '#/penduduk' },
  { name: 'Laju pertumbuhan penduduk', value: '1,04% per tahun', year: 2024, source: 'BPS', group: 'Penduduk', route: '#/penduduk' },
  { name: 'Penduduk di Pulau Jawa', value: '55,93% dari total', year: 2024, source: 'BPS', group: 'Penduduk', route: '#/penduduk' },
  { name: 'Provinsi terbanyak: Jawa Barat', value: '50,35 juta jiwa', year: 2024, source: 'BPS', group: 'Penduduk', route: '#/penduduk' },
  { name: 'Jumlah pulau', value: '17.380 pulau', year: 2024, source: 'BPS', group: 'Penduduk', route: '#/penduduk' },
  { name: 'Luas daratan', value: '1,89 juta km²', year: 2024, source: 'BPS', group: 'Penduduk', route: '#/penduduk' },
  { name: 'PDB (nominal)', value: 'US$ 1.396 triliun', year: 2024, source: 'Bank Dunia', group: 'Ekonomi', route: '#/ekonomi' },
  { name: 'PDB per kapita', value: 'US$ 4.925', year: 2024, source: 'Bank Dunia', group: 'Ekonomi', route: '#/ekonomi' },
  { name: 'PDB (PPP)', value: 'US$ 4,67 triliun', year: 2024, source: 'Bank Dunia', group: 'Ekonomi', route: '#/ekonomi' },
  { name: 'Pertumbuhan ekonomi', value: '5,03%', year: 2024, source: 'BPS / Bank Dunia', group: 'Ekonomi', route: '#/ekonomi' },
  { name: 'Inflasi tahunan', value: '1,57%', year: 2024, source: 'BPS', group: 'Ekonomi', route: '#/ekonomi' },
  { name: 'Tingkat pengangguran terbuka', value: '4,76%', year: 'Feb 2025', source: 'BPS', group: 'Ekonomi', route: '#/ekonomi' },
  { name: 'Angkatan kerja', value: '153,05 juta orang', year: 'Feb 2025', source: 'BPS', group: 'Ekonomi', route: '#/ekonomi' },
  { name: 'Pekerja informal', value: '59,4% dari yang bekerja', year: 'Feb 2025', source: 'BPS', group: 'Ekonomi', route: '#/ekonomi' },
  { name: 'Tingkat kemiskinan', value: '8,47% (23,85 juta orang)', year: 'Mar 2025', source: 'BPS', group: 'Ekonomi', route: '#/ekonomi' },
  { name: 'Kemiskinan ekstrem', value: '0,85%', year: 'Mar 2025', source: 'BPS', group: 'Ekonomi', route: '#/ekonomi' },
  { name: 'Rasio gini', value: '0,375', year: 'Mar 2025', source: 'BPS', group: 'Ekonomi', route: '#/ekonomi' },
  { name: 'Indeks Pembangunan Manusia', value: '75,02', year: 2024, source: 'BPS', group: 'Manusia', route: '#/manusia' },
  { name: 'Umur harapan hidup', value: '74,15 tahun', year: 2024, source: 'BPS', group: 'Manusia', route: '#/manusia' },
  { name: 'Rata-rata lama sekolah', value: '8,85 tahun', year: 2024, source: 'BPS', group: 'Manusia', route: '#/manusia' },
  { name: 'Harapan lama sekolah', value: '13,21 tahun', year: 2024, source: 'BPS', group: 'Manusia', route: '#/manusia' },
  { name: 'Akses listrik', value: '99,9% penduduk', year: 2024, source: 'Bank Dunia', group: 'Energi', route: '#/energi' },
  { name: 'Listrik dari energi terbarukan', value: '18,1%', year: 2024, source: 'Ember / Energy Institute', group: 'Energi', route: '#/energi' },
  { name: 'Listrik dari batu bara', value: '61,5%', year: 2024, source: 'Ember / Energy Institute', group: 'Energi', route: '#/energi' },
  { name: 'Tutupan hutan', value: '47,7% dari luas daratan', year: 2023, source: 'FAO via Bank Dunia', group: 'Energi', route: '#/energi' },
  { name: 'Emisi CO₂ per kapita', value: '2,9 ton', year: 2024, source: 'Global Carbon Project', group: 'Energi', route: '#/energi' },
  { name: 'Energi terbarukan (total energi)', value: '11,0%', year: 2024, source: 'Energy Institute', group: 'Energi', route: '#/energi' },
];

export const SOURCES = [
  { name: 'Badan Pusat Statistik (BPS)', what: 'Penduduk, IPM, harapan hidup, lama sekolah, inflasi, pengangguran, kemiskinan, gini, angkatan kerja, provinsi', url: 'bps.go.id' },
  { name: 'Bank Dunia — World Development Indicators', what: 'PDB, PDB per kapita, PDB PPP, akses listrik, tutupan hutan', url: 'data.worldbank.org' },
  { name: 'Ember / Energy Institute (via Our World in Data)', what: 'Bauran listrik 2024, pangsa energi terbarukan', url: 'ourworldindata.org' },
  { name: 'Global Carbon Project', what: 'Emisi CO₂ per kapita 2024', url: 'globalcarbonproject.org' },
  { name: 'FAO (via Bank Dunia)', what: 'Tutupan hutan 2023', url: 'fao.org' },
];
