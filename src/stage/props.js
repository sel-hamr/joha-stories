// Things: furniture, lamps and fires, food, what people carry, and what lies on the ground. Same stock, inks and units as
// pieces.js (Joha stands 3.6 tall, every piece stands on y = 0), all free to use in any tale.
import { INK, ell, fillC, piece, poly, printC, rrect, shade } from './pieces.js';
import { PI, arcPts, bar, horseshoe, lit, ribbon, star8 } from './cut.js';

// ---- furniture ---------------------------------------------------------------------------------------------------
/** The king's throne: a high winged back, a star in a sunburst, plum cushions, on two steps. */
export function throne({ seed = 221 } = {}) {
  return piece((g, ink) => {
    fillC(g, ink, INK.saffron); poly(g, [[-1.3, 0.8], [1.3, 0.8], [1.5, 4.0], [0.95, 4.6], [0.55, 4.45], [0, 5.4], [-0.55, 4.45], [-0.95, 4.6], [-1.5, 4.0]]);
    fillC(g, ink, INK.plum); poly(g, [[-1.0, 1.2], [1.0, 1.2], [1.12, 3.8], [0, 4.6], [-1.12, 3.8]]);
    printC(g, ink, '#93506a'); for (let y = 0; y < 5; y++) for (let x = -2; x <= 2; x++) ell(g, x * 0.4 + (y % 2) * 0.2, 1.6 + y * 0.5, 0.06, 0.06);
    fillC(g, ink, INK.copperLight); poly(g, star8(0, 3.9, 0.5, 0.45)); fillC(g, ink, INK.turquoise); ell(g, 0, 3.9, 0.17, 0.17);
    fillC(g, ink, '#93506a'); rrect(g, -1.15, 1.15, 2.3, 0.55, 0.2);
    fillC(g, ink, INK.saffron); for (const x of [-1.6, 1.2]) { rrect(g, x, 0.6, 0.4, 1.6, 0.12); ell(g, x + 0.2, 2.25, 0.3, 0.24); }
    fillC(g, ink, INK.teal); rrect(g, -1.9, 0.4, 3.8, 0.5, 0.06); fillC(g, ink, INK.cream); rrect(g, -2.4, 0, 4.8, 0.48, 0.06);
    printC(g, ink, INK.terracotta); for (let i = 0; i < 12; i++) { const x = -2.2 + i * 0.4; poly(g, [[x, 0.14], [x + 0.12, 0.25], [x, 0.36], [x - 0.12, 0.25]]); }
  }, { w: 5.2, h: 5.5 }, { seed, name: 'throne' });
}
/** A judge's bench: a carved front with a cloth and books on it. */
export function bench({ seed = 223, w = 5, h = 1.7, cloth = INK.moss } = {}) {
  return piece((g, ink) => {
    const book = (x, y, ww, c) => { fillC(g, ink, c); rrect(g, x, y, ww, 0.24, 0.04); printC(g, ink, INK.cream); g.fillRect(x + 0.08, y + 0.06, ww - 0.16, 0.05); };
    fillC(g, ink, '#7a5233'); g.fillRect(-w / 2, 0, w, h - 0.2);
    fillC(g, ink, '#936640'); for (let i = 0; i < 4; i++) poly(g, horseshoe(-w / 2 + w * (i + 0.5) / 4, 0.15, w * 0.13, h - 0.55));
    fillC(g, ink, '#a57a4c'); rrect(g, -w / 2 - 0.2, h - 0.35, w + 0.4, 0.3, 0.06);
    fillC(g, ink, cloth); poly(g, [[-1.1, h - 0.05], [1.1, h - 0.05], [0.95, 0.55], [0, 0.3], [-0.95, 0.55]]);
    printC(g, ink, INK.saffron); poly(g, star8(0, 0.95, 0.3, 0.5)); for (let i = -4; i <= 4; i++) g.fillRect(i * 0.22 - 0.02, h - 0.2, 0.05, 0.12);
    book(-w / 2 + 0.2, h - 0.08, 1.1, INK.terracotta); book(-w / 2 + 0.3, h + 0.14, 0.95, INK.indigo); book(-w / 2 + 0.18, h + 0.36, 1.05, INK.saffron);
  }, { w: w + 0.6, h: h + 0.7 }, { seed, name: 'bench' });
}
/** A brass balance on a stand. tip: how far the beam leans, degrees. */
export function scales({ seed = 225, tip = 0, h = 2.6 } = {}) {
  return piece((g, ink) => {
    const a = tip * PI / 180, x = Math.cos(a) * 1.15, y = Math.sin(a) * 1.15, t = h - 0.35;
    fillC(g, ink, INK.copper); poly(g, [[-0.6, 0], [0.6, 0], [0.2, 0.28], [-0.2, 0.28]]); bar(g, 0, 0.1, 0, h - 0.1, 0.16);
    fillC(g, ink, INK.saffron); ell(g, 0, h - 0.14, 0.14, 0.14); bar(g, -x, t - y, x, t + y, 0.14);
    for (const [sx, sy] of [[-x, t - y], [x, t + y]]) {
      fillC(g, ink, '#8a5a2c'); bar(g, sx, sy, sx - 0.42, sy - 1.05, 0.07); bar(g, sx, sy, sx + 0.42, sy - 1.05, 0.07);
      fillC(g, ink, INK.copperLight); g.beginPath(); g.ellipse(sx, sy - 1.0, 0.54, 0.3, 0, PI, 2 * PI); g.fill(); rrect(g, sx - 0.56, sy - 1.06, 1.12, 0.12, 0.05);
    }
  }, { w: 3.8, h: h + 0.7 }, { seed, name: 'scales' });
}
/** A round tray table set for tea: a tall pot and glasses. */
export function teaTable({ seed = 227 } = {}) {
  return piece((g, ink) => {
    fillC(g, ink, '#7a5233'); for (const x of [-0.7, 0, 0.7]) poly(g, [[x - 0.16, 0], [x + 0.16, 0], [x + 0.1, 0.8], [x - 0.1, 0.8]]);
    fillC(g, ink, INK.copper); ell(g, 0, 0.85, 1.25, 0.2); printC(g, ink, INK.copperLight); g.fillRect(-1.0, 0.86, 2.0, 0.05);
    fillC(g, ink, '#c9c2b4'); poly(g, [[-0.5, 0.95], [0.1, 0.95], [0.2, 1.35], [0.0, 1.65], [-0.4, 1.65], [-0.6, 1.35]]); poly(g, [[-0.35, 1.6], [-0.05, 1.6], [-0.2, 2.05]]); ell(g, -0.2, 2.05, 0.07, 0.07);
    ribbon(g, [[0.1, 1.15], [0.35, 1.25], [0.45, 1.5], [0.58, 1.58]], 0.13); ribbon(g, [[-0.52, 1.55], [-0.82, 1.5], [-0.82, 1.2], [-0.52, 1.1]], 0.09);
    printC(g, ink, INK.teal); g.fillRect(-0.52, 1.28, 0.65, 0.07);
    for (const [x, c] of [[-0.95, '#a7b867'], [0.45, INK.saffron], [0.75, '#a7b867']]) { fillC(g, ink, c); poly(g, [[x - 0.12, 0.95], [x + 0.12, 0.95], [x + 0.15, 1.3], [x - 0.15, 1.3]]); }
  }, { w: 2.8, h: 2.2 }, { seed, name: 'tea table' });
}
/** Two fat cushions, one on the other. */
export function cushions({ seed = 229, a = INK.plum, b = INK.saffron, w = 1.8 } = {}) {
  return piece((g, ink) => {
    const one = (y, ww, col, dot) => {
      fillC(g, ink, col); rrect(g, -ww / 2, y, ww, 0.5, 0.22); printC(g, ink, dot); for (let i = 0; i < 5; i++) poly(g, star8(-ww / 2 + ww * (i + 0.5) / 5, y + 0.25, 0.1));
      fillC(g, ink, dot); ell(g, -ww / 2, y + 0.25, 0.09, 0.09); ell(g, ww / 2, y + 0.25, 0.09, 0.09);
    };
    one(0, w, a, INK.saffron); one(0.42, w * 0.82, b, INK.terracotta);
  }, { w: w + 0.4, h: 1.1 }, { seed, name: 'cushions' });
}
/** A wooden bed with a striped blanket. */
export function bed({ seed = 231, w = 4, cover = INK.indigo } = {}) {
  return piece((g, ink) => {
    fillC(g, ink, '#7a5233'); g.fillRect(-w / 2, 0, 0.3, 2.0); g.fillRect(w / 2 - 0.3, 0, 0.3, 1.4); g.fillRect(-w / 2, 0.45, w, 0.3); ell(g, -w / 2 + 0.15, 2.05, 0.22, 0.2); ell(g, w / 2 - 0.15, 1.45, 0.2, 0.18);
    fillC(g, ink, INK.cream); rrect(g, -w / 2 + 0.25, 0.7, w - 0.5, 0.4, 0.12); rrect(g, -w / 2 + 0.3, 1.0, 1.0, 0.42, 0.18);
    fillC(g, ink, cover); rrect(g, -w / 2 + 1.2, 0.55, w - 1.5, 0.8, 0.16); printC(g, ink, INK.saffron); for (let i = 0; i < 5; i++) g.fillRect(-w / 2 + 1.45 + i * (w - 1.9) / 5, 0.58, 0.12, 0.74);
  }, { w: w + 0.4, h: 2.4 }, { seed, name: 'bed' });
}
/** A painted chest with an iron lock. */
export function chest({ seed = 233, w = 2.2, col = INK.teal } = {}) {
  return piece((g, ink) => {
    fillC(g, ink, '#6b4628'); g.fillRect(-w / 2 + 0.1, 0, 0.3, 0.2); g.fillRect(w / 2 - 0.4, 0, 0.3, 0.2);
    fillC(g, ink, col); g.fillRect(-w / 2, 0.12, w, 0.9); fillC(g, ink, shade(col, -0.12)); g.beginPath(); g.ellipse(0, 1.0, w / 2, 0.5, 0, 0, PI); g.fill();
    fillC(g, ink, INK.saffron); g.fillRect(-w / 2, 0.92, w, 0.14); for (const x of [-w * 0.32, w * 0.26]) g.fillRect(x, 0.12, 0.14, 1.2);
    fillC(g, ink, '#8b8b8b'); rrect(g, -0.17, 0.62, 0.34, 0.4, 0.06); printC(g, ink, INK.ink); ell(g, 0, 0.82, 0.05, 0.08);
  }, { w: w + 0.1, h: 1.6 }, { seed, name: 'chest' });
}
/** A tall cupboard with latticed doors. */
export function cupboard({ seed = 235, w = 2.4, h = 4.2, col = '#8a5f3a' } = {}) {
  return piece((g, ink) => {
    fillC(g, ink, shade(col, -0.2)); g.fillRect(-w / 2 + 0.1, 0, 0.3, 0.3); g.fillRect(w / 2 - 0.4, 0, 0.3, 0.3);
    fillC(g, ink, col); g.fillRect(-w / 2, 0.2, w, h - 0.6); fillC(g, ink, INK.terracotta); poly(g, [[-w / 2 - 0.15, h - 0.45], [w / 2 + 0.15, h - 0.45], [w / 2 - 0.1, h - 0.15], [0, h], [-w / 2 + 0.1, h - 0.15]]);
    for (const s of [-1, 1]) {
      const x = s * w / 4, q = w * 0.17;
      fillC(g, ink, shade(col, 0.14)); rrect(g, x - w * 0.2, 0.45, w * 0.4, h - 1.15, 0.05); printC(g, ink, shade(col, -0.3));
      for (let i = 0; i < 6; i++) { const y = 0.6 + i * (h - 1.5) / 6; bar(g, x - q, y, x + q, y + 0.35, 0.05); bar(g, x + q, y, x - q, y + 0.35, 0.05); }
      fillC(g, ink, INK.saffron); ell(g, s * 0.14, h * 0.45, 0.08, 0.08);
    }
  }, { w: w + 0.5, h: h + 0.1 }, { seed, name: 'cupboard' });
}
/** A rolled mattress tied with cord. */
export function bedroll({ seed = 237, w = 2.4 } = {}) {
  return piece((g, ink) => {
    fillC(g, ink, INK.cream); rrect(g, -w / 2, 0, w, 0.95, 0.42); printC(g, ink, INK.indigo); for (let i = 0; i < 7; i++) g.fillRect(-w / 2 + 0.5 + i * (w - 0.8) / 7, 0.04, 0.1, 0.87);
    fillC(g, ink, INK.terracotta); for (const x of [-w * 0.2, w * 0.28]) g.fillRect(x - 0.06, 0, 0.12, 0.95);
    fillC(g, ink, '#e3d2ae'); ell(g, -w / 2 + 0.28, 0.48, 0.28, 0.42); printC(g, ink, '#b59a6a'); ribbon(g, arcPts(-w / 2 + 0.28, 0.48, 0.15, 0.24, 0, 5.2, 12), 0.05);
  }, { w: w + 0.2, h: 1.05 }, { seed, name: 'bedroll' });
}
/** The thief's sack, bulging with other people's things. */
export function sack({ seed = 239, s = 1, col = '#b79a68' } = {}) {
  return piece((g, ink) => {
    g.scale(s, s);
    fillC(g, ink, INK.copper); ell(g, 0.45, 1.75, 0.3, 0.26); fillC(g, ink, INK.terracotta); bar(g, -0.35, 1.5, -0.5, 2.15, 0.22);
    fillC(g, ink, col); poly(g, [[-0.85, 0], [0.85, 0], [1.1, 0.6], [0.95, 1.2], [0.4, 1.55], [0.55, 1.85], [-0.5, 1.85], [-0.4, 1.55], [-0.95, 1.2], [-1.1, 0.6]]); ell(g, 0, 0.7, 1.12, 0.69);
    fillC(g, ink, '#7a5636'); rrect(g, -0.46, 1.48, 0.92, 0.16, 0.06); fillC(g, ink, INK.olive); poly(g, [[0.1, 0.4], [0.6, 0.35], [0.65, 0.8], [0.15, 0.85]]);
    printC(g, ink, INK.cream); for (const [x, y] of [[0.17, 0.47], [0.52, 0.43], [0.57, 0.74], [0.22, 0.78]]) ell(g, x, y, 0.03, 0.03);
    printC(g, ink, shade(col, -0.25)); bar(g, -0.5, 0.3, -0.35, 1.2, 0.05); bar(g, -0.1, 0.2, -0.05, 1.25, 0.04);
  }, { w: 2.5 * s, h: 2.3 * s }, { seed, name: 'sack' });
}
/** A stack of great books, with a globe on top. */
export function books({ seed = 329, globe = true } = {}) {
  return piece((g, ink) => {
    [[INK.indigo, 0, 2.2], [INK.terracotta, 0.42, 1.9], [INK.teal, 0.84, 2.05], [INK.saffron, 1.26, 1.6]].forEach(([c, y, w], i) => { const x = -w / 2 + (i % 2 ? 0.12 : -0.08); fillC(g, ink, c); rrect(g, x, y, w, 0.44, 0.07); fillC(g, ink, INK.cream); g.fillRect(x + 0.16, y + 0.1, w - 0.16, 0.22); printC(g, ink, '#c9b184'); g.fillRect(x + 0.16, y + 0.2, w - 0.16, 0.03); });
    if (!globe) return;
    fillC(g, ink, '#7a5636'); g.fillRect(-0.5, 1.66, 1.0, 0.16); g.fillRect(-0.07, 1.7, 0.14, 0.4); ribbon(g, arcPts(0, 2.75, 0.8, 0.8, -PI * 0.55, PI * 0.5, 16), 0.14); fillC(g, ink, INK.turquoise); ell(g, 0, 2.75, 0.74, 0.74);
    fillC(g, ink, INK.olive); ell(g, -0.2, 2.95, 0.3, 0.2, 0.4); ell(g, 0.25, 2.5, 0.22, 0.26); printC(g, ink, INK.deepIndigo); ribbon(g, arcPts(0, 2.75, 0.7, 0.16, PI, 2 * PI, 12), 0.035);
  }, { w: 2.6, h: globe ? 3.75 : 1.8 }, { seed, name: 'books' });
}
/** Three poles with a hook, for a pot hung far too high. */
export function tripod({ seed = 331, h = 5.2 } = {}) {
  return piece((g, ink) => { fillC(g, ink, '#7a5636'); bar(g, -1.7, 0, 0.15, h, 0.2); bar(g, 1.7, 0, -0.15, h, 0.2); fillC(g, ink, '#d8c39a'); rrect(g, -0.32, h - 0.45, 0.64, 0.28, 0.08); fillC(g, ink, '#5a4a3a'); bar(g, 0.02, h - 0.3, 0.02, h - 1.35, 0.08); }, { w: 3.8, h: h + 0.1 }, { seed, name: 'tripod' });
}

// ---- lights ------------------------------------------------------------------------------------------------------
/** A wrought street lamp: a glass lantern on a curled post. The light it sheds is the set's `lamp`. */
export function streetLamp({ seed = 241, h = 5.2 } = {}) {
  const pane = [[-0.3, h - 1.35], [0.3, h - 1.35], [0.44, h - 0.55], [-0.44, h - 0.55]];
  return lit((g, ink) => {
    const iron = '#3f4a4a';
    fillC(g, ink, iron); poly(g, [[-0.55, 0], [0.55, 0], [0.3, 0.35], [-0.3, 0.35]]); bar(g, 0, 0.2, 0, h - 1.3, 0.2); ell(g, 0, 0.9, 0.22, 0.14); ell(g, 0, h - 2.1, 0.2, 0.12);
    ribbon(g, arcPts(-0.45, h - 1.75, 0.4, 0.34, 0, PI * 1.5, 14), 0.1); ribbon(g, arcPts(0.45, h - 1.75, 0.4, 0.34, PI, -PI * 0.5, 14), 0.1);
    fillC(g, ink, '#ffdf94'); poly(g, pane); printC(g, ink, '#fff6d8'); ell(g, 0, h - 0.98, 0.1, 0.22);
    fillC(g, ink, iron); bar(g, -0.3, h - 1.35, -0.44, h - 0.55, 0.08); bar(g, 0.3, h - 1.35, 0.44, h - 0.55, 0.08); g.fillRect(-0.4, h - 1.45, 0.8, 0.14); poly(g, [[-0.62, h - 0.58], [0.62, h - 0.58], [0.18, h - 0.18], [-0.18, h - 0.18]]); ell(g, 0, h - 0.14, 0.1, 0.12);
  }, { w: 2, h: h + 0.1 }, (g) => poly(g, pane), { seed, name: 'street lamp', glow: 1.4 });
}
/** A small lantern to carry, its ring at the top (y 1.1). */
export function handLamp({ seed = 243 } = {}) {
  const pane = [[-0.2, 0.16], [0.2, 0.16], [0.26, 0.72], [-0.26, 0.72]];
  return lit((g, ink) => {
    fillC(g, ink, '#ffdf94'); poly(g, pane); fillC(g, ink, INK.copper); g.fillRect(-0.3, 0, 0.6, 0.18); poly(g, [[-0.36, 0.7], [0.36, 0.7], [0.1, 1.0], [-0.1, 1.0]]); g.fillRect(-0.035, 0.1, 0.07, 0.65); ell(g, 0, 1.08, 0.12, 0.12);
  }, { w: 0.9, h: 1.25 }, (g) => poly(g, pane), { seed, name: 'lamp', glow: 1.4, contact: null });
}
/** A candle in a dish. h: its height without the flame. */
export function candle({ seed = 245, h = 1.3 } = {}) {
  const flame = (g) => { poly(g, [[0, h + 0.75], [0.17, h + 0.32], [0.11, h + 0.1], [-0.11, h + 0.1], [-0.17, h + 0.32]]); ell(g, 0, h + 0.25, 0.17, 0.18); };
  return lit((g, ink) => {
    fillC(g, ink, INK.copper); ell(g, 0, 0.1, 0.55, 0.1); ribbon(g, arcPts(0.6, 0.2, 0.18, 0.17, 0, 2 * PI, 12), 0.08);
    fillC(g, ink, '#f5e6c6'); g.fillRect(-0.18, 0.1, 0.36, h - 0.1); ell(g, -0.1, h - 0.16, 0.12, 0.2); fillC(g, ink, '#5a3a22'); g.fillRect(-0.025, h - 0.05, 0.05, 0.25);
    fillC(g, ink, '#f2a13c'); flame(g); fillC(g, ink, '#ffe7a0'); ell(g, 0, h + 0.24, 0.08, 0.14);
  }, { w: 1.7, h: h + 0.85 }, flame, { seed, name: 'candle', glow: 1.6 });
}
/** A wood fire. */
export function fire({ seed = 247, s = 1 } = {}) {
  const tongue = (g, x, w, h) => poly(g, [[x - w, 0.2], [x - w * 1.1, h * 0.35], [x - w * 0.3, h * 0.7], [x + w * 0.1, h], [x + w * 0.5, h * 0.6], [x + w * 1.1, h * 0.35], [x + w, 0.2]].map(([a, b]) => [a * s, b * s]));
  return lit((g, ink) => {
    fillC(g, ink, '#d9602a'); tongue(g, 0, 0.55, 1.5); tongue(g, -0.45, 0.35, 1.0); tongue(g, 0.45, 0.35, 1.1);
    fillC(g, ink, INK.saffron); tongue(g, 0.02, 0.32, 1.0); fillC(g, ink, '#fff0b8'); tongue(g, 0, 0.16, 0.6);
    fillC(g, ink, '#5f3d22'); bar(g, -0.9 * s, 0.12 * s, 0.8 * s, 0.3 * s, 0.22 * s); bar(g, 0.9 * s, 0.12 * s, -0.8 * s, 0.3 * s, 0.22 * s);
  }, { w: 2.2 * s, h: 1.6 * s }, (g) => { tongue(g, 0, 0.5, 1.45); tongue(g, -0.45, 0.3, 0.95); tongue(g, 0.45, 0.3, 1.05); }, { seed, name: 'fire', glow: 1.3, glowColor: '#ff9a3c' });
}
/** A clay oven with a fire in its mouth. */
export function oven({ seed = 333 } = {}) {
  const mouth = horseshoe(0, 0.35, 1.0, 1.15);
  return lit((g, ink) => {
    fillC(g, ink, '#c07d52'); g.beginPath(); g.ellipse(0, 0.4, 1.6, 2.2, 0, 0, PI); g.fill(); g.fillRect(-1.75, 0, 3.5, 0.5); g.fillRect(0.5, 1.8, 0.5, 1.5); fillC(g, ink, '#a5653e'); g.fillRect(0.42, 3.1, 0.66, 0.24); g.fillRect(-1.75, 0.35, 3.5, 0.16);
    fillC(g, ink, '#7a4a2c'); poly(g, horseshoe(0, 0.3, 1.3, 1.45)); fillC(g, ink, '#e0742e'); poly(g, mouth); fillC(g, ink, INK.saffron); poly(g, [[-0.35, 0.4], [0.35, 0.4], [0.2, 0.85], [0.02, 1.15], [-0.18, 0.8]]);
    printC(g, ink, '#e0a97c'); for (let i = 0; i < 5; i++) poly(g, star8(-1.1 + i * 0.55, 1.95 - Math.abs(i - 2) * 0.22, 0.12));
  }, { w: 3.7, h: 3.45 }, (g) => poly(g, mouth), { seed, name: 'oven', glow: 1.2, glowColor: '#ff9a3c' });
}
/** A curl of steam or smoke. stick: how high on a stick it floats. */
export function steam({ seed = 249, h = 2.2, col = '#f4ead6', stick = 0 } = {}) {
  return piece((g, ink) => {
    if (stick) { fillC(g, ink, '#7a5636'); g.fillRect(-0.04, 0, 0.08, stick + 0.2); }
    fillC(g, ink, col); ribbon(g, Array.from({ length: 22 }, (_, i) => { const u = i / 21; return [Math.sin(u * 6.5) * (0.12 + 0.32 * u), stick + u * h]; }), 0.34, 0.45); ell(g, Math.sin(6.5) * 0.44, stick + h, 0.2, 0.17);
  }, { w: 2.6, h: stick + h + 0.5 }, { seed, name: 'steam', contact: null });
}
/** A crescent moon on a stick. */
export function crescent({ seed = 351, r = 1.0, stick: st = 5 } = {}) {
  const moon = [...arcPts(0, st, r, r, -PI * 0.5, -PI * 1.5, 24), ...arcPts(0, st, r * 0.42, r, PI * 0.5, PI * 1.5, 24).slice(1, -1)];
  return lit((g, ink) => { fillC(g, ink, '#5a4a3a'); g.fillRect(-r * 0.75, 0, 0.12, st); fillC(g, ink, '#f6e7b4'); poly(g, moon); printC(g, ink, '#dcc98c'); ell(g, -r * 0.72, st + 0.1, r * 0.1, r * 0.16); ell(g, -r * 0.6, st - r * 0.45, r * 0.08, r * 0.1); }, { w: r * 2.4, h: st + r + 0.1 }, (g) => poly(g, moon), { seed, name: 'crescent', glow: 1.2, glowColor: '#ffe9b0' });
}

// ---- the kitchen and the market ----------------------------------------------------------------------------------
/** A great cauldron on legs over a fire, with a ladle in it. */
export function cauldron({ seed = 251, s = 1, col = '#6d6259' } = {}) {
  return piece((g, ink) => {
    g.scale(s, s);
    fillC(g, ink, '#d9602a'); for (const [x, h] of [[-0.5, 0.8], [0, 1.0], [0.5, 0.75]]) poly(g, [[x - 0.32, 0.1], [x - 0.3, h * 0.5], [x, h], [x + 0.32, h * 0.45], [x + 0.32, 0.1]]);
    fillC(g, ink, '#5f3d22'); bar(g, -1.1, 0.12, 1.1, 0.24, 0.2); bar(g, 1.1, 0.12, -1.1, 0.24, 0.2);
    fillC(g, ink, '#8f6a42'); bar(g, 0.4, 1.9, 1.0, 3.0, 0.16);
    fillC(g, ink, col); for (const x of [-0.85, 0.85]) poly(g, [[x - 0.12, 0], [x + 0.12, 0], [x * 0.9 + 0.16, 1.1], [x * 0.9 - 0.16, 1.1]]); ell(g, 0, 1.35, 1.3, 0.85);
    fillC(g, ink, '#e8c98e'); ell(g, 0, 2.02, 1.02, 0.2); fillC(g, ink, shade(col, -0.15)); rrect(g, -1.3, 1.78, 2.6, 0.24, 0.1);
    printC(g, ink, shade(col, 0.2)); ell(g, -0.6, 1.4, 0.2, 0.36, 0.3); printC(g, ink, INK.copper); for (let i = -2; i <= 2; i++) poly(g, star8(i * 0.42, 1.2, 0.13));
  }, { w: 3 * s, h: 3.2 * s }, { seed, name: 'cauldron' });
}
const GOODS = {
  fish: (g, ink, x, y, i) => { fillC(g, ink, i % 2 ? '#87a0a6' : '#a9bcc0'); ell(g, x, y + 0.16, 0.36, 0.15); poly(g, [[x + 0.28, y + 0.16], [x + 0.5, y + 0.34], [x + 0.5, y]]); printC(g, ink, INK.ink); ell(g, x - 0.22, y + 0.19, 0.03, 0.03); },
  bread: (g, ink, x, y, i) => { fillC(g, ink, i % 2 ? '#c98a4a' : '#d9a05c'); ell(g, x, y + 0.17, 0.38, 0.2); printC(g, ink, '#a8682f'); for (const d of [-0.14, 0.02, 0.18]) bar(g, x + d - 0.04, y + 0.08, x + d + 0.04, y + 0.28, 0.04); },
  fruit: (g, ink, x, y, i) => { fillC(g, ink, [INK.saffron, INK.terracotta, INK.olive, INK.plum][i % 4]); for (const [dx, dy] of [[-0.18, 0.14], [0.18, 0.14], [0, 0.38]]) ell(g, x + dx, y + dy, 0.19, 0.18); },
  eggs: (g, ink, x, y) => { fillC(g, ink, INK.cream); for (const [dx, dy] of [[-0.18, 0.16], [0.18, 0.16], [0, 0.4]]) ell(g, x + dx, y + dy, 0.15, 0.2); },
};
/** A market stall and its counter. goods: 'fish' | 'bread' | 'fruit' | 'eggs' | 'cloth'. a, b: the awning's stripes. */
export function bazaar({ seed = 253, w = 5, h = 4.3, goods = 'fruit', a = INK.teal, b = INK.cream } = {}) {
  return piece((g, ink) => {
    const row = (y, n) => { for (let i = 0; i < n; i++) GOODS[goods](g, ink, -w / 2 + 0.6 + i * (w - 1.2) / (n - 1), y, i); };
    fillC(g, ink, '#e6d3ab'); g.fillRect(-w / 2 + 0.2, 0.8, w - 0.4, h - 1.6);
    if (goods === 'cloth') [INK.plum, INK.saffron, INK.teal, INK.terracotta, INK.indigo].forEach((c, i) => { const x = -w / 2 + 0.45 + i * (w - 0.9) / 5, ww = (w - 0.9) / 5 - 0.12; fillC(g, ink, c); g.fillRect(x, 1.35, ww, h - 2.3); printC(g, ink, shade(c, 0.25)); for (let k = 0; k < 3; k++) g.fillRect(x, 1.7 + k * 0.5, ww, 0.09); });
    else { fillC(g, ink, '#a57a4c'); g.fillRect(-w / 2 + 0.15, 2.3, w - 0.3, 0.14); row(2.42, 5); }
    fillC(g, ink, '#7a5636'); g.fillRect(-w / 2, 0, 0.24, h - 0.5); g.fillRect(w / 2 - 0.24, 0, 0.24, h - 0.5);
    fillC(g, ink, '#8a5f3a'); g.fillRect(-w / 2 - 0.1, 0, w + 0.2, 1.15); if (goods !== 'cloth') row(1.12, 6);
    fillC(g, ink, '#a57a4c'); g.fillRect(-w / 2 - 0.2, 0.98, w + 0.4, 0.2); fillC(g, ink, a); poly(g, [[-w * 0.3, 1.0], [w * 0.3, 1.0], [w * 0.26, 0.3], [0, 0.15], [-w * 0.26, 0.3]]); printC(g, ink, b); for (let i = -3; i <= 3; i++) poly(g, star8(i * w * 0.07, 0.65, 0.13));
    const n = 7, aw = w + 0.7; for (let i = 0; i < n; i++) { fillC(g, ink, i % 2 ? b : a); poly(g, [[-aw / 2 + aw * i / n, h - 0.95], [-aw / 2 + aw * (i + 1) / n, h - 0.95], [-w * 0.46 + w * 0.92 * (i + 1) / n, h], [-w * 0.46 + w * 0.92 * i / n, h]]); ell(g, -aw / 2 + aw * (i + 0.5) / n, h - 0.95, aw / n / 2, 0.24); }
  }, { w: w + 1, h: h + 0.1 }, { seed, name: 'bazaar' });
}
/** A fish standing on its tail, to hold or to lay down. price: the fishmonger's ticket tied to its tail. */
export function fish({ seed = 255, s = 1, col = '#8fb0b4', price = false } = {}) {
  return piece((g, ink) => {
    g.scale(s, s);
    fillC(g, ink, INK.terracotta); poly(g, [[0, 0.45], [0.42, 0], [0.18, 0.12], [0, 0.02], [-0.18, 0.12], [-0.42, 0]]); poly(g, [[0.3, 1.0], [0.62, 0.85], [0.36, 1.5]]);
    fillC(g, ink, col); ell(g, 0, 1.2, 0.42, 0.88); fillC(g, ink, '#e6ecdf'); ell(g, -0.16, 1.15, 0.2, 0.66);
    if (price) { fillC(g, ink, '#7a4f2c'); bar(g, -0.05, 0.4, 0.62, 0.42, 0.07); fillC(g, ink, '#fff3d2'); poly(g, [[0.5, 0.42], [0.66, 0.66], [1.2, 0.66], [1.2, 0.14], [0.66, 0.14]]); printC(g, ink, INK.terracotta); ell(g, 0.9, 0.4, 0.14, 0.14); ell(g, 0.62, 0.41, 0.035, 0.035); }
    { printC(g, ink, shade(col, -0.25)); for (let r = 0; r < 4; r++) for (let i = -1; i <= 1; i++) ribbon(g, arcPts(i * 0.22 + (r % 2) * 0.11, 0.75 + r * 0.22, 0.1, 0.08, PI, 2 * PI, 6), 0.035); }
    printC(g, ink, INK.beard); ell(g, 0.14, 1.75, 0.1, 0.1); printC(g, ink, INK.ink); ell(g, 0.15, 1.76, 0.05, 0.05); ribbon(g, [[-0.16, 1.93], [-0.02, 1.88], [0.1, 1.95]], 0.04);
  }, { w: 2.5 * s, h: 2.15 * s }, { seed, name: 'fish', contact: null });
}
/** A basket heaped with: 'eggs' | 'bread' | 'fish' | 'lemons'. */
export function basket({ seed = 263, of = 'eggs', s = 1 } = {}) {
  return piece((g, ink) => {
    g.scale(s, s);
    [[-0.55, 0.7], [0, 0.72], [0.55, 0.7], [-0.28, 0.95], [0.28, 0.95], [0, 1.14]].forEach(([x, y], i) => {
      if (of === 'eggs') { fillC(g, ink, i % 2 ? '#e2bf92' : INK.cream); ell(g, x, y, 0.25, 0.3); } else if (of === 'bread') { fillC(g, ink, i % 2 ? '#c98a4a' : '#d9a05c'); ell(g, x, y, 0.36, 0.2, 0.2); }
      else if (of === 'fish') { fillC(g, ink, i % 2 ? '#87a0a6' : '#a9bcc0'); ell(g, x, y, 0.4, 0.15, 0.5 - i * 0.2); } else { fillC(g, ink, INK.saffron); ell(g, x, y, 0.24, 0.21); }
    });
    fillC(g, ink, '#b8894c'); poly(g, [[-0.68, 0], [0.68, 0], [0.92, 0.66], [-0.92, 0.66]]); fillC(g, ink, '#d2a865'); rrect(g, -0.97, 0.55, 1.94, 0.17, 0.07);
    printC(g, ink, '#7a5636'); for (let i = 0; i < 3; i++) g.fillRect(-0.76, 0.1 + i * 0.15, 1.52, 0.045); for (let i = -4; i <= 4; i++) g.fillRect(i * 0.17 - 0.02, 0.04, 0.04, 0.5);
  }, { w: 2.2 * s, h: 1.5 * s }, { seed, name: 'basket' });
}
/** One egg, standing. crack: half open, a chick looking out. */
export function egg({ seed = 265, s = 1, crack = false } = {}) {
  return piece((g, ink) => {
    g.scale(s, s);
    if (crack) { fillC(g, ink, INK.saffron); ell(g, 0, 0.62, 0.3, 0.32); fillC(g, ink, '#d9602a'); poly(g, [[-0.07, 0.64], [0.07, 0.64], [0, 0.52]]); printC(g, ink, INK.ink); ell(g, -0.12, 0.74, 0.04, 0.05); ell(g, 0.12, 0.74, 0.04, 0.05); }
    fillC(g, ink, INK.cream); if (crack) poly(g, [...arcPts(0, 0.42, 0.4, 0.42, PI, 2 * PI, 14), [0.3, 0.55], [0.18, 0.42], [0.05, 0.56], [-0.1, 0.42], [-0.24, 0.55]]); else { ell(g, 0, 0.46, 0.38, 0.46); g.beginPath(); g.ellipse(0, 0.5, 0.36, 0.56, 0, 0, PI); g.fill(); }
    printC(g, ink, '#dcc49a'); for (const [x, y] of [[-0.18, 0.25], [0.12, 0.18], [0.2, 0.36]]) ell(g, x, y, 0.04, 0.03);
  }, { w: 1.0 * s, h: 1.15 * s }, { seed, name: 'egg' });
}
export function chick({ seed = 267, flip = false } = {}) {
  return piece((g, ink) => {
    g.scale(flip ? -1 : 1, 1);
    fillC(g, ink, '#d9602a'); g.fillRect(-0.12, 0, 0.06, 0.2); g.fillRect(0.06, 0, 0.06, 0.2); fillC(g, ink, '#f0c04e'); ell(g, 0, 0.36, 0.28, 0.22); ell(g, 0.16, 0.6, 0.18, 0.17); fillC(g, ink, INK.ochre); ell(g, -0.06, 0.38, 0.15, 0.1, 0.3);
    fillC(g, ink, '#d9602a'); poly(g, [[0.32, 0.62], [0.46, 0.57], [0.32, 0.52]]); printC(g, ink, INK.ink); ell(g, 0.21, 0.64, 0.03, 0.03);
  }, { w: 1, h: 0.85 }, { seed, name: 'chick' });
}
/** A cock with a sickle tail. */
export function rooster({ seed = 269, flip = false } = {}) {
  return piece((g, ink) => {
    g.scale(flip ? -1 : 1, 1);
    fillC(g, ink, INK.saffron); g.fillRect(-0.16, 0, 0.09, 0.5); g.fillRect(0.1, 0, 0.09, 0.5);
    for (const [c, x, y] of [[INK.teal, 1.0, 1.75], [INK.indigo, 1.12, 1.35], [INK.moss, 0.95, 1.0]]) { fillC(g, ink, c); ribbon(g, [[-0.35, 0.85], [-0.7, y * 0.95], [-x, y], [-(x + 0.2), y - 0.4]], 0.26, 0.4); }
    fillC(g, ink, INK.terracotta); ell(g, 0, 0.85, 0.58, 0.44); poly(g, [[0.2, 0.8], [0.62, 1.0], [0.62, 1.65], [0.28, 1.6]]); ell(g, 0.45, 1.65, 0.23, 0.22); fillC(g, ink, INK.rust); ell(g, -0.08, 0.88, 0.34, 0.22, 0.3);
    fillC(g, ink, '#c23a2a'); for (const [x, y] of [[0.3, 1.86], [0.45, 1.93], [0.6, 1.86]]) ell(g, x, y, 0.1, 0.11); ell(g, 0.6, 1.42, 0.08, 0.13); fillC(g, ink, INK.saffron); poly(g, [[0.64, 1.7], [0.9, 1.62], [0.64, 1.54]]); printC(g, ink, INK.ink); ell(g, 0.5, 1.7, 0.04, 0.04);
  }, { w: 3, h: 2.2 }, { seed, name: 'rooster' });
}
const dish = (g, ink) => { fillC(g, ink, INK.turquoise); rrect(g, -1.0, 0, 2.0, 0.22, 0.1); printC(g, ink, INK.cream); for (let i = 0; i < 7; i++) ell(g, -0.78 + i * 0.26, 0.11, 0.05, 0.05); };
/** A plate stacked with honey cakes. */
export function cakes({ seed = 273, s = 1 } = {}) {
  return piece((g, ink) => {
    g.scale(s, s);
    [[-0.66, 0.3], [-0.22, 0.3], [0.22, 0.3], [0.66, 0.3], [-0.44, 0.5], [0, 0.5], [0.44, 0.5], [-0.22, 0.7], [0.22, 0.7], [0, 0.9]].forEach(([x, y], i) => { fillC(g, ink, i % 2 ? '#c98a3a' : '#dba252'); poly(g, [[x - 0.3, y], [x, y - 0.2], [x + 0.3, y], [x, y + 0.23]]); printC(g, ink, INK.olive); ell(g, x, y + 0.02, 0.06, 0.05); });
    dish(g, ink);
  }, { w: 2.2 * s, h: 1.4 * s }, { seed, name: 'cakes', contact: null });
}
/** The same plate, with only crumbs on it. */
export function plate({ seed = 275, s = 1 } = {}) {
  return piece((g, ink) => { g.scale(s, s); dish(g, ink); fillC(g, ink, '#dba252'); for (const x of [-0.35, 0.1, 0.4]) ell(g, x, 0.26, 0.09, 0.07); }, { w: 2.2 * s, h: 0.5 * s }, { seed, name: 'plate', contact: null });
}
/** A copper tray with a round honey cake in quarters. taken: quarters already eaten. */
export function bigTray({ seed = 277, r = 1.4, taken = 0 } = {}) {
  return piece((g, ink) => {
    const at = (a, d) => [Math.cos(a) * d, r + Math.sin(a) * d];
    fillC(g, ink, INK.copper); ell(g, 0, r, r, r); fillC(g, ink, INK.copperLight); ell(g, 0, r, r * 0.9, r * 0.9);
    for (let q = taken; q < 4; q++) {
      const a = PI / 2 + q * PI / 2 + 0.05;
      fillC(g, ink, '#c98a3a'); poly(g, [at(a + 0.73, 0.07), ...arcPts(0, r, r * 0.8, r * 0.8, a, a + PI / 2 - 0.1, 8)]);
      printC(g, ink, '#f0cd84'); for (let i = 0; i < 6; i++) { const [x, y] = at(a + 0.25 + (i % 3) * 0.45, r * (i < 3 ? 0.34 : 0.62)); poly(g, [[x, y + 0.1], [x + 0.1, y], [x, y - 0.1], [x - 0.1, y]]); }
    }
  }, { w: r * 2 + 0.1, h: r * 2 + 0.1 }, { seed, name: 'tray' });
}

// ---- things in the hand ------------------------------------------------------------------------------------------
const held = (draw, w, h, name) => ({ seed = 281, s = 1 } = {}) => piece((g, ink) => { g.scale(s, s); draw(g, ink); }, { w: w * s, h: h * s }, { seed, name, contact: null });
export const coinBag = held((g, ink) => { fillC(g, ink, INK.terracotta); ell(g, 0, 0.36, 0.36, 0.36); poly(g, [[-0.14, 0.6], [0.14, 0.6], [0.24, 0.9], [-0.24, 0.9]]); fillC(g, ink, INK.saffron); rrect(g, -0.2, 0.6, 0.4, 0.1, 0.04); ell(g, 0, 0.36, 0.15, 0.15); }, 0.8, 0.95, 'coin bag');
export const coin = held((g, ink) => { fillC(g, ink, INK.saffron); ell(g, 0, 0.25, 0.25, 0.25); printC(g, ink, '#a8732e'); poly(g, star8(0, 0.25, 0.13)); }, 0.6, 0.6, 'coin');
export const stick = held((g, ink) => { fillC(g, ink, '#8f6a42'); bar(g, 0, 0, 0, 2.9, 0.14); ell(g, 0, 2.86, 0.14, 0.13); printC(g, ink, '#6b4628'); for (let i = 1; i < 5; i++) g.fillRect(-0.07, 0.6 * i, 0.14, 0.05); }, 0.6, 3.05, 'stick');
export const loaf = held((g, ink) => { fillC(g, ink, '#d9a05c'); ell(g, 0, 0.3, 0.46, 0.29); printC(g, ink, '#a8682f'); for (const d of [-0.2, 0, 0.2]) bar(g, d - 0.06, 0.16, d + 0.06, 0.44, 0.05); }, 1, 0.65, 'loaf');
export const scroll = held((g, ink) => { fillC(g, ink, '#f1e2bd'); g.fillRect(-0.34, 0.1, 0.68, 1.1); fillC(g, ink, '#dcc595'); rrect(g, -0.44, 0, 0.88, 0.2, 0.09); rrect(g, -0.44, 1.1, 0.88, 0.2, 0.09); printC(g, ink, '#7a5a3a'); for (let i = 0; i < 4; i++) g.fillRect(-0.24, 0.36 + i * 0.18, 0.48 - (i % 2) * 0.14, 0.05); }, 1, 1.35, 'scroll');
export const tray = held((g, ink) => { fillC(g, ink, '#c98a4a'); ell(g, -0.35, 0.34, 0.3, 0.22); fillC(g, ink, INK.cream); ell(g, 0.28, 0.36, 0.36, 0.26); fillC(g, ink, INK.copper); rrect(g, -0.95, 0, 1.9, 0.2, 0.08); printC(g, ink, INK.copperLight); g.fillRect(-0.75, 0.1, 1.5, 0.045); }, 2.1, 0.75, 'tray');
export const bigKey = held((g, ink) => { fillC(g, ink, INK.saffron); ell(g, 0, 1.12, 0.34, 0.34); g.fillRect(-0.08, 0, 0.16, 0.95); g.fillRect(0, 0.02, 0.34, 0.15); g.fillRect(0, 0.3, 0.26, 0.14); printC(g, ink, '#7a4f1c'); ell(g, 0, 1.12, 0.15, 0.15); }, 0.9, 1.5, 'key');
export const drum = held((g, ink) => { fillC(g, ink, INK.terracotta); g.fillRect(-0.55, 0.08, 1.1, 0.85); fillC(g, ink, INK.cream); ell(g, 0, 0.95, 0.6, 0.16); fillC(g, ink, INK.saffron); ell(g, 0, 0.12, 0.56, 0.1); printC(g, ink, INK.cream); for (let i = 0; i < 4; i++) { const x = -0.38 + i * 0.26; bar(g, x - 0.12, 0.15, x, 0.85, 0.04); bar(g, x + 0.12, 0.15, x, 0.85, 0.04); } }, 1.4, 1.15, 'drum');
export const broom = held((g, ink) => { fillC(g, ink, '#8f6a42'); bar(g, 0, 0.6, 0, 3.2, 0.12); fillC(g, ink, '#c9a35c'); poly(g, [[-0.16, 1.0], [0.16, 1.0], [0.42, 0], [-0.42, 0]]); fillC(g, ink, INK.terracotta); g.fillRect(-0.2, 0.88, 0.4, 0.13); printC(g, ink, '#8d6c33'); for (let i = -2; i <= 2; i++) bar(g, i * 0.05, 0.9, i * 0.15, 0.04, 0.03); }, 1, 3.3, 'broom');
/** A price tag on a stake: marks coins are chalked on it. */
export const tag = ({ seed = 299, marks = 3, stick: st = 1.2 } = {}) => piece((g, ink) => {
  fillC(g, ink, '#8f6a42'); g.fillRect(-0.07, 0, 0.14, st + 0.2); fillC(g, ink, INK.cream); poly(g, [[-0.8, st], [0.8, st], [0.8, st + 0.85], [0.5, st + 1.15], [-0.5, st + 1.15], [-0.8, st + 0.85]]);
  fillC(g, ink, INK.terracotta); ell(g, 0, st + 0.95, 0.09, 0.09); for (let i = 0; i < marks; i++) { fillC(g, ink, INK.saffron); ell(g, (i - (marks - 1) / 2) * 0.42, st + 0.42, 0.17, 0.17); }
}, { w: 1.8, h: st + 1.25 }, { seed, name: 'tag' });
/** Joha's own front door, off its hinges. */
export function door({ seed = 301, w = 1.9, h = 3.4, col = INK.teal } = {}) {
  return piece((g, ink) => {
    const a = [[-w / 2, 0], [w / 2, 0], [w / 2, h - w / 2], ...arcPts(0, h - w / 2, w / 2, w / 2, 0, PI, 14), [-w / 2, h - w / 2]];
    fillC(g, ink, '#8b8b8b'); for (const y of [0.45, h * 0.55]) g.fillRect(-w / 2 - 0.16, y, 0.42, 0.16);
    fillC(g, ink, '#6b4628'); poly(g, a); fillC(g, ink, col); poly(g, a.map(([x, y]) => [x * 0.86, 0.14 + y * 0.93]));
    printC(g, ink, shade(col, -0.22)); for (const x of [-0.42, 0, 0.42]) g.fillRect(x * w / 2 - 0.02, 0.2, 0.05, h - 0.75);
    fillC(g, ink, INK.saffron); for (const y of [0.55, 1.25, 1.95]) for (let i = 0; i < 4; i++) ell(g, (-0.6 + i * 0.4) * w / 2, y, 0.085, 0.085);
    fillC(g, ink, INK.copperLight); poly(g, star8(0, h * 0.75, 0.26, 0.5)); fillC(g, ink, '#8b8b8b'); ribbon(g, arcPts(w * 0.24, h * 0.46, 0.15, 0.17, 0, 2 * PI, 14), 0.08);
  }, { w: w + 0.5, h: h + 0.1 }, { seed, name: 'door' });
}

// ---- lying on the page: the near half of the page, at fold 0 -----------------------------------------------------
const FLAT = { contact: null, thickness: 0.03 };
/** A piece of a ring drawn in the sand, from a0 to a1 (in turns); the whole ring's box stands on y = 0. */
export const sandArc = ({ seed = 341, r = 2, a0 = 0, a1 = 0.5, w = 0.2 } = {}) => piece((g, ink) => { fillC(g, ink, '#8a6236'); ribbon(g, arcPts(0, r + w, r, r, a0 * 2 * PI, a1 * 2 * PI, 30), w); }, { w: 2 * r + 2 * w + 0.2, h: 2 * r + 2 * w + 0.1 }, { seed, name: 'ring', ...FLAT });
/** A line drawn in the sand, across the page or (up) away from the reader. */
export const sandLine = ({ seed = 343, l = 4, w = 0.2, up = false } = {}) => piece((g, ink) => { fillC(g, ink, '#8a6236'); if (up) bar(g, 0, 0, 0.03, l, w); else bar(g, -l / 2, w, l / 2, w + 0.04, w); }, up ? { w: 0.6, h: l + 0.1 } : { w: l + 0.2, h: w * 2.4 }, { seed, name: 'line', ...FLAT });
/** The donkey's shadow as a thing of its own: a dark sheet cut to its shape. */
export const shadowCut = ({ seed = 345 } = {}) => piece((g, ink) => {
  fillC(g, ink, '#5d4a52');
  for (const x of [-1.05, -0.7, 0.75, 1.1]) rrect(g, x - 0.13, 0, 0.26, 1.35, 0.1); ell(g, 0, 1.45, 1.42, 0.62); poly(g, [[0.95, 1.55], [1.55, 2.45], [1.95, 2.2], [1.35, 1.2]]); ell(g, 1.9, 2.15, 0.48, 0.3, -0.5);
  ell(g, 1.55, 2.75, 0.14, 0.42, 0.35); ell(g, 1.8, 2.8, 0.14, 0.42, -0.1); poly(g, [[-1.1, 1.75], [-1.75, 0.95], [-1.55, 0.85], [-1.0, 1.45]]);
}, { w: 5, h: 3.3 }, { seed, name: 'shadow', ...FLAT });

/** A man asleep on a mat, under a blanket. joha: Joha, his turban on the pillow. */
export function sleeperLying({ seed = 347, joha = false } = {}) {
  return piece((g, ink) => {
    fillC(g, ink, '#8a5f3a'); rrect(g, -2.5, 0, 5.0, 0.2, 0.08); printC(g, ink, INK.saffron); for (let i = 0; i < 10; i++) g.fillRect(-2.3 + i * 0.5, 0.05, 0.16, 0.1);
    fillC(g, ink, INK.cream); rrect(g, -2.3, 0.18, 1.3, 0.48, 0.2);
    if (joha) { fillC(g, ink, INK.beard); ell(g, -2.0, 1.08, 0.5, 0.62, -0.25); fillC(g, ink, shade(INK.beard, -0.1)); ell(g, -2.2, 1.12, 0.3, 0.44, -0.25); fillC(g, ink, INK.teal); poly(g, [[-1.86, 0.5], [-1.68, 0.46], [-1.5, 1.56], [-1.68, 1.6]]); }
    else { fillC(g, ink, '#4a3526'); ell(g, -1.66, 1.02, 0.5, 0.48); }
    fillC(g, ink, INK.skin); ell(g, -1.36, 0.94, 0.42, 0.4);
    fillC(g, ink, joha ? INK.beard : '#4a3526'); poly(g, joha ? [[-1.5, 0.62], [-1.26, 0.86], [-1.04, 0.98], [-0.5, 1.02], [-0.42, 0.72], [-0.8, 0.5], [-1.2, 0.5]] : [[-1.35, 0.8], [-1.1, 0.9], [-0.95, 0.7], [-1.2, 0.55], [-1.5, 0.58]]);
    printC(g, ink, INK.ink); ribbon(g, arcPts(-1.48, 1.08, 0.09, 0.07, PI * 1.1, PI * 1.9, 7), 0.045); ribbon(g, arcPts(-1.2, 1.02, 0.07, 0.06, PI * 1.1, PI * 1.9, 7), 0.045); printC(g, ink, '#e08a7a'); ell(g, -1.4, 0.92, 0.08, 0.06);
    fillC(g, ink, INK.skin); ell(g, 2.36, 0.42, 0.22, 0.26);
    fillC(g, ink, INK.terracotta); poly(g, [[-1.15, 0.2], [2.2, 0.2], [2.35, 0.7], [1.8, 1.05], [0.9, 1.1], [0.1, 1.5], [-0.55, 1.3], [-0.85, 0.75]]); fillC(g, ink, INK.saffron); poly(g, [[-0.4, 0.2], [0.0, 0.2], [0.35, 1.36], [-0.1, 1.46]]); poly(g, [[1.0, 0.2], [1.35, 0.2], [1.5, 1.06], [1.1, 1.08]]);
    printC(g, ink, INK.cream); for (const [x, y] of [[-0.75, 0.6], [0.5, 0.6], [0.75, 0.9], [1.75, 0.55]]) poly(g, star8(x, y, 0.13));
  }, { w: 5.4, h: 1.85 }, { seed, name: 'sleeper' });
}
/** Three rising Zs of sleep, on a wire. */
export const zzz = ({ seed = 349 } = {}) => piece((g, ink) => {
  const z = (x, y, s, c) => { fillC(g, ink, c); bar(g, x - s, y + s, x + s, y + s, s * 0.42); bar(g, x - s, y - s, x + s, y - s, s * 0.42); bar(g, x - s * 0.85, y - s, x + s * 0.85, y + s, s * 0.48); };
  fillC(g, ink, '#7a5636'); ribbon(g, [[0, 0], [0.1, 0.8], [0.45, 1.6], [0.95, 2.4]], 0.07);
  z(0.1, 0.85, 0.22, INK.teal); z(0.48, 1.65, 0.3, INK.indigo); z(1.0, 2.55, 0.4, INK.plum);
}, { w: 3.2, h: 3.15 }, { seed, name: 'zzz', contact: null });
/** The king's golden belt, as it sits round a waist. */
export const belt = ({ seed = 355, w = 1.5 } = {}) => piece((g, ink) => {
  fillC(g, ink, INK.saffron); rrect(g, -w / 2, 0.06, w, 0.36, 0.1); printC(g, ink, INK.terracotta); for (const x of [-0.56, -0.36, 0.36, 0.56]) ell(g, x * w / 1.5, 0.24, 0.07, 0.07);
  fillC(g, ink, INK.copperLight); poly(g, star8(0, 0.26, 0.28, 0.62)); fillC(g, ink, INK.turquoise); ell(g, 0, 0.26, 0.11, 0.11);
}, { w: w + 0.1, h: 0.6 }, { seed, name: 'belt', contact: null });
export const spear = held((g, ink) => { fillC(g, ink, '#8f6a42'); bar(g, 0, 0, 0, 3.9, 0.12); fillC(g, ink, '#b9b4a6'); poly(g, [[-0.2, 3.8], [0.2, 3.8], [0, 4.6]]); fillC(g, ink, INK.terracotta); poly(g, [[-0.12, 3.8], [0.12, 3.8], [0.2, 3.35], [0, 3.5], [-0.2, 3.35]]); }, 0.6, 4.65, 'spear');
/** A fishing rod with its line, the grip at y 0.25. */
export const rod = held((g, ink) => { fillC(g, ink, '#8f6a42'); bar(g, -0.15, 0, 1.7, 2.7, 0.13); fillC(g, ink, '#d8c39a'); bar(g, 1.68, 2.7, 1.72, 0.1, 0.07); fillC(g, ink, INK.terracotta); ell(g, 1.72, 0.2, 0.12, 0.16); }, 4.2, 2.9, 'rod');
/** An old slipper, still wet. */
export const slipper = ({ seed = 357, s = 1 } = {}) => piece((g, ink) => {
  g.scale(s, s); fillC(g, ink, '#8a5233'); poly(g, [[-0.7, 0], [0.6, 0], [0.95, 0.42], [0.72, 0.5], [0.35, 0.34], [0, 0.66], [-0.7, 0.4]]); fillC(g, ink, '#5b3520'); ell(g, -0.4, 0.44, 0.34, 0.1);
  printC(g, ink, INK.saffron); poly(g, star8(0.2, 0.3, 0.12)); fillC(g, ink, '#6f9a5a'); ribbon(g, [[-0.62, 0.3], [-0.75, 0.75], [-0.55, 1.05]], 0.13);
}, { w: 2.1 * s, h: 1.15 * s }, { seed, name: 'slipper' });
/** A small tea glass, gold at the rim. */
export const glass = held((g, ink) => { fillC(g, ink, '#b9c98a'); poly(g, [[-0.2, 0], [0.2, 0], [0.25, 0.5], [-0.25, 0.5]]); fillC(g, ink, '#7a9a4a'); g.fillRect(-0.21, 0.06, 0.42, 0.28); fillC(g, ink, INK.saffron); g.fillRect(-0.27, 0.44, 0.54, 0.1); }, 0.7, 0.62, 'glass');
/** The teapot that does the round, spout to the right. */
export const teapot = held((g, ink) => {
  fillC(g, ink, '#b8b2a4'); ribbon(g, arcPts(-0.42, 0.5, 0.28, 0.3, PI * 0.4, PI * 1.6, 10), 0.11); poly(g, [[0.3, 0.25], [0.72, 0.85], [0.86, 0.8], [0.5, 0.15]]);
  fillC(g, ink, '#d9d2c2'); ell(g, 0, 0.42, 0.48, 0.42); fillC(g, ink, INK.turquoise); g.fillRect(-0.45, 0.36, 0.9, 0.13); fillC(g, ink, '#b8b2a4'); poly(g, [[-0.28, 0.76], [0.28, 0.76], [0, 1.14]]); ell(g, 0, 1.16, 0.09, 0.09);
}, 1.8, 1.35, 'teapot');
/** A coiled halter, for a donkey that is not at home. */
export const halter = held((g, ink) => { fillC(g, ink, '#b8925a'); ribbon(g, arcPts(0, 0.55, 0.36, 0.5, 0, 2 * PI, 22), 0.13); ribbon(g, arcPts(0.06, 0.5, 0.26, 0.36, 0, 2 * PI, 22), 0.1); fillC(g, ink, INK.terracotta); rrect(g, -0.13, 0.92, 0.26, 0.2, 0.06); }, 1, 1.2, 'halter');
/** A ring and a cross: the exact centre of the earth. Lies flat on the page. */
export const groundMark = ({ seed = 365 } = {}) => piece((g, ink) => { fillC(g, ink, INK.terracotta); bar(g, -0.6, 0.2, 0.6, 1.2, 0.2); bar(g, -0.6, 1.2, 0.6, 0.2, 0.2); ribbon(g, arcPts(0, 0.7, 0.72, 0.6, 0, 2 * PI, 26), 0.14); }, { w: 1.8, h: 1.5 }, { seed, name: 'mark', ...FLAT });
/** Somebody built a friend for the long night. */
export const snowman = ({ seed = 367 } = {}) => piece((g, ink) => {
  fillC(g, ink, '#f2f0e8'); ell(g, 0, 0.78, 0.85, 0.75); ell(g, 0, 1.75, 0.6, 0.56); fillC(g, ink, INK.terracotta); rrect(g, -0.58, 1.16, 1.16, 0.22, 0.1); poly(g, [[0.2, 1.2], [0.48, 1.2], [0.56, 0.55], [0.26, 0.55]]);
  fillC(g, ink, INK.copper); poly(g, [[-0.5, 2.1], [0.5, 2.1], [0.36, 2.62], [-0.36, 2.62]]); ell(g, 0, 2.12, 0.64, 0.12); fillC(g, ink, '#d9702f'); poly(g, [[0.02, 1.84], [0.02, 1.66], [0.6, 1.72]]);
  printC(g, ink, INK.ink); ell(g, -0.2, 1.9, 0.07, 0.08); ell(g, 0.2, 1.92, 0.07, 0.08); for (const y of [0.55, 0.9]) ell(g, 0, y, 0.07, 0.07);
}, { w: 1.9, h: 2.8 }, { seed, name: 'snowman' });
/** A ring of lamps on a chain, high over the table: it hangs from a bracket that stands behind the guests. */
export function chandelier({ seed = 369, h = 5.8 } = {}) {
  const pane = (g) => { for (const x of [-1.1, -0.37, 0.37, 1.1]) { g.beginPath(); g.ellipse(x, h - 1.5, 0.17, 0.26, 0, 0, 7); g.fill(); } };
  return lit((g, ink) => {
    fillC(g, ink, '#6b4628'); bar(g, -2.2, 0, -2.2, h, 0.16); bar(g, -2.2, h - 0.1, 0.1, h - 0.1, 0.16); bar(g, -2.2, h - 1.0, -1.3, h - 0.1, 0.12);
    fillC(g, ink, '#8f6a42'); bar(g, 0, h - 0.1, 0, h - 0.8, 0.08); bar(g, 0, h - 0.8, -1.2, h - 1.85, 0.06); bar(g, 0, h - 0.8, 1.2, h - 1.85, 0.06);
    fillC(g, ink, INK.copperLight); rrect(g, -1.45, h - 2.0, 2.9, 0.26, 0.1); printC(g, ink, INK.plum); for (let i = -3; i <= 3; i++) poly(g, star8(i * 0.4, h - 1.87, 0.09));
    fillC(g, ink, '#f6dc9a'); pane(g); fillC(g, ink, INK.copper); for (const x of [-1.1, -0.37, 0.37, 1.1]) g.fillRect(x - 0.15, h - 1.8, 0.3, 0.12);
  }, { w: 5, h: h + 0.1 }, pane, { seed, name: 'chandelier' });
}
/** A handful of almonds, falling. */
export const nuts = ({ seed = 371 } = {}) => piece((g, ink) => {
  fillC(g, ink, '#d8b98a'); bar(g, -0.9, 0.25, 0.9, 0.25, 0.05); for (const [x, y0] of [[-0.55, 0.75], [0, 1.0], [0.5, 0.7]]) bar(g, x, 0.25, x, y0, 0.05);
  fillC(g, ink, '#b06a34'); for (const [x, y, a] of [[-0.85, 0.28, 0.4], [-0.45, 0.22, -0.5], [0, 0.28, 0.2], [0.42, 0.22, 0.9], [0.86, 0.28, -0.3], [-0.55, 0.78, 0.7], [0, 1.02, -0.4], [0.5, 0.74, 0.3]]) ell(g, x, y, 0.2, 0.13, a);
  printC(g, ink, '#e2b27a'); for (const [x, y] of [[-0.85, 0.3], [0, 0.3], [0.86, 0.3], [-0.55, 0.8], [0.5, 0.76], [0, 1.04]]) ell(g, x - 0.03, y + 0.02, 0.07, 0.04);
}, { w: 2.3, h: 1.3 }, { seed, name: 'nuts', contact: null });
/** One quarter of the ring in the sand, filled like a slice. Same box and centre as sandArc({ r, w }). Lies flat. */
export const sandSlice = ({ seed = 373, r = 2, q = 0, w = 0.2 } = {}) => piece((g, ink) => {
  const a = q * PI / 2 + 0.03, b = (q + 1) * PI / 2 - 0.03, c = r + w, m = (a + b) / 2, o = [Math.cos(m) * 0.08, c + Math.sin(m) * 0.08], rim = arcPts(0, c, r + w / 2, r + w / 2, a, b, 14);
  fillC(g, ink, '#8a6236'); poly(g, [o, ...rim]); fillC(g, ink, '#e0a866'); poly(g, [o, ...rim].map(([x, y]) => { const mx = Math.cos(m) * r * 0.6, my = c + Math.sin(m) * r * 0.6; return [mx + (x - mx) * 0.86, my + (y - my) * 0.86]; }));
  printC(g, ink, '#f4d49c'); for (const [d, t] of [[0.4, 0], [0.72, -0.4], [0.72, 0.4]]) ell(g, Math.cos(m + t) * r * d, c + Math.sin(m + t) * r * d, 0.12, 0.09);
}, { w: 2 * r + 2 * w + 0.2, h: 2 * r + 2 * w + 0.1 }, { seed, name: 'slice', ...FLAT });
