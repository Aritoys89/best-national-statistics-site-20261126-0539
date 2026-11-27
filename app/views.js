// DataNusa — tampilan tiap bagian situs.
// Satu fungsi per bagian; semuanya mengembalikan HTML dan memasang
// kontrolnya sendiri setelah dirender (lihat wire* di bawah).

import {
  KPI, META, POPULATION_SERIES, AGE_STRUCTURE, POVERTY_SERIES, POPULATION_FACTS,
  ECONOMY_YEARS, SECTORS, MONEY_FACTS, INFLATION_SERIES, UNEMPLOYMENT_SERIES,
  EMPLOYMENT_FACTS, EMPLOYMENT_SECTORS, TRADE_SERIES, TOP_EXPORTS, TOP_PARTNERS,
  COMMODITY_FACTS, PROVINCES, REGION_SHARES,
} from './data.js';
import { lineChart, barChart, groupedBarChart, hbarChart, donutChart, fmtId, PALETTE } from './charts.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const NAV = [
  ['overview', 'Ringkasan'],
  ['population', 'Penduduk'],
  ['economy', 'Ekonomi'],
  ['prices', 'Harga & Inflasi'],
  ['employment', 'Tenaga Kerja'],
  ['trade', 'Perdagangan'],
  ['regions', 'Daerah'],
];

const sourceNote = (text) => `<p class="source">Sumber: ${esc(text)}</p>`;
const card = (label, value, sub, source) => `<article class="kpi" data-search="${esc((label + ' ' + value + ' ' + sub).toLowerCase())}"><p class="kpi-label">${esc(label)}</p><p class="kpi-value">${esc(value)}</p><p class="kpi-sub">${esc(sub)}</p><p class="kpi-src">${esc(source)}</p></article>`;
const factRow = (f) => `<div class="fact"><span>${esc(f.label)}</span><strong>${esc(f.value)}</strong><em>${esc(f.source)}</em></div>`;

// ---------- Ringkasan ----------
export function viewOverview() {
  const growth = lineChart({
    points: Object.entries(ECONOMY_YEARS).map(([y, d]) => ({ label: y, value: d.growth })),
    unit: '%', color: PALETTE.teal, decimals: 2,
  });
  const cpi = lineChart({
    points: INFLATION_SERIES.map((d) => ({ label: String(d.year), value: d.value })),
    unit: '%', color: PALETTE.red, decimals: 2,
  });
  return `
  <section class="hero">
    <p class="eyebrow">Statistik Indonesia · ${esc(META.updated)}</p>
    <h1>Indonesia dalam angka</h1>
    <p class="lede">Penduduk, ekonomi, harga, tenaga kerja, perdagangan, dan daerah — diringkas dari
    publikasi resmi BPS, Bank Indonesia, dan Bank Dunia. Setiap angka mencantumkan sumber dan tahunnya.</p>
    <div class="search-row">
      <label for="q">Cari indikator</label>
      <input id="q" type="search" placeholder="mis. inflasi, ekspor, kemiskinan…" autocomplete="off">
    </div>
  </section>
  <section class="kpi-grid" id="kpiGrid">${KPI.map((k) => card(k.label, k.value, k.sub, k.source)).join('')}</section>
  <p class="hint" id="searchHint"></p>
  <section class="two-col">
    <article class="panel"><h2>Pertumbuhan ekonomi, % per tahun</h2>${growth}${sourceNote('BPS, 2020–2024. 2020 minus karena pandemi.')}</article>
    <article class="panel"><h2>Inflasi, % yoy Desember</h2>${cpi}${sourceNote('BPS, 2020–2024. Inflasi 2024 (1,57%) terendah dalam lima tahun.')}</article>
  </section>
  <section class="panel">
    <h2>Sorotan 2024</h2>
    <ul class="highlights">
      <li><strong>281,6 juta jiwa</strong> — Indonesia tetap negara berpenduduk terbesar keempat di dunia (BPS, 2024).</li>
      <li><strong>PDB US$ 1,40 triliun</strong> dengan pertumbuhan 5,03% — ekonomi terbesar di Asia Tenggara (Bank Dunia; BPS, 2024).</li>
      <li><strong>Kemiskinan 8,57%</strong> — terendah sepanjang sejarah pencatatan BPS (Sep 2024).</li>
      <li><strong>Pengangguran 4,91%</strong> — terendah sejak sebelum pandemi (BPS, Agu 2024).</li>
      <li><strong>Surplus dagang US$ 31,04 miliar</strong> — ekspor US$ 264,7 miliar (BPS, 2024).</li>
    </ul>
  </section>`;
}

export function wireOverview() {
  const q = document.getElementById('q');
  const hint = document.getElementById('searchHint');
  if (!q) return;
  q.addEventListener('input', () => {
    const term = q.value.trim().toLowerCase();
    let shown = 0;
    document.querySelectorAll('#kpiGrid .kpi').forEach((el) => {
      const hit = !term || el.dataset.search.includes(term);
      el.style.display = hit ? '' : 'none';
      if (hit) shown += 1;
    });
    hint.textContent = term ? (shown ? `${shown} indikator cocok dengan “${q.value.trim()}”.` : `Tidak ada indikator yang cocok dengan “${q.value.trim()}”.`) : '';
  });
}

// ---------- Penduduk ----------
export function viewPopulation(mode = 'share') {
  const pop = lineChart({
    points: POPULATION_SERIES.map((d) => ({ label: String(d.year), value: d.value })),
    color: PALETTE.navy, decimals: 1,
  });
  const parts = AGE_STRUCTURE.map((a, i) => ({ ...a, value: a.share, color: [PALETTE.navy, PALETTE.teal, PALETTE.amber][i] }));
  const donut = donutChart({ parts });
  const poor = lineChart({
    points: POVERTY_SERIES.map((d) => ({ label: String(d.year), value: d.value })),
    unit: '%', color: PALETTE.red, decimals: 2,
  });
  const counts = AGE_STRUCTURE.map((a) => `${a.label}: ~${fmtId((281.6 * a.share) / 100, 1)} jt`).join(' · ');
  return `
  <section class="page-head"><h1>Penduduk</h1>
  <p class="lede">Indonesia berpenduduk 281,6 juta jiwa pada 2024 — terbanyak keempat di dunia — dan
  berada di tengah bonus demografi: sekitar 68% penduduk berusia produktif.</p></section>
  <section class="two-col">
    <article class="panel"><h2>Jumlah penduduk, juta jiwa</h2>${pop}${sourceNote('BPS. 2020 hasil Sensus Penduduk; 2021–2024 proyeksi (ditandai ~ di tabel).')}</article>
    <article class="panel"><h2>Struktur umur, 2024</h2>
      <div class="toggle" role="group" aria-label="Tampilan struktur umur">
        <button type="button" data-age="share" class="${mode === 'share' ? 'on' : ''}">Persen</button>
        <button type="button" data-age="count" class="${mode === 'count' ? 'on' : ''}">Jumlah jiwa</button>
      </div>
      ${mode === 'share' ? donut : `<p class="big-lines">${esc(counts)}</p>`}
      ${sourceNote('BPS, 2024. Persen dibulatkan; jumlah jiwa dihitung dari 281,6 juta.')}
    </article>
  </section>
  <section class="two-col">
    <article class="panel"><h2>Kemiskinan, % penduduk</h2>${poor}${sourceNote('BPS, September tiap tahun, 2020–2024.')}</article>
    <article class="panel"><h2>Fakta penduduk</h2><div class="facts">${POPULATION_FACTS.map(factRow).join('')}</div></article>
  </section>`;
}

export function wirePopulation() {
  document.querySelectorAll('[data-age]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.age;
      document.getElementById('view').innerHTML = viewPopulation(mode);
      wirePopulation();
    });
  });
}

// ---------- Ekonomi ----------
export function viewEconomy(year = 2024) {
  const d = ECONOMY_YEARS[year];
  const years = Object.keys(ECONOMY_YEARS).map(Number);
  const growth = barChart({
    points: years.map((y) => ({ label: String(y), value: ECONOMY_YEARS[y].growth })),
    unit: '%', color: PALETTE.teal, decimals: 2,
  });
  const sectors = hbarChart({ rows: SECTORS.map((s) => ({ label: s.label, value: s.share, color: PALETTE.navy })), decimals: 1 });
  const opts = years.map((y) => `<option value="${y}" ${y === year ? 'selected' : ''}>${y}</option>`).join('');
  return `
  <section class="page-head"><h1>Ekonomi</h1>
  <p class="lede">PDB nominal 2024 mencapai Rp 22.139 triliun (BPS) atau sekitar US$ 1,40 triliun
  (Bank Dunia). Pilih tahun untuk melihat angka tahun itu.</p></section>
  <section class="panel">
    <div class="year-row"><label for="yearSel">Tahun</label>
      <select id="yearSel">${opts}</select>
      <span class="year-note">Angka tahun ${year} di bawah ini.</span></div>
    <div class="kpi-grid small">
      ${card('Pertumbuhan PDB', `${fmtId(d.growth, 2)}%`, `tahun ${year} (yoy)`, 'BPS')}
      ${card('PDB nominal', `Rp ${fmtId(d.gdpRp, 0)} T`, `tahun ${year}`, 'BPS')}
      ${card('PDB per kapita', `~US$ ${fmtId(d.gdpCapitaUsd, 0)}`, `tahun ${year}`, 'Bank Dunia')}
      ${card('Inflasi', `${fmtId(d.inflation, 2)}%`, `Des ${year} (yoy)`, 'BPS')}
    </div>
  </section>
  <section class="two-col">
    <article class="panel"><h2>Pertumbuhan PDB, % per tahun</h2>${growth}${sourceNote('BPS, 2020–2024.')}</article>
    <article class="panel"><h2>Lima sektor terbesar, % PDB 2024</h2>${sectors}${sourceNote('BPS, 2024. Pangsa dibulatkan.')}</article>
  </section>
  <section class="panel"><h2>Uang dan moneter</h2><div class="facts">${MONEY_FACTS.map(factRow).join('')}</div></section>`;
}

export function wireEconomy() {
  const sel = document.getElementById('yearSel');
  if (!sel) return;
  sel.addEventListener('change', () => {
    const year = Number(sel.value);
    document.getElementById('view').innerHTML = viewEconomy(year);
    wireEconomy();
  });
}

// ---------- Harga & Inflasi ----------
export function viewPrices() {
  const cpi = barChart({
    points: INFLATION_SERIES.map((d) => ({ label: String(d.year), value: d.value })),
    unit: '%', color: PALETTE.red, decimals: 2,
  });
  const rows = INFLATION_SERIES.map((d) => `<tr><td>${d.year}</td><td>${fmtId(d.value, 2)}%</td><td>${d.value <= 2 ? 'Rendah' : d.value <= 3 ? 'Dalam sasaran' : 'Di atas sasaran'}</td></tr>`).join('');
  return `
  <section class="page-head"><h1>Harga &amp; Inflasi</h1>
  <p class="lede">Inflasi Indonesia 2024 tercatat 1,57% (yoy, Desember) — terendah dalam lima tahun
  dan di bawah sasaran Bank Indonesia 2,5% ±1%.</p></section>
  <section class="two-col">
    <article class="panel"><h2>Inflasi tahunan, % yoy Desember</h2>${cpi}${sourceNote('BPS, 2020–2024.')}</article>
    <article class="panel"><h2>Tabel inflasi</h2>
      <table class="data"><thead><tr><th>Tahun</th><th>Inflasi</th><th>Penilaian</th></tr></thead><tbody>${rows}</tbody></table>
      ${sourceNote('BPS. Sasaran inflasi Bank Indonesia 2024: 2,5% ±1%.')}
      <h3>Apa artinya?</h3>
      <p>Inflasi 1,57% berarti harga barang dan jasa secara umum naik 1,57% dibanding Desember
      2023. Lonjakan 2022 (5,51%) terjadi saat harga energi dan pangan dunia naik tajam;
      sejak itu inflasi kembali ke kisaran sasaran.</p>
    </article>
  </section>`;
}

// ---------- Tenaga Kerja ----------
export function viewEmployment() {
  const tpt = lineChart({
    points: UNEMPLOYMENT_SERIES.map((d) => ({ label: String(d.year), value: d.value })),
    unit: '%', color: PALETTE.red, decimals: 2,
  });
  const sectors = hbarChart({ rows: EMPLOYMENT_SECTORS.map((s) => ({ label: s.label, value: s.share, color: PALETTE.teal })), decimals: 0 });
  return `
  <section class="page-head"><h1>Tenaga Kerja</h1>
  <p class="lede">Angkatan kerja Indonesia sekitar 152,1 juta orang pada Agustus 2024, dengan tingkat
  pengangguran terbuka 4,91% — terendah sejak sebelum pandemi.</p></section>
  <section class="two-col">
    <article class="panel"><h2>Pengangguran terbuka, % (Agustus)</h2>${tpt}${sourceNote('BPS, Agustus 2020–2024.')}</article>
    <article class="panel"><h2>Di mana orang bekerja, % pekerja 2024</h2>${sectors}${sourceNote('BPS, Agu 2024. Pangsa dibulatkan; “jasa lainnya” mencakup seluruh sektor jasa di luar perdagangan.')}</article>
  </section>
  <section class="panel"><h2>Angka kunci</h2><div class="facts">${EMPLOYMENT_FACTS.map(factRow).join('')}</div>
  <p>Mayoritas pekerja Indonesia masih bekerja di sektor informal (~59%). Pengangguran usia muda
  (~16%) jauh di atas rata-rata nasional — tantangan utama pasar kerja Indonesia.</p></section>`;
}

// ---------- Perdagangan ----------
export function viewTrade() {
  const bars = groupedBarChart({
    points: TRADE_SERIES.map((d) => ({ label: String(d.year), a: d.exports, b: d.imports })),
    unit: 'miliar US$', decimals: 0,
  });
  const rows = TRADE_SERIES.map((d) => `<tr><td>${d.year}</td><td>US$ ${fmtId(d.exports, 2)} M</td><td>US$ ${fmtId(d.imports, 2)} M</td><td>US$ ${fmtId(d.exports - d.imports, 2)} M</td></tr>`).join('');
  return `
  <section class="page-head"><h1>Perdagangan</h1>
  <p class="lede">Indonesia mengekspor US$ 264,7 miliar pada 2024 dan mencatat surplus US$ 31,04 miliar.
  Batu bara dan minyak sawit tetap menjadi komoditas ekspor utama.</p></section>
  <section class="two-col">
    <article class="panel"><h2>Ekspor vs impor, miliar US$</h2>${bars}${sourceNote('BPS, 2020–2024.')}</article>
    <article class="panel"><h2>Neraca perdagangan</h2>
      <table class="data"><thead><tr><th>Tahun</th><th>Ekspor</th><th>Impor</th><th>Surplus</th></tr></thead><tbody>${rows}</tbody></table>
      ${sourceNote('BPS, 2020–2024. Surplus = ekspor − impor.')}
    </article>
  </section>
  <section class="two-col">
    <article class="panel"><h2>Komoditas ekspor utama, 2024</h2>
      <ol class="ranked">${TOP_EXPORTS.map((c) => `<li>${esc(c)}</li>`).join('')}</ol>
      ${sourceNote('BPS, 2024. Urutan berdasarkan nilai ekspor.')}
      <div class="facts">${COMMODITY_FACTS.map(factRow).join('')}</div>
    </article>
    <article class="panel"><h2>Mitra dagang utama, 2024</h2>
      <ol class="ranked">${TOP_PARTNERS.map((c) => `<li>${esc(c)}</li>`).join('')}</ol>
      ${sourceNote('BPS, 2024. Urutan berdasarkan total nilai perdagangan.')}
      <p>Tiongkok adalah mitra dagang terbesar Indonesia, diikuti Amerika Serikat dan Jepang.
      Ekspor ke Tiongkok didominasi batu bara, nikel, dan minyak sawit.</p>
    </article>
  </section>`;
}

// ---------- Daerah ----------
export function viewRegions(sortKey = 'pop') {
  const sorted = [...PROVINCES].sort((a, b) => (sortKey === 'name' ? a.name.localeCompare(b.name, 'id') : b[sortKey] - a[sortKey]));
  const rows = sorted.map((p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.capital)}</td><td>${esc(p.island)}</td><td>${fmtId(p.pop, 1)} jt</td><td>${fmtId(p.share, 1)}%</td></tr>`).join('');
  const shares = hbarChart({ rows: REGION_SHARES.map((r) => ({ label: r.label, value: r.share, color: PALETTE.navy })), decimals: 0 });
  const opts = PROVINCES.map((p) => `<option value="${esc(p.name)}">${esc(p.name)}</option>`).join('');
  return `
  <section class="page-head"><h1>Daerah</h1>
  <p class="lede">Lebih dari separuh penduduk Indonesia tinggal di Pulau Jawa. Pilih provinsi untuk
  melihat profilnya, atau urutkan tabel di bawah ini.</p></section>
  <section class="two-col">
    <article class="panel"><h2>Profil provinsi</h2>
      <div class="year-row"><label for="provSel">Provinsi</label><select id="provSel">${opts}</select></div>
      <div id="provCard"></div>
    </article>
    <article class="panel"><h2>Penduduk menurut kepulauan, % 2024</h2>${shares}${sourceNote('BPS, 2024. Pangsa dibulatkan.')}</article>
  </section>
  <section class="panel"><h2>Sepuluh provinsi berpenduduk terbesar, 2024</h2>
    <div class="toggle" role="group" aria-label="Urutkan tabel provinsi">
      <button type="button" data-sort="pop" class="${sortKey === 'pop' ? 'on' : ''}">Terbanyak dulu</button>
      <button type="button" data-sort="share" class="${sortKey === 'share' ? 'on' : ''}">Pangsa terbesar</button>
      <button type="button" data-sort="name" class="${sortKey === 'name' ? 'on' : ''}">Nama A–Z</button>
    </div>
    <table class="data"><thead><tr><th>Provinsi</th><th>Ibu kota</th><th>Pulau</th><th>Penduduk</th><th>Pangsa</th></tr></thead><tbody>${rows}</tbody></table>
    ${sourceNote('BPS, 2024. Penduduk dalam juta jiwa; pangsa dari total nasional 281,6 juta.')}
  </section>`;
}

export function provinceCard(p) {
  return `<div class="prov">
    <h3>${esc(p.name)}</h3>
    <dl>
      <div><dt>Ibu kota</dt><dd>${esc(p.capital)}</dd></div>
      <div><dt>Pulau</dt><dd>${esc(p.island)}</dd></div>
      <div><dt>Penduduk 2024</dt><dd>~${fmtId(p.pop, 1)} juta jiwa</dd></div>
      <div><dt>Pangsa nasional</dt><dd>${fmtId(p.share, 1)}%</dd></div>
      ${p.density ? `<div><dt>Kepadatan</dt><dd>${esc(p.density)}</dd></div>` : ''}
    </dl>
    <p class="source">Sumber: BPS, 2024.</p>
  </div>`;
}

export function wireRegions() {
  const sel = document.getElementById('provSel');
  const cardEl = document.getElementById('provCard');
  const show = () => {
    const p = PROVINCES.find((x) => x.name === sel.value) || PROVINCES[0];
    cardEl.innerHTML = provinceCard(p);
  };
  if (!sel || !cardEl) return;
  sel.addEventListener('change', show);
  show();
  document.querySelectorAll('[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sort;
      document.getElementById('view').innerHTML = viewRegions(key);
      wireRegions();
    });
  });
}

export const VIEWS = {
  overview: { render: viewOverview, wire: wireOverview },
  population: { render: viewPopulation, wire: wirePopulation },
  economy: { render: viewEconomy, wire: wireEconomy },
  prices: { render: viewPrices, wire: null },
  employment: { render: viewEmployment, wire: null },
  trade: { render: viewTrade, wire: null },
  regions: { render: viewRegions, wire: wireRegions },
};
