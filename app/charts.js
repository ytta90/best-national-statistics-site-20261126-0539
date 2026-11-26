// Grafik SVG murni: tanpa library, tanpa jaringan. Semua grafik digambar
// dari angka di data.js, jadi yang tampil di layar selalu cocok dengan data.

function niceTicks(min, max, count = 4) {
  if (min === max) return [min];
  const span = max - min;
  const step = span / count;
  const out = [];
  for (let i = 0; i <= count; i++) out.push(min + step * i);
  return out;
}

function fmtShort(n) {
  if (Math.abs(n) >= 1000) return n.toLocaleString('id-ID', { maximumFractionDigits: 0 });
  return n.toLocaleString('id-ID', { maximumFractionDigits: 2 });
}

export function lineChart({ labels, values, width = 640, height = 260, color = '#0f766e', unit = '' }) {
  const padL = 52, padR = 14, padT = 14, padB = 30;
  const w = width - padL - padR, h = height - padT - padB;
  const min = Math.min(...values), max = Math.max(...values);
  const lo = min < 0 ? min - (max - min) * 0.15 : Math.min(0, min - (max - min) * 0.1);
  const hi = max + (max - min) * 0.1;
  const x = (i) => padL + (w * i) / (labels.length - 1 || 1);
  const y = (v) => padT + h - ((v - lo) / (hi - lo)) * h;
  const ticks = niceTicks(lo, hi);
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const area = `${padL},${y(lo)} ${pts} ${x(values.length - 1).toFixed(1)},${y(lo)}`;
  let s = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik garis" xmlns="http://www.w3.org/2000/svg">`;
  for (const t of ticks) {
    s += `<line x1="${padL}" y1="${y(t)}" x2="${padL + w}" y2="${y(t)}" stroke="#e2e8f0" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#64748b">${fmtShort(t)}</text>`;
  }
  s += `<polygon points="${area}" fill="${color}" fill-opacity="0.10"/>`;
  s += `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  values.forEach((v, i) => {
    s += `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="#ffffff" stroke="${color}" stroke-width="2"/>`;
    s += `<text x="${x(i)}" y="${y(v) - 10}" text-anchor="middle" font-size="11" font-weight="600" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">${fmtShort(v)}${unit}</text>`;
    s += `<text x="${x(i)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#64748b">${labels[i]}</text>`;
  });
  return s + '</svg>';
}

export function groupedBarChart({ labels, series, width = 640, height = 280, unit = '' }) {
  const padL = 52, padR = 14, padT = 16, padB = 30;
  const w = width - padL - padR, h = height - padT - padB;
  const all = series.flatMap((s) => s.values);
  const max = Math.max(...all);
  const hi = max * 1.12;
  const y = (v) => padT + h - (v / hi) * h;
  const slot = w / labels.length;
  const bw = Math.min(30, (slot * 0.7) / series.length);
  const ticks = niceTicks(0, hi);
  let s = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik batang berkelompok" xmlns="http://www.w3.org/2000/svg">`;
  for (const t of ticks) {
    s += `<line x1="${padL}" y1="${y(t)}" x2="${padL + w}" y2="${y(t)}" stroke="#e2e8f0" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#64748b">${fmtShort(t)}</text>`;
  }
  labels.forEach((label, i) => {
    series.forEach((sr, j) => {
      const v = sr.values[i];
      const bx = padL + slot * i + (slot - bw * series.length) / 2 + j * bw;
      s += `<rect x="${bx.toFixed(1)}" y="${y(v).toFixed(1)}" width="${bw.toFixed(1)}" height="${(y(0) - y(v)).toFixed(1)}" rx="2" fill="${sr.color}"/>`;
      s += `<text x="${(bx + bw / 2).toFixed(1)}" y="${(y(v) - 5).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="600" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">${fmtShort(v)}${unit}</text>`;
    });
    s += `<text x="${(padL + slot * i + slot / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#64748b">${label}</text>`;
  });
  return s + '</svg>';
}

export function barChart({ labels, values, width = 640, height = 260, color = '#b45309', unit = '' }) {
  const padL = 52, padR = 14, padT = 14, padB = 30;
  const w = width - padL - padR, h = height - padT - padB;
  const min = Math.min(0, ...values), max = Math.max(...values);
  const lo = min < 0 ? min - (max - min) * 0.05 : 0, hi = max + (max - min) * 0.1;
  const y = (v) => padT + h - ((v - lo) / (hi - lo)) * h;
  const slot = w / labels.length;
  const bw = Math.min(46, slot * 0.6);
  const ticks = niceTicks(lo, hi);
  let s = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik batang" xmlns="http://www.w3.org/2000/svg">`;
  for (const t of ticks) {
    s += `<line x1="${padL}" y1="${y(t)}" x2="${padL + w}" y2="${y(t)}" stroke="#e2e8f0" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#64748b">${fmtShort(t)}</text>`;
  }
  values.forEach((v, i) => {
    const bx = padL + slot * i + (slot - bw) / 2;
    const by = y(Math.max(v, 0));
    const bh = Math.abs(y(v) - y(0));
    const fill = v < 0 ? '#b91c1c' : color;
    s += `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(bh, 1).toFixed(1)}" rx="3" fill="${fill}"/>`;
    s += `<text x="${(bx + bw / 2).toFixed(1)}" y="${(by - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">${fmtShort(v)}${unit}</text>`;
    s += `<text x="${(bx + bw / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#64748b">${labels[i]}</text>`;
  });
  return s + '</svg>';
}

export function donutChart({ parts, width = 300, height = 220, colors = ['#0f766e', '#b45309', '#2563eb', '#7c3aed', '#059669', '#dc2626'] }) {
  const cx = 90, cy = 110, r = 78, ir = 48;
  const total = parts.reduce((a, p) => a + p.share, 0);
  let a0 = -Math.PI / 2;
  let s = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik donat" xmlns="http://www.w3.org/2000/svg">`;
  parts.forEach((p, i) => {
    const a1 = a0 + (p.share / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + ir * Math.cos(a1), yi1 = cy + ir * Math.sin(a1);
    const xi0 = cx + ir * Math.cos(a0), yi0 = cy + ir * Math.sin(a0);
    s += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${ir} ${ir} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${colors[i % colors.length]}"/>`;
    a0 = a1;
  });
  s += `<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">${parts.length} kelompok</text>`;
  s += `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#64748b">pangsa 2024</text>`;
  parts.forEach((p, i) => {
    const ly = 30 + i * 26;
    s += `<rect x="185" y="${ly - 10}" width="12" height="12" rx="3" fill="${colors[i % colors.length]}"/>`;
    s += `<text x="203" y="${ly}" font-size="12" fill="#334155">${p.label} — ${p.share.toLocaleString('id-ID')}%</text>`;
  });
  return s + '</svg>';
}
