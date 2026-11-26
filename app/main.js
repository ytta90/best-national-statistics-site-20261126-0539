// Statistik Nusantara: router hash dan interaksi. Semua halaman dirender
// ulang dari data.js; tidak ada permintaan jaringan.
//
//   #/            Beranda
//   #/ekonomi     Ekonomi (pilih tahun, ganti jenis grafik)
//   #/penduduk    Penduduk
//   #/kesehatan   Kesehatan
//   #/pendidikan  Pendidikan
//   #/daerah      Daerah (cari, urutkan tabel)
//   #/metode      Metode dan sumber
//
// window.__shotReady bernilai false saat halaman dirender dan true sesudah
// tampil, supaya skrip screenshot tahu kapan menangkap layar.

import { homeView, economyView, populationView, healthView, educationView, regionsView, methodsView, notFoundView } from './views.js';

const app = document.getElementById('app');
const navLinks = document.querySelectorAll('[data-nav]');

const state = {
  year: 2024,
  chart: 'line',
  regionQuery: '',
  regionSort: { key: 'pop', dir: -1 },
};

const ROUTES = {
  '': { view: homeView, title: 'Statistik Nusantara — Portal Statistik Nasional Indonesia' },
  '/ekonomi': { view: economyView, title: 'Ekonomi | Statistik Nusantara' },
  '/penduduk': { view: populationView, title: 'Penduduk | Statistik Nusantara' },
  '/kesehatan': { view: healthView, title: 'Kesehatan | Statistik Nusantara' },
  '/pendidikan': { view: educationView, title: 'Pendidikan | Statistik Nusantara' },
  '/daerah': { view: regionsView, title: 'Daerah | Statistik Nusantara' },
  '/metode': { view: methodsView, title: 'Metode dan Sumber | Statistik Nusantara' },
};

function route() {
  let path = location.hash.replace(/^#/, '');
  if (path === '/') path = '';
  return ROUTES[path] || null;
}

function render() {
  window.__shotReady = false;
  const found = route();
  const view = found ? found.view : notFoundView;
  document.title = found ? found.title : 'Tidak ditemukan | Statistik Nusantara';
  app.innerHTML = view(state);
  let path = location.hash.replace(/^#/, '');
  if (path === '/') path = '';
  navLinks.forEach((a) => {
    let target = a.getAttribute('href').replace(/^#/, '');
    if (target === '/') target = '';
    a.classList.toggle('active', target === path);
    if (target === path) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

document.addEventListener('click', (event) => {
  const yearBtn = event.target.closest('[data-year]');
  if (yearBtn) {
    state.year = Number(yearBtn.dataset.year);
    render();
    return;
  }
  const chartBtn = event.target.closest('[data-chart]');
  if (chartBtn) {
    state.chart = chartBtn.dataset.chart;
    render();
    return;
  }
  const sortBtn = event.target.closest('[data-sort]');
  if (sortBtn) {
    const key = sortBtn.dataset.sort;
    if (state.regionSort.key === key) state.regionSort.dir *= -1;
    else state.regionSort = { key, dir: key === 'name' || key === 'island' ? 1 : -1 };
    render();
  }
});

document.addEventListener('input', (event) => {
  if (event.target.id === 'region-search') {
    state.regionQuery = event.target.value;
    const view = regionsView(state);
    const path = location.hash.replace(/^#/, '');
    if (path === '/daerah') {
      const pos = event.target.selectionStart;
      app.innerHTML = view;
      const input = document.getElementById('region-search');
      if (input) {
        input.focus();
        input.setSelectionRange(pos, pos);
      }
    }
  }
});

window.addEventListener('hashchange', render);
render();
