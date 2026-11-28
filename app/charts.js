/* NusaData — pembangun grafik SVG tanpa library.
   lineChart(points, opts), barChart(rows, opts), donutChart(parts, opts)
   Semua grafik digambar sebagai SVG murni dengan label sumbu dan nilai. */

const NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

function fmt(n, digits = 1) {
  return n.toLocaleString('id-ID', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

/* Grafik garis: points = [{x: label, y: number}], opts {w, h, color, unit, decimals} */
export function lineChart(points, opts = {}) {
  const w = opts.w || 640, h = opts.h || 240, padL = 44, padR = 14, padT = 18, padB = 30;
  const color = opts.color || '#0e7c6b';
  const svg = svgEl('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': opts.label || 'Grafik garis' });
  const ys = points.map((p) => p.y);
  const min = Math.min(...ys), max = Math.max(...ys);
  const span = (max - min) || 1;
  const lo = min - span * 0.15, hi = max + span * 0.15;
  const X = (i) => padL + (i * (w - padL - padR)) / (points.length - 1);
  const Y = (v) => padT + ((hi - v) / (hi - lo)) * (h - padT - padB);

  // garis grid + label sumbu y (3 baris)
  for (let g = 0; g <= 2; g++) {
    const v = lo + ((hi - lo) * g) / 2;
    const y = Y(v);
    svg.appendChild(svgEl('line', { x1: padL, y1: y, x2: w - padR, y2: y, stroke: '#e3ddd0', 'stroke-width': 1 }));
    const t = svgEl('text', { x: padL - 6, y: y + 4, 'text-anchor': 'end', 'font-size': 11, fill: '#6b7280' });
    t.textContent = fmt(v, opts.decimals ?? 1);
    svg.appendChild(t);
  }
  // area di bawah garis
  const area = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${X(i).toFixed(1)},${Y(p.y).toFixed(1)}`).join(' ')
    + ` L${X(points.length - 1).toFixed(1)},${h - padB} L${X(0).toFixed(1)},${h - padB} Z`;
  svg.appendChild(svgEl('path', { d: area, fill: color, opacity: 0.1 }));
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${X(i).toFixed(1)},${Y(p.y).toFixed(1)}`).join(' ');
  svg.appendChild(svgEl('path', { d: line, fill: 'none', stroke: color, 'stroke-width': 2.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
  // titik + label tahun + nilai di titik pertama/terakhir
  points.forEach((p, i) => {
    svg.appendChild(svgEl('circle', { cx: X(i), cy: Y(p.y), r: 3.5, fill: '#fff', stroke: color, 'stroke-width': 2 }));
    const tx = svgEl('text', { x: X(i), y: h - 10, 'text-anchor': 'middle', 'font-size': 11, fill: '#6b7280' });
    tx.textContent = p.x;
    svg.appendChild(tx);
  });
  const first = points[0], last = points[points.length - 1];
  const v1 = svgEl('text', { x: X(0), y: Y(first.y) - 10, 'text-anchor': 'start', 'font-size': 12, 'font-weight': 700, fill: '#14273d' });
  v1.textContent = fmt(first.y, opts.decimals ?? 1) + (opts.unit || '');
  const v2 = svgEl('text', { x: X(points.length - 1), y: Y(last.y) - 10, 'text-anchor': 'end', 'font-size': 12, 'font-weight': 700, fill: '#14273d' });
  v2.textContent = fmt(last.y, opts.decimals ?? 1) + (opts.unit || '');
  svg.appendChild(v1); svg.appendChild(v2);
  return svg;
}

/* Grafik batang vertikal: rows = [{label, value}], opts {color, unit, decimals} */
export function barChart(rows, opts = {}) {
  const w = opts.w || 640, h = opts.h || 260, padL = 10, padR = 10, padT = 26, padB = 30;
  const color = opts.color || '#0e7c6b';
  const svg = svgEl('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': opts.label || 'Grafik batang' });
  const max = Math.max(...rows.map((r) => r.value)) * 1.12;
  const slot = (w - padL - padR) / rows.length;
  const bw = Math.min(46, slot * 0.6);
  rows.forEach((r, i) => {
    const x = padL + slot * i + (slot - bw) / 2;
    const bh = ((r.value / max) * (h - padT - padB));
    const y = h - padB - bh;
    svg.appendChild(svgEl('rect', { x, y, width: bw, height: bh, rx: 3, fill: i === rows.length - 1 ? '#c8102e' : color }));
    const v = svgEl('text', { x: x + bw / 2, y: y - 6, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#14273d' });
    v.textContent = fmt(r.value, opts.decimals ?? 2) + (opts.unit || '');
    svg.appendChild(v);
    const t = svgEl('text', { x: x + bw / 2, y: h - 10, 'text-anchor': 'middle', 'font-size': 11, fill: '#6b7280' });
    t.textContent = r.label;
    svg.appendChild(t);
  });
  return svg;
}

/* Grafik batang horizontal: rows = [{label, value, max?}], dipakai untuk provinsi. */
export function hbarChart(rows, opts = {}) {
  const w = opts.w || 640, rowH = opts.rowH || 30, padL = 150, padR = 64, padT = 6;
  const h = padT + rows.length * rowH + 8;
  const color = opts.color || '#0e7c6b';
  const svg = svgEl('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': opts.label || 'Grafik batang horizontal' });
  const max = Math.max(...rows.map((r) => r.value)) * 1.05;
  rows.forEach((r, i) => {
    const y = padT + i * rowH;
    const bw = ((r.value / max) * (w - padL - padR));
    const t = svgEl('text', { x: padL - 8, y: y + 15, 'text-anchor': 'end', 'font-size': 12, fill: '#14273d' });
    t.textContent = r.label;
    svg.appendChild(t);
    svg.appendChild(svgEl('rect', { x: padL, y: y + 4, width: Math.max(2, bw), height: 16, rx: 3, fill: i === 0 ? '#c8102e' : color }));
    const v = svgEl('text', { x: padL + Math.max(2, bw) + 6, y: y + 17, 'font-size': 12, 'font-weight': 700, fill: '#14273d' });
    v.textContent = fmt(r.value, opts.decimals ?? 2) + (opts.unit || '');
    svg.appendChild(v);
  });
  return svg;
}

/* Donat: parts = [{label, value, color}]. Menampilkan total di tengah. */
export function donutChart(parts, opts = {}) {
  const size = opts.size || 240, thick = opts.thick || 34;
  const svg = svgEl('svg', { viewBox: `0 0 ${size} ${size}`, role: 'img', 'aria-label': opts.label || 'Grafik donat' });
  const cx = size / 2, cy = size / 2, r = (size - thick) / 2 - 4;
  const total = parts.reduce((s, p) => s + p.value, 0);
  let a0 = -Math.PI / 2;
  for (const p of parts) {
    const frac = p.value / total;
    const a1 = a0 + frac * Math.PI * 2;
    const large = (a1 - a0) > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    if (frac >= 0.999) {
      svg.appendChild(svgEl('circle', { cx, cy, r, fill: 'none', stroke: p.color, 'stroke-width': thick }));
    } else {
      svg.appendChild(svgEl('path', {
        d: `M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)}`,
        fill: 'none', stroke: p.color, 'stroke-width': thick,
      }));
    }
    a0 = a1;
  }
  const t1 = svgEl('text', { x: cx, y: cy - 4, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 800, fill: '#14273d' });
  t1.textContent = opts.center || fmt(total, 1) + '%';
  const t2 = svgEl('text', { x: cx, y: cy + 18, 'text-anchor': 'middle', 'font-size': 11, fill: '#6b7280' });
  t2.textContent = opts.centerSub || 'total';
  svg.appendChild(t1); svg.appendChild(t2);
  return svg;
}
