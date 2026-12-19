// Three Boiled Eggs: the old inn, and a bill that hatches before your eyes.
import * as K from '../pieces.js';
import * as L from '../places.js';
import * as P from '../props.js';
import { A, folk, joha, who } from '../cast.js';
import { frame, patch, px, tuft, CW, CH } from '../print-tools.js';
import { ground, H0, sky } from '../painter.js';
import { town } from '../vistas.js';

// the bill: [x, z, kind, flip]; they come up one after the other and go down the same way
const BILL = [
  [-2.0, 0.55, 'hen', 0], [-3.1, 0.85, 'hen', 1], [-1.15, 0.2, 'chick', 1], [-4.2, 0.5, 'hen', 0], [-3.6, 1.65, 'chick', 0], [-2.35, 1.5, 'hen', 0],
  [-4.8, 1.35, 'chick', 1], [-1.5, 1.95, 'chick', 0], [-4.3, 2.35, 'hen', 1], [-0.75, 1.25, 'egg', 0], [-3.0, 2.4, 'chick', 1], [3.5, 2.05, 'hen', 1], [2.6, 2.3, 'chick', 0], [4.6, 1.7, 'chick', 1],
];
const MAKE = { hen: (i, flip) => K.chicken({ seed: 680 + i, flip }), chick: (i, flip) => P.chick({ seed: 680 + i, flip }), egg: (i) => P.egg({ seed: 680 + i, s: 0.8, crack: true }) };
const bill = (f) => Object.fromEntries(BILL.map((_, i) => ['b' + i, f(i)]));

export default {
  set: [
    A(() => K.house({ seed: 670, w: 5.6, d: 2.6, h: 4.3, wall: '#ecd4ac', door: K.INK.rust, trim: K.INK.terracotta }), -3.2, -1.7, { yaw: 0.06 }),
    A(() => L.tower({ seed: 671, w: 1.7, h: 5.2, wall: '#e6cba0', cap: K.INK.terracotta, band: K.INK.saffron }), -0.95, -2.1),
    A(() => P.tag({ seed: 672, marks: 3, stick: 2.6 }), -4.95, -0.55),
    A(() => L.arcade({ seed: 673, w: 13.6, h: 4.4, n: 4, aw: 1.6, ah: 2.9, col: '#ecd6b0', trim: K.INK.terracotta, accent: K.INK.rust, foot: K.INK.ochre }), 2.8, -2.35),
    A(() => K.palm({ seed: 674, height: 5.8 }), 4.95, -1.9, { sway: 1 }),
    A(() => P.oven({ seed: 675 }), -1.3, -1.15, { scale: 0.85 }),
    A(() => who('judge'), 3.9, -0.62, { id: 'judge', speaker: 'Judge' }),
    A(() => P.bench({ seed: 676, w: 4.2, h: 1.5, cloth: K.INK.terracotta }), 3.9, -0.15),
    A(() => P.scales({ seed: 677, h: 2.1 }), 5.2, -0.3),
    A(() => who('innkeeper'), 2.35, 0.55, { id: 'inn', speaker: 'Innkeeper' }),
    A(() => who('hooded', { props: { bag: { make: () => P.coinBag(), arm: 'L', y: 0.85 } } }), 0.85, 0.75, { id: 'traveller', speaker: 'Traveller' }),
    A(() => joha({}, { props: { wheat: { make: () => L.wheat({ seed: 678, w: 1.0, h: 1.7 }), arm: 'R', y: 0.35 } } }), -4.9, 0.95, { id: 'joha', hero: true }),
    A(() => folk(3), 1.2, -1.15, { id: 'guestA' }),
    A(() => folk(2), 2.2, -1.25, { id: 'guestB' }),
    ...BILL.map(([x, z, kind, flip], i) => A(() => MAKE[kind](i, !!flip), x, z, { id: 'b' + i, life: kind === 'egg' ? undefined : 'peck' })),
    ...[0, 1, 2].map((i) => A(() => P.coin({ seed: 700 + i, s: 1.1 }), 1.45 + i * 0.3, 1.4, { id: 'c' + i })),
    A(() => P.basket({ seed: 679, of: 'eggs', s: 0.95 }), -0.75, -0.35),
    A(() => K.pot({ seed: 703, size: 1.0 }), 5.0, 0.75),
    A(() => K.bush({ seed: 704, w: 1.5, flower: K.INK.saffron }), 5.0, 2.4),
    A(() => K.olive({ seed: 705, height: 3.4 }), -5.3, -2.5, { sway: 1 }),
  ],
  // The innkeeper's sum fills the page with poultry. One question about boiled wheat, and it sinks back into the paper.
  act: {
    open: { ...bill(() => ({ up: 0 })), c0: { up: 0 }, c1: { up: 0 }, c2: { up: 0 }, joha: { on: 0, x: -5.1 }, judge: { y: 0.1 }, traveller: { has: 'bag', L: 60 } },
    lines: [
      { traveller: { x: 1.05, R: 74, act: 'talk' }, inn: { yaw: -10 } },
      { inn: [{ L: 92, R: 60, yaw: 0, dur: 0.3, act: 'talk' }, { wait: 1.6, L: 140, R: 140, dur: 0.4, act: 'scold', for: 2 }], ...bill((i) => ({ wait: 0.3 + i * 0.17, up: 1, dur: 0.35, hop: 0.06 })), traveller: [{ R: 14, dur: 0.2 }, { wait: 1.2, L: 110, R: 110, has: '', lean: -5, dur: 0.4 }], guestA: { wait: 1.4, R: 120 }, guestB: { wait: 1.6, L: 120 } },
      { judge: { L: 96, act: 'talk' }, inn: { L: 14, R: 14 }, traveller: { lean: 0, L: 14, R: 14, nod: -8 } },
      { joha: [{ dur: 0, on: 1, has: 'wheat', R: 96 }, { x: -0.35, z: 0.95, dur: 2 }, { L: 70, dur: 0.3, act: 'talk' }], judge: { L: 14 }, b0: [{ wait: 0.9, x: -2.0, z: 0.25, hop: 0.45, dur: 0.45 }], b1: [{ wait: 0.5, x: -3.2, z: 0.35, hop: 0.45, dur: 0.45 }], b3: { wait: 0.2, hop: 0.4, dur: 0.4 }, b6: { wait: 0.1, hop: 0.3, dur: 0.4 }, b9: { wait: 1.6, hop: 0.25, dur: 0.3 }, traveller: { nod: 4 }, guestA: { R: 14 }, guestB: { L: 14 } },
      { inn: { L: 100, R: 60, nod: 6, act: 'laugh', for: 3.2 }, joha: { L: 14, act: 'nod', for: 1.6 }, guestA: { wait: 0.4, act: 'laugh', for: 2.4 }, guestB: { wait: 0.6, act: 'laugh', for: 2.2 } },
      { joha: { x: 0.05, R: 60, L: 110, act: 'talk' }, inn: [{ wait: 1.1, nod: -14, L: 40, R: 40, lean: 4, dur: 0.5 }], b9: { wait: 1, act: 'shake', for: 1 }, judge: { wait: 1.2, nod: 8 } },
      { judge: { R: 140, L: 60, nod: 0, hop: 0.12, dur: 0.35, act: 'scold', for: 2.6 }, ...bill((i) => ({ wait: 1.0 + i * 0.1, up: 0, dur: 0.3 })), c0: { wait: 2.2, up: 1, hop: 0.2, dur: 0.35 }, c1: { wait: 2.4, up: 1, hop: 0.2, dur: 0.35 }, c2: { wait: 2.6, up: 1, hop: 0.2, dur: 0.35 },
        traveller: { wait: 1, L: 130, R: 130, hop: 0.25, dur: 0.45, nod: 0, act: 'laugh', for: 2.4 }, inn: { wait: 1.1, L: 14, R: 150, nod: -16 }, joha: { wait: 1.2, act: 'bow', for: 1.8, L: 14 } },
    ],
  },
  page(g, r) {
    const base = '#e5bd8c';
    g.fillStyle = base; g.fillRect(0, 0, CW, CH);
    for (let y = 26, n = 0; y < CH - 20; y += 50, n++) for (let x = 26 - (n % 2) * 44; x < CW - 20; x += 92) { g.fillStyle = ['#dca977', '#ebcaa0', '#e2b583', '#d89f6c'][Math.floor(r() * 4)]; g.beginPath(); g.roundRect(x, y, 86, 44, 6); g.fill(); }      // the yard's brick paving
    const [sx, sy] = px(-2.7, 1.2); patch(g, sx, sy, 520, 270, '#efd3a0', r); g.strokeStyle = 'rgba(160,104,44,.5)'; g.lineWidth = 4; g.lineCap = 'round';
    for (let i = 0; i < 70; i++) { const x = sx - 440 + r() * 880, y = sy - 200 + r() * 400, a = r() * 3.1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 22, y + Math.sin(a) * 9); g.stroke(); }
    for (let i = 0; i < 60; i++) { g.fillStyle = '#c98f3c'; g.beginPath(); g.ellipse(sx - 400 + r() * 800, sy - 180 + r() * 360, 5, 3, r() * 3, 0, 7); g.fill(); }      // grain
    for (let i = 0; i < 20; i++) tuft(g, r() * CW, r() * CH, 12, '#9a9a4e', r);
    frame(g, base);
  },
  // A warm terracotta morning: red hills, the road to the inn, storks.
  sky: {
    paper: '#f8ecd9', ground: '#dfae80', shadow: '#6e3314',
    paint(k) {
      sky(k, 'rgba(170,200,200,0.5)', 'rgba(250,220,174,0.7)', [1150, 210, 440, '#ffe7b0', 0.6]);
      k.cloud(360, 150, 340, { light: '#fffaf0', shade: '#d7b49a' }); k.cloud(980, 120, 260, { light: '#fffaf0', shade: '#d7b49a' });
      k.mountains({ y: H0 - 50, amp: 130, color: '#cf8f6c', shade: '#a9664a', light: '#f0cfaa', peaks: 5, sharp: 0.3, alpha: 0.6 });
      k.ridge({ y: H0 - 8, amp: 50, color: '#d8a06c', base: H0 + 80, peaks: 4, sharp: 0.3, alpha: 0.18 });
      town(k, H0 + 26, { n: 14, h: 64, walls: ['#eec9a0', '#e6b98c', '#f3d6b2'], domes: ['#c0603a', '#5f9a94'], dome: 0.3, trees: 0.4 });
      k.minaret(620, H0 + 26, 190, '#f0cfa6', '#c0603a');
      ground(k, H0 + 34, 'rgba(226,178,130,0.75)', 'rgba(232,194,150,0.35)');
      k.palm(80, 712, 320, -0.08); k.palm(190, 706, 220, 0.12); k.palm(1520, 712, 330, 0.08); k.cypress(1400, 712, 250);
      for (const x of [130, 1330, 1460]) k.grass(x, 718, 22, ['#9a8a4a', '#c0a868', '#7a6c3a']);
      k.birds(820, 230, 5, '#7a4a38');
    },
  },
};
