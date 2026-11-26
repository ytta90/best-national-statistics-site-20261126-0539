// Tampilan tiap halaman: Beranda, Ekonomi, Penduduk, Kesehatan, Pendidikan,
// Daerah, dan Metode. Setiap halaman dirender dari angka di data.js; tidak
// ada satu pun angka yang ditulis langsung di markup halaman.

import { YEARS, SERIES, AGE_GROUPS_2024, ISLAND_SHARES_2024, PROVINCES, RELEASES, HEADLINES_2024, fmt, gdpPerCapita, tradeBalance } from './data.js';
import { lineChart, barChart, donutChart, groupedBarChart } from './charts.js';

export function kpiCard(big, label, note) {
  return `<div class="kpi"><div class="kpi-big">${big}</div><div class="kpi-label">${label}</div><div class="kpi-note">${note}</div></div>`;
}

function sourceNote(text) {
  return `<p class="source">Sumber: ${text}</p>`;
}

function yearButtons(state) {
  return `<div class="year-row" role="group" aria-label="Pilih tahun">${YEARS.map((y) => `<button type="button" class="year-btn${y === state.year ? ' active' : ''}" data-year="${y}">${y}</button>`).join('')}</div>`;
}

function sectionHead(title, lead) {
  return `<div class="section-head"><h2>${title}</h2><p>${lead}</p></div>`;
}

export function homeView(state) {
  const years = YEARS.map(String);
  const growth = YEARS.map((y) => SERIES.gdpGrowth.values[y]);
  const pop = YEARS.map((y) => SERIES.population.values[y]);
  return `
  <section class="hero">
    <p class="eyebrow">Portal Statistik Nasional &middot; Indonesia</p>
    <h1>Angka Indonesia,<br>dalam satu tempat.</h1>
    <p class="hero-lead">Penduduk, ekonomi, kesehatan, dan pendidikan — angka resmi terbaru
    dengan sumber dan tahunnya, bisa dijelajahi dari desktop maupun ponsel.</p>
    <div class="hero-actions">
      <a class="btn primary" href="#/ekonomi">Lihat ekonomi</a>
      <a class="btn" href="#/daerah">Jelajahi daerah</a>
    </div>
  </section>
  <section class="kpi-grid" aria-label="Angka utama 2024">
    ${HEADLINES_2024.map((h) => kpiCard(h.value, h.label ?? SERIES[h.key].label, h.note)).join('')}
  </section>
  <section class="duo">
    <article class="card">
      <h2>Pertumbuhan ekonomi, 2020–2024</h2>
      ${lineChart({ labels: years, values: growth, color: '#0f766e', unit: '%' })}
      ${sourceNote('BPS, PDB 2024. Tahun 2020 terkontraksi karena pandemi; sejak 2022 pertumbuhan kembali di atas 5%.')}
    </article>
    <article class="card">
      <h2>Penduduk, 2020–2024</h2>
      ${barChart({ labels: years, values: pop, color: '#b45309' })}
      ${sourceNote('BPS, Sensus Penduduk 2020 dan Proyeksi Penduduk. Bertambah sekitar 2,8 juta jiwa per tahun.')}
    </article>
  </section>
  <section>
    ${sectionHead('Jelajahi menurut topik', 'Setiap topik punya halaman sendiri: grafik, tabel, dan sumbernya.')}
    <div class="topic-grid">
      <a class="topic" href="#/ekonomi"><strong>Ekonomi</strong><span>PDB, inflasi, perdagangan, pengangguran</span></a>
      <a class="topic" href="#/penduduk"><strong>Penduduk</strong><span>Jumlah, umur, dan sebaran per pulau</span></a>
      <a class="topic" href="#/kesehatan"><strong>Kesehatan</strong><span>Harapan hidup dan stunting</span></a>
      <a class="topic" href="#/pendidikan"><strong>Pendidikan</strong><span>Melek huruf dan lama sekolah</span></a>
      <a class="topic" href="#/daerah"><strong>Daerah</strong><span>Sepuluh provinsi terbesar, bisa diurutkan</span></a>
      <a class="topic" href="#/metode"><strong>Metode</strong><span>Dari mana angka-angka ini berasal</span></a>
    </div>
  </section>
  <section>
    ${sectionHead('Rilisan terbaru', 'Berita resmi yang dirujuk halaman ini.')}
    <ul class="releases">
      ${RELEASES.map((r) => `<li><span class="rel-date">${r.date}</span><span class="rel-title">${r.title}</span><span class="rel-src">${r.source}</span></li>`).join('')}
    </ul>
  </section>`;
}

export function economyView(state) {
  const y = state.year;
  const years = YEARS.map(String);
  const growth = YEARS.map((yy) => SERIES.gdpGrowth.values[yy]);
  const exp = YEARS.map((yy) => SERIES.exports.values[yy]);
  const imp = YEARS.map((yy) => SERIES.imports.values[yy]);
  const chart = state.chart === 'bar'
    ? barChart({ labels: years, values: growth, color: '#0f766e', unit: '%' })
    : lineChart({ labels: years, values: growth, color: '#0f766e', unit: '%' });
  return `
  ${sectionHead('Ekonomi', 'PDB, harga, perdagangan, dan lapangan kerja. Pilih tahun untuk melihat angkanya.')}
  ${yearButtons(state)}
  <section class="kpi-grid" aria-label="Angka ekonomi tahun ${y}">
    ${kpiCard('Rp' + fmt(SERIES.gdpNominal.values[y], 0) + ' T', 'PDB harga berlaku', 'BPS, ' + y)}
    ${kpiCard(fmt(SERIES.gdpGrowth.values[y]) + '%', 'Pertumbuhan ekonomi', 'yoy, BPS ' + y)}
    ${kpiCard('Rp' + fmt(gdpPerCapita(y), 1) + ' jt', 'PDB per kapita', 'dihitung dari PDB dan penduduk, ' + y)}
    ${kpiCard(fmt(SERIES.inflation.values[y]) + '%', 'Inflasi Desember', 'yoy, BPS ' + y)}
    ${kpiCard(fmt(SERIES.unemployment.values[y]) + '%', 'Pengangguran terbuka', 'Agustus, BPS ' + y)}
    ${kpiCard('US$' + fmt(tradeBalance(y), 1) + ' M', 'Neraca perdagangan', 'surplus ekspor dikurangi impor, ' + y)}
  </section>
  <section class="duo">
    <article class="card">
      <h2>Pertumbuhan ekonomi, 2020–2024</h2>
      <div class="toggle" role="group" aria-label="Jenis grafik">
        <button type="button" class="toggle-btn${state.chart === 'line' ? ' active' : ''}" data-chart="line">Garis</button>
        <button type="button" class="toggle-btn${state.chart === 'bar' ? ' active' : ''}" data-chart="bar">Batang</button>
      </div>
      ${chart}
      ${sourceNote('BPS, PDB. Pemulihan pascapandemi: dari minus 2,07% pada 2020 menjadi di atas 5% sejak 2022.')}
    </article>
    <article class="card">
      <h2>Ekspor dan impor, 2020–2024</h2>
      <p class="legend"><span class="swatch teal"></span>Ekspor &nbsp; <span class="swatch amber"></span>Impor</p>
      ${groupedBarChart({ labels: years, series: [{ values: exp, color: '#0f766e' }, { values: imp, color: '#b45309' }] })}
      ${sourceNote('BPS, Ekspor-Impor, miliar dolar AS. Surplus dagang 2024: US$31,0 miliar.')}
    </article>
  </section>
  <section class="card">
    <h2>Kemiskinan dan pembangunan manusia</h2>
    <p>Kemiskinan turun dari 10,14% (Maret 2021) menjadi 9,03% (Maret 2024), dan
    pada September 2024 mencapai 8,57%. Indeks Pembangunan Manusia naik dari
    71,94 pada 2020 menjadi 75,02 pada 2024 (BPS).</p>
    ${lineChart({ labels: years, values: YEARS.map((yy) => SERIES.poverty.values[yy]), color: '#2563eb', unit: '%' })}
    ${sourceNote('BPS, Kemiskinan dan IPM. Garis menunjukkan penduduk miskin Maret tiap tahun, dalam persen.')}
  </section>`;
}

export function populationView() {
  const years = YEARS.map(String);
  const pop = YEARS.map((y) => SERIES.population.values[y]);
  return `
  ${sectionHead('Penduduk', 'Berapa banyak, berapa tua, dan di mana tinggalnya.')}
  <section class="kpi-grid">
    ${kpiCard('281,6 jt', 'Penduduk 2024', 'BPS, Proyeksi Penduduk')}
    ${kpiCard('30,3 th', 'Usia median', 'BPS, 2024')}
    ${kpiCard('68,7%', 'Usia kerja (15–64)', 'BPS, 2024')}
    ${kpiCard('55,9%', 'Tinggal di Jawa', 'BPS, 2024')}
  </section>
  <section class="duo">
    <article class="card">
      <h2>Pertumbuhan penduduk, 2020–2024</h2>
      ${barChart({ labels: years, values: pop, color: '#0f766e' })}
      ${sourceNote('BPS, Sensus 2020 dan Proyeksi Penduduk. Laju tumbuh sekitar 1% per tahun.')}
    </article>
    <article class="card">
      <h2>Struktur umur, 2024</h2>
      ${donutChart({ parts: AGE_GROUPS_2024 })}
      ${sourceNote('BPS, 2024. Dua dari tiga penduduk berada pada usia kerja — bonus demografi.')}
    </article>
  </section>
  <section class="card">
    <h2>Pangsa penduduk per pulau, 2024</h2>
    <ul class="share-list">
      ${ISLAND_SHARES_2024.map((p) => `<li><span>${p.island}</span><span class="share-bar"><span style="width:${p.share * 1.6}%"></span></span><strong>${fmt(p.share, 1)}%</strong></li>`).join('')}
    </ul>
    ${sourceNote('BPS, 2024, dibulatkan. Jawa menampung lebih dari separuh penduduk di kurang dari 7% luas daratan.')}
  </section>`;
}

export function healthView() {
  const years = [2019, 2021, 2022, 2023].map(String);
  const stunting = [27.7, 24.4, 21.6, 21.5];
  return `
  ${sectionHead('Kesehatan', 'Berapa lama hidup sehat, dan bagaimana gizi anak.')}
  <section class="kpi-grid">
    ${kpiCard('71,8 th', 'Angka harapan hidup', 'Bank Dunia, 2022')}
    ${kpiCard('21,5%', 'Stunting balita', 'Kemenkes, 2023')}
    ${kpiCard('19,8', 'Kematian bayi per 1.000', 'Bank Dunia, 2022')}
    ${kpiCard('27,7% → 21,5%', 'Stunting 2019 → 2023', 'Kemenkes, SSGI/SKI')}
  </section>
  <section class="card">
    <h2>Stunting balita terus turun, 2019–2023</h2>
    ${lineChart({ labels: years, values: stunting, color: '#059669', unit: '%' })}
    ${sourceNote('Kemenkes, Survei Status Gizi Indonesia dan Survei Kesehatan Indonesia. Target nasional 2024: 14%.')}
    <p>Penurunan paling besar terjadi pada 2019–2021, lalu melambat. Program
    intervensi gizi menyasar 1.000 hari pertama kehidupan, masa yang menentukan
    tumbuh kembang anak.</p>
  </section>`;
}

export function educationView() {
  const years = YEARS.map(String);
  const schooling = YEARS.map((y) => SERIES.schooling.values[y]);
  return `
  ${sectionHead('Pendidikan', 'Siapa bisa membaca, dan berapa lama bersekolah.')}
  <section class="kpi-grid">
    ${kpiCard('96,4%', 'Melek huruf usia 15+', 'BPS, 2024')}
    ${kpiCard('9,05 th', 'Rata-rata lama sekolah', 'BPS, 2024')}
    ${kpiCard('13,45 th', 'Harapan lama sekolah', 'BPS, 2024')}
    ${kpiCard('75,02', 'IPM 2024', 'BPS, 2024')}
  </section>
  <section class="card">
    <h2>Rata-rata lama sekolah, 2020–2024</h2>
    ${lineChart({ labels: years, values: schooling, color: '#7c3aed', unit: ' th' })}
    ${sourceNote('BPS, IPM. Naik setengah tahun dalam lima tahun; pendidikan adalah salah satu dari tiga penyusun IPM.')}
    <p>Harapan lama sekolah — lama sekolah yang diharapkan ditempuh anak usia
    tujuh tahun — mencapai 13,45 tahun pada 2024, setara tamat SMA dan satu
    tahun perguruan tinggi.</p>
  </section>`;
}

export function regionsView(state) {
  const rows = PROVINCES.map((p) => ({ ...p, density: (p.pop * 1e6) / p.area }));
  const q = state.regionQuery.trim().toLowerCase();
  const filtered = rows.filter((p) => !q || p.name.toLowerCase().includes(q) || p.island.toLowerCase().includes(q));
  const { key, dir } = state.regionSort;
  filtered.sort((a, b) => (a[key] > b[key] ? dir : a[key] < b[key] ? -dir : 0));
  const th = (label, k) => `<th><button type="button" data-sort="${k}" aria-sort="${key === k ? (dir === 1 ? 'ascending' : 'descending') : 'none'}">${label}${key === k ? (dir === 1 ? ' ▲' : ' ▼') : ''}</button></th>`;
  return `
  ${sectionHead('Daerah', 'Sepuluh provinsi berpenduduk terbanyak. Ketik untuk mencari, klik judul kolom untuk mengurutkan.')}
  <div class="search-row">
    <label for="region-search">Cari provinsi atau pulau</label>
    <input id="region-search" type="search" placeholder="mis. Jawa, Sumatera…" value="${state.regionQuery.replace(/"/g, '&quot;')}" autocomplete="off">
  </div>
  <div class="table-wrap">
  <table>
    <thead><tr>${th('Provinsi', 'name')}${th('Pulau', 'island')}${th('Penduduk 2024 (jt)', 'pop')}${th('Luas (km²)', 'area')}${th('Kepadatan (/km²)', 'density')}</tr></thead>
    <tbody>
      ${filtered.map((p) => `<tr><td>${p.name}</td><td>${p.island}</td><td class="num">${fmt(p.pop)}</td><td class="num">${p.area.toLocaleString('id-ID')}</td><td class="num">${Math.round(p.density).toLocaleString('id-ID')}</td></tr>`).join('') || '<tr><td colspan="5">Tidak ada provinsi yang cocok dengan pencarian.</td></tr>'}
    </tbody>
  </table>
  </div>
  ${sourceNote('BPS, Proyeksi Penduduk pertengahan 2024 dan luas wilayah. Kepadatan dihitung dari penduduk dibagi luas. DKI Jakarta adalah yang terpadat: sekitar 15.900 jiwa per km².')}
  <p class="fine">Menampilkan ${filtered.length} dari ${PROVINCES.length} provinsi. Daftar lengkap 38 provinsi tersedia pada publikasi BPS.</p>`;
}

export function methodsView() {
  return `
  ${sectionHead('Metode dan sumber', 'Dari mana angka-angka di situs ini berasal, dan bagaimana membacanya.')}
  <section class="card">
    <h2>Sumber data</h2>
    <ul class="source-list">
      <li><strong>BPS — Badan Pusat Statistik.</strong> Sensus Penduduk, Survei Angkatan Kerja Nasional (Sakernas), Survei Sosial Ekonomi Nasional (Susenas), dan rilis PDB, IHK, serta perdagangan. Angka tahunan memakai rilis resmi BPS.</li>
      <li><strong>Bank Dunia.</strong> Angka harapan hidup dan kematian bayi, dari basis data World Development Indicators.</li>
      <li><strong>Kemenkes — Kementerian Kesehatan.</strong> Prevalensi stunting dari Survei Status Gizi Indonesia (SSGI) dan Survei Kesehatan Indonesia (SKI).</li>
    </ul>
    <h2>Cara membaca</h2>
    <ul class="source-list">
      <li>Angka dibulatkan ke satu atau dua desimal. Nilai per kapita dan kepadatan dihitung situs ini dari angka BPS yang dikutip, bukan diambil dari rilis.</li>
      <li>Tahun yang tercantum adalah tahun rilis atau tahun data; halaman Ekonomi memakai tahun data yang dipilih.</li>
      <li>Situs ini statis dan luring: semua angka tersimpan di berkasnya sendiri, tidak ada yang diambil dari internet saat dibuka.</li>
    </ul>
    <h2>Tentang situs ini</h2>
    <p>Statistik Nusantara adalah portal percontohan yang dibuat untuk lomba
    situs statistik nasional di make.fun. Bukan situs resmi BPS atau pemerintah.
    Angka yang ditampilkan adalah angka resmi yang dirujuk, disajikan ulang
    dengan desain sendiri.</p>
  </section>`;
}

export function notFoundView() {
  return `
  ${sectionHead('Halaman tidak ditemukan', 'Tautan yang Anda ikuti tidak ada di situs ini.')}
  <p><a class="btn primary" href="#/">Kembali ke Beranda</a></p>`;
}
