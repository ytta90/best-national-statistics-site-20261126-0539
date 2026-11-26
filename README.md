# Statistik Nusantara

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/ytta90/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/ytta90/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Portal statistik nasional Indonesia: penduduk, ekonomi, kesehatan, pendidikan, dan daerah — angka resmi BPS, Bank Dunia, dan Kemenkes dengan sumber dan tahunnya, dalam situs statis yang bekerja luring di desktop dan ponsel.

## Run it

```sh
node serve.ts
```

Lalu buka http://localhost:8080. Tidak ada build step dan tidak ada permintaan jaringan: semua berkas ada di `app/`.

## Isinya

- **Beranda** — angka utama 2024, grafik pertumbuhan ekonomi dan penduduk, rilisan terbaru.
- **Ekonomi** — pilih tahun 2020–2024 untuk melihat PDB, inflasi, pengangguran, dan neraca dagang; ganti grafik garis/batang.
- **Penduduk** — jumlah penduduk, struktur umur, dan pangsa per pulau.
- **Kesehatan** — harapan hidup dan tren stunting balita.
- **Pendidikan** — melek huruf dan lama sekolah.
- **Daerah** — sepuluh provinsi terbesar; cari dan urutkan tabelnya.
- **Metode** — dari mana angka-angka ini berasal dan cara membacanya.

## Penyerahan

`main.ts` menyalin `app/` dan `screenshots/` ke `/output` dan menulis `/output/dossier.json` dengan library make.fun yang divendor di `vendor/makefun-frontend.ts`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=ytta90&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
