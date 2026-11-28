/* NusaData — entrypoint.
   Menyalin app/ dan screenshots/ dari repo ke direktori output, lalu menulis
   /output/dossier.json dengan buildDossier dari vendor/makefun-frontend.ts.
   Dijalankan dua kali oleh grader; kedua run harus menulis byte yang sama.
   Di luar grader, MAKEFUN_OUTPUT_DIR menggantikan /output. */

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const REPO_ROOT = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const APP_DIR = join(REPO_ROOT, 'app');
const SHOTS_DIR = join(REPO_ROOT, 'screenshots');

if (!existsSync(APP_DIR)) throw new Error('app/ tidak ditemukan di repo');
if (!existsSync(SHOTS_DIR)) throw new Error('screenshots/ tidak ditemukan di repo');

mkdirSync(OUT_DIR, { recursive: true });
cpSync(APP_DIR, join(OUT_DIR, 'app'), { recursive: true, dereference: false });
cpSync(SHOTS_DIR, join(OUT_DIR, 'screenshots'), { recursive: true, dereference: false });

const dossier = buildDossier(OUT_DIR, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
});
if (dossier.length > 1572864) {
  throw new Error(`dossier.json ${dossier.length} byte melebihi batas 1,5 MiB`);
}
writeFileSync(join(OUT_DIR, 'dossier.json'), dossier);
console.log(`dossier.json ditulis (${dossier.length} byte) ke ${OUT_DIR}`);
