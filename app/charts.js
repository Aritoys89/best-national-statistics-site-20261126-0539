// DataNusa — grafik SVG yang digambar dari data, tanpa pustaka.
// Setiap fungsi menerima angka dan mengembalikan string SVG yang siap
// disisipkan ke halaman. Semua label memakai format Indonesia (koma desimal).

export const PALETTE = {
  navy: '#0f2a43',
  red: '#c8102e',
  teal: '#0e7c6b',
  amber: '#d97706',
  slate: '#5b6b7c',
  grid: '#e6e0d3',
  barA: '#0f2a43',
  barB: '#c8102e',
  barC: '#0e7c6b',
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Format angka gaya Indonesia: 5.03 -> "5,03"; 270.2 -> "270,2".
export function fmtId(n, decimals = 2) {
  const fixed = Number(n).toFixed(decimals);
  const [whole, frac] = fixed.split('.');
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return frac === undefined ? grouped : `${grouped},${frac}`;
}

function axisLabels(min, max, steps) {
  const out = [];
  for (let i = 0; i <= steps; i += 1) {
    out.push(min + ((max - min) * i) / steps);
  }
  return out;
}

// Grafik garis dengan label nilai di tiap titik.
export function lineChart({ width = 640, height = 260, points, unit = '', color = PALETTE.navy, decimals = 2 }) {
  const padL = 46, padR = 14, padT = 26, padB = 30;
  const w = width - padL - padR;
  const h = height - padT - padB;
  const values = points.map((p) => p.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  const span = max - min || 1;
  min -= span * 0.18;
  max += span * 0.18;
  const x = (i) => padL + (w * i) / (points.length - 1);
  const y = (v) => padT + h - ((v - min) / (max - min)) * h;
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const grid = axisLabels(min, max, 3).map((v) => {
    const gy = y(v);
    return `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${padL + w}" y2="${gy.toFixed(1)}" stroke="${PALETTE.grid}" stroke-width="1"/><text x="${padL - 8}" y="${(gy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${PALETTE.slate}">${fmtId(v, decimals)}${unit}</text>`;
  }).join('');
  const dots = points.map((p, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="4.5" fill="${color}"/><text x="${x(i).toFixed(1)}" y="${(y(p.value) - 10).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${PALETTE.navy}">${fmtId(p.value, decimals)}</text>`).join('');
  const labels = points.map((p, i) => `<text x="${x(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="12" fill="${PALETTE.slate}">${esc(p.label)}</text>`).join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Grafik garis">${grid}<path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}${labels}</svg>`;
}

// Grafik batang vertikal dengan garis nol (menangani nilai negatif).
export function barChart({ width = 640, height = 260, points, unit = '', color = PALETTE.barA, decimals = 2 }) {
  const padL = 46, padR = 14, padT = 30, padB = 30;
  const w = width - padL - padR;
  const h = height - padT - padB;
  const values = points.map((p) => p.value);
  const min = Math.min(0, ...values);
  const max = Math.max(0, ...values);
  const span = max - min || 1;
  const y = (v) => padT + h - ((v - min) / span) * h;
  const zeroY = y(0);
  const slot = w / points.length;
  const barW = Math.min(52, slot * 0.6);
  const grid = axisLabels(min, max, 3).map((v) => `<line x1="${padL}" y1="${y(v).toFixed(1)}" x2="${padL + w}" y2="${y(v).toFixed(1)}" stroke="${PALETTE.grid}" stroke-width="1"/><text x="${padL - 8}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${PALETTE.slate}">${fmtId(v, decimals)}${unit}</text>`).join('');
  const bars = points.map((p, i) => {
    const bx = padL + slot * i + (slot - barW) / 2;
    const top = Math.min(zeroY, y(p.value));
    const bh = Math.abs(y(p.value) - zeroY);
    const fill = p.value < 0 ? PALETTE.red : color;
    return `<rect x="${bx.toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(bh, 2).toFixed(1)}" rx="3" fill="${fill}"/><text x="${(bx + barW / 2).toFixed(1)}" y="${(p.value < 0 ? y(p.value) + 16 : top - 8).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${PALETTE.navy}">${fmtId(p.value, decimals)}</text>`;
  }).join('');
  const labels = points.map((p, i) => `<text x="${(padL + slot * i + slot / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="12" fill="${PALETTE.slate}">${esc(p.label)}</text>`).join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Grafik batang">${grid}<line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${padL + w}" y2="${zeroY.toFixed(1)}" stroke="${PALETTE.slate}" stroke-width="1"/>${bars}${labels}</svg>`;
}

// Dua seri batang berdampingan (mis. ekspor vs impor).
export function groupedBarChart({ width = 640, height = 280, points, unit = '', colorA = PALETTE.barA, colorB = PALETTE.teal, decimals = 0 }) {
  const padL = 52, padR = 14, padT = 30, padB = 52;
  const w = width - padL - padR;
  const h = height - padT - padB;
  const values = points.flatMap((p) => [p.a, p.b]);
  const max = Math.max(...values) * 1.12;
  const y = (v) => padT + h - (v / max) * h;
  const slot = w / points.length;
  const barW = Math.min(26, slot * 0.28);
  const grid = axisLabels(0, max, 3).map((v) => `<line x1="${padL}" y1="${y(v).toFixed(1)}" x2="${padL + w}" y2="${y(v).toFixed(1)}" stroke="${PALETTE.grid}" stroke-width="1"/><text x="${padL - 8}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${PALETTE.slate}">${fmtId(v, decimals)}</text>`).join('');
  const bars = points.map((p, i) => {
    const cx = padL + slot * i + slot / 2;
    return `<rect x="${(cx - barW - 3).toFixed(1)}" y="${y(p.a).toFixed(1)}" width="${barW}" height="${(padT + h - y(p.a)).toFixed(1)}" rx="3" fill="${colorA}"/><rect x="${(cx + 3).toFixed(1)}" y="${y(p.b).toFixed(1)}" width="${barW}" height="${(padT + h - y(p.b)).toFixed(1)}" rx="3" fill="${colorB}"/><text x="${(cx - barW / 2 - 3).toFixed(1)}" y="${(y(p.a) - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="${PALETTE.navy}">${fmtId(p.a, decimals)}</text><text x="${(cx + barW / 2 + 3).toFixed(1)}" y="${(y(p.b) - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="${PALETTE.navy}">${fmtId(p.b, decimals)}</text>`;
  }).join('');
  const labels = points.map((p, i) => `<text x="${(padL + slot * i + slot / 2).toFixed(1)}" y="${height - 30}" text-anchor="middle" font-size="12" fill="${PALETTE.slate}">${esc(p.label)}</text>`).join('');
  const legend = `<g font-size="12" fill="${PALETTE.navy}"><rect x="${padL}" y="${height - 16}" width="12" height="12" rx="2" fill="${colorA}"/><text x="${padL + 18}" y="${height - 6}">Ekspor${unit ? ` (${unit})` : ''}</text><rect x="${padL + 150}" y="${height - 16}" width="12" height="12" rx="2" fill="${colorB}"/><text x="${padL + 168}" y="${height - 6}">Impor${unit ? ` (${unit})` : ''}</text></g>`;
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Grafik batang ganda">${grid}${bars}${labels}${legend}</svg>`;
}

// Batang horizontal (peringkat / pangsa).
export function hbarChart({ width = 640, rows, unit = '%', decimals = 1, color = PALETTE.teal }) {
  const rowH = 34;
  const height = rows.length * rowH + 14;
  const padL = 190, padR = 56, padT = 6;
  const w = width - padL - padR;
  const max = Math.max(...rows.map((r) => r.value));
  const body = rows.map((r, i) => {
    const y = padT + i * rowH;
    const bw = (r.value / max) * w;
    return `<text x="${padL - 10}" y="${y + 17}" text-anchor="end" font-size="13" fill="${PALETTE.navy}">${esc(r.label)}</text><rect x="${padL}" y="${y + 4}" width="${Math.max(bw, 2).toFixed(1)}" height="16" rx="3" fill="${r.color || color}"/><text x="${(padL + bw + 8).toFixed(1)}" y="${y + 17}" font-size="13" font-weight="700" fill="${PALETTE.navy}">${fmtId(r.value, decimals)}${unit}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Grafik batang horizontal">${body}</svg>`;
}

// Donat dengan legenda di samping.
export function donutChart({ size = 220, parts, decimals = 0 }) {
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = r * 0.58;
  const total = parts.reduce((s, p) => s + p.value, 0);
  let angle = -90;
  const slices = parts.map((p) => {
    const frac = p.value / total;
    const a0 = angle, a1 = angle + frac * 360;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const rad = (deg) => (deg * Math.PI) / 180;
    const x0 = cx + r * Math.cos(rad(a0)), y0 = cy + r * Math.sin(rad(a0));
    const x1 = cx + r * Math.cos(rad(a1)), y1 = cy + r * Math.sin(rad(a1));
    const xi1 = cx + inner * Math.cos(rad(a1)), yi1 = cy + inner * Math.sin(rad(a1));
    const xi0 = cx + inner * Math.cos(rad(a0)), yi0 = cy + inner * Math.sin(rad(a0));
    return `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${inner},${inner} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z" fill="${p.color}"/>`;
  }).join('');
  const legend = parts.map((p) => `<div class="donut-key"><span class="swatch" style="background:${p.color}"></span><span>${esc(p.label)}</span><strong>${fmtId(p.value, decimals)}%</strong></div>`).join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Grafik donat">${slices}<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="26" font-weight="800" fill="${PALETTE.navy}">${fmtId(total, 0)}</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="${PALETTE.slate}">persen</text></svg><div class="donut-legend">${legend}</div></div>`;
}
