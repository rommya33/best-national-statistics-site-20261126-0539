/* NusaData — router hash dan tampilan.
   Rute: #/ (beranda), #/penduduk, #/ekonomi, #/manusia, #/energi, #/tentang.
   Semua tampilan dirender dari data.js; tabel bisa diurutkan, indikator bisa dicari. */

import { POPULATION, PROVINCES, GDP, HDI, LIFE, POWER_MIX, HERO_STATS, INDICATORS, SOURCES, META } from './data.js';
import { lineChart, barChart, hbarChart, donutChart } from './charts.js';

const view = document.getElementById('view');

/* ---------- util ---------- */

function el(tag, cls, html) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
}

function srcLine(text) {
  return el('p', 'src-line', `<b>Sumber:</b> ${text}`);
}

/* Tabel yang bisa diurutkan: columns = [{key, label, num, render?}] */
function sortableTable(rows, columns, caption) {
  const wrap = el('div', 'table-wrap');
  const table = el('table');
  if (caption) {
    const cap = document.createElement('caption');
    cap.style.cssText = 'text-align:left;font-weight:700;color:#14273d;padding:0 0 8px';
    cap.textContent = caption;
    table.appendChild(cap);
  }
  const thead = document.createElement('thead');
  const tr = document.createElement('tr');
  let sortKey = null, sortDir = 1;
  const tbody = document.createElement('tbody');
  function renderRows(data) {
    tbody.innerHTML = '';
    for (const r of data) {
      const row = document.createElement('tr');
      for (const c of columns) {
        const td = document.createElement('td');
        if (c.num) td.className = 'num';
        td.textContent = c.render ? c.render(r) : r[c.key];
        row.appendChild(td);
      }
      tbody.appendChild(row);
    }
  }
  columns.forEach((c) => {
    const th = document.createElement('th');
    if (c.num) th.className = 'num';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = c.label;
    btn.addEventListener('click', () => {
      if (sortKey === c.key) sortDir = -sortDir;
      else { sortKey = c.key; sortDir = c.num ? -1 : 1; }
      const sorted = [...rows].sort((a, b) => {
        const av = a[c.key], bv = b[c.key];
        if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * sortDir;
        return String(av).localeCompare(String(bv), 'id') * sortDir;
      });
      th.parentElement.querySelectorAll('th').forEach((x) => x.classList.remove('sorted-asc', 'sorted-desc'));
      th.classList.add(sortDir === 1 ? 'sorted-asc' : 'sorted-desc');
      renderRows(sorted);
    });
    th.appendChild(btn);
    tr.appendChild(th);
  });
  thead.appendChild(tr);
  table.append(thead, tbody);
  wrap.appendChild(table);
  renderRows(rows);
  return wrap;
}

function heroStats() {
  const grid = el('div', 'stat-grid');
  for (const s of HERO_STATS) {
    const card = el('div', 'stat',
      `<div class="num">${s.value}</div><div class="lbl">${s.label}</div>` +
      `<div class="src">${s.sub}</div><div class="trd">${s.trend}</div>`);
    grid.appendChild(card);
  }
  return grid;
}

/* ---------- tampilan ---------- */

function homeView() {
  const frag = document.createDocumentFragment();
  const hero = el('section', 'hero',
    `<h1>Indonesia dalam <span class="sea">angka</span></h1>
     <p class="lede">Negara kepulauan terbesar di dunia: <b>281,6 juta penduduk</b> di
     <b>17.380 pulau</b>, ekonomi terbesar ke-16 dunia, dan pembangunan manusia yang
     terus naik. Semua angka di bawah ini beserta sumber dan tahunnya.</p>`);
  frag.appendChild(hero);
  frag.appendChild(heroStats());

  frag.appendChild(el('h2', null, `<span class="kicker">Penduduk</span>Penduduk terus tumbuh, perlahan`));
  frag.appendChild(el('p', 'sec-note', 'Dari 258,7 juta jiwa pada 2016 menjadi 281,6 juta pada 2024 — bertambah lebih dari 25 juta jiwa dalam satu dekade, dengan laju sekitar 1% per tahun.'));
  const popPanel = el('div', 'panel wide');
  popPanel.appendChild(lineChart(POPULATION.map((p) => ({ x: String(p.year), y: p.value })), { label: 'Jumlah penduduk Indonesia 2016–2025 (juta jiwa)', unit: ' jt', decimals: 1 }));
  popPanel.appendChild(srcLine('Badan Pusat Statistik (BPS), via GoodStats, 2016–2025.'));
  frag.appendChild(popPanel);

  const two = el('div', 'two-col');
  const gdpPanel = el('div', 'panel');
  gdpPanel.appendChild(el('h3', null, 'PDB naik, tumbuh 5%'));
  gdpPanel.appendChild(barChart(GDP.map((g) => ({ label: String(g.year), value: g.gdp })), { label: 'PDB nominal Indonesia 2020–2024 (triliun US$)', unit: ' T', decimals: 2, color: '#0e7c6b' }));
  gdpPanel.appendChild(srcLine('Bank Dunia, World Development Indicators, 2024.'));
  two.appendChild(gdpPanel);
  const provPanel = el('div', 'panel');
  provPanel.appendChild(el('h3', null, 'Tiga provinsi menampung 46% penduduk'));
  provPanel.appendChild(hbarChart(PROVINCES.slice(0, 5).map((p) => ({ label: p.name, value: p.pop })), { label: 'Lima provinsi berpenduduk terbanyak 2024 (juta jiwa)', unit: ' jt', decimals: 2 }));
  provPanel.appendChild(srcLine('BPS, 2024.'));
  two.appendChild(provPanel);
  frag.appendChild(two);

  frag.appendChild(el('h2', null, `<span class="kicker">Cari indikator</span>Semua angka, dalam satu daftar`));
  frag.appendChild(el('p', 'sec-note', 'Ketik untuk mencari — misalnya “kemiskinan”, “listrik”, atau “sekolah”. Klik nama kolom untuk mengurutkan.'));
  frag.appendChild(searchSection());
  return frag;
}

function searchSection() {
  const box = el('div');
  const row = el('div', 'search-row');
  const input = document.createElement('input');
  input.type = 'search';
  input.placeholder = 'Cari indikator… contoh: kemiskinan, listrik, sekolah';
  input.setAttribute('aria-label', 'Cari indikator');
  const count = el('span', 'result-count');
  row.append(input, count);
  box.appendChild(row);
  const groups = ['Semua', 'Penduduk', 'Ekonomi', 'Manusia', 'Energi'];
  let group = 'Semua';
  const chips = el('div', 'search-row');
  for (const g of groups) {
    const chip = el('button', 'chip', g);
    chip.type = 'button';
    chip.setAttribute('aria-pressed', g === 'Semua' ? 'true' : 'false');
    chip.addEventListener('click', () => {
      group = g;
      chips.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'));
      apply();
    });
    chips.appendChild(chip);
  }
  box.appendChild(chips);
  const holder = el('div');
  box.appendChild(holder);
  function apply() {
    const q = input.value.trim().toLowerCase();
    const rows = INDICATORS.filter((i) =>
      (group === 'Semua' || i.group === group) &&
      (!q || (i.name + ' ' + i.value + ' ' + i.source).toLowerCase().includes(q)));
    count.textContent = `${rows.length} dari ${INDICATORS.length} indikator`;
    holder.innerHTML = '';
    holder.appendChild(sortableTable(rows, [
      { key: 'name', label: 'Indikator' },
      { key: 'value', label: 'Nilai' },
      { key: 'year', label: 'Tahun', num: true },
      { key: 'source', label: 'Sumber' },
      { key: 'group', label: 'Bidang' },
    ]));
  }
  input.addEventListener('input', apply);
  apply();
  return box;
}

function pendudukView() {
  const frag = document.createDocumentFragment();
  frag.appendChild(el('h2', null, `<span class="kicker">Penduduk</span>281,6 juta jiwa, tersebar tak merata`));
  frag.appendChild(el('p', 'sec-note', 'Indonesia adalah negara berpenduduk terbesar keempat di dunia. Lebih dari separuh penduduk tinggal di Pulau Jawa, yang luasnya hanya sekitar 7% dari luas daratan.'));
  const facts = el('div', 'facts');
  for (const f of [
    { v: '281,6 jt', k: 'Penduduk 2024', s: 'BPS, pertengahan 2024' },
    { v: '55,93%', k: 'Tinggal di Pulau Jawa', s: 'BPS, 2024' },
    { v: '+25 jt', k: 'Pertambahan 2016–2024', s: 'BPS, 2016–2024' },
  ]) facts.appendChild(el('div', 'fact', `<div class="v">${f.v}</div><div class="k">${f.k}</div><div class="s">${f.s}</div>`));
  frag.appendChild(facts);
  const panel = el('div', 'panel wide');
  panel.appendChild(el('h3', null, 'Jumlah penduduk 2016–2025'));
  panel.appendChild(lineChart(POPULATION.map((p) => ({ x: String(p.year), y: p.value })), { label: 'Jumlah penduduk Indonesia 2016–2025', unit: ' jt', decimals: 1 }));
  panel.appendChild(srcLine('Badan Pusat Statistik (BPS), 2016–2025.'));
  frag.appendChild(panel);
  frag.appendChild(el('h3', null, 'Sepuluh provinsi berpenduduk terbanyak, 2024'));
  frag.appendChild(sortableTable(PROVINCES, [
    { key: 'name', label: 'Provinsi' },
    { key: 'pop', label: 'Penduduk (juta jiwa)', num: true, render: (r) => r.pop.toLocaleString('id-ID', { minimumFractionDigits: 2 }) },
    { key: 'share', label: 'Pangsa nasional (%)', num: true, render: (r) => r.share.toLocaleString('id-ID', { minimumFractionDigits: 1 }) },
  ]));
  frag.appendChild(srcLine('Badan Pusat Statistik (BPS), 2024. Jawa Barat, Jawa Timur, dan Jawa Tengah saja menampung 46,2% penduduk Indonesia.'));
  return frag;
}

function ekonomiView() {
  const frag = document.createDocumentFragment();
  frag.appendChild(el('h2', null, `<span class="kicker">Ekonomi</span>Ekonomi terbesar di Asia Tenggara`));
  frag.appendChild(el('p', 'sec-note', 'PDB Indonesia mencapai US$ 1.396 triliun pada 2024 — peringkat 16 dunia. Setelah kontraksi 2020, ekonomi tumbuh sekitar 5% per tahun.'));
  const facts = el('div', 'facts');
  for (const f of [
    { v: 'US$ 4.925', k: 'PDB per kapita 2024', s: 'Bank Dunia' },
    { v: 'US$ 4,67 T', k: 'PDB (PPP) 2024', s: 'Bank Dunia' },
    { v: '1,57%', k: 'Inflasi 2024', s: 'BPS' },
  ]) facts.appendChild(el('div', 'fact', `<div class="v">${f.v}</div><div class="k">${f.k}</div><div class="s">${f.s}</div>`));
  frag.appendChild(facts);
  const two = el('div', 'two-col');
  const gdpPanel = el('div', 'panel');
  gdpPanel.appendChild(el('h3', null, 'PDB nominal 2020–2024'));
  gdpPanel.appendChild(barChart(GDP.map((g) => ({ label: String(g.year), value: g.gdp })), { label: 'PDB nominal (triliun US$)', unit: ' T', decimals: 2 }));
  gdpPanel.appendChild(srcLine('Bank Dunia, WDI, 2024.'));
  two.appendChild(gdpPanel);
  const grPanel = el('div', 'panel');
  grPanel.appendChild(el('h3', null, 'Pertumbuhan ekonomi tahunan'));
  grPanel.appendChild(lineChart(GDP.map((g) => ({ x: String(g.year), y: g.growth })), { label: 'Pertumbuhan PDB riil (%)', unit: '%', decimals: 1, color: '#c8102e' }));
  grPanel.appendChild(srcLine('Bank Dunia, WDI, 2024.'));
  two.appendChild(grPanel);
  frag.appendChild(two);
  frag.appendChild(el('h3', null, 'Ketenagakerjaan & kesejahteraan'));
  frag.appendChild(sortableTable([
    { name: 'Tingkat pengangguran terbuka', value: 4.76, unit: '%', year: 'Feb 2025', source: 'BPS' },
    { name: 'Angkatan kerja', value: 153.05, unit: ' jt orang', year: 'Feb 2025', source: 'BPS' },
    { name: 'Pekerja informal', value: 59.4, unit: '%', year: 'Feb 2025', source: 'BPS' },
    { name: 'Tingkat kemiskinan', value: 8.47, unit: '%', year: 'Mar 2025', source: 'BPS' },
    { name: 'Kemiskinan ekstrem', value: 0.85, unit: '%', year: 'Mar 2025', source: 'BPS' },
    { name: 'Rasio gini', value: 0.375, unit: '', year: 'Mar 2025', source: 'BPS' },
  ], [
    { key: 'name', label: 'Indikator' },
    { key: 'value', label: 'Nilai', num: true, render: (r) => r.value.toLocaleString('id-ID') + r.unit },
    { key: 'year', label: 'Tahun' },
    { key: 'source', label: 'Sumber' },
  ]));
  frag.appendChild(el('div', 'callout', '<b>Catatan:</b> pengangguran 4,76% adalah yang terendah sejak 1995, dan kemiskinan 8,47% adalah yang terendah sepanjang sejarah pencatatan BPS.'));
  return frag;
}

function manusiaView() {
  const frag = document.createDocumentFragment();
  frag.appendChild(el('h2', null, `<span class="kicker">Manusia</span>Hidup lebih lama, sekolah lebih lama`));
  frag.appendChild(el('p', 'sec-note', 'Indeks Pembangunan Manusia naik dari 72,81 pada 2020 menjadi 75,02 pada 2024 — kategori tinggi. Harapan hidup naik hampir satu tahun dalam empat tahun.'));
  const facts = el('div', 'facts');
  for (const f of [
    { v: '75,02', k: 'IPM 2024', s: 'BPS — kategori tinggi' },
    { v: '74,15 th', k: 'Umur harapan hidup 2024', s: 'BPS' },
    { v: '8,85 th', k: 'Rata-rata lama sekolah 2024', s: 'BPS — setara kelas 3 SMP' },
  ]) facts.appendChild(el('div', 'fact', `<div class="v">${f.v}</div><div class="k">${f.k}</div><div class="s">${f.s}</div>`));
  frag.appendChild(facts);
  const two = el('div', 'two-col');
  const hdiPanel = el('div', 'panel');
  hdiPanel.appendChild(el('h3', null, 'Indeks Pembangunan Manusia 2020–2025'));
  hdiPanel.appendChild(lineChart(HDI.map((d) => ({ x: String(d.year), y: d.value })), { label: 'IPM Indonesia', decimals: 2, color: '#0e7c6b' }));
  hdiPanel.appendChild(srcLine('BPS, 2020–2025.'));
  two.appendChild(hdiPanel);
  const lifePanel = el('div', 'panel');
  lifePanel.appendChild(el('h3', null, 'Umur harapan hidup 2020–2025'));
  lifePanel.appendChild(lineChart(LIFE.map((d) => ({ x: String(d.year), y: d.value })), { label: 'Umur harapan hidup (tahun)', unit: ' th', decimals: 2, color: '#d9a441' }));
  lifePanel.appendChild(srcLine('BPS, 2020–2025.'));
  two.appendChild(lifePanel);
  frag.appendChild(two);
  frag.appendChild(el('h3', null, 'Pendidikan, 2024'));
  frag.appendChild(sortableTable([
    { name: 'Harapan lama sekolah', value: '13,21 tahun', note: 'Anak usia 7 tahun diproyeksikan sekolah sampai tahun ke-2 kuliah', year: 2024, source: 'BPS' },
    { name: 'Rata-rata lama sekolah', value: '8,85 tahun', note: 'Penduduk usia 25 tahun ke atas; setara kelas 3 SMP', year: 2024, source: 'BPS' },
    { name: 'IPM', value: '75,02', note: 'Naik 0,63 poin dari 74,39 pada 2023', year: 2024, source: 'BPS' },
  ], [
    { key: 'name', label: 'Indikator' },
    { key: 'value', label: 'Nilai' },
    { key: 'note', label: 'Artinya' },
    { key: 'year', label: 'Tahun', num: true },
    { key: 'source', label: 'Sumber' },
  ]));
  return frag;
}

function energiView() {
  const frag = document.createDocumentFragment();
  frag.appendChild(el('h2', null, `<span class="kicker">Energi &amp; Lingkungan</span>Listrik hampir merata, batu bara masih dominan`));
  frag.appendChild(el('p', 'sec-note', 'Akses listrik mencapai 99,9% penduduk pada 2024, tetapi 61,5% listrik masih dari batu bara. Energi terbarukan baru 18,1% dari pembangkitan listrik.'));
  const two = el('div', 'two-col');
  const donutPanel = el('div', 'panel');
  donutPanel.appendChild(el('h3', null, 'Dari mana listrik Indonesia berasal, 2024'));
  const donutWrap = el('div');
  donutWrap.style.cssText = 'display:flex;gap:16px;align-items:center;flex-wrap:wrap';
  const donutHolder = el('div');
  donutHolder.style.flex = '0 0 240px';
  donutHolder.appendChild(donutChart(POWER_MIX, { label: 'Bauran listrik Indonesia 2024', center: '372 TWh', centerSub: 'dibangkitkan 2024' }));
  donutWrap.appendChild(donutHolder);
  const legend = el('ul', 'legend');
  for (const p of POWER_MIX) {
    legend.appendChild(el('li', null, `<span class="dot" style="background:${p.color}"></span>${p.source}<b>${p.value.toLocaleString('id-ID')}%</b>`));
  }
  donutWrap.appendChild(legend);
  donutPanel.appendChild(donutWrap);
  donutPanel.appendChild(srcLine('Ember / Energy Institute, via Our World in Data, 2024.'));
  two.appendChild(donutPanel);
  const factPanel = el('div', 'panel');
  factPanel.appendChild(el('h3', null, 'Lingkungan dalam angka'));
  const facts = [
    { v: '99,9%', k: 'Akses listrik', s: 'Bank Dunia, 2024' },
    { v: '47,7%', k: 'Daratan tertutup hutan', s: 'FAO, 2023' },
    { v: '2,9 ton', k: 'Emisi CO₂ per kapita', s: 'Global Carbon Project, 2024' },
    { v: '11,0%', k: 'Energi terbarukan dari total energi', s: 'Energy Institute, 2024' },
  ];
  for (const f of facts) factPanel.appendChild(el('div', 'fact', `<div class="v">${f.v}</div><div class="k">${f.k}</div><div class="s">${f.s}</div>`));
  two.appendChild(factPanel);
  frag.appendChild(two);
  frag.appendChild(el('div', 'callout', '<b>Target pemerintah:</b> 23% energi terbarukan dalam bauran energi primer pada 2025 dan nol bersih (net-zero) pada 2060 — menurut rencana usaha penyediaan tenaga listrik (RUPTL) 2025–2034.'));
  return frag;
}

function tentangView() {
  const frag = document.createDocumentFragment();
  frag.appendChild(el('h2', null, `<span class="kicker">Sumber data</span>Dari mana angka-angka ini berasal`));
  frag.appendChild(el('p', 'sec-note', 'NusaData adalah situs independen. Setiap angka di situs ini dikutip dari publikasi resmi; tidak ada angka yang dikarang. Bila sebuah angka tidak punya sumber yang bisa diverifikasi, angka itu tidak ditampilkan.'));
  frag.appendChild(sortableTable(SOURCES, [
    { key: 'name', label: 'Sumber' },
    { key: 'what', label: 'Data yang dikutip' },
    { key: 'url', label: 'Situs' },
  ]));
  frag.appendChild(el('h3', null, 'Cara membaca situs ini'));
  frag.appendChild(el('p', null, 'Angka tahunan memakai tahun kalender yang tercantum. Angka “Feb 2025” dan “Mar 2025” adalah hasil survei pada bulan tersebut (Sakernas dan Susenas BPS). PDB memakai dolar AS nominal dari Bank Dunia; PDB PPP menyesuaikan daya beli. “Pangsa” provinsi adalah persentase terhadap total penduduk nasional. Grafik digambar dari data yang sama dengan tabel — tidak ada angka yang hanya muncul di grafik.'));
  frag.appendChild(el('h3', null, 'Tentang NusaData'));
  frag.appendChild(el('p', null, `Situs ini dibuat untuk menunjukkan bahwa statistik sebuah negara bisa dibaca siapa saja: satu halaman, angka besar yang jelas, grafik yang jujur, dan sumber di samping setiap angka. Negara yang dipilih: <b>${META.country}</b> (ibu kota ${META.capital}). Terakhir diperbarui ${META.updated}.`));
  return frag;
}

/* ---------- router ---------- */

const ROUTES = {
  '': homeView,
  penduduk: pendudukView,
  ekonomi: ekonomiView,
  manusia: manusiaView,
  energi: energiView,
  tentang: tentangView,
};

function render() {
  const hash = (location.hash || '#/').replace(/^#\/?/, '');
  const route = hash.split('/')[0];
  const fn = ROUTES[route] || homeView;
  view.innerHTML = '';
  view.appendChild(fn());
  document.querySelectorAll('[data-nav]').forEach((a) => {
    const key = a.getAttribute('data-nav');
    a.classList.toggle('active', (route === '' && key === 'home') || key === route);
  });
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
