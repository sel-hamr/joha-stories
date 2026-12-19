// Scissors for places.js and props.js: the shapes they cut again and again (units, y up), and cards with lit parts.
import { crossCard } from '../paper/paperkit-3d.js';
import { drawnPiece } from '../paper/paperkit-2d.js';
import { card, paperStock, poly } from './pieces.js';

export const PI = Math.PI;

/** A straight bar between two points, w wide. */
export const bar = (g, x0, y0, x1, y1, w) => {
  const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a) * w / 2, ny = Math.cos(a) * w / 2;
  poly(g, [[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]]);
};
/** A thick curved line through points (a rope, a handle, a wisp). taper: how much thinner it ends, 0 .. 1. */
export const ribbon = (g, pts, w, taper = 0) => {
  const L = [], R = [], n = pts.length;
  pts.forEach(([x, y], i) => {
    const [ax, ay] = pts[Math.max(0, i - 1)], [bx, by] = pts[Math.min(n - 1, i + 1)], d = Math.hypot(bx - ax, by - ay) || 1, h = w / 2 * (1 - taper * i / (n - 1));
    L.push([x - (by - ay) / d * h, y + (bx - ax) / d * h]); R.push([x + (by - ay) / d * h, y - (bx - ax) / d * h]);
  });
  poly(g, [...L, ...R.reverse()]);
};
export const arcPts = (cx, cy, rx, ry, a0, a1, n = 18) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });
/** A horseshoe arch standing on y: its outline, left foot to right foot. */
export const horseshoe = (x, y, w, h) => { const r = w * 0.58, cy = y + h - r; return [[x - w / 2, y], ...arcPts(x, cy, r, r, PI + 0.53, -0.53, 16), [x + w / 2, y]]; };
export const star8 = (x, y, r, inner = 0.6) => Array.from({ length: 16 }, (_, i) => { const a = i * PI / 8, q = i % 2 ? r * inner : r; return [x + Math.cos(a) * q, y + Math.sin(a) * q]; });
export const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

/** A drawn piece with lit parts: glowDraw(g) paints where it shines (faint by day, bright at night). */
export function lit(draw, size, glowDraw, o = {}) {
  const [pts, paint] = drawnPiece(draw, { res: 60, ...size, name: o.name || '' });
  return card(pts, (P) => { paint(P); P.glow((g) => { g.globalAlpha = 0.9; glowDraw(g); }); }, { glow: 1, glowColor: '#ffc46a', ...o });
}
/** Two printed planes slotted at right angles, for what is upright and round. */
export function cross(draw, size, o = {}) {
  const [pts, paint] = drawnPiece(draw, { res: 50, ...size });
  return crossCard(pts, { ...paperStock(), paint, thickness: 0.08, edgeWidth: 0.06, pxPerUnit: 56, ...o });
}
