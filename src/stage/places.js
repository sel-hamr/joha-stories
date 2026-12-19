// Places: the walls, towers, rooms and wild country of the later tales. Same stock, inks and units as pieces.js (Joha
// stands 3.6 tall, every piece stands on y = 0), all free to use in any tale.
import { prismFold } from '../paper/paperkit-3d.js';
import { rng, shape } from '../paper/paperkit-2d.js';
import { INK, card, ell, fillC, paperStock, piece, poly, printC, rrect, shade } from './pieces.js';
import { PI, arcPts, bar, box, cross, horseshoe, ribbon, star8 } from './cut.js';

// ---- walls and buildings ---------------------------------------------------------------------------------------
/** A hall's wall: n horseshoe arches cut right through, a zellige foot, a carved band and a crown of merlons. */
export function arcade({ seed = 201, w = 9, h = 5, n = 3, aw = 1.5, ah = 3, col = '#efe0c2', trim = INK.teal, accent = INK.terracotta, foot = INK.turquoise, crown = true } = {}) {
  const bay = w / n, out = [[-w / 2, 0]], mid = Array.from({ length: n }, (_, i) => -w / 2 + bay * (i + 0.5)), x0 = -w / 2, x1 = w / 2, rad = aw * 0.58;
  for (const x of mid) out.push(...horseshoe(x, 0, aw, ah));
  out.push([x1, 0]);
  if (crown) {
    const m = Math.max(3, Math.round(w / 1.1)), s = w / m;
    for (let i = m - 1; i >= 0; i--) { const x = x0 + s * i; out.push([x + s, h - 0.45], [x + s * 0.82, h - 0.45], [x + s * 0.82, h - 0.15], [x + s * 0.5, h], [x + s * 0.18, h - 0.15], [x + s * 0.18, h - 0.45], [x, h - 0.45]); }
  } else out.push([x1, h], [x0, h]);
  return card(out, (P) => {
    const top = h - (crown ? 0.5 : 0.1), cy = ah - rad;
    P.fill(col);
    P.marks('dab', { color: shade(col, -0.12), alpha: 0.4, size: 0.3, density: 0.2 });
    P.layer(box(x0, 0, x1, 0.95), foot);
    P.marks('scale', { color: shade(foot, -0.35), alpha: 0.7, size: 0.15, units: true, region: { x0, x1, y0: 0.05, y1: 0.85 } });
    P.layer(box(x0, 0.85, x1, 1.0), INK.cream);
    for (const cx of mid) {      // each arch wears a ring of two-coloured stones
      P.layer(arcPts(cx, cy, rad + 0.34, rad + 0.34, PI + 0.35, -0.35, 20), trim);
      P.layer((g) => { for (let i = 1; i < 9; i += 2) { const t = PI + 0.35 - (PI + 0.7) * (i + 0.5) / 9, at = (a, r) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; poly(g, [at(t - 0.15, rad), at(t - 0.13, rad + 0.32), at(t + 0.13, rad + 0.32), at(t + 0.15, rad)]); } }, INK.cream);
    }
    P.layer(box(x0, top - 0.62, x1, top), accent);
    P.layer((g) => { const m = Math.round(w / 0.8); for (let i = 0; i < m; i++) poly(g, star8(x0 + w * (i + 0.5) / m, top - 0.31, 0.2)); }, INK.saffron);
    for (let i = 1; i < n; i++) { const x = x0 + bay * i; P.layer(box(x - 0.16, 0.95, x + 0.16, ah - 0.5), INK.cream); P.layer(box(x - 0.26, ah - 0.62, x + 0.26, ah - 0.4), INK.saffron); }
    P.innerShade('#4a2c14', { alpha: 0.24, blurPx: 10 });
  }, { seed, pxPerUnit: 50 });
}

/**
 * A room's back wall: plaster over a tiled foot. window, shelf, hang: where (x) the window, the shelf of jars and the
 * copper pans go, null for none. night: the window looks on the moon instead of the afternoon.
 */
export function roomWall({ seed = 203, w = 9, h = 5, col = '#e9d3a8', foot = INK.teal, band = INK.terracotta, window: win = 0, shelf = null, hang = null, night = true } = {}) {
  return card(box(-w / 2, 0, w / 2, h), (P) => {
    const x0 = -w / 2, x1 = w / 2, wood = '#7a5636';
    P.fill(col);
    P.marks('dab', { color: shade(col, -0.14), alpha: 0.45, size: 0.32, density: 0.25 });
    P.layer(box(x0, 0, x1, 1.1), foot);
    P.marks('scale', { color: shade(foot, -0.32), alpha: 0.65, size: 0.16, units: true, region: { x0, x1, y0: 0.05, y1: 1.0 } });
    P.layer(box(x0, 1.0, x1, 1.18), INK.saffron);
    P.layer(box(x0, h - 0.5, x1, h), band);
    P.marks('scallop', { color: INK.cream, alpha: 0.85, size: 0.16, units: true, region: { x0, x1, y0: h - 0.46, y1: h - 0.06 } });
    if (win !== null) {
      const pane = horseshoe(win, 2.1, 1.05, 1.7);
      P.layer(horseshoe(win, 2.0, 1.35, 2.0), INK.cream); P.layer(pane, night ? '#2b3a66' : '#9cc3cf');
      P.draw((g) => { g.save(); g.beginPath(); pane.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip(); g.fillStyle = night ? '#f3e6b8' : '#f6dda4'; g.beginPath(); g.arc(win + 0.15, 3.1, 0.26, 0, 7); g.fill(); g.restore(); });
      P.layer((g) => { g.fillRect(win - 0.04, 2.1, 0.08, 1.7); g.fillRect(win - 0.55, 2.72, 1.1, 0.08); }, wood); P.layer(box(win - 0.85, 1.9, win + 0.85, 2.08), wood);
    }
    if (shelf !== null) {
      P.layer(box(shelf - 1.5, 2.3, shelf + 1.5, 2.46), wood);
      for (const [dx, r, c] of [[-1.15, 0.34, INK.terracotta], [-0.45, 0.28, INK.turquoise], [0.25, 0.36, INK.copper], [1.0, 0.3, INK.cream]]) {
        P.layer((g) => { ell(g, shelf + dx, 2.46 + r, r, r); g.fillRect(shelf + dx - r * 0.5, 2.46 + r * 1.7, r, r * 0.5); }, c);
        P.draw((g) => { g.fillStyle = shade(c, -0.25); g.fillRect(shelf + dx - r * 0.9, 2.46 + r * 0.95, r * 1.8, 0.07); });
      }
    }
    if (hang !== null) [INK.copper, '#b8692f', INK.copperLight].forEach((c, i) => {
      const x = hang - 0.75 + i * 0.75;
      P.draw((g) => { g.fillStyle = '#5a3a22'; g.fillRect(x - 0.02, 3.2, 0.05, 0.75); });
      P.layer((g) => ell(g, x, 3.0, 0.3, 0.34), c); P.layer((g) => ell(g, x, 3.0, 0.17, 0.2), shade(c, -0.2));
    });
    P.innerShade('#4a2c14', { alpha: 0.28, blurPx: 12 });
  }, { seed, pxPerUnit: 50 });
}

/** A square tower folded from one strip, with a tiled band and a pyramid roof (cap: its colour). */
export function tower({ seed = 205, w = 1.7, h = 5, wall = INK.sand, band = INK.teal, cap = INK.terracotta, roofH = 1.1 } = {}) {
  const face = (tone) => (P) => {
    P.fill(shade(wall, tone)); P.marks('brick', { color: shade(wall, -0.2 + tone), alpha: 0.5, size: 0.28, units: true });
    for (const y of [h * 0.3, h * 0.62]) {
      const pane = horseshoe(w / 2, y + 0.06, w * 0.2, 0.64);
      P.layer(horseshoe(w / 2, y, w * 0.3, 0.85), INK.cream); P.layer(pane, '#3b4a63'); P.glow((g) => { g.globalAlpha = 0.9; poly(g, pane); });
    }
    P.layer(box(0, h - 0.75, w, h - 0.2), shade(band, tone));
    P.layer((g) => { for (let i = 0; i < 3; i++) poly(g, star8(w * (i + 0.5) / 3, h - 0.47, 0.18)); }, INK.saffron);
    P.innerShade('#4a2c14', { alpha: 0.24, blurPx: 8 });
  };
  const roof = (P) => { P.fill(cap); P.marks('scale', { color: shade(cap, -0.3), alpha: 0.6, size: 0.16, units: true }); P.innerShade('#2a1608', { alpha: 0.25, blurPx: 8 }); };
  const g = prismFold([[-w / 2, 0], [w / 2, 0], [w / 2, -w], [-w / 2, -w]], { h, roof: 'pyramid', roofH, ...paperStock(), seed, paints: { wall: [face(0), face(-0.08)], roof }, print: { pxPerUnit: 50 } });
  g.traverse((m) => { if (m.material && m.material[0]?.emissiveMap) m.material[0].emissive.set('#ffb35a'); });
  return g;
}

/** A domed shrine: a white cube under a ribbed dome with a gilt finial. */
export function kubba({ seed = 207, w = 3.4, h = 2.4, wall = INK.wash, dome = INK.turquoise, door = INK.indigo } = {}) {
  return piece((g, ink) => {
    fillC(g, ink, INK.saffron); g.fillRect(-0.05, h + w * 0.5, 0.1, 0.75); ell(g, 0, h + w * 0.5 + 0.3, 0.16, 0.16); ell(g, 0, h + w * 0.5 + 0.62, 0.1, 0.1);
    fillC(g, ink, dome); g.beginPath(); g.ellipse(0, h, w * 0.42, w * 0.52, 0, 0, PI); g.fill();
    printC(g, ink, shade(dome, -0.25)); for (const q of [-0.62, -0.3, 0, 0.3, 0.62]) ribbon(g, Array.from({ length: 9 }, (_, i) => [q * w * 0.42 * Math.cos(i * PI / 16), h + w * 0.5 * Math.sin(i * PI / 16)]), 0.05);
    fillC(g, ink, wall); g.fillRect(-w / 2, 0, w, h);
    fillC(g, ink, shade(wall, -0.1)); g.fillRect(-w / 2 - 0.1, h - 0.22, w + 0.2, 0.26);
    fillC(g, ink, INK.sand); poly(g, horseshoe(0, 0, 1.05, 1.75)); fillC(g, ink, door); poly(g, horseshoe(0, 0, 0.8, 1.5));
    printC(g, ink, INK.saffron); for (let i = 0; i < 3; i++) for (const x of [-0.2, 0.2]) ell(g, x, 0.35 + i * 0.32, 0.045, 0.045);
    printC(g, ink, dome); for (const x of [-w * 0.36, w * 0.36]) poly(g, star8(x, h * 0.6, 0.22));
  }, { w: w + 0.6, h: h + w * 0.52 + 1 }, { seed, name: 'kubba' });
}

/** A minaret: a tall banded shaft with a balcony, a lantern and a gilt finial. */
export function minaret({ seed = 209, h = 7, wall = INK.wash, trim = INK.teal } = {}) {
  return piece((g, ink) => {
    fillC(g, ink, INK.saffron); g.fillRect(-0.04, h - 0.7, 0.08, 0.7); ell(g, 0, h - 0.4, 0.12, 0.12);
    fillC(g, ink, trim); g.beginPath(); g.ellipse(0, h - 1.15, 0.36, 0.55, 0, 0, PI); g.fill();
    fillC(g, ink, wall); g.fillRect(-0.34, h - 1.9, 0.68, 0.8);
    fillC(g, ink, '#3b4a63'); poly(g, horseshoe(0, h - 1.85, 0.26, 0.55));
    fillC(g, ink, wall); poly(g, [[-0.62, 0], [0.62, 0], [0.5, h - 1.9], [-0.5, h - 1.9]]);
    fillC(g, ink, trim); g.fillRect(-0.72, h - 2.05, 1.44, 0.26); g.fillRect(-0.56, h * 0.42, 1.12, 0.36);
    fillC(g, ink, INK.terracotta); g.fillRect(-0.53, h - 2.75, 1.06, 0.3);
    printC(g, ink, INK.saffron); for (const x of [-0.34, 0, 0.34]) { poly(g, star8(x, h * 0.42 + 0.18, 0.13)); ell(g, x, h - 2.6, 0.07, 0.07); }
    printC(g, ink, '#5f5040'); for (const y of [h * 0.18, h * 0.3, h * 0.55]) g.fillRect(-0.07, y, 0.14, 0.42);
  }, { w: 1.7, h: h + 0.1 }, { seed, name: 'minaret' });
}

/** An open shed for a donkey: a thatched roof on posts over a dark inside with a heap of hay. */
export function stable({ seed = 211, w = 5.4, h = 4 } = {}) {
  return piece((g, ink) => {
    fillC(g, ink, '#4b382a'); g.fillRect(-w / 2 + 0.2, 0, w - 0.4, h - 0.8);
    printC(g, ink, '#5f4936'); for (let i = 0; i < 11; i++) g.fillRect(-w / 2 + 0.3 + i * (w - 0.6) / 11, 0.1, 0.06, h - 1);
    fillC(g, ink, INK.saffron); g.beginPath(); g.ellipse(w * 0.28, 0, 1.0, 0.95, 0, 0, PI); g.fill();
    printC(g, ink, '#a8732e'); for (let i = 0; i < 12; i++) bar(g, w * 0.28 - 0.7 + (i % 6) * 0.26, 0.15 + (i % 3) * 0.2, w * 0.28 - 0.5 + (i % 6) * 0.22, 0.4 + (i % 3) * 0.2, 0.04);
    fillC(g, ink, '#8a5f3a'); for (const x of [-w / 2, w / 2 - 0.34]) g.fillRect(x, 0, 0.34, h - 0.5);
    fillC(g, ink, '#a57a4c'); g.fillRect(-w / 2, h - 1.1, w, 0.28);
    fillC(g, ink, '#c9a35c'); poly(g, [[-w / 2 - 0.5, h - 1.0], [w / 2 + 0.5, h - 1.0], [w / 2 - 0.1, h], [-w / 2 + 0.1, h]]);
    fillC(g, ink, '#b08a45'); for (let i = 0; i < 13; i++) { const x = -w / 2 - 0.3 + i * (w + 0.6) / 12; poly(g, [[x - 0.24, h - 0.98], [x + 0.24, h - 0.98], [x + 0.1, h - 1.28]]); }
    printC(g, ink, '#8d6c33'); for (let i = 0; i < 22; i++) bar(g, -w / 2 + i * w / 21, h - 0.92, -w / 2 + 0.2 + i * (w - 0.4) / 21, h - 0.15, 0.035);
  }, { w: w + 1.4, h: h + 0.1 }, { seed, name: 'stable' });
}
/** The lower half of a stable door: boards and a brace. */
export function halfDoor({ seed = 213, w = 2.4, h = 1.5 } = {}) {
  return piece((g, ink) => {
    for (let i = 0; i < 5; i++) { fillC(g, ink, i % 2 ? '#9a6b42' : '#8a5f3a'); g.fillRect(-w / 2 + i * w / 5, 0, w / 5 + 0.01, h); }
    fillC(g, ink, '#6b4628'); g.fillRect(-w / 2, 0.15, w, 0.2); g.fillRect(-w / 2, h - 0.35, w, 0.2); bar(g, -w / 2 + 0.1, 0.3, w / 2 - 0.1, h - 0.3, 0.18);
    printC(g, ink, INK.saffron); for (const x of [-w / 2 + 0.2, w / 2 - 0.2]) for (const y of [0.25, h - 0.25]) ell(g, x, y, 0.06, 0.06);
  }, { w: w + 0.1, h: h + 0.1 }, { seed, name: 'half door' });
}
/** A low roof wall with a row of stepped merlons. */
export function parapet({ seed = 215, w = 6, h = 1.3, col = INK.wash, trim = INK.turquoise } = {}) {
  const n = Math.round(w / 1.2), s = w / n, out = [[-w / 2, 0], [w / 2, 0]];
  for (let i = n - 1; i >= 0; i--) { const x = -w / 2 + s * i; out.push([x + s, h - 0.5], [x + s * 0.8, h - 0.5], [x + s * 0.8, h - 0.25], [x + s * 0.65, h - 0.25], [x + s * 0.65, h], [x + s * 0.35, h], [x + s * 0.35, h - 0.25], [x + s * 0.2, h - 0.25], [x + s * 0.2, h - 0.5], [x, h - 0.5]); }
  return card(out, (P) => {
    P.fill(col); P.marks('dab', { color: shade(col, -0.14), alpha: 0.45, size: 0.26, density: 0.25 });
    P.layer(box(-w / 2, 0.22, w / 2, 0.55), trim); P.marks('scale', { color: shade(trim, -0.3), alpha: 0.6, size: 0.12, units: true, region: { x0: -w / 2, x1: w / 2, y0: 0.25, y1: 0.52 } });
    P.innerShade('#4a2c14', { alpha: 0.24, blurPx: 8 });
  }, { seed });
}
/** A striped desert tent, its flap open. */
export function tent({ seed = 321, w = 5.4, h = 3.8, a = '#5a473a', b = INK.terracotta } = {}) {
  return piece((g, ink) => {
    const X = (u, q) => -w * q + 2 * w * q * u, n = 8;
    fillC(g, ink, '#7a5636'); bar(g, -w * 0.18, h * 0.7, -w * 0.18, h + 0.15, 0.12); bar(g, w * 0.18, h * 0.7, w * 0.18, h + 0.15, 0.12);
    fillC(g, ink, a); poly(g, [[-w / 2, 0], [w / 2, 0], [w * 0.42, h * 0.45], [w * 0.18, h], [0, h * 0.86], [-w * 0.18, h], [-w * 0.42, h * 0.45]]);
    for (let i = 0; i < n; i += 2) {
      const u0 = (i + 0.25) / n, u1 = (i + 0.95) / n, top = (u) => h * (0.86 + Math.abs(u - 0.5) * 0.22);
      fillC(g, ink, i % 4 ? INK.cream : b); poly(g, [[X(u0, 0.5), 0], [X(u1, 0.5), 0], [X(u1, 0.42), h * 0.45], [X(u1, 0.18), top(u1)], [X(u0, 0.18), top(u0)], [X(u0, 0.42), h * 0.45]]);
    }
    fillC(g, ink, '#2c211b'); poly(g, [[-0.8, 0], [0.8, 0], [0.15, h * 0.58], [-0.1, h * 0.58]]); fillC(g, ink, b); poly(g, [[0.8, 0], [1.15, 0], [0.95, h * 0.34], [0.12, h * 0.58]]);
    fillC(g, ink, INK.saffron); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) poly(g, star8(s * (1.35 + i * 0.42), h * 0.3, 0.15));
  }, { w: w + 0.2, h: h + 0.3 }, { seed, name: 'tent' });
}

// ---- the country -------------------------------------------------------------------------------------------------
/** A snowy peak: stepped ridges under a white cap. */
export function peak({ seed = 311, w = 7, h = 6, col = '#8a93a8' } = {}) {
  const r = rng(seed), out = [], jag = () => (r() - 0.5) * 0.3;
  for (let i = 0; i <= 12; i++) { const u = i / 12; out.push([-w / 2 * (1 - u) + (i && i < 12 ? jag() : 0), h * u ** 1.15]); }
  for (let i = 11; i >= 0; i--) { const u = i / 12; out.push([w / 2 * (1 - u) + (i ? jag() : 0), h * u ** 1.15]); }
  return card(out, (P) => {
    P.fill(col); P.layer([[0, h], [w * 0.5, 0], [w * 0.08, 0], [w * 0.1, h * 0.3], [-0.1, h * 0.55]], shade(col, -0.16));
    P.layer([[-w * 0.5, 0], [-w * 0.2, h * 0.32], [0, h * 0.12], [w * 0.16, h * 0.3], [w * 0.5, 0]], shade(col, -0.26));
    P.layer((g) => poly(g, [[-w * 0.21, h * 0.6], [-w * 0.13, h * 0.52], [-w * 0.07, h * 0.64], [0, h * 0.5], [w * 0.07, h * 0.62], [w * 0.14, h * 0.53], [w * 0.22, h * 0.6], [0, h + 0.2]]), '#f4efe2');
    P.marks('hatch', { color: '#5f6a84', alpha: 0.35, size: 0.3, units: true, density: 0.4 }); P.innerShade('#1f2744', { alpha: 0.3, blurPx: 10 });
  }, { seed, pxPerUnit: 44 });
}
/** A fir loaded with snow. */
export function fir({ seed = 313, h = 4 } = {}) {
  return cross((g, ink) => {
    fillC(g, ink, '#6b4628'); g.fillRect(-0.16, 0, 0.32, 0.7);
    for (let i = 0; i < 4; i++) {
      const y = 0.5 + i * (h - 0.5) * 0.22, w = 1.25 * (1 - i * 0.2), t = h - 0.5;
      fillC(g, ink, i % 2 ? '#55773f' : INK.moss); poly(g, [[-w, y], [w, y], [0, Math.min(h, y + t * 0.36)]]);
      fillC(g, ink, '#f1ecdf'); poly(g, [[-w * 0.95, y + 0.03], [-w * 0.45, y + 0.1], [0, y + 0.02], [w * 0.4, y + 0.12], [w * 0.95, y + 0.03], [w * 0.5, y + t * 0.17], [-w * 0.55, y + t * 0.16]]);
    }
  }, { w: 2.8, h: h + 0.1, name: 'fir' }, { seed });
}
/** A drift of snow. */
export function drift({ seed = 315, w = 3, h = 0.9, col = '#fdfefe' } = {}) {
  return card(shape.mound(rng(seed), { w, h, lobes: 3, depth: 0.08 }), (P) => {
    P.fill(col); P.layer(shape.mound(rng(seed + 1), { w: w * 0.66, h: h * 0.55, lobes: 2, depth: 0.06 }).map(([x, y]) => [x + w * 0.1, y]), '#dde6ee');
    P.marks('dot', { color: '#aab4c4', alpha: 0.6, size: 0.05, units: true, density: 0.3 }); P.innerShade('#4a5878', { alpha: 0.25, blurPx: 8 });
  }, { seed });
}
/** A spreading fig tree, with room to sleep under it. */
export function figTree({ seed = 317, h = 5.6, w = 5.6 } = {}) {
  const r = rng(seed), at = Array.from({ length: 35 }, () => [r(), r(), r()]);
  return cross((g, ink) => {
    const lobe = (x, y, q, c) => { fillC(g, ink, c); ell(g, x, y, q, q * 0.74); };
    fillC(g, ink, '#7a5636'); poly(g, [[-0.5, 0], [0.5, 0], [0.28, h * 0.4], [1.2, h * 0.62], [0.95, h * 0.68], [0.05, h * 0.52], [-1.0, h * 0.66], [-1.2, h * 0.58], [-0.26, h * 0.38]]);
    for (let i = 0; i < 8; i++) { const a = PI * i / 7; lobe(Math.cos(a) * w * 0.34, h * 0.64 + Math.sin(a) * h * 0.18, w * 0.16, i % 2 ? INK.palm : INK.moss); }
    lobe(0, h * 0.7, w * 0.3, '#55773f'); lobe(-w * 0.12, h * 0.8, w * 0.18, '#6f8f45'); lobe(w * 0.14, h * 0.78, w * 0.16, INK.palm);
    at.slice(0, 26).forEach(([a, q, t], i) => { printC(g, ink, i % 3 ? '#93a85f' : '#b6c47c'); ell(g, Math.cos(a * PI) * w * 0.4 * q, h * 0.66 + Math.sin(a * PI) * h * 0.22 * q, 0.2, 0.09, t * 3); });
    at.slice(26).forEach(([a, q]) => { fillC(g, ink, INK.plum); ell(g, (a - 0.5) * w * 0.6, h * 0.58 + q * h * 0.18, 0.13, 0.15); });
  }, { w: w + 0.4, h: h + 0.1, name: 'fig tree' }, { seed });
}
/** A prickly pear: pads on pads, red fruit. */
export function pricklyPear({ seed = 319, s = 1 } = {}) {
  return piece((g, ink) => {
    g.scale(s, s);
    const pad = (x, y, a, q, c) => { fillC(g, ink, c); ell(g, x, y, q * 0.62, q, a); printC(g, ink, '#cfd8a0'); for (let i = 0; i < 6; i++) ell(g, x + ((i % 2) - 0.5) * q * 0.5, y + (Math.floor(i / 2) - 1) * q * 0.5, 0.035, 0.035); };
    pad(-0.75, 1.55, 0.5, 0.55, '#5d7a45'); pad(0.8, 1.45, -0.55, 0.6, '#6f8f45'); pad(0.1, 2.1, -0.1, 0.62, '#6f8f45'); pad(0, 0.9, 0, 0.9, '#5d7a45'); pad(-0.98, 2.1, 0.2, 0.42, '#7d9a50');
    fillC(g, ink, '#c9432f'); for (const [x, y] of [[-0.05, 2.72], [0.3, 2.62], [1.06, 1.93], [1.2, 1.7], [-1.05, 2.5], [-0.52, 1.78]]) ell(g, x, y, 0.1, 0.15);
  }, { w: 3.2 * s, h: 2.95 * s }, { seed, name: 'prickly pear' });
}
/** A long low card of sea: rolling waves that lean and curl over, foam along their backs. */
export function sea({ seed = 259, w = 9, h = 1.1, col = '#5f9aa6' } = {}) {
  const r = rng(seed), n = Math.round(w / 1.15), s = w / n;
  // one wave: a long back up to the crest, the curl, and the hollow under it
  const line = (top, dx, size) => Array.from({ length: n + 1 }, (_, i) => { const x = -w / 2 + s * i + dx, k = size * (0.85 + r() * 0.3), at = (u, v) => [Math.max(-w / 2, Math.min(w / 2, x + s * u)), top + k * v]; return [at(0, -0.5), at(0.3, -0.34), at(0.55, 0.02), at(0.72, 0.34), at(0.92, 0.5), at(1.08, 0.4), at(1.12, 0.22), at(1.0, 0.28), at(0.9, 0.16), at(0.9, -0.16)]; }).flat();
  const wave = (top, dx, size) => [[-w / 2, 0], [-w / 2, top - size * 0.4], ...line(top, dx, size), [w / 2, top - size * 0.4], [w / 2, 0]];
  return card(wave(h * 0.72, -s * 0.4, h * 0.5), (P) => {
    P.fill(shade(col, 0.1)); P.layer(wave(h * 0.5, 0, h * 0.4), col); P.layer(wave(h * 0.26, -s * 0.6, h * 0.36), shade(col, -0.14));
    P.layer((g) => { for (let i = 0; i < n * 2; i++) { const x = -w / 2 + w * (i + 0.5) / (n * 2), y = h * (0.12 + 0.16 * (i % 3)); bar(g, x - 0.2, y, x + 0.2, y + 0.03, 0.05); } }, '#e3efe6');
    P.innerShade('#12303a', { alpha: 0.2, blurPx: 8 });
  }, { seed, pxPerUnit: 44 });
}
/** A small sailing boat drawn up on the quay. */
export function boat({ seed = 257, w = 4.4, sail = INK.terracotta } = {}) {
  return piece((g, ink) => {
    fillC(g, ink, '#7a5636'); bar(g, 0, 0.8, 0, 5.2, 0.16); bar(g, -1.4, 2.0, 1.5, 4.9, 0.12);
    fillC(g, ink, sail); poly(g, [[-1.35, 1.75], [1.5, 4.95], [1.35, 1.6]]); fillC(g, ink, INK.cream); poly(g, [[-0.55, 2.6], [0.1, 3.3], [1.42, 3.0], [1.38, 2.3]]);
    fillC(g, ink, INK.indigo); poly(g, [[-w / 2, 1.35], [w / 2, 1.5], [w * 0.36, 0], [-w * 0.34, 0]]); fillC(g, ink, INK.saffron); poly(g, [[-w / 2, 1.35], [w / 2, 1.5], [w * 0.47, 1.18], [-w * 0.465, 1.05]]);
    fillC(g, ink, INK.cream); ell(g, w * 0.36, 0.85, 0.2, 0.15); printC(g, ink, INK.ink); ell(g, w * 0.37, 0.85, 0.08, 0.1); printC(g, ink, '#4f6f9c'); bar(g, -w * 0.4, 0.6, w * 0.38, 0.5, 0.06);
  }, { w: w + 0.2, h: 5.4 }, { seed, name: 'boat' });
}
/** A gull or a stork on a thin stick. */
export function bird({ seed = 261, stick = 4, kind = 'gull', flip = false } = {}) {
  return piece((g, ink) => {
    g.scale(flip ? -1 : 1, 1);
    fillC(g, ink, '#7a5636'); g.fillRect(-0.04, 0, 0.08, stick);
    fillC(g, ink, kind === 'gull' ? '#f1ebdc' : '#efe6d4'); poly(g, [[-0.1, stick], [-1.05, stick + 0.62], [-0.5, stick + 0.12], [0, stick - 0.1]]); poly(g, [[0.05, stick], [0.85, stick + 0.75], [0.42, stick + 0.1]]); ell(g, 0.06, stick, 0.44, 0.16, -0.1);
    ell(g, 0.48, stick + 0.09, 0.15, 0.13); fillC(g, ink, kind === 'gull' ? '#8fa0a6' : INK.ink); poly(g, [[-1.05, stick + 0.62], [-0.72, stick + 0.24], [-0.62, stick + 0.36]]); poly(g, [[0.85, stick + 0.75], [0.58, stick + 0.3], [0.72, stick + 0.3]]);
    fillC(g, ink, '#d9602a'); poly(g, [[0.58, stick + 0.13], [kind === 'gull' ? 0.8 : 1.0, stick + 0.05], [0.58, stick + 0.02]]); printC(g, ink, INK.ink); ell(g, 0.5, stick + 0.12, 0.028, 0.028);
  }, { w: 2.4, h: stick + 0.9 }, { seed, name: 'bird' });
}
/** A camel with a saddle. */
export function camel({ seed = 325, flip = false } = {}) {
  return piece((g, ink) => {
    g.scale(flip ? -1 : 1, 1);
    const c = '#c99a5c', dark = shade(c, -0.18);
    fillC(g, ink, dark); for (const x of [-0.95, 0.75]) rrect(g, x, 0, 0.26, 2.0, 0.1); fillC(g, ink, c); for (const x of [-1.25, 1.05]) rrect(g, x, 0, 0.28, 2.0, 0.1);
    ell(g, 0, 2.3, 1.55, 0.72); ell(g, -0.1, 2.95, 0.72, 0.75); ribbon(g, [[1.2, 2.3], [1.9, 2.1], [2.2, 2.8], [2.15, 3.7]], 0.5, 0.25); ell(g, 2.45, 3.8, 0.5, 0.25, -0.15); ribbon(g, [[-1.45, 2.5], [-1.75, 2.0], [-1.7, 1.5]], 0.12);
    fillC(g, ink, dark); ell(g, 2.12, 4.02, 0.1, 0.16); fillC(g, ink, INK.plum); poly(g, [[-0.85, 2.5], [0.65, 2.5], [0.5, 3.4], [0.1, 3.6], [-0.35, 3.6], [-0.7, 3.4]]); fillC(g, ink, INK.saffron); g.fillRect(-0.85, 2.42, 1.5, 0.2);
    printC(g, ink, INK.cream); for (let i = 0; i < 4; i++) poly(g, star8(-0.55 + i * 0.3, 2.95, 0.13)); for (let i = 0; i < 5; i++) { fillC(g, ink, i % 2 ? INK.teal : INK.terracotta); ell(g, -0.75 + i * 0.33, 2.34, 0.08, 0.13); }
    printC(g, ink, INK.ink); ell(g, 2.5, 3.9, 0.05, 0.05); bar(g, 2.6, 3.68, 2.9, 3.72, 0.04);
  }, { w: 6, h: 4.3 }, { seed, name: 'camel' });
}
export function sheep({ seed = 327, flip = false, col = INK.cream } = {}) {
  return piece((g, ink) => {
    g.scale(flip ? -1 : 1, 1);
    fillC(g, ink, '#4f443a'); for (const x of [-0.5, -0.25, 0.3, 0.55]) g.fillRect(x - 0.07, 0, 0.14, 0.6);
    fillC(g, ink, col); for (const [x, y, q] of [[-0.55, 0.95, 0.38], [0, 1.1, 0.45], [0.5, 0.98, 0.38], [0, 0.78, 0.5], [-0.35, 0.72, 0.35], [0.4, 0.72, 0.35]]) ell(g, x, y, q, q * 0.8);
    fillC(g, ink, '#4f443a'); ell(g, 0.98, 1.1, 0.24, 0.3, -0.4); ell(g, 0.78, 1.32, 0.16, 0.08, 0.4); fillC(g, ink, col); ell(g, 0.88, 1.38, 0.18, 0.13);
    printC(g, ink, INK.cream); ell(g, 1.04, 1.16, 0.05, 0.05); printC(g, ink, shade(col, -0.16)); for (const [x, y] of [[-0.4, 1.0], [0, 1.2], [0.35, 1.0], [-0.1, 0.8]]) ribbon(g, arcPts(x, y, 0.12, 0.09, 0, PI, 7), 0.04);
  }, { w: 2.6, h: 1.65 }, { seed, name: 'sheep' });
}
/** Little flags on a line between two poles. */
export function bunting({ seed = 323, w = 6, h = 4, n = 9 } = {}) {
  return piece((g, ink) => {
    const X = (t) => -w / 2 + 0.1 + (w - 0.2) * t, yy = (t) => h - 0.15 - Math.sin(PI * t) * 0.8, cols = [INK.terracotta, INK.saffron, INK.turquoise, INK.cream, INK.plum];
    for (let i = 0; i < n; i++) { const t = (i + 0.8) / (n + 0.6); fillC(g, ink, cols[i % 5]); poly(g, [[X(t) - 0.26, yy(t) + 0.05], [X(t) + 0.26, yy(t) + 0.05], [X(t), yy(t) - 0.75]]); }
    fillC(g, ink, '#7a5636'); g.fillRect(-w / 2, 0, 0.2, h); g.fillRect(w / 2 - 0.2, 0, 0.2, h); ell(g, -w / 2 + 0.1, h, 0.18, 0.18); ell(g, w / 2 - 0.1, h, 0.18, 0.18);
    fillC(g, ink, '#5a3a22'); ribbon(g, Array.from({ length: 21 }, (_, i) => [X(i / 20), yy(i / 20)]), 0.1);
  }, { w: w + 0.5, h: h + 0.25 }, { seed, name: 'bunting' });
}
/** A stand of wheat, w wide. */
export function wheat({ seed = 271, w = 1.4, h = 2 } = {}) {
  const r = rng(seed), n = Math.round(w * 8), ears = Array.from({ length: n }, () => [r(), r()]);
  return piece((g, ink) => {
    fillC(g, ink, '#a8893f'); g.fillRect(-w / 2, 0, w, h * 0.5);
    ears.forEach(([a, b], i) => {
      const x = -w / 2 + 0.08 + (w - 0.16) * i / (n - 1), t = x + (a - 0.5) * 0.4, y = h * (0.75 + b * 0.25);
      fillC(g, ink, i % 2 ? '#c9a24a' : '#b8923f'); bar(g, x, 0, t, y, 0.11); fillC(g, ink, i % 3 ? INK.saffron : '#f0cd74'); for (let k = 0; k < 3; k++) ell(g, t, y - k * 0.18, 0.13, 0.17);
    });
  }, { w: w + 0.8, h: h + 0.25 }, { seed, name: 'wheat' });
}
