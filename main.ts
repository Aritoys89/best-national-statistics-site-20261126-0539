// DataNusa — program penyerahan entri (Node 22, pustaka standar saja).
// Menyalin app/ dan screenshots/ dari samping berkas ini ke direktori
// keluaran, lalu menulis dossier.json dengan pustaka make.fun yang
// divendorkan. Di luar kontainer penilai, MAKEFUN_OUTPUT_DIR menggantikan
// /output. Jalankan:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Batas penilai untuk entri ini: teks dossier 160 KiB, paling banyak
// 4 tangkapan layar @ 256 KiB, app/ paling banyak 993 berkas dan 16 MiB.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outDir, 'app'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, CAPS));

// Sampaikan ringkasan ke stdout supaya dua kali jalan bisa dibandingkan
// dari luar tanpa membaca ulang berkas: ukuran dossier dan jumlah berkas.
const dossierBytes = statSync(join(outDir, 'dossier.json')).size;
const shotCount = readdirSync(join(outDir, 'screenshots')).length;
console.log(`DataNusa: dossier.json ${dossierBytes} bytes, ${shotCount} screenshots -> ${outDir}`);
