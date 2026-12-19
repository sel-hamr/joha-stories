// The old binding, painted: worn burgundy cloth stamped in gold and black like a Victorian gift book. A panelled border,
// the title, and a Moorish window between a pomegranate and an olive branch, with a picture from the book's own paper
// world in it (vignette.js). Each face is three canvases from one drawing: colour, relief and shine.
import * as THREE from 'three';
import { rng, tileNoise } from '../paper/paperkit-2d.js';

const PI = Math.PI, TAU = PI * 2;
const N = 512;
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const step = (a, b, x) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };

let noises = null;
function noise() {
  if (!noises) { const r = rng(4107); noises = { broad: tileNoise(N, 5, r), mid: tileNoise(N, 22, r), fine: tileNoise(N, 120, r), grain: tileNoise(N, 230, r) }; }
  return noises;
}
const at = (field, x, y) => field[((y | 0) & (N - 1)) * N + ((x | 0) & (N - 1))];

/**
 * A stamped cloth face. gold(g) draws the gold in white on a clear canvas, inlay(g) the black panels in their own colour,
 * title(g) the lettering, picture(g, layer) pastes a printed plate on 'colour', 'relief' and 'shine' in turn.
 * rub = how far (px) the edges are worn pale.
 */
function cloth(w, h, { gold, title, inlay, picture, rub = 30, renderer }) {
  const { broad, mid, fine, grain } = noise();
  const goldC = canvas(w, h), inlayC = canvas(w, h);
  inlay?.(inlayC.getContext('2d')); gold?.(goldC.getContext('2d'));
  // the title was stamped deeper than the rest: its gold has only thinned
  const deepC = canvas(w, h); title?.(deepC.getContext('2d'));
  const T = deepC.getContext('2d').getImageData(0, 0, w, h).data;
  const G = goldC.getContext('2d').getImageData(0, 0, w, h).data, P = inlayC.getContext('2d').getImageData(0, 0, w, h).data;
  const colour = canvas(w, h), relief = canvas(w >> 1, h >> 1), shine = canvas(w >> 1, h >> 1);
  const cg = colour.getContext('2d'), out = cg.createImageData(w, h), o = out.data;
  const rg = relief.getContext('2d'), rOut = rg.createImageData(w >> 1, h >> 1), sg = shine.getContext('2d'), sOut = sg.createImageData(w >> 1, h >> 1);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4;
    const b = at(broad, x * 0.42, y * 0.42), m = at(mid, x * 0.6, y * 0.6), f = at(fine, x, y), s = at(grain, x, y);
    // book cloth: a fine weave, a little darker where hands have held it
    const weave = ((x >> 1) + (y >> 1)) & 1 ? 0.045 : -0.045;
    const tone = 0.88 + 0.2 * (b - 0.5) + 0.1 * (m - 0.5) + 0.16 * (s - 0.5) + weave;
    let r = 84 * tone, g = 28 * tone, bl = 35 * tone;
    const dye = P[i + 3] / 255;
    if (dye > 0) { const k = dye * 0.95; r += (P[i] * tone - r) * k; g += (P[i + 1] * tone - g) * k; bl += (P[i + 2] * tone - bl) * k; }
    // gold leaf: rubbed away in patches, a warm brown ghost left where it has gone
    const stamp = T[i + 3] / 255, leaf = Math.max(stamp, G[i + 3] / 255);
    const kept = leaf * Math.max(step(0.02, 0.3, 0.55 * m + 0.45 * b + 0.22 * (f - 0.5) + 0.02), stamp * (0.86 + 0.14 * step(0.3, 0.6, 0.5 * m + 0.5 * f)));
    const lit = 0.78 + 0.34 * f + 0.16 * (b - 0.5);
    if (leaf > 0) { r *= 1 - 0.35 * leaf; g *= 1 - 0.35 * leaf; bl *= 1 - 0.35 * leaf; }
    r += (205 * lit - r) * kept; g += (163 * lit - g) * kept; bl += (98 * lit - bl) * kept;
    // edges and corners scuffed down to the raw tan hide
    const edge = Math.min(x, y, w - 1 - x, h - 1 - y), cx = Math.min(x, w - 1 - x), cy = Math.min(y, h - 1 - y);
    const corner = Math.max(0, 1 - Math.hypot(cx, cy) / (rub * 2.6));
    const wear = clamp(step(rub * (0.15 + 1.1 * m), 0, edge) * 0.75 + corner * step(0.3, 0.62, 0.5 * m + 0.5 * f) * 1.1, 0, 1) * (0.55 + 0.45 * s);
    r += (164 - r) * wear; g += (98 - g) * wear; bl += (80 - bl) * wear;
    o[i] = r; o[i + 1] = g; o[i + 2] = bl; o[i + 3] = 255;
    if (!(x & 1) && !(y & 1)) {
      const j = ((y >> 1) * (w >> 1) + (x >> 1)) * 4;
      const rise = 150 + 46 * (s - 0.5) + 40 * (f - 0.5) + 26 * (m - 0.5) - 62 * leaf - 22 * dye;
      rOut.data[j] = rOut.data[j + 1] = rOut.data[j + 2] = rise; rOut.data[j + 3] = 255;
      const gl = 26 + 22 * b + 205 * kept - 22 * wear;
      sOut.data[j] = sOut.data[j + 1] = sOut.data[j + 2] = gl; sOut.data[j + 3] = 255;
    }
  }
  cg.putImageData(out, 0, 0); rg.putImageData(rOut, 0, 0); sg.putImageData(sOut, 0, 0);
  picture?.(cg, 'colour'); rg.scale(0.5, 0.5); picture?.(rg, 'relief'); sg.scale(0.5, 0.5); picture?.(sg, 'shine');

  // a long life: scratches, and a few dark stains
  const r = rng(w + 91);
  cg.lineCap = 'round';
  for (let i = 0; i < 30; i++) {
    const x = r() * w, y = r() * h, a = r() * PI, L = 12 + r() ** 3 * w * 0.16;
    cg.strokeStyle = r() < 0.6 ? `rgba(196,140,96,${0.1 + r() * 0.2})` : `rgba(30,12,6,${0.14 + r() * 0.2})`; cg.lineWidth = 0.6 + r() * 1.3;
    cg.beginPath(); cg.moveTo(x, y); cg.quadraticCurveTo(x + Math.cos(a) * L * 0.5 + r() * 8, y + Math.sin(a) * L * 0.5 + r() * 8, x + Math.cos(a) * L, y + Math.sin(a) * L); cg.stroke();
  }
  for (let i = 0; i < 4; i++) {
    const x = r() * w, y = r() * h, R = w * (0.08 + r() * 0.14), q = cg.createRadialGradient(x, y, 0, x, y, R);
    q.addColorStop(0, 'rgba(34,10,10,.16)'); q.addColorStop(0.8, 'rgba(34,10,10,.1)'); q.addColorStop(1, 'rgba(34,10,10,0)');
    cg.fillStyle = q; cg.fillRect(x - R, y - R, R * 2, R * 2);
  }
  const tex = (c, srgb) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); return t; };
  return new THREE.MeshPhongMaterial({ map: tex(colour, true), bumpMap: tex(relief), bumpScale: 1.8, specularMap: tex(shine), specular: '#7a6038', shininess: 22, side: THREE.DoubleSide });
}

// ---- the stamps ------------------------------------------------------------------------------------------------
/** one leaf of an arabesque, from (x, y) toward angle a */
function petal(g, x, y, L, a, fat = 0.3) {
  const c = Math.cos(a), s = Math.sin(a), p = (u, v) => [x + c * u * L - s * v * L, y + s * u * L + c * v * L];
  g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(...p(0.25, fat), ...p(0.7, fat), ...p(1, 0)); g.bezierCurveTo(...p(0.7, -fat), ...p(0.25, -fat), x, y); g.fill();
}
/** the eight-pointed star of Moroccan tile work */
function khatam(g, x, y, R, { line = 0 } = {}) {
  g.beginPath();
  for (let i = 0; i < 16; i++) { const a = i / 16 * TAU - PI / 2, q = i % 2 ? R * 0.765 : R; i ? g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q) : g.moveTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  g.closePath(); if (line) { g.lineWidth = line; g.stroke(); } else g.fill();
}
/** a fleuron: three leaves on a bud, pointing toward a */
function fleuron(g, x, y, L, a) {
  petal(g, x, y, L, a, 0.26); petal(g, x, y, L * 0.66, a - 0.75, 0.26); petal(g, x, y, L * 0.66, a + 0.75, 0.26);
  g.beginPath(); g.arc(x, y, L * 0.13, 0, TAU); g.fill();
}
/** points along cubic curves: [x, y] then groups of six numbers */
function trace(start, ...curves) {
  const out = [start]; let [x0, y0] = start;
  for (const [x1, y1, x2, y2, x3, y3] of curves) {
    for (let i = 1; i <= 24; i++) { const t = i / 24, u = 1 - t; out.push([u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3, u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3]); }
    x0 = x3; y0 = y3;
  }
  return out;
}
const path = (g, pts, close) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath(); };
/** walk a polyline in even steps: call at(x, y, angle, i) every `gap` px */
function walk(pts, gap, visit) {
  let left = gap / 2, n = 0;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], L = Math.hypot(x1 - x0, y1 - y0);
    while (left <= L && L > 0) { visit(x0 + (x1 - x0) * left / L, y0 + (y1 - y0) * left / L, Math.atan2(y1 - y0, x1 - x0), n++); left += gap; }
    left -= L;
  }
}
const dot = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
/** a curling tendril that winds in from (x, y) */
function curl(g, x, y, R, a, dir, lw = 4) {
  g.lineWidth = lw; g.beginPath();
  for (let i = 0; i <= 40; i++) { const t = i / 40, th = a + dir * t * PI * 2.6, q = R * (1 - t * 0.82); const px = x + Math.cos(a) * R - Math.cos(th) * q, py = y + Math.sin(a) * R - Math.sin(th) * q; i ? g.lineTo(px, py) : g.moveTo(px, py); }
  g.stroke();
}
/** a straight sprig between two points: a stem with paired leaves */
function sprig(g, x0, y0, x1, y1, leaf) {
  const L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0), n = Math.max(2, Math.round(L / (leaf * 1.25)));
  g.lineWidth = 2.5; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
  for (let i = 0; i < n; i++) { const u = (i + 0.3) / n, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u; petal(g, x, y, leaf, a + 0.5, 0.2); petal(g, x, y, leaf, a - 0.5, 0.2); }
}

// ---- the lettering ---------------------------------------------------------------------------------------------
const isArabic = (s) => /[\u0600-\u06ff]/.test(s);
const SERIF = '"Palatino Linotype", Palatino, "Book Antiqua", "URW Palladio L", Georgia, serif';
/** Centred lettering no wider than `max`: capitals with a taller first letter to each word, or joined Arabic. */
function lettering(g, text, cx, y, size, max) {
  g.save(); g.textBaseline = 'alphabetic'; g.fillStyle = '#fff';
  if (isArabic(text)) {
    g.direction = 'rtl'; g.textAlign = 'center';
    g.font = `400 ${size}px Rakkas, serif`; const k = Math.min(1, max / g.measureText(text).width);
    g.font = `400 ${size * k}px Rakkas, serif`; g.fillText(text, cx, y); const half = g.measureText(text).width / 2; g.restore(); return half;
  }
  g.direction = 'ltr'; g.textAlign = 'left';
  const run = (S) => text.split(' ').flatMap((w, i) => [...(i ? [[' ', S * 0.8]] : []), ...[...w.toLocaleUpperCase()].map((c, j) => [c, j ? S : S * 1.2])]);
  const font = (S) => { g.font = `700 ${S}px ${SERIF}`; };
  const wide = (S) => run(S).reduce((x, [c, q]) => { font(q); return x + g.measureText(c).width + S * 0.05; }, -S * 0.05);
  const S = size * Math.min(1, max / wide(size)), half = wide(S) / 2;
  let x = cx - half;
  for (const [c, q] of run(S)) { font(q); g.fillText(c, x, y); x += g.measureText(c).width + S * 0.05; }
  g.restore();
  return half;
}

/**
 * The front board, spine edge at the left. aspect = height / width of the board as it is seen when shut;
 * makePicture(w, h) returns the plate for the window.
 */
export function coverMaterial(renderer, { title, imprint, aspect, makePicture }) {
  const w = 1200, h = Math.round(w * aspect / 2) * 2, BLACK = '#1d1413';
  const x0 = 52, x1 = w - 40, y0 = 42, y1 = h - 42, cx = (x0 + x1) / 2, my = (y0 + y1) / 2, B = 100;   // B: width of the border
  // the window: half an outline from the point of the arch down to the sill, mirrored
  const top = 612, sill = h - 486, half = trace([0, top], [12, top + 46, 46, top + 62, 88, top + 78], [146, top + 98, 166, top + 142, 150, top + 180], [196, top + 178, 212, top + 214, 212, top + 262]);
  half.push([212, sill]);
  const opening = [...half.map(([x, y]) => [cx + x, y]), ...half.slice().reverse().map(([x, y]) => [cx - x, y])];
  // the bracket it stands on
  const b = sill + 50, foot = trace([262, b - 70], [330, b - 72, 344, b + 22, 276, b + 34], [206, b + 46, 150, b + 30, 104, b + 66], [66, b + 98, 26, b + 96, 0, b + 142]);
  const bracket = [...foot.map(([x, y]) => [cx + x, y]), ...foot.slice().reverse().map(([x, y]) => [cx - x, y])];
  const body = (g, grow) => { g.lineJoin = 'miter'; g.miterLimit = 3; path(g, opening, true); g.lineWidth = 2 * grow; g.stroke(); path(g, bracket, true); g.fill(); g.lineWidth = Math.max(0.01, 2 * (grow - 54)); g.stroke(); };
  // the border: in each side two long panels either side of a lozenge, a square at each corner
  const sides = [[x0 + B, y0 + B / 2, x1 - B, y0 + B / 2], [x0 + B, y1 - B / 2, x1 - B, y1 - B / 2], [x0 + B / 2, y0 + B, x0 + B / 2, y1 - B], [x1 - B / 2, y0 + B, x1 - B / 2, y1 - B]];
  const panels = sides.flatMap(([ax, ay, bx, by]) => {
    const L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, P = (u, v) => [ax + ux * u - uy * v, ay + uy * u + ux * v];
    const n = L > 1200 ? 2 : 1, len = (L / 2 - 64) / n;
    return [0, L / 2 + 64].flatMap((from) => Array.from({ length: n }, (_, i) => { const u0 = from + i * len + 12, u1 = from + (i + 1) * len - 12; return { hex: [P(u0, 0), P(u0 + 24, -24), P(u1 - 24, -24), P(u1, 0), P(u1 - 24, 24), P(u0 + 24, 24)], a: P(u0 + 34, 0), m: P((u0 + u1) / 2, 0), b: P(u1 - 34, 0) }; }));
  });
  /** the inner rule, stepping in round the lozenge in the middle of each side; corners scooped */
  const rule = (d, r) => {
    const l = x0 + B + d, t = y0 + B + d, R = x1 - B - d, e = y1 - B - d, n = 46, s = 26;
    const p = new Path2D();
    p.moveTo(l + r, t); p.lineTo(cx - n, t); p.lineTo(cx, t + s); p.lineTo(cx + n, t); p.lineTo(R - r, t); p.arc(R, t, r, PI, PI / 2, true);
    p.lineTo(R, my - n); p.lineTo(R - s, my); p.lineTo(R, my + n); p.lineTo(R, e - r); p.arc(R, e, r, -PI / 2, PI, true);
    p.lineTo(cx + n, e); p.lineTo(cx, e - s); p.lineTo(cx - n, e); p.lineTo(l + r, e); p.arc(l, e, r, 0, -PI / 2, true);
    p.lineTo(l, my + n); p.lineTo(l + s, my); p.lineTo(l, my - n); p.lineTo(l, t + r); p.arc(l, t, r, PI / 2, 0, true); p.closePath();
    return p;
  };

  const inlay = (g) => {
    g.fillStyle = g.strokeStyle = BLACK;
    for (const p of panels) { path(g, p.hex, true); g.fill(); }
    g.lineWidth = 7; g.stroke(rule(26, 30));
    body(g, 56);
    g.fillStyle = '#3d1418'; g.fillRect(16, 0, 9, h);   // the hinge, pressed along the spine
  };
  const gold = (g) => {
    g.fillStyle = g.strokeStyle = '#fff'; g.lineCap = 'round'; g.lineJoin = 'miter';
    const box = (d, lw) => { g.lineWidth = lw; g.strokeRect(x0 + d, y0 + d, x1 - x0 - 2 * d, y1 - y0 - 2 * d); };
    box(0, 5); box(11, 2.5);
    g.lineWidth = 2.5; g.stroke(rule(-10, 0)); g.lineWidth = 5; g.stroke(rule(0, 0)); g.lineWidth = 2.5; g.stroke(rule(14, 30));
    for (const p of panels) { g.lineWidth = 3.5; path(g, p.hex, true); g.stroke(); sprig(g, ...p.m, ...p.a, 19); sprig(g, ...p.m, ...p.b, 19); }
    for (const [x, y] of [[cx, y0 + B / 2], [cx, y1 - B / 2], [x0 + B / 2, my], [x1 - B / 2, my]]) {
      const R = 38, di = (r) => { path(g, [[x, y - r], [x + r, y], [x, y + r], [x - r, y]], true); };
      g.lineWidth = 3.5; di(R); g.stroke(); g.lineWidth = 2; di(R - 9); g.stroke();
      for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) { const q = x + (i - j) * 9, z = y + (i + j) * 9; path(g, [[q, z - 6], [q + 6, z], [q, z + 6], [q - 6, z]], true); g.fill(); }
    }
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const X = sx < 0 ? x0 + B / 2 : x1 - B / 2, Y = sy < 0 ? y0 + B / 2 : y1 - B / 2;
      g.lineWidth = 3; g.strokeRect(X - 32, Y - 32, 64, 64);
      for (let i = 0; i < 4; i++) petal(g, X, Y, 38, PI / 4 + i * PI / 2, 0.24);
      for (let i = 0; i < 4; i++) petal(g, X, Y, 25, i * PI / 2, 0.2);
    }

    // the window's black frame: gold edges, a running vine between them, scrolls in the bracket
    body(g, 63);
    g.globalCompositeOperation = 'destination-out'; body(g, 56); g.globalCompositeOperation = 'source-over';
    g.lineJoin = 'miter'; path(g, opening, true); g.lineWidth = 30; g.stroke();
    g.globalCompositeOperation = 'destination-out'; g.lineWidth = 18; g.stroke(); g.globalCompositeOperation = 'source-over'; g.lineWidth = 8; g.stroke();
    for (const s of [-1, 1]) {
      const run = half.map(([x, y]) => [cx + s * x, y]), vine = [];
      walk(run, 6, (x, y, a, i) => { const v = -s * (36 + 7 * Math.sin(i * 6 / 46 * PI)); vine.push([x - Math.sin(a) * v, y + Math.cos(a) * v]); });
      const inside = vine.filter(([, y]) => y < sill - 18);
      g.lineWidth = 3; path(g, inside.slice(4)); g.stroke();
      walk(inside.slice(4), 23, (x, y, a, i) => petal(g, x, y, 19, a + (i % 2 ? 0.95 : -0.95), 0.3));
      curl(g, cx + s * 60, b + 18, 22, s > 0 ? 0 : PI, s); curl(g, cx + s * 150, b + 4, 21, s > 0 ? 0 : PI, -s); curl(g, cx + s * 246, b - 18, 26, s > 0 ? 0 : PI, s);
      petal(g, cx + s * 112, b + 12, 32, s > 0 ? -0.3 : PI + 0.3, 0.26); petal(g, cx + s * 202, b - 2, 34, s > 0 ? 0.2 : PI - 0.2, 0.26); petal(g, cx + s * 50, b + 40, 34, s > 0 ? 0.5 : PI - 0.5, 0.26);
    }
    fleuron(g, cx, b + 34, 58, PI / 2); fleuron(g, cx, b + 24, 34, -PI / 2);
    fleuron(g, cx, top - 34, 24, -PI / 2);

    // an olive branch on the right, a pomegranate branch on the left, and a spray under the bracket
    for (const s of [-1, 1]) {
      const stem = trace([cx + s * 292, sill - 60], [cx + s * 420, sill - 210, cx + s * 452, top + 150, cx + s * 176, top - 52]).slice(0, 25);
      g.lineWidth = 4.5; path(g, stem); g.stroke();
      walk(stem, s > 0 ? 34 : 44, (x, y, a, i) => {
        const out = i % 2 ? 1 : -1;
        petal(g, x, y, (s > 0 ? 62 : 56) * (out === s ? 1 : 0.82), a + out * 0.72, s > 0 ? 0.15 : 0.27);
        if (s > 0 && i % 3 === 1) dot(g, x + Math.cos(a - out * 1.1) * 26, y + Math.sin(a - out * 1.1) * 26, 9);
      });
      if (s < 0) for (const t of [5, 12, 19]) {
        const [px, py] = stem[t], x = px - 40, y = py + 34, R = t === 12 ? 29 : 24;
        g.globalCompositeOperation = 'destination-out'; dot(g, x, y, R + 6); g.globalCompositeOperation = 'source-over';
        g.lineWidth = 4; g.beginPath(); g.arc(x, y, R, 0, TAU); g.stroke();
        path(g, [[x - 9, y + R - 1], [x - 13, y + R + 15], [x - 4, y + R + 8], [x, y + R + 17], [x + 4, y + R + 8], [x + 13, y + R + 15], [x + 9, y + R - 1]], true); g.fill();
        for (const [i, j] of [[0, 0], [-9, -8], [9, -8], [-9, 8], [9, 8], [0, -15], [0, 14]]) dot(g, x + i * R / 26, y + j * R / 26, 3.4);
      }
      const spray = trace([cx + s * 66, b + 138], [cx + s * 150, b + 150, cx + s * 240, b + 116, cx + s * 318, b + 74]);
      g.lineWidth = 3.5; path(g, spray); g.stroke();
      walk(spray, 27, (x, y, a, i) => petal(g, x, y, 48, a + (i % 2 ? 0.5 : -0.5), 0.16));
    }
  };
  const words = title.split(' '), last = words.pop(), lead = words.join(' '), arabic = isArabic(title);
  const stamp = (g) => {
    g.fillStyle = g.strokeStyle = '#fff'; g.lineCap = 'round';
    lettering(g, lead, cx, arabic ? 264 : 314, arabic ? 124 : 96, 620);
    const half = lettering(g, last, cx, arabic ? 480 : 478, arabic ? 200 : 152, 470), y = 476;
    // dunes run out from the last word: a palm on one side, the sun going down on the other
    for (const s of [-1, 1]) {
      const X = cx + s * (half + 30);
      for (const [d, L, q] of [[0, 176, 16], [13, 132, 9]]) { g.lineWidth = 3; g.beginPath(); g.moveTo(X, y + d); g.bezierCurveTo(X + s * L * 0.3, y + d - q * 2, X + s * L * 0.55, y + d + q * 0.4, X + s * L, y + d - q * 0.3); g.stroke(); }
    }
    const sx = cx + half + 118, sy = y - 46, px = cx - half - 112;
    dot(g, sx, sy, 21); for (let i = 0; i < 13; i++) { const a = PI + i / 12 * PI; g.lineWidth = 3; g.beginPath(); g.moveTo(sx + Math.cos(a) * 29, sy + Math.sin(a) * 29); g.lineTo(sx + Math.cos(a) * (i % 2 ? 38 : 46), sy + Math.sin(a) * (i % 2 ? 38 : 46)); g.stroke(); }
    g.lineWidth = 6; g.beginPath(); g.moveTo(px, y - 8); g.quadraticCurveTo(px + 8, y - 50, px, y - 88); g.stroke();
    for (const a of [-2.95, -2.45, -1.9, -1.25, -0.7, -0.2, 0.25, 2.9]) petal(g, px, y - 88, 46, a, 0.13);
    lettering(g, imprint, cx, h - 208, arabic ? 78 : 54, 560);
  };
  const plate = makePicture(430, sill - top + 6);
  const picture = (g, layer) => {
    g.save(); path(g, opening, true); g.clip();
    if (layer === 'colour') {
      g.drawImage(plate, cx - 215, top - 3);
      g.strokeStyle = 'rgba(40,18,8,.5)'; g.shadowColor = 'rgba(30,12,6,.9)'; g.shadowBlur = 22; g.lineWidth = 5; path(g, opening, true); g.stroke();
    } else { g.fillStyle = layer === 'relief' ? '#787878' : '#141414'; g.fillRect(cx - 220, top - 10, 440, sill - top + 20); }
    g.restore();
  };
  return cloth(w, h, { gold, inlay, renderer, picture, title: stamp });
}

/** The back board: a ruled frame and nothing else. */
export function plainMaterial(renderer) {
  return cloth(512, 784, { renderer, rub: 14, gold: (g) => { g.strokeStyle = '#fff'; g.lineWidth = 3; g.strokeRect(28, 28, 456, 728); g.lineWidth = 1.5; g.strokeRect(36, 36, 440, 712); } });
}

/** The spine, laid flat: u runs across its curve, v along the book. bands = where (0..1) the ribs cross it. */
export function spineMaterial(renderer, bands, title) {
  const w = 256, h = 1400, cut = [0, ...bands, 1];
  return cloth(w, h, {
    renderer, rub: 12,
    inlay: (g) => { g.fillStyle = '#1d1413'; for (const v of bands) g.fillRect(0, v * h - 20, w, 40); },
    gold: (g) => {
      g.fillStyle = g.strokeStyle = '#fff';
      for (const v of [0.012, 0.988, ...bands]) for (const d of [-22, 22]) g.fillRect(0, v * h + d - 2, w, 4);
      cut.slice(1).forEach((v, i) => {
        if (i === 1) return;   // the title's panel
        const t = cut[i] * h + 44, e = v * h - 44, y = (t + e) / 2;
        g.lineWidth = 3; g.strokeRect(26, t, w - 52, e - t);
        khatam(g, w / 2, y, 30, { line: 3 }); khatam(g, w / 2, y, 11);
        for (const s of [-1, 1]) { fleuron(g, w / 2, y + s * 36, 44, s * PI / 2); if (e - t > 170) for (const q of [-1, 1]) curl(g, w / 2 + q * 44, y + s * 52, 18, q > 0 ? 0 : PI, q * s, 3); }
      });
    },
    title: (g) => {
      const t = cut[1] * h, e = cut[2] * h, words = title.split(' '), last = words.pop();
      lettering(g, words.join(' '), w / 2 + 14, t + (e - t) * 0.46, 34, 170); lettering(g, last, w / 2 + 14, t + (e - t) * 0.72, 62, 180);
    },
  });
}

/** The inside of a board: cloth turn-ins, a gold rule, and old cream paper printed with a quiet lattice of stars. */
export function endpaperTexture(renderer, aspect) {
  const w = 700, h = Math.round(w * aspect), c = canvas(w, h), g = c.getContext('2d');
  g.fillStyle = '#e6d2a8'; g.fillRect(0, 0, w, h);
  g.fillStyle = g.strokeStyle = 'rgba(122,52,48,.5)';
  for (let j = 0; j * 35 < h + 70; j++) for (let i = 0; i * 70 < w + 70; i++) { const x = i * 70 + (j % 2) * 35, y = j * 35; if (j % 2) dot(g, x, y, 3.5); else { khatam(g, x, y, 17, { line: 2 }); khatam(g, x, y, 6); } }
  const { broad, fine } = noise(), img = g.getImageData(0, 0, w, h), o = img.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, k = 0.84 + 0.2 * at(broad, x * 0.7, y * 0.7) + 0.08 * at(fine, x, y); o[i] *= k; o[i + 1] *= k * 0.985; o[i + 2] *= k * 0.95; }
  g.putImageData(img, 0, 0);
  const t = 30;
  g.fillStyle = '#5c2026'; g.fillRect(0, 0, w, t); g.fillRect(0, h - t, w, t); g.fillRect(0, 0, t, h); g.fillRect(w - t, 0, t, h);
  g.strokeStyle = '#b9935a'; g.lineWidth = 2.5; g.strokeRect(t - 8, t - 8, w - 2 * t + 16, h - 2 * t + 16);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return tex;
}
