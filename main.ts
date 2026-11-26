// Statistik Nusantara — penyerahan entry (Node 22, standard library only).
// Situsnya adalah berkas statis di app/ (index.html, CSS, modul ES, tanpa
// build step) dan tidak mengambil apa pun dari jaringan. Program ini menyalin
// app/ dan screenshots/ dari samping berkas ini ke /output lalu menulis
// /output/dossier.json, ringkasan yang dibaca juri (screenshot, beban muat
// pertama, dan sumber situs), memakai library make.fun yang divendor.
// vendor/makefun-frontend.ts dibiarkan apa adanya: scorer mengharuskan
// dossier.json sama persis byte demi byte dengan yang ditulis copy miliknya.
//
// Di luar container grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// Batas scorer (reference/gate.json): hanya text_max_bytes yang membentuk
// byte dossier; sisanya menolak entry yang akan ditolak scorer (lebih dari
// 4 screenshot atau satu di atas 256 KiB; lebih dari 993 berkas dan direktori
// di app/ atau 16 MiB berkas app/: app/ dihitung bersama batas 1000 entri
// /output, screenshots/ dan dossier.json-nya).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
