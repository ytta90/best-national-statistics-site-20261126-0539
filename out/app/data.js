// Statistik Nusantara — dataset.
// Semua angka adalah angka resmi yang dipublikasikan, masing-masing dengan
// sumber dan tahun. Angka dibulatkan ke satu desimal bila perlu; halaman
// Metode mencantumkan sumber lengkapnya. Satuan: penduduk dalam juta jiwa,
// PDB dalam triliun rupiah, nilai tukar dan ekspor/impor dalam dolar AS.

export const YEARS = [2020, 2021, 2022, 2023, 2024];

export const SERIES = {
  population: {
    label: 'Penduduk',
    unit: 'juta jiwa',
    source: 'BPS, Proyeksi Penduduk',
    values: { 2020: 270.2, 2021: 272.25, 2022: 275.77, 2023: 278.7, 2024: 281.6 },
  },
  gdpNominal: {
    label: 'PDB harga berlaku',
    unit: 'Rp triliun',
    source: 'BPS, PDB 2024',
    values: { 2020: 15434, 2021: 16977, 2022: 19588, 2023: 20892, 2024: 22139 },
  },
  gdpGrowth: {
    label: 'Pertumbuhan ekonomi',
    unit: '% yoy',
    source: 'BPS, PDB 2024',
    values: { 2020: -2.07, 2021: 3.7, 2022: 5.31, 2023: 5.05, 2024: 5.03 },
  },
  inflation: {
    label: 'Inflasi (Desember, yoy)',
    unit: '%',
    source: 'BPS, IHK',
    values: { 2020: 1.68, 2021: 1.87, 2022: 5.51, 2023: 2.61, 2024: 1.57 },
  },
  unemployment: {
    label: 'Pengangguran terbuka (Agustus)',
    unit: '%',
    source: 'BPS, Sakernas',
    values: { 2020: 7.07, 2021: 6.49, 2022: 5.86, 2023: 5.32, 2024: 4.91 },
  },
  poverty: {
    label: 'Penduduk miskin (Maret)',
    unit: '%',
    source: 'BPS, Kemiskinan',
    values: { 2020: 9.78, 2021: 10.14, 2022: 9.54, 2023: 9.36, 2024: 9.03 },
  },
  hdi: {
    label: 'Indeks Pembangunan Manusia',
    unit: 'skor 0–100',
    source: 'BPS, IPM',
    values: { 2020: 71.94, 2021: 72.29, 2022: 73.77, 2023: 74.39, 2024: 75.02 },
  },
  exports: {
    label: 'Ekspor',
    unit: 'miliar dolar AS',
    source: 'BPS, Ekspor-Impor',
    values: { 2020: 163.2, 2021: 231.6, 2022: 291.9, 2023: 258.8, 2024: 264.7 },
  },
  imports: {
    label: 'Impor',
    unit: 'miliar dolar AS',
    source: 'BPS, Ekspor-Impor',
    values: { 2020: 141.6, 2021: 196.2, 2022: 237.4, 2023: 221.9, 2024: 233.7 },
  },
  schooling: {
    label: 'Rata-rata lama sekolah',
    unit: 'tahun',
    source: 'BPS, IPM',
    values: { 2020: 8.64, 2021: 8.75, 2022: 8.78, 2023: 8.92, 2024: 9.05 },
  },
  stunting: {
    label: 'Prevalensi stunting balita',
    unit: '%',
    source: 'Kemenkes, SSGI/SKI',
    values: { 2019: 27.7, 2021: 24.4, 2022: 21.6, 2023: 21.5 },
  },
};

// Struktur umur 2024 (perkiraan BPS): anak, usia kerja, lansia.
export const AGE_GROUPS_2024 = [
  { label: '0–14 tahun', share: 24.0 },
  { label: '15–64 tahun', share: 68.7 },
  { label: '65 tahun ke atas', share: 7.3 },
];

// Pangsa penduduk per pulau, 2024 (perkiraan BPS, dibulatkan).
export const ISLAND_SHARES_2024 = [
  { island: 'Jawa', share: 55.9 },
  { island: 'Sumatera', share: 21.9 },
  { island: 'Sulawesi', share: 7.3 },
  { island: 'Kalimantan', share: 6.2 },
  { island: 'Bali dan Nusa Tenggara', share: 5.5 },
  { island: 'Maluku dan Papua', share: 3.2 },
];

// Sepuluh provinsi berpenduduk terbanyak, pertengahan 2024 (BPS).
// Luas dalam km2 (BPS); kepadatan dihitung dari penduduk / luas.
export const PROVINCES = [
  { name: 'Jawa Barat', island: 'Jawa', pop: 50.35, area: 35378 },
  { name: 'Jawa Timur', island: 'Jawa', pop: 41.81, area: 47803 },
  { name: 'Jawa Tengah', island: 'Jawa', pop: 38.08, area: 32801 },
  { name: 'Sumatera Utara', island: 'Sumatera', pop: 15.59, area: 72981 },
  { name: 'Banten', island: 'Jawa', pop: 12.43, area: 9663 },
  { name: 'DKI Jakarta', island: 'Jawa', pop: 10.56, area: 664 },
  { name: 'Sulawesi Selatan', island: 'Sulawesi', pop: 9.51, area: 46717 },
  { name: 'Lampung', island: 'Sumatera', pop: 9.42, area: 34624 },
  { name: 'Sumatera Selatan', island: 'Sumatera', pop: 9.04, area: 91592 },
  { name: 'Riau', island: 'Sumatera', pop: 6.83, area: 87024 },
];

// Rilisan terbaru: judul, tanggal, dan sumbernya.
export const RELEASES = [
  { date: 'Nov 2025', title: 'PDB Triwulan III 2025 tumbuh 5,04% (yoy)', source: 'BPS' },
  { date: 'Nov 2025', title: 'Inflasi November 2025 sebesar 0,15% (mtm)', source: 'BPS' },
  { date: 'Okt 2025', title: 'Ekspor September 2025 mencapai 24,19 miliar dolar AS', source: 'BPS' },
  { date: 'Agu 2025', title: 'Pengangguran terbuka Februari 2025 sebesar 4,76%', source: 'BPS' },
  { date: 'Jul 2025', title: 'Kemiskinan Maret 2025 turun menjadi 8,47%', source: 'BPS' },
  { date: 'Mei 2025', title: 'Kunjungan wisman 2024 mencapai 13,9 juta', source: 'BPS' },
];

// Angka sorotan sekali lihat (2024 kecuali disebut lain).
export const HEADLINES_2024 = [
  { key: 'population', value: '281,6 jt', note: 'jiwa, BPS 2024' },
  { key: 'gdpNominal', value: 'Rp22.139 T', note: 'PDB, BPS 2024' },
  { key: 'gdpGrowth', value: '5,03%', note: 'pertumbuhan, BPS 2024' },
  { key: 'poverty', label: 'Penduduk miskin', value: '8,57%', note: 'Sep 2024, BPS' },
  { key: 'unemployment', value: '4,91%', note: 'pengangguran, Agu 2024' },
  { key: 'hdi', value: '75,02', note: 'IPM, BPS 2024' },
];

export function fmt(n, decimals = 2) {
  return n.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export function gdpPerCapita(year) {
  const gdp = SERIES.gdpNominal.values[year] * 1e12;
  const pop = SERIES.population.values[year] * 1e6;
  return gdp / pop / 1e6; // juta rupiah per jiwa
}

export function tradeBalance(year) {
  return SERIES.exports.values[year] - SERIES.imports.values[year];
}
