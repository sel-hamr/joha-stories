// The printed spreads: what each tale's ground looks like before anything stands up. A spread is one canvas,
// 2W wide and D deep (left outer edge -> right outer edge, far edge at the top), printed on fibrous page stock.
import * as THREE from 'three';
import { paperSheet, rng, shade, mix } from '../paper/paperkit-2d.js';
import { W, D } from './book.js';
import { INK } from './pieces.js';

export const CW = 2048, CH = Math.round(CW * D / (2 * W));
/** world (x, z) on the open spread -> canvas px */
export const px = (x, z) => [(x + W) / (2 * W) * CW, (z + D / 2) / D * CH];
export const S = CW / (2 * W); // px per world unit

export function wobbly(g, pts, amp, r) {
  g.beginPath();
  pts.forEach(([x, y], i) => { const jx = (r() - 0.5) * amp, jy = (r() - 0.5) * amp; i ? g.lineTo(x + jx, y + jy) : g.moveTo(x + jx, y + jy); });
  g.closePath();
}
/** a torn-paper patch: an irregular blob with a pale fibrous fringe and a soft shadow, like a pasted cut layer */
export function patch(g, cx, cy, rx, ry, col, r, { lobes = 9, fringe = true, rot = 0 } = {}) {
  const pts = [];
  const n = 64, ph = r() * 6;
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2, k = 1 + 0.08 * Math.sin(a * lobes + ph) + 0.04 * Math.sin(a * 3 + ph * 2);
    const x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k;
    pts.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]);
  }
  g.save();
  g.shadowColor = 'rgba(70,40,15,.28)'; g.shadowBlur = 6; g.shadowOffsetY = 3;
  if (fringe) { g.fillStyle = mix(col, '#fff6e2', 0.55); wobbly(g, pts.map(([x, y]) => [cx + (x - cx) * 1.03, cy + (y - cy) * 1.03]), 3, r); g.fill(); }
  g.shadowColor = 'transparent';
  g.fillStyle = col; wobbly(g, pts, 2, r); g.fill();
  g.restore();
}
/** a path as a band of torn paper along a polyline of world points */
export function band(g, ptsW, width, col, r, edge = '#fff3da') {
  const P = ptsW.map(([x, z]) => px(x, z));
  const left = [], right = [];
  for (let i = 0; i < P.length; i++) {
    const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    const w = width * S * (0.9 + 0.2 * Math.sin(i * 1.7));
    left.push([P[i][0] + nx * w / 2, P[i][1] + ny * w / 2]); right.push([P[i][0] - nx * w / 2, P[i][1] - ny * w / 2]);
  }
  const outline = [...left, ...right.reverse()];
  g.save();
  g.shadowColor = 'rgba(70,40,15,.25)'; g.shadowBlur = 5; g.shadowOffsetY = 2;
  g.fillStyle = edge; wobbly(g, outline.map(([x, y], i) => [x + (i < left.length ? 1 : -1) * 2, y]), 5, r); g.fill();
  g.shadowColor = 'transparent';
  g.fillStyle = col; wobbly(g, outline, 3, r); g.fill();
  g.restore();
}
export function catmull(ctrl, n = 12) {
  const out = [];
  for (let i = 0; i < ctrl.length - 1; i++) {
    const p0 = ctrl[Math.max(0, i - 1)], p1 = ctrl[i], p2 = ctrl[i + 1], p3 = ctrl[Math.min(ctrl.length - 1, i + 2)];
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)));
    }
  }
  out.push(ctrl[ctrl.length - 1]);
  return out;
}
export const tuft = (g, x, y, s, col, r) => {
  g.fillStyle = col;
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.32 + (r() - 0.5) * 0.2, L = s * (0.7 + r() * 0.5); g.beginPath(); g.moveTo(x - 2, y); g.quadraticCurveTo(x + Math.cos(a) * L * 0.5, y + Math.sin(a) * L * 0.5, x + Math.cos(a) * L, y + Math.sin(a) * L); g.lineTo(x + 2, y); g.fill(); }
};
export const flower = (g, x, y, s, col) => { g.fillStyle = col; for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; g.beginPath(); g.ellipse(x + Math.cos(a) * s * 0.5, y + Math.sin(a) * s * 0.5, s * 0.38, s * 0.38, 0, 0, 7); g.fill(); } g.fillStyle = INK.saffron; g.beginPath(); g.arc(x, y, s * 0.3, 0, 7); g.fill(); };
export const pebbles = (g, x0, y0, x1, y1, n, col, r) => { g.fillStyle = col; for (let i = 0; i < n; i++) { g.beginPath(); g.ellipse(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), 3 + r() * 6, 2 + r() * 4, r() * 3, 0, 7); g.fill(); } };

export function tiles(g, x0, y0, x1, y1, a, b, c) {
  const s = 46;
  for (let y = y0; y < y1; y += s) for (let x = x0; x < x1; x += s) {
    g.fillStyle = ((x - x0) / s + (y - y0) / s) % 2 ? a : b; g.fillRect(x, y, s - 2, s - 2);
    g.fillStyle = c; g.beginPath(); const cx = x + s / 2 - 1, cy = y + s / 2 - 1;
    for (let i = 0; i < 8; i++) { const ang = i / 8 * Math.PI * 2, rr = i % 2 ? 7 : 15; i ? g.lineTo(cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr) : g.moveTo(cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr); }
    g.closePath(); g.fill();
  }
}
/** An eight-pointed star. inner: how deep its notches are, 0 .. 1. */
export const star = (g, x, y, r, inner, col) => { g.fillStyle = col; g.beginPath(); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, q = i % 2 ? r * inner : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fill(); };
/** A woven rug. kind: 'diamonds' | 'stars' | 'steps' | 'stripes'. */
export function kilim(g, x, y, w, h, cols, kind = 'diamonds') {
  g.fillStyle = cols[0]; g.fillRect(x, y, w, h);
  g.fillStyle = cols[1]; g.fillRect(x + 12, y + 12, w - 24, h - 24);
  const rhomb = (cx, cy, rx, ry) => { g.beginPath(); g.moveTo(cx, cy - ry); g.lineTo(cx + rx, cy); g.lineTo(cx, cy + ry); g.lineTo(cx - rx, cy); g.closePath(); g.fill(); };
  if (kind === 'diamonds') {
    g.fillStyle = cols[2]; for (let i = 0; i < 5; i++) rhomb(x + w * (i + 0.5) / 5, y + h / 2, w * 0.07, h * 0.32);
    g.fillStyle = cols[3]; for (let i = 0; i < 5; i++) rhomb(x + w * (i + 0.5) / 5, y + h / 2, w * 0.03, h * 0.14);
  } else if (kind === 'stars') {      // three big stars in a border of small ones
    const s = Math.min(w / 3, h) * 0.34, n = Math.round(w / 46);
    g.fillStyle = cols[3]; for (let i = 0; i < n; i++) for (const yy of [y + 28, y + h - 28]) rhomb(x + 24 + (w - 48) * (i + 0.5) / n, yy, 9, 9);
    for (let i = 0; i < 3; i++) { const cx = x + w * (i + 0.5) / 3, cy = y + h / 2; star(g, cx, cy, s, 0.62, cols[2]); star(g, cx, cy, s * 0.62, 0.62, cols[0]); star(g, cx, cy, s * 0.3, 0.62, cols[3]); }
  } else if (kind === 'steps') {      // nested stepped lozenges, as on a Beni Ourain
    const n = Math.max(2, Math.round(w / h * 1.1));
    for (let i = 0; i < n; i++) { const cx = x + w * (i + 0.5) / n, cy = y + h / 2; [[0.42, 2], [0.3, 0], [0.19, 3], [0.08, 1]].forEach(([q, c]) => { g.fillStyle = cols[c]; for (let k = -4; k <= 4; k++) { const ww = w / n * q * (1 - Math.abs(k) / 4.6) * 1.05; g.fillRect(cx - ww, cy + (k - 0.5) * h * q / 4.6, ww * 2, h * q / 4.4); } }); }
  } else {                            // bands across, with a row of teeth between them
    const n = Math.max(5, Math.round(w / 70));
    for (let i = 0; i < n; i++) { const x0 = x + 12 + (w - 24) * i / n, ww = (w - 24) / n; g.fillStyle = cols[[1, 2, 3, 2][i % 4]]; g.fillRect(x0, y + 12, ww + 1, h - 24); g.fillStyle = cols[0]; if (i % 2) for (let yy = y + 26; yy < y + h - 20; yy += 26) rhomb(x0 + ww / 2, yy, ww * 0.2, 9); }
  }
  g.fillStyle = cols[0]; for (let i = 0; i < w; i += 14) { g.fillRect(x + i, y - 8, 4, 8); g.fillRect(x + i, y + h, 4, 8); }
}

export function label(g, text, x, y, align = 'left', size = 15) {
  g.save(); g.font = `600 ${size}px ui-monospace, "SF Mono", "Cascadia Mono", Consolas, monospace`; g.fillStyle = 'rgba(92,70,44,.75)'; g.textAlign = align;
  if (/[\u0600-\u06ff]/.test(text)) { g.direction = 'rtl'; g.font = `600 ${size * 1.35}px 'Segoe UI', system-ui, sans-serif`; }   // joined letters: no spacing
  else g.letterSpacing = '3px';
  g.fillText(text.toUpperCase(), x, y); g.restore();
}
export function frame(g, ground) {
  // a thin printed border near the outer edges of each page, and a soft darkening into the gutter
  g.save(); g.strokeStyle = shade(ground, -0.28); g.globalAlpha = 0.5; g.lineWidth = 2;
  g.strokeRect(34, 34, CW / 2 - 34 - 40, CH - 68); g.strokeRect(CW / 2 + 40, 34, CW / 2 - 74, CH - 68);
  g.restore();
  const gr = g.createLinearGradient(CW / 2 - 110, 0, CW / 2 + 110, 0);
  gr.addColorStop(0, 'rgba(90,60,30,0)'); gr.addColorStop(0.5, 'rgba(90,60,30,.22)'); gr.addColorStop(1, 'rgba(90,60,30,0)');
  g.fillStyle = gr; g.fillRect(CW / 2 - 110, 0, 220, CH);
}
