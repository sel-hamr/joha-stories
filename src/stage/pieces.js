// Paper pieces for the Joha book, designed for this brief: a sun-baked Arab town of folk tales. Every piece is a
// die-cut card (or a slotted cross / folded volume) carrying a layered print: chunky silhouettes, 3-5 inks per
// piece, one ornament, an accent that contrasts with its base. Built in kit units (Joha stands ~3.6 tall); the
// sets scale them onto the page.
import * as THREE from 'three';
import { makeCard, crossCard, fanCard, prismFold } from '../paper/paperkit-3d.js';
import { drawnPiece, shape, rng, mix, shade } from '../paper/paperkit-2d.js';

export const INK = {
  ink: '#3a2a1c', cream: '#f4e4c1', sand: '#e3c48a', ochre: '#d39b4a', terracotta: '#c0603a', rust: '#9a4a2c',
  indigo: '#36527c', deepIndigo: '#243a5c', teal: '#2f7f86', turquoise: '#56aea4', saffron: '#e8b448', olive: '#7d8b45',
  palm: '#5e7c3a', moss: '#3f5f36', plum: '#7a3d50', wash: '#f0e4cc', skin: '#d9a273', skinDark: '#a9714a',
  beard: '#f3ecdf', grey: '#9a948c', greyDark: '#6f6a64', copper: '#c27a3e', copperLight: '#e9a560', night: '#26365a',
};

// ---- drawing primitives (units, y up) --------------------------------------------------------------------------
export const ell = (g, x, y, rx, ry, a = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, Math.PI * 2); g.fill(); };
export const poly = (g, pts) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); };
export const rrect = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
export const fillC = (g, ink, c) => { g.fillStyle = ink(c); };
export const printC = (g, ink, c) => { g.fillStyle = ink(c, 'print'); g.strokeStyle = ink(c, 'print'); };

let CTX = null;
/** Set the shared paper textures once (from paperTextures(renderer)). */
export function usePaper(paper) { CTX = { paper }; }
/** The stock every card is cut from, as makeCard's options. */
export const paperStock = () => ({ paper: CTX.paper });
export const card = (pts, paint, o = {}) => makeCard(pts, { paper: CTX.paper, paint, thickness: 0.08, edgeWidth: 0.06, pxPerUnit: 72, ...o });

export function piece(draw, size, o = {}) {
  const [pts, paint] = drawnPiece(draw, { res: 60, ...size, name: o.name || '' });
  return card(pts, paint, o);
}

// ---- people ----------------------------------------------------------------------------------------------------
/**
 * A person as two cards: the body, and the head on its own pivot at the neck so it can turn toward the reader's
 * pointer. look: { robe, robe2, sash, head (turban/scarf colour), band, skin, beard, kind: 'turban'|'cap'|'scarf'|'fez' }
 * More kinds: 'crown' (over dark hair), 'cone' (a scholar's tall cap in a wound turban), 'mask' (a thief's cap and eye
 * band), 'straw' (a wide field hat), 'hood' (a djellaba's pointed hood), 'bare' (hair only). moustache: its colour.
 * closed: true draws the eyes shut. wide: the figure's girth, 1 = Joha's.
 * look.hat lifts the turban off the brow and winds it a little smaller (portraits, where the eyes must show).
 * pose: 'stand' | 'ride' | 'pull' | 'point' | 'feast' | 'fall', or armless for puppet(): 'robe' | 'sit'.
 */
const T_TALL = { cone: 0.2 };
export function person({ height = 3.6, seed = 1, look = {}, pose = 'stand', flip = false } = {}) {
  const L = { robe: INK.indigo, robe2: INK.deepIndigo, sash: INK.saffron, head: INK.wash, band: INK.terracotta, skin: INK.skin,
    beard: null, moustache: null, closed: false, wide: 1, kind: 'turban', hat: 0, ...look };
  const k = height / 3.6, s = flip ? -1 : 1;
  const group = new THREE.Group();
  // body: robe, sleeves, sash, hands, slippers
  const body = piece((g, ink) => {
    const X = (x) => x * s;
    if (pose === 'ride' || pose === 'feast' || pose === 'sit') {
      fillC(g, ink, L.robe2); poly(g, [[X(-0.75), 0.05], [X(0.95), 0.05], [X(0.85), 0.75], [X(-0.6), 0.85]].map(([x, y]) => [x * k, y * k])); // folded legs
      fillC(g, ink, INK.rust); ell(g, X(0.95) * k, 0.12 * k, 0.26 * k, 0.12 * k);                                                          // slipper
    } else if (pose !== 'robe') {
      fillC(g, ink, INK.rust); ell(g, X(-0.32) * k, 0.12 * k, 0.3 * k, 0.13 * k); ell(g, X(0.34) * k, 0.12 * k, 0.3 * k, 0.13 * k);
    }
    const hem = pose === 'ride' || pose === 'feast' || pose === 'sit' ? 0.55 : 0.18;
    fillC(g, ink, L.robe); poly(g, [[-0.78, hem], [0.78, hem], [0.55, 2.15], [-0.55, 2.15]].map(([x, y]) => [x * k, y * k]));
    fillC(g, ink, L.robe2); poly(g, [[-0.16, hem], [0.16, hem], [0.1, 2.12], [-0.1, 2.12]].map(([x, y]) => [x * k, y * k])); // front panel
    printC(g, ink, L.sash); for (let i = 0; i < 4; i++) ell(g, 0, (hem + 0.35 + i * 0.32) * k, 0.06 * k, 0.06 * k);          // buttons
    fillC(g, ink, L.sash); rrect(g, -0.6 * k, 1.28 * k, 1.2 * k, 0.24 * k, 0.08 * k);                                          // sash
    printC(g, ink, L.band); for (let i = -2; i <= 2; i++) poly(g, [[i * 0.22 * k, 1.3 * k], [(i * 0.22 + 0.08) * k, 1.4 * k], [i * 0.22 * k, 1.5 * k], [(i * 0.22 - 0.08) * k, 1.4 * k]]);
    // arms by pose
    const arm = (x0, y0, x1, y1) => {
      fillC(g, ink, L.robe);
      g.beginPath(); g.lineWidth = 0.36 * k; g.lineCap = 'round';
      const t = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(t) * 0.18 * k, ny = Math.cos(t) * 0.18 * k;
      poly(g, [[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]]);
      fillC(g, ink, L.skin); ell(g, x1, y1, 0.17 * k, 0.17 * k);
    };
    const A = {
      stand: [[-0.55, 2.0, -0.78, 1.15], [0.55, 2.0, 0.8, 1.15]],
      ride: [[-0.5, 2.0, -0.2, 1.45], [0.5, 2.0, 0.95, 1.6]],
      feast: [[-0.5, 2.0, -0.95, 1.35], [0.5, 2.0, 1.05, 1.15]],
      pull: [[-0.5, 2.0, 0.6, 1.75], [0.5, 2.0, 0.95, 1.95]],
      point: [[-0.55, 2.0, -0.78, 1.15], [0.5, 2.0, 1.15, 2.45]],
      fall: [[-0.5, 2.0, -1.05, 2.55], [0.5, 2.0, 1.05, 2.6]],
    }[pose] || [];
    for (const [a, b, c, d] of A) arm(X(a) * k, b * k, X(c) * k, d * k);
  }, { w: 2.8 * k, h: 2.75 * k }, { seed, name: 'body' });
  group.add(body);

  // head: face, beard, headwear (the turban is Joha's sign: big, white, wrapped, with a coloured band)
  const head = piece((g, ink) => {
    g.translate(0, 0.3 * k); // room for the beard under the chin
    const T = L.kind;
    if (T === 'scarf') { fillC(g, ink, L.head); ell(g, 0, 0.55 * k, 0.62 * k, 0.72 * k); }
    if (T === 'hood') { fillC(g, ink, L.head); poly(g, [[-0.66, 0.0], [0.66, 0.0], [0.64, 0.75], [0.34, 1.2], [0.1, 1.62], [-0.12, 1.5], [-0.42, 1.15], [-0.64, 0.75]].map(([x, y]) => [x * k, y * k])); }
    if (T === 'crown' || T === 'bare') { fillC(g, ink, L.band2 || '#3d2a1e'); ell(g, 0, 0.66 * k, 0.5 * k, 0.5 * k); }
    fillC(g, ink, L.skin); ell(g, 0, 0.5 * k, 0.42 * k, 0.48 * k);
    if (L.beard) { fillC(g, ink, L.beard); poly(g, [[-0.42 * k, 0.5 * k], [0.42 * k, 0.5 * k], [0.26 * k, 0.05 * k], [0, -0.22 * k], [-0.26 * k, 0.05 * k]]); }
    if (T === 'mask') { fillC(g, ink, L.band); rrect(g, -0.45 * k, 0.5 * k, 0.9 * k, 0.22 * k, 0.06 * k); printC(g, ink, INK.beard); ell(g, -0.15 * k, 0.61 * k, 0.1 * k, 0.085 * k); ell(g, 0.15 * k, 0.61 * k, 0.1 * k, 0.085 * k); }
    printC(g, ink, INK.ink);                                                                                                      // eyes
    if (L.closed) for (const ex of [-0.16, 0.16]) { g.lineWidth = 0.04 * k; g.beginPath(); g.arc(ex * k, 0.63 * k, 0.08 * k, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
    else { ell(g, -0.15 * k, 0.6 * k, 0.05 * k, 0.07 * k); ell(g, 0.15 * k, 0.6 * k, 0.05 * k, 0.07 * k); }
    printC(g, ink, shade(L.skin, -0.25)); ell(g, 0, 0.47 * k, 0.07 * k, 0.09 * k);                                                    // nose
    printC(g, ink, '#e08a7a'); ell(g, -0.27 * k, 0.43 * k, 0.07 * k, 0.05 * k); ell(g, 0.27 * k, 0.43 * k, 0.07 * k, 0.05 * k);     // cheeks
    if (L.beard) { printC(g, ink, INK.ink); g.lineWidth = 0.035 * k; g.beginPath(); g.arc(0, 0.38 * k, 0.12 * k, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); }
    if (L.moustache) { printC(g, ink, L.moustache); for (const s of [-1, 1]) poly(g, [[0, 0.4], [s * 0.14, 0.42], [s * 0.36, 0.5], [s * 0.26, 0.34], [s * 0.08, 0.31]].map(([x, y]) => [x * k, y * k])); }
    if (T === 'turban') {
      if (L.hat) { g.translate(0, L.hat * k); g.scale(0.88, 0.88); }
      fillC(g, ink, L.head); ell(g, 0, 1.08 * k, 0.72 * k, 0.5 * k);
      fillC(g, ink, shade(L.head, -0.1)); ell(g, 0.08 * k, 1.28 * k, 0.52 * k, 0.32 * k);
      fillC(g, ink, L.band); poly(g, [[-0.66 * k, 0.86 * k], [0.66 * k, 0.86 * k], [0.6 * k, 1.0 * k], [-0.6 * k, 1.0 * k]]);
      fillC(g, ink, L.band); ell(g, 0, 1.6 * k, 0.12 * k, 0.12 * k);
    } else if (T === 'cap') {
      fillC(g, ink, L.head); g.beginPath(); g.ellipse(0, 0.82 * k, 0.44 * k, 0.32 * k, 0, 0, Math.PI); g.fill();
      printC(g, ink, L.band); g.fillRect(-0.44 * k, 0.82 * k, 0.88 * k, 0.07 * k);
    } else if (T === 'fez') {
      fillC(g, ink, L.head); poly(g, [[-0.36 * k, 0.8 * k], [0.36 * k, 0.8 * k], [0.28 * k, 1.28 * k], [-0.28 * k, 1.28 * k]]);
      printC(g, ink, INK.ink); g.fillRect(0, 1.25 * k, 0.04 * k, 0.12 * k); ell(g, 0.12 * k, 1.12 * k, 0.07 * k, 0.12 * k);
    } else if (T === 'crown') {
      fillC(g, ink, L.head); poly(g, [[-0.5, 0.84], [0.5, 0.84], [0.62, 1.42], [0.34, 1.14], [0.2, 1.54], [0, 1.16], [-0.2, 1.54], [-0.34, 1.14], [-0.62, 1.42]].map(([x, y]) => [x * k, y * k]));
      fillC(g, ink, L.band); rrect(g, -0.52 * k, 0.82 * k, 1.04 * k, 0.17 * k, 0.05 * k);
      printC(g, ink, INK.turquoise); for (const x of [-0.32, 0, 0.32]) ell(g, x * k, 0.905 * k, 0.055 * k, 0.055 * k);
    } else if (T === 'cone') {
      fillC(g, ink, L.band); poly(g, [[-0.36, 1.0], [0.36, 1.0], [0.12, 2.0], [-0.12, 2.0]].map(([x, y]) => [x * k, y * k]));
      printC(g, ink, L.sash); for (let i = 0; i < 3; i++) ell(g, 0, (1.36 + i * 0.22) * k, 0.06 * k, 0.07 * k);
      fillC(g, ink, L.head); ell(g, 0, 1.0 * k, 0.66 * k, 0.27 * k);
      fillC(g, ink, shade(L.head, -0.12)); poly(g, [[-0.6, 0.92], [0.3, 1.16], [0.5, 1.1], [-0.4, 0.84]].map(([x, y]) => [x * k, y * k]));
    } else if (T === 'mask') {
      fillC(g, ink, L.head); g.beginPath(); g.ellipse(0, 0.74 * k, 0.47 * k, 0.5 * k, 0, 0, Math.PI); g.fill(); rrect(g, -0.5 * k, 0.7 * k, 1.0 * k, 0.16 * k, 0.06 * k);
    } else if (T === 'straw') {
      fillC(g, ink, L.head); g.beginPath(); g.ellipse(0, 0.92 * k, 0.4 * k, 0.5 * k, 0, 0, Math.PI); g.fill(); ell(g, 0, 0.92 * k, 0.86 * k, 0.17 * k);
      fillC(g, ink, L.band); rrect(g, -0.4 * k, 0.96 * k, 0.8 * k, 0.14 * k, 0.04 * k);
      printC(g, ink, shade(L.head, -0.22)); for (let i = -3; i <= 3; i++) g.fillRect((i * 0.2 - 0.015) * k, 0.82 * k, 0.03 * k, 0.12 * k);
    } else if (T === 'scarf') {
      fillC(g, ink, L.band); poly(g, [[-0.5 * k, 0.86 * k], [0.5 * k, 0.86 * k], [0.4 * k, 1.0 * k], [-0.4 * k, 1.0 * k]]);
    }
  }, { w: (L.kind === 'straw' ? 1.9 : 1.6) * k, h: (2.2 + L.hat + (T_TALL[L.kind] || 0)) * k }, { seed: seed + 50, name: 'head' });
  head.position.y = -0.55 * k; // the drawing's base sits under the beard
  const neck = new THREE.Group(); neck.position.set(0, 2.15 * k, 0.12); neck.add(head);
  group.add(neck);
  group.userData.head = neck;
  group.scale.x = L.wide;
  return group;
}

export const JOHA = { robe: '#8c5a35', robe2: '#5f3a22', sash: INK.saffron, head: INK.beard, band: INK.teal, skin: INK.skin, beard: INK.beard, kind: 'turban' };
export const SON = { robe: INK.turquoise, robe2: INK.teal, sash: INK.saffron, head: INK.terracotta, band: INK.cream, skin: INK.skin, kind: 'cap' };
export const CROWD = [
  { robe: INK.plum, robe2: '#5a2c3a', sash: INK.ochre, head: INK.saffron, band: INK.plum, skin: INK.skinDark, kind: 'scarf' },
  { robe: INK.olive, robe2: '#5c6a30', sash: INK.cream, head: INK.terracotta, band: INK.ink, skin: INK.skin, beard: '#5b4330', kind: 'fez' },
  { robe: INK.terracotta, robe2: INK.rust, sash: INK.turquoise, head: INK.wash, band: INK.indigo, skin: INK.skinDark, beard: '#7a6a5a', kind: 'turban' },
  { robe: INK.indigo, robe2: INK.deepIndigo, sash: INK.saffron, head: INK.turquoise, band: INK.saffron, skin: INK.skin, kind: 'scarf' },
  { robe: INK.ochre, robe2: '#a8732e', sash: INK.indigo, head: INK.cream, band: INK.terracotta, skin: INK.skinDark, kind: 'cap' },
];
export const villager = (i, o = {}) => person({ look: CROWD[i % CROWD.length], seed: 30 + i * 11, ...o });

/**
 * The same person as a jointed paper puppet, for the cast that acts (acts.js): the robe, the head, and arms and
 * slippers on their own pivots, so they can walk and gesture. sits: also cut a seated robe, to ride or eat in.
 * userData.rig: { arms: [left, right], feet: [left, right], stand, sit, props }; armTo() turns an arm.
 * props: things it can hold, { name: { make, arm: 'L' | 'R', x, y, z, s, tilt, level } }: make() is a piece standing on its
 * base, hung in the hand y below it, x to its right, z before it (behind the back when below 0), in kit units; level (the default) keeps it upright, false lets it turn with the arm,
 * base in the hand. The pose key `has` shows one of them.
 */
export function puppet({ height = 3.6, seed = 1, look = {}, sits = false, patched = false, props = {} } = {}) {
  const L = { robe: INK.indigo, robe2: INK.deepIndigo, sash: INK.saffron, head: INK.wash, band: INK.terracotta, skin: INK.skin, ...look };
  const k = height / 3.6, group = person({ height, seed, look, pose: 'robe' });
  const part = (draw, w, h, s) => piece((g, ink) => { g.scale(k, k); draw(g, ink); }, { w: w * k, h: h * k }, { seed: seed + s, contact: null, folds: [], name: 'limb' });
  const [stand, neck] = group.children;
  neck.position.z = 0.2;
  if (patched) {
    const patch = (x, y, c, a) => { const m = part((g, ink) => { fillC(g, ink, c); poly(g, [[-0.17, 0.02], [0.16, 0], [0.18, 0.31], [-0.15, 0.33]]); printC(g, ink, INK.cream); for (const [px, py] of [[-0.1, 0.07], [0.1, 0.07], [0.1, 0.25], [-0.1, 0.25]]) ell(g, px, py, 0.025, 0.025); }, 0.5, 0.4, 70 + x * 10); m.position.set(x * k, y * k, 0.075); m.rotation.z = a; return m; };
    stand.add(patch(0.42, 0.5, INK.olive, 0.15), patch(-0.45, 0.8, INK.terracotta, -0.2));
  }
  let sit = null;
  if (sits) { sit = person({ height, seed, look: { ...look, wide: 1 }, pose: 'sit' }).children[0]; sit.visible = false; group.add(sit); }
  const arms = [-1, 1].map((side) => {
    const pivot = new THREE.Group(); pivot.position.set(side * 0.46 * k, 1.98 * k, 0.11);
    const arm = part((g, ink) => {
      fillC(g, ink, L.skin); ell(g, 0, 1.0, 0.17, 0.17);
      fillC(g, ink, L.robe); poly(g, [[-0.15, 0.05], [0.15, 0.05], [0.21, 0.92], [-0.21, 0.92]]); ell(g, 0, 0.15, 0.17, 0.15);
      fillC(g, ink, L.sash); poly(g, [[-0.2, 0.78], [0.2, 0.78], [0.21, 0.92], [-0.21, 0.92]]);
    }, 0.7, 1.25, 80 + side);
    arm.position.y = -0.15 * k; pivot.add(arm); group.add(pivot);
    return pivot;
  });
  const feet = [-1, 1].map((side) => {
    const pivot = new THREE.Group(); pivot.position.set(side * 0.33 * k, 1.0 * k, -0.09 + side * 0.005);
    const foot = part((g, ink) => { fillC(g, ink, INK.rust); ell(g, 0, 0.13, 0.3, 0.13); rrect(g, -0.1, 0.15, 0.2, 0.4, 0.05); }, 0.7, 0.6, 90 + side);
    foot.position.y = -1.0 * k; pivot.add(foot); group.add(pivot);
    return pivot;
  });
  const held = {};
  for (const [name, p] of Object.entries(props)) {
    const hand = new THREE.Group(), thing = p.make(), arm = arms[p.arm === 'L' ? 0 : 1];
    hand.position.set(0, 0.86 * k, p.z ?? 0.14); thing.position.set(p.x ?? 0, -(p.y ?? 0), 0); thing.rotation.z = (p.tilt ?? 0) * Math.PI / 180; thing.scale.multiplyScalar(p.s ?? 1);
    hand.add(thing); hand.visible = false; arm.add(hand);
    held[name] = { group: hand, arm, level: p.level !== false };
  }
  group.userData.rig = { arms, feet, stand, sit, props: held };
  return group;
}
/** Turn a puppet's arm: deg from hanging straight down, outward (90 level, 150 up, below 0 across the body). */
export const armTo = (arm, side, deg) => { arm.rotation.z = side * (deg + 180) * Math.PI / 180; };

// ---- animals ---------------------------------------------------------------------------------------------------
export function donkey({ seed = 3, flip = false, saddle = true } = {}) {
  const s = flip ? -1 : 1;
  return piece((g, ink) => {
    const X = (x) => x * s;
    fillC(g, ink, INK.greyDark);
    for (const lx of [-1.05, -0.7, 0.75, 1.1]) rrect(g, X(lx) - 0.13, 0, 0.26, 1.35, 0.1);       // legs
    printC(g, ink, INK.ink); for (const lx of [-1.05, -0.7, 0.75, 1.1]) g.fillRect(X(lx) - 0.13, 0, 0.26, 0.14); // hooves
    fillC(g, ink, INK.grey); ell(g, 0, 1.45, 1.42, 0.62);                                          // body
    fillC(g, ink, INK.grey); poly(g, [[X(0.95), 1.55], [X(1.55), 2.45], [X(1.95), 2.2], [X(1.35), 1.2]]);    // neck
    fillC(g, ink, INK.grey); ell(g, X(1.9), 2.15, 0.48, 0.3, s * -0.5);                           // head
    fillC(g, ink, INK.beard); ell(g, X(2.18), 1.95, 0.24, 0.2);                                   // muzzle
    fillC(g, ink, INK.greyDark); ell(g, X(1.55), 2.75, 0.12, 0.42, s * 0.35); ell(g, X(1.8), 2.8, 0.12, 0.42, s * -0.1); // ears
    printC(g, ink, '#e9c9b8'); ell(g, X(1.56), 2.75, 0.05, 0.26, s * 0.35);
    printC(g, ink, INK.ink); ell(g, X(1.85), 2.25, 0.06, 0.07); ell(g, X(2.28), 1.95, 0.04, 0.03);
    fillC(g, ink, INK.greyDark); poly(g, [[X(1.2), 2.2], [X(1.5), 2.55], [X(1.2), 2.45], [X(0.95), 1.95]]);  // mane
    fillC(g, ink, INK.greyDark); poly(g, [[X(-1.1), 1.75], [X(-1.75), 0.95], [X(-1.55), 0.85], [X(-1.0), 1.45]]); // tail
    printC(g, ink, INK.beard); ell(g, 0.1, 1.15, 0.9, 0.28);                                       // pale belly
    if (saddle) {
      fillC(g, ink, INK.terracotta); rrect(g, -0.75, 1.2, 1.4, 0.95, 0.12);                     // saddle blanket
      fillC(g, ink, INK.saffron); rrect(g, -0.75, 1.2, 1.4, 0.18, 0.06);
      printC(g, ink, INK.cream); for (let i = 0; i < 5; i++) poly(g, [[-0.55 + i * 0.27, 1.55], [-0.43 + i * 0.27, 1.7], [-0.55 + i * 0.27, 1.85], [-0.67 + i * 0.27, 1.7]]);
      fillC(g, ink, INK.teal); for (let i = 0; i < 4; i++) ell(g, -0.6 + i * 0.4, 1.12, 0.08, 0.12);  // tassels
    }
  }, { w: 5, h: 3.3 }, { seed, name: 'donkey' });
}

/** The donkey as a puppet: body, a head that nods, four legs that walk. userData.rig: { legs, neck }. */
export function walkingDonkey({ seed = 4 } = {}) {
  const group = new THREE.Group(), limb = (draw, size, s) => piece(draw, size, { seed: seed + s, contact: null, folds: [], name: 'donkey' });
  const legs = [-1.05, -0.7, 0.75, 1.1].map((x, i) => {
    const pivot = new THREE.Group(), far = i % 2; pivot.position.set(x, 1.35, far ? -0.2 : -0.1);
    const leg = limb((g, ink) => { fillC(g, ink, far ? '#5f5a55' : INK.greyDark); rrect(g, -0.14, 0, 0.28, 1.5, 0.1); printC(g, ink, INK.ink); g.fillRect(-0.14, 0, 0.28, 0.15); }, { w: 0.5, h: 1.6 }, i + 1);
    leg.position.y = -1.35; pivot.add(leg); group.add(pivot);
    return pivot;
  });
  const body = limb((g, ink) => {
    g.translate(0, -0.8);
    fillC(g, ink, INK.greyDark); poly(g, [[-1.1, 1.75], [-1.75, 0.95], [-1.55, 0.85], [-1.0, 1.45]]);   // tail
    fillC(g, ink, INK.grey); ell(g, 0, 1.45, 1.42, 0.62);
    printC(g, ink, INK.beard); ell(g, 0.1, 1.15, 0.9, 0.28);
    fillC(g, ink, INK.terracotta); rrect(g, -0.75, 1.2, 1.4, 0.95, 0.12);
    fillC(g, ink, INK.saffron); rrect(g, -0.75, 1.2, 1.4, 0.18, 0.06);
    printC(g, ink, INK.cream); for (let i = 0; i < 5; i++) poly(g, [[-0.55 + i * 0.27, 1.55], [-0.43 + i * 0.27, 1.7], [-0.55 + i * 0.27, 1.85], [-0.67 + i * 0.27, 1.7]]);
    fillC(g, ink, INK.teal); for (let i = 0; i < 4; i++) ell(g, -0.6 + i * 0.4, 1.12, 0.08, 0.12);
  }, { w: 3.8, h: 1.5 }, 0);
  body.position.y = 0.8; group.add(body);
  const neck = new THREE.Group(); neck.position.set(1.05, 1.45, 0.1);
  const head = limb((g, ink) => {
    g.translate(-1.05, -1.1);
    fillC(g, ink, INK.greyDark); poly(g, [[0.9, 1.45], [1.5, 2.3], [1.5, 2.58], [1.15, 2.4], [0.7, 1.72]]);   // mane
    fillC(g, ink, INK.grey); poly(g, [[0.85, 1.5], [1.55, 2.45], [1.95, 2.2], [1.4, 1.25]]); ell(g, 1.1, 1.42, 0.3, 0.28);
    fillC(g, ink, INK.greyDark); ell(g, 1.55, 2.75, 0.12, 0.42, 0.35); ell(g, 1.8, 2.8, 0.12, 0.42, -0.1);
    fillC(g, ink, INK.grey); ell(g, 1.9, 2.15, 0.48, 0.3, -0.5);
    fillC(g, ink, INK.beard); ell(g, 2.18, 1.95, 0.24, 0.2);
    printC(g, ink, '#e9c9b8'); ell(g, 1.56, 2.78, 0.05, 0.24, 0.35);
    printC(g, ink, INK.ink); ell(g, 1.85, 2.25, 0.06, 0.07); ell(g, 2.28, 1.95, 0.04, 0.03);
  }, { w: 3, h: 2.3 }, 9);
  head.position.y = -0.35; neck.add(head); group.add(neck);
  group.userData.rig = { legs, neck };
  return group;
}

export function chicken({ seed = 5, flip = false } = {}) {
  const s = flip ? -1 : 1;
  return piece((g, ink) => {
    fillC(g, ink, INK.saffron); g.fillRect(-0.1 * s - 0.04, 0, 0.08, 0.35); g.fillRect(0.1 * s - 0.04, 0, 0.08, 0.35);
    fillC(g, ink, INK.cream); ell(g, 0, 0.6, 0.42, 0.32);
    fillC(g, ink, INK.cream); ell(g, 0.32 * s, 0.92, 0.18, 0.2);
    fillC(g, ink, INK.terracotta); ell(g, 0.3 * s, 1.12, 0.1, 0.08);
    fillC(g, ink, '#d8c8a8'); ell(g, -0.05 * s, 0.62, 0.24, 0.15, 0.3 * s);
    printC(g, ink, INK.ink); ell(g, 0.36 * s, 0.95, 0.03, 0.03);
    fillC(g, ink, INK.saffron); poly(g, [[0.46 * s, 0.94], [0.62 * s, 0.9], [0.46 * s, 0.86]]);
  }, { w: 1.5, h: 1.3 }, { seed, name: 'chicken' });
}

// ---- plants ----------------------------------------------------------------------------------------------------
export function palm({ seed = 7, height = 6 } = {}) {
  const r = rng(seed), h = height * (0.9 + r() * 0.2), lean = (r() - 0.5) * 0.5;
  const [pts, paint] = drawnPiece((g, ink) => {
    fillC(g, ink, '#8a5b34'); poly(g, [[-0.22, 0], [0.22, 0], [lean + 0.14, h * 0.82], [lean - 0.14, h * 0.82]]);
    printC(g, ink, '#5f3d22'); for (let i = 1; i < 9; i++) { const y = i * h * 0.09, x = lean * y / (h * 0.82); poly(g, [[x - 0.2, y], [x + 0.2, y + 0.12], [x - 0.2, y + 0.18]]); }
    const cx = lean, cy = h * 0.84;
    const frond = (a, len, col) => { fillC(g, ink, col); g.save(); g.translate(cx, cy); g.rotate(a); poly(g, [[0, -0.12], [len * 0.5, -0.34], [len, -0.06 - len * 0.18], [len * 0.55, 0.16], [0, 0.12]]); g.restore(); };
    const n = 9;
    for (let i = 0; i < n; i++) { const a = Math.PI * (0.05 + 0.9 * i / (n - 1)); frond(Math.PI - a + 0.15 * Math.sin(i * 3.1), 1.9 + 0.5 * r(), i % 2 ? INK.palm : INK.moss); }
    fillC(g, ink, INK.ochre); for (let i = 0; i < 6; i++) ell(g, cx - 0.3 + (i % 3) * 0.25, cy - 0.2 - Math.floor(i / 3) * 0.2, 0.12, 0.12); // dates
    printC(g, ink, '#a7b867'); for (let i = 0; i < n; i++) { const a = Math.PI - Math.PI * (0.05 + 0.9 * i / (n - 1)); g.save(); g.translate(cx, cy); g.rotate(a); g.fillRect(0.3, -0.03, 1.2, 0.05); g.restore(); }
  }, { w: 6, h: h + 1.6, res: 50, name: 'palm' });
  return crossCard(pts, { paper: CTX.paper, paint, thickness: 0.08, edgeWidth: 0.06, pxPerUnit: 56, seed });
}

export function cypress({ seed = 9, height = 5 } = {}) {
  const r = rng(seed), h = height * (0.9 + r() * 0.2);
  const [pts, paint] = drawnPiece((g, ink) => {
    fillC(g, ink, '#6b4628'); g.fillRect(-0.16, 0, 0.32, 0.6);
    fillC(g, ink, INK.moss); poly(g, [[-0.75, 0.45], [0.75, 0.45], [0.55, h * 0.5], [0, h], [-0.55, h * 0.5]]);
    fillC(g, ink, '#55773f'); for (let i = 0; i < 6; i++) { const y = 0.6 + i * h * 0.14, w = 0.62 * (1 - i / 7); ell(g, (i % 2 ? 0.14 : -0.14), y + 0.3, w, 0.34); }
    printC(g, ink, '#93a85f'); for (let i = 0; i < 9; i++) ell(g, (r() - 0.5) * 0.7, 0.8 + r() * h * 0.7, 0.07, 0.16, 0.4);
  }, { w: 1.8, h: h + 0.7, res: 50, name: 'cypress' });
  return crossCard(pts, { paper: CTX.paper, paint, thickness: 0.08, edgeWidth: 0.06, pxPerUnit: 56, seed });
}

export function olive({ seed = 11, height = 4 } = {}) {
  const r = rng(seed), h = height * (0.9 + r() * 0.2);
  const [pts, paint] = drawnPiece((g, ink) => {
    fillC(g, ink, '#7a5636'); poly(g, [[-0.35, 0], [0.35, 0], [0.2, h * 0.45], [0.55, h * 0.6], [0.3, h * 0.65], [0, h * 0.5], [-0.4, h * 0.62], [-0.2, h * 0.42]]);
    const lobes = 7;
    fillC(g, ink, '#6d7d4c'); ell(g, 0, h * 0.64, 1.3, 0.62);
    for (let i = 0; i < lobes; i++) { const a = Math.PI * i / (lobes - 1); fillC(g, ink, i % 2 ? '#8d9a63' : '#748452'); ell(g, Math.cos(a) * 1.25, h * 0.66 + Math.sin(a) * 0.75, 0.68, 0.5); }
    fillC(g, ink, '#a3ad78'); ell(g, 0, h * 0.78, 0.9, 0.55);
    printC(g, ink, '#4b3a5a'); for (let i = 0; i < 14; i++) ell(g, (r() - 0.5) * 2.4, h * 0.6 + r() * 1.0, 0.07, 0.09);   // olives
    printC(g, ink, '#dfe3c4'); for (let i = 0; i < 18; i++) ell(g, (r() - 0.5) * 2.6, h * 0.55 + r() * 1.2, 0.18, 0.05, r() * 3);
  }, { w: 4, h: h + 1.1, res: 50, name: 'olive' });
  return crossCard(pts, { paper: CTX.paper, paint, thickness: 0.08, edgeWidth: 0.06, pxPerUnit: 56, seed });
}

export function bush({ seed = 13, w = 2.2, col = INK.palm, flower = INK.terracotta } = {}) {
  const r = rng(seed);
  const pts = shape.mound(r, { w, h: w * 0.48, lobes: 5 + Math.floor(r() * 3) });
  const paint = (P) => {
    P.fill(col);
    P.layer(shape.mound(rng(seed + 1), { w: w * 0.7, h: w * 0.32, lobes: 4 }), shade(col, 0.18));
    P.marks('leaf', { color: shade(col, -0.25), alpha: 0.8, size: 0.16, density: 0.8 });
    P.marks('dab', { color: flower, alpha: 1, size: 0.12, density: 0.18 });
    P.innerShade('#2a1608', { alpha: 0.3, blurPx: 8 });
  };
  return fanCard(pts, { paper: CTX.paper, paint, thickness: 0.07, edgeWidth: 0.05, pxPerUnit: 60, seed });
}

export function rock({ seed = 15, w = 1.6 } = {}) {
  const r = rng(seed);
  const pts = shape.mound(r, { w, h: w * 0.55, lobes: 3, depth: 0.1 });
  return card(pts, (P) => {
    P.fill('#b9a183');
    P.layer(shape.mound(rng(seed + 2), { w: w * 0.6, h: w * 0.3, lobes: 2, depth: 0.1 }).map(([x, y]) => [x - w * 0.12, y + w * 0.05]), '#cdb898');
    P.marks('dab', { color: '#8d7457', alpha: 0.5, size: 0.14, density: 0.3 });
    P.innerShade('#3a2010', { alpha: 0.35, blurPx: 8 });
  }, { seed });
}

// ---- buildings -------------------------------------------------------------------------------------------------
/** A whitewashed flat-roofed house: a folded box with an arched door, arched windows and a tiled band. */
export function house({ seed = 17, w = 4.2, d = 3, h = 3.4, wall = INK.wash, door = INK.teal, trim = INK.turquoise, nail = false, lit = true, doorless = false } = {}) {
  const r = rng(seed);
  const front = (P) => {
    const o = w / 2, X = (x) => x + o;
    P.fill(wall);
    P.marks('dab', { color: shade(wall, -0.12), alpha: 0.5, size: 0.3, density: 0.25 });
    // tiled band under the roof
    P.layer([[0, h - 0.45], [w, h - 0.45], [w, h - 0.1], [0, h - 0.1]], trim);
    P.marks('scale', { color: shade(trim, -0.3), alpha: 0.6, size: 0.12, units: true, region: { x0: 0, x1: w, y0: h - 0.42, y1: h - 0.14 } });
    // door: an arch, studs, step
    const dw = 0.95, dh = 1.75, dx = X((r() - 0.5) * 0.6);
    const arch = (x, y, ww, hh) => [[x - ww / 2, y], [x + ww / 2, y], [x + ww / 2, y + hh - ww / 2], ...Array.from({ length: 9 }, (_, i) => { const a = Math.PI * i / 8; return [x + Math.cos(a) * ww / 2, y + hh - ww / 2 + Math.sin(a) * ww / 2]; }), [x - ww / 2, y + hh - ww / 2]];
    P.layer(arch(dx, 0, dw + 0.24, dh + 0.14), INK.sand);
    P.layer(arch(dx, 0, dw, dh), doorless ? '#2c211b' : door);
    if (doorless) { for (const y of [0.35, 1.15]) P.layer([[dx - dw / 2, y], [dx - dw / 2 + 0.14, y], [dx - dw / 2 + 0.14, y + 0.16], [dx - dw / 2, y + 0.16]], '#8b8b8b'); } else P.marks('rivet', { color: INK.saffron, size: 0.22, units: true, region: { x0: dx - dw / 2 + 0.1, x1: dx + dw / 2 - 0.1, y0: 0.2, y1: dh - 0.5 } });
    // windows
    for (const wx of [0.75, w - 0.75]) if (Math.abs(wx - dx) > 1.1) {
      P.layer(arch(wx, 1.55, 0.7, 0.95), INK.sand);
      P.layer(arch(wx, 1.62, 0.52, 0.78), '#3b4a63');
      if (lit) P.glow((g) => { g.globalAlpha = 0.9; g.beginPath(); arch(wx, 1.62, 0.52, 0.78).forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); });
      P.layer([[wx - 0.4, 1.5], [wx + 0.4, 1.5], [wx + 0.4, 1.6], [wx - 0.4, 1.6]], trim);
    }
    if (nail) { // Joha's nail: a dark iron nail with a bright head, high on the wall
      P.layer((g) => { g.fillRect(X(w * 0.22) - 0.04, 2.25, 0.08, 0.3); }, '#4a3a30');
      P.layer((g) => { g.beginPath(); g.ellipse(X(w * 0.22), 2.55, 0.11, 0.11, 0, 0, Math.PI * 2); g.fill(); }, '#8b8b8b');
    }
    P.innerShade('#4a2c14', { alpha: 0.22, blurPx: 10 });
  };
  const side = (P) => {
    P.fill(shade(wall, -0.06));
    P.marks('dab', { color: shade(wall, -0.16), alpha: 0.45, size: 0.3, density: 0.25 });
    P.innerShade('#4a2c14', { alpha: 0.25, blurPx: 10 });
  };
  const roof = (P) => { P.fill(INK.sand); P.marks('brick', { color: shade(INK.sand, -0.2), alpha: 0.5, size: 0.3, units: true }); };
  const g = prismFold([[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]], { h, roof: 'flat', paper: CTX.paper, seed, paints: { wall: [front, side, side, side], roof }, print: { pxPerUnit: 56 } });
  g.traverse((m) => { if (m.material && m.material[0]?.emissiveMap) m.material[0].emissive.set('#ffb35a'); });
  return g;
}

/** A tall arched gateway wall (a single card with the arch cut through). */
export function archWall({ seed = 19, w = 6, h = 4.2, col = INK.sand } = {}) {
  const arc = Array.from({ length: 11 }, (_, i) => { const a = Math.PI - Math.PI * i / 10; return [Math.cos(a) * 0.9, 2.2 + Math.sin(a) * 1.0]; });
  const outline = [[-w / 2, 0], [-0.9, 0], ...arc, [0.9, 0], [w / 2, 0], [w / 2, h - 0.6], [w / 2 - 0.4, h - 0.6], [w / 2 - 0.4, h], [w / 2 - 1.0, h], [w / 2 - 1.0, h - 0.4], [-w / 2 + 1.0, h - 0.4], [-w / 2 + 1.0, h], [-w / 2 + 0.4, h], [-w / 2 + 0.4, h - 0.6], [-w / 2, h - 0.6]];
  return card(outline, (P) => {
    P.fill(col);
    P.marks('brick', { color: shade(col, -0.18), alpha: 0.55, size: 0.32, units: true });
    P.layer([[-w / 2, h - 1.0], [w / 2, h - 1.0], [w / 2, h - 0.6], [-w / 2, h - 0.6]], INK.terracotta);
    P.marks('scallop', { color: INK.cream, alpha: 0.8, size: 0.14, units: true, region: { x0: -w / 2, x1: w / 2, y0: h - 0.98, y1: h - 0.62 } });
    P.innerShade('#4a2c14', { alpha: 0.25, blurPx: 10 });
  }, { seed });
}

// ---- props -----------------------------------------------------------------------------------------------------
/** A string of lanterns between two poles (the wedding). */
export function lanterns({ seed = 21, w = 6, h = 3.6 } = {}) {
  return piece((g, ink) => {
    fillC(g, ink, '#7a5636'); g.fillRect(-w / 2, 0, 0.2, h); g.fillRect(w / 2 - 0.2, 0, 0.2, h);
    fillC(g, ink, '#5a3a22'); g.beginPath(); g.moveTo(-w / 2 + 0.1, h - 0.1);
    for (let i = 0; i <= 20; i++) { const x = -w / 2 + 0.1 + (w - 0.2) * i / 20; g.lineTo(x, h - 0.1 - Math.sin(Math.PI * i / 20) * 0.7); }
    for (let i = 20; i >= 0; i--) { const x = -w / 2 + 0.1 + (w - 0.2) * i / 20; g.lineTo(x, h - 0.18 - Math.sin(Math.PI * i / 20) * 0.7); }
    g.closePath(); g.fill();
    const cols = [INK.saffron, INK.terracotta, INK.turquoise, INK.saffron, INK.plum];
    for (let i = 0; i < 5; i++) {
      const t = (i + 1) / 6, x = -w / 2 + 0.1 + (w - 0.2) * t, y = h - 0.15 - Math.sin(Math.PI * t) * 0.7;
      fillC(g, ink, '#5a3a22'); g.fillRect(x - 0.03, y - 0.3, 0.06, 0.3);
      fillC(g, ink, cols[i]); ell(g, x, y - 0.6, 0.26, 0.36);
      fillC(g, ink, '#5a3a22'); g.fillRect(x - 0.16, y - 0.34, 0.32, 0.08); g.fillRect(x - 0.12, y - 0.98, 0.24, 0.08);
      printC(g, ink, '#fff1c8'); ell(g, x, y - 0.6, 0.08, 0.18);
    }
  }, { w: w + 0.4, h: h + 0.2 }, { seed, name: 'lanterns' });
}

/** A low feast table: a cloth with platters of rice, bread and fruit. */
export function feast({ seed = 23, w = 5 } = {}) {
  return piece((g, ink) => {
    fillC(g, ink, INK.terracotta); rrect(g, -w / 2, 0, w, 0.9, 0.1);
    printC(g, ink, INK.saffron); for (let i = 0; i < 9; i++) poly(g, [[-w / 2 + 0.3 + i * (w - 0.6) / 8, 0.25], [-w / 2 + 0.42 + i * (w - 0.6) / 8, 0.45], [-w / 2 + 0.3 + i * (w - 0.6) / 8, 0.65], [-w / 2 + 0.18 + i * (w - 0.6) / 8, 0.45]]);
    fillC(g, ink, INK.copper); ell(g, -1.2, 0.95, 0.85, 0.2); fillC(g, ink, INK.cream); ell(g, -1.2, 1.1, 0.62, 0.42);      // rice platter
    printC(g, ink, INK.ochre); for (let i = 0; i < 7; i++) ell(g, -1.45 + i * 0.08, 1.18 + (i % 2) * 0.1, 0.07, 0.05);
    fillC(g, ink, INK.copper); ell(g, 0.5, 0.95, 0.6, 0.16); fillC(g, ink, '#c98a4a'); ell(g, 0.5, 1.12, 0.44, 0.28);       // bread
    fillC(g, ink, INK.turquoise); ell(g, 1.6, 0.95, 0.5, 0.16); fillC(g, ink, INK.plum); ell(g, 1.5, 1.1, 0.16, 0.16); fillC(g, ink, INK.saffron); ell(g, 1.75, 1.12, 0.16, 0.16); fillC(g, ink, INK.olive); ell(g, 1.62, 1.28, 0.14, 0.14);
  }, { w: w + 0.2, h: 1.7 }, { seed, name: 'feast' });
}

/** A copper pot (sizes 0.6 .. 2). */
export function pot({ seed = 25, size = 1.2, col = INK.copper } = {}) {
  const s = size;
  return piece((g, ink) => {
    fillC(g, ink, shade(col, -0.2)); ell(g, 0, 0.12 * s, 0.4 * s, 0.12 * s);
    fillC(g, ink, col); ell(g, 0, 0.62 * s, 0.68 * s, 0.56 * s);
    fillC(g, ink, shade(col, -0.15)); rrect(g, -0.42 * s, 1.0 * s, 0.84 * s, 0.22 * s, 0.06 * s);
    fillC(g, ink, INK.copperLight); ell(g, -0.25 * s, 0.75 * s, 0.14 * s, 0.26 * s, 0.4);
    printC(g, ink, shade(col, -0.35)); g.lineWidth = 0.05 * s; g.beginPath(); g.moveTo(-0.62 * s, 0.55 * s); g.lineTo(0.62 * s, 0.55 * s); g.stroke();
    fillC(g, ink, shade(col, -0.25)); g.lineWidth = 0.1 * s;
    g.beginPath(); g.ellipse(-0.72 * s, 0.85 * s, 0.14 * s, 0.18 * s, 0, 0, Math.PI * 2); g.fill(); g.beginPath(); g.ellipse(0.72 * s, 0.85 * s, 0.14 * s, 0.18 * s, 0, 0, Math.PI * 2); g.fill();
  }, { w: 2 * s, h: 1.35 * s }, { seed, name: 'pot' });
}

/** A flat basket heaped with ripe figs. */
export function figs({ seed = 71 } = {}) {
  return piece((g, ink) => {
    const fig = (x, y, c) => { fillC(g, ink, c); ell(g, x, y, 0.19, 0.2); fillC(g, ink, INK.olive); ell(g, x, y + 0.2, 0.05, 0.08); };
    [[-0.45, 0.75, INK.plum], [0.45, 0.75, '#8d4a5e'], [-0.2, 0.95, '#8d4a5e'], [0.2, 0.95, INK.plum], [0, 0.75, INK.plum]].forEach((f) => fig(...f));
    fillC(g, ink, '#b8894c'); poly(g, [[-0.55, 0], [0.55, 0], [0.78, 0.66], [-0.78, 0.66]]);
    fillC(g, ink, INK.saffron); rrect(g, -0.82, 0.55, 1.64, 0.17, 0.07);
    printC(g, ink, '#7a5636'); for (let i = 0; i < 3; i++) g.fillRect(-0.62, 0.1 + i * 0.16, 1.24, 0.05);
  }, { w: 2, h: 1.4 }, { seed, name: 'figs' });
}

/** The best dish of the feast: a copper tray with a hill of rice and lamb. */
export function platter({ seed = 72 } = {}) {
  return piece((g, ink) => {
    fillC(g, ink, INK.cream); ell(g, 0, 0.47, 0.85, 0.45);
    fillC(g, ink, '#a8623a'); ell(g, -0.3, 0.75, 0.34, 0.2, 0.3); ell(g, 0.28, 0.8, 0.36, 0.2, -0.3); ell(g, 0, 0.98, 0.3, 0.19);
    printC(g, ink, INK.olive); for (const [x, y] of [[-0.55, 0.45], [-0.15, 0.5], [0.25, 0.45], [0.6, 0.5]]) ell(g, x, y, 0.07, 0.05);
    fillC(g, ink, INK.copper); rrect(g, -1.05, 0, 2.1, 0.26, 0.12);
    printC(g, ink, INK.copperLight); g.fillRect(-0.85, 0.15, 1.7, 0.05);
  }, { w: 2.4, h: 1.4 }, { seed, name: 'platter' });
}

/** The coppersmith's stall: a frame with a striped awning and shelves of pots, a card standing behind its counter. */
export function stall({ seed = 27, w = 5.2, h = 4.4 } = {}) {
  return piece((g, ink) => {
    fillC(g, ink, '#7a5636'); g.fillRect(-w / 2, 0, 0.24, h - 0.5); g.fillRect(w / 2 - 0.24, 0, 0.24, h - 0.5);
    fillC(g, ink, '#a57a4c'); g.fillRect(-w / 2 + 0.1, 1.2, w - 0.2, 0.16); g.fillRect(-w / 2 + 0.1, 2.3, w - 0.2, 0.16);
    const n = 7, aw = w + 0.5;
    for (let i = 0; i < n; i++) { fillC(g, ink, i % 2 ? INK.cream : INK.terracotta); poly(g, [[-aw / 2 + aw * i / n, h - 0.9], [-aw / 2 + aw * (i + 1) / n, h - 0.9], [-aw / 2 + aw * (i + 1) / n + 0.05, h], [-aw / 2 + aw * i / n + 0.05, h]]); }
    for (let i = 0; i < n; i++) { fillC(g, ink, i % 2 ? INK.cream : INK.terracotta); g.beginPath(); g.arc(-aw / 2 + aw * (i + 0.5) / n, h - 0.9, aw / n / 2, Math.PI, 0, true); g.fill(); }
    const shelfPot = (x, y, s, c) => { fillC(g, ink, c); ell(g, x, y + 0.32 * s, 0.36 * s, 0.32 * s); fillC(g, ink, shade(c, -0.2)); g.fillRect(x - 0.22 * s, y + 0.58 * s, 0.44 * s, 0.12 * s); printC(g, ink, INK.copperLight); ell(g, x - 0.12 * s, y + 0.38 * s, 0.06 * s, 0.12 * s); };
    [[-1.7, 1.36, 0.9], [-0.8, 1.36, 1.1], [0.2, 1.36, 0.8], [1.2, 1.36, 1.2], [-1.3, 2.46, 0.8], [-0.3, 2.46, 1.0], [0.8, 2.46, 0.7], [1.7, 2.46, 0.9]].forEach(([x, y, s], i) => shelfPot(x, y, s, i % 3 === 2 ? '#b8692f' : INK.copper));
    // hanging ladles
    for (let i = 0; i < 4; i++) { const x = -1.6 + i * 1.1; printC(g, ink, '#6a4a30'); g.fillRect(x, h - 1.55, 0.05, 0.6); fillC(g, ink, '#b8692f'); ell(g, x + 0.02, h - 1.6, 0.14, 0.12); }
  }, { w: w + 0.8, h: h + 0.1 }, { seed, name: 'stall' });
}

export function counter({ seed = 29, w = 5 } = {}) {
  return card(shape.rect(w, 1.3), (P) => {
    P.fill('#8a5f3a');
    P.marks('panel', { color: '#5f3f24', alpha: 0.7, size: 0.5, units: true });
    P.layer([[-w / 2, 1.1], [w / 2, 1.1], [w / 2, 1.3], [-w / 2, 1.3]], '#a57a4c');
    P.layer(shape.rect(w * 0.6, 0.5).map(([x, y]) => [x, y + 0.35]), INK.indigo);
    P.marks('scallop', { color: INK.saffron, alpha: 0.9, size: 0.12, units: true, region: { x0: -w * 0.3, x1: w * 0.3, y0: 0.38, y1: 0.82 } });
    P.innerShade('#2a1608', { alpha: 0.3, blurPx: 8 });
  }, { seed });
}

/** The well: a round stone drum (a 12-sided fold) with a wooden frame, a pulley and a bucket. */
export function well({ seed = 31, r = 1.3, h = 1.4 } = {}) {
  const g = new THREE.Group();
  const n = 12, fp = Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 - Math.PI / n + (i / n) * Math.PI * 2; return [Math.cos(a) * r, Math.sin(a) * r]; });
  const wall = (P) => { P.fill('#c9b493'); P.marks('brick', { color: '#8d7457', alpha: 0.6, size: 0.18, units: true }); P.innerShade('#2a1608', { alpha: 0.3, blurPx: 6 }); };
  const drum = prismFold(fp, { h, roof: 'none', paper: CTX.paper, seed, center: true, paints: { wall }, print: { pxPerUnit: 56 } });
  g.add(drum);
  const frame = piece((ig, ink) => {
    fillC(ig, ink, '#7a5636'); ig.fillRect(-r - 0.1, 0, 0.24, 3.2); ig.fillRect(r - 0.14, 0, 0.24, 3.2);
    fillC(ig, ink, '#8f6a42'); poly(ig, [[-r - 0.4, 3.0], [r + 0.4, 3.0], [r + 0.2, 3.35], [-r - 0.2, 3.35]]);
    fillC(ig, ink, '#5a3a22'); ell(ig, 0, 2.85, 0.24, 0.24); printC(ig, ink, INK.saffron); ell(ig, 0, 2.85, 0.08, 0.08);
    fillC(ig, ink, '#d8c39a'); ig.fillRect(-0.05, 1.55, 0.1, 1.35);
    fillC(ig, ink, INK.copper); poly(ig, [[-0.28, 1.25], [0.28, 1.25], [0.22, 1.65], [-0.22, 1.65]]);
  }, { w: 2 * r + 1, h: 3.4 }, { seed: seed + 3, name: 'wellframe' });
  frame.position.z = -0.02;
  g.add(frame);
  g.userData.follow = (p) => drum.userData.follow?.(p);
  g.userData.follow(1);
  return g;
}

// ---- sky pieces on paper sticks --------------------------------------------------------------------------------
export function sun({ seed = 33, r = 0.9, stick = 4.5 } = {}) {
  return piece((g, ink) => {
    fillC(g, ink, '#7a5636'); g.fillRect(-0.06, 0, 0.12, stick);
    fillC(g, ink, INK.saffron); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; poly(g, [[Math.cos(a - 0.12) * r, stick + Math.sin(a - 0.12) * r], [Math.cos(a) * r * 1.5, stick + Math.sin(a) * r * 1.5], [Math.cos(a + 0.12) * r, stick + Math.sin(a + 0.12) * r]]); }
    fillC(g, ink, '#f0c45a'); ell(g, 0, stick, r, r);
    fillC(g, ink, '#f6d77e'); ell(g, -0.15 * r, stick + 0.15 * r, r * 0.6, r * 0.6);
  }, { w: r * 3.2, h: stick + r * 1.6 }, { seed, name: 'sun' });
}

export function moon({ seed = 35, r = 1.2, stick = 5 } = {}) {
  const [pts, paint] = drawnPiece((g, ink) => {
    fillC(g, ink, '#5a4a3a'); g.fillRect(-0.06, 0, 0.12, stick);
    fillC(g, ink, '#f3e6b8'); ell(g, 0, stick, r, r);
    fillC(g, ink, '#fff4cf'); ell(g, -0.2 * r, stick + 0.2 * r, r * 0.7, r * 0.7);
    printC(g, ink, '#d9c78e'); ell(g, 0.35 * r, stick - 0.2 * r, 0.2 * r, 0.16 * r); ell(g, -0.3 * r, stick - 0.45 * r, 0.14 * r, 0.12 * r); ell(g, 0.1 * r, stick + 0.45 * r, 0.12 * r, 0.1 * r);
  }, { w: r * 2.2, h: stick + r * 1.1, res: 60, name: 'moon' });
  return card(pts, (P) => { paint(P); P.glow((g) => { g.globalAlpha = 0.85; g.beginPath(); g.ellipse(0, stick, r * 0.97, r * 0.97, 0, 0, 7); g.fill(); }); }, { seed, glow: 1.2, glowColor: '#ffe9b0' });
}

export function star({ seed = 37, r = 0.32, stick = 4 } = {}) {
  const tip = Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; return [Math.cos(a) * rr, stick + Math.sin(a) * rr]; });
  const [pts, paint] = drawnPiece((g, ink) => {
    fillC(g, ink, '#5a4a3a'); g.fillRect(-0.04, 0, 0.08, stick);
    fillC(g, ink, '#f6dc8a'); poly(g, tip);
  }, { w: r * 2.4, h: stick + r * 1.2, res: 60, name: 'star' });
  return card(pts, (P) => { paint(P); P.glow((g) => { g.globalAlpha = 0.7; poly(g, tip); }); }, { seed, glow: 1.0, glowColor: '#ffe28a' });
}

export function cloud({ seed = 39, w = 2.2, stick = 4.2 } = {}) {
  const r = rng(seed);
  return piece((g, ink) => {
    fillC(g, ink, '#7a5636'); g.fillRect(-0.05, 0, 0.1, stick);
    fillC(g, ink, '#efe4cf'); for (let i = 0; i < 4; i++) ell(g, -w * 0.32 + i * w * 0.22, stick + 0.2 + (i % 2) * 0.22, w * 0.22 + r() * 0.1, w * 0.18);
    fillC(g, ink, '#efe4cf'); rrect(g, -w / 2, stick - 0.05, w, 0.35, 0.17);
    printC(g, ink, '#d4c4a6'); g.fillRect(-w / 2 + 0.15, stick + 0.02, w - 0.3, 0.06);
  }, { w: w + 0.4, h: stick + 1 }, { seed, name: 'cloud' });
}

/** Far hills: a long low card with dune ridges (backdrop, at the far edge of the page). */
export function hills({ seed = 41, w = 9, h = 2.4, col = '#d6b27a' } = {}) {
  const r = rng(seed);
  const pts = shape.hill(r, { w, h, bumps: 3 });
  return card(pts, (P) => {
    P.fill(col);
    P.layer(shape.hill(rng(seed + 3), { w: w * 0.8, h: h * 0.7, bumps: 2 }).map(([x, y]) => [x + w * 0.06, y]), shade(col, -0.08));
    P.layer(shape.hill(rng(seed + 5), { w: w * 0.6, h: h * 0.42, bumps: 2 }).map(([x, y]) => [x - w * 0.1, y]), shade(col, -0.16));
    P.marks('dab', { color: INK.olive, alpha: 0.85, size: 0.22, units: true, density: 0.08 });
    P.innerShade('#4a2c14', { alpha: 0.2, blurPx: 10 });
  }, { seed, pxPerUnit: 40, edgeWidth: 0.05 });
}

/** Joha's coat hanging on the nail (a separate small card in front of the wall). */
export function hangingCoat({ seed = 43 } = {}) {
  return piece((g, ink) => {
    printC(g, ink, '#4a3a30'); g.fillRect(-0.03, 1.5, 0.06, 0.2);
    fillC(g, ink, INK.plum); poly(g, [[-0.25, 1.55], [0.25, 1.55], [0.6, 1.3], [0.5, 0], [-0.5, 0], [-0.6, 1.3]]);
    fillC(g, ink, INK.saffron); poly(g, [[-0.08, 1.55], [0.08, 1.55], [0.06, 0], [-0.06, 0]]);
    printC(g, ink, INK.saffron); for (let i = 0; i < 4; i++) ell(g, 0.18, 1.2 - i * 0.3, 0.05, 0.05);
  }, { w: 1.4, h: 1.8 }, { seed, name: 'coat', back: 'mirror' });
}

export function fishBasket({ seed = 45 } = {}) {
  return piece((g, ink) => {
    fillC(g, ink, '#b8894c'); poly(g, [[-0.6, 0], [0.6, 0], [0.75, 0.8], [-0.75, 0.8]]);
    printC(g, ink, '#7a5636'); for (let i = 0; i < 4; i++) g.fillRect(-0.68, 0.12 + i * 0.18, 1.36, 0.05);
    fillC(g, ink, '#9fb3b8'); ell(g, -0.2, 0.95, 0.45, 0.16, 0.4); fillC(g, ink, '#87a0a6'); ell(g, 0.25, 0.95, 0.42, 0.15, -0.5);
    printC(g, ink, INK.ink); ell(g, -0.52, 0.78, 0.03, 0.03);
  }, { w: 1.8, h: 1.3 }, { seed, name: 'basket' });
}

/** The rope Joha hauls on: from his hands (the origin) up to the pulley. */
export function haulRope({ seed = 73, dx = 2, dy = 1 } = {}) {
  const L = Math.hypot(dx, dy);
  const m = piece((g, ink) => { fillC(g, ink, '#d8c39a'); g.fillRect(-0.07, 0, 0.14, L); printC(g, ink, '#8f7444'); for (let y = 0.1; y < L; y += 0.2) poly(g, [[-0.07, y], [0.07, y + 0.07], [0.07, y + 0.12], [-0.07, y + 0.05]]); }, { w: 0.4, h: L + 0.1 }, { seed, name: 'rope', contact: null });
  const g = new THREE.Group(); m.rotation.z = -Math.atan2(dx, dy); g.add(m);
  return g;
}

export function rope({ seed = 47, h = 2.2 } = {}) {
  return piece((g, ink) => {
    fillC(g, ink, '#d8c39a'); poly(g, [[-0.05, 0], [0.05, 0], [0.9, h], [0.8, h]]);
    printC(g, ink, '#a8905f'); for (let i = 0; i < 8; i++) { const t = i / 8; g.fillRect(0.85 * t - 0.03, h * t, 0.08, 0.03); }
  }, { w: 2.2, h: h + 0.2 }, { seed, name: 'rope' });
}

export { shade, mix };
