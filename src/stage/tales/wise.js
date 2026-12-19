// The Silent Wise Man: a ring in the sand that is the whole world, or a tray of sweets.
import * as K from '../pieces.js';
import * as L from '../places.js';
import * as P from '../props.js';
import { A, folk, joha, who } from '../cast.js';
import { frame, kilim, patch, pebbles, px, CW, CH } from '../print-tools.js';
import { ground, H0, sky } from '../painter.js';
import { town } from '../vistas.js';

const CX = 2.8, CZ = 1.72, R = 1.75;      // the ring: its near edge at CZ, lying away from the reader
const ring = [0, 1, 2, 3].map((q) => ['q' + q, q]);

export default {
  set: [
    A(() => K.sun({ seed: 920, r: 1.5, stick: 3.0 }), -2.3, -2.85, { id: 'sun' }),
    A(() => K.hills({ seed: 921, w: 12, h: 2.6, col: '#e2ad78' }), 2.9, -3.0),
    A(() => K.hills({ seed: 922, w: 12, h: 2.1, col: '#dca06a' }), -2.9, -2.7),
    A(() => L.kubba({ seed: 923, w: 4.0, h: 3, dome: K.INK.teal, door: K.INK.terracotta }), -4.2, -2.0),
    A(() => L.tower({ seed: 924, w: 1.8, h: 5.4, wall: '#ecc99a', cap: K.INK.terracotta, band: K.INK.teal }), 4.9, -2.3),
    A(() => K.house({ seed: 925, w: 3.8, d: 2.2, h: 3.5, wall: '#efd0a4', door: K.INK.teal, trim: K.INK.terracotta }), 2.8, -2.0),
    A(() => K.palm({ seed: 926, height: 6 }), 1.05, -2.1, { sway: 1 }),
    A(() => K.palm({ seed: 927, height: 4.8 }), -0.8, -2.4, { sway: 1 }),
    A(() => K.palm({ seed: 928, height: 5.4 }), -5.35, -1.0, { sway: 1 }),
    // what the wise man thinks it was about
    A(() => P.books({ seed: 929 }), -3.0, -0.95, { id: 'globe', scale: 1.1 }),
    A(() => L.wheat({ seed: 930, w: 1.6, h: 2.1 }), -2.0, -1.05, { id: 'plantA' }),
    A(() => K.bush({ seed: 931, w: 1.7, flower: K.INK.terracotta }), -1.1, -0.95, { id: 'plantB' }),
    A(() => L.wheat({ seed: 932, w: 1.4, h: 1.7 }), -3.6, -0.9, { id: 'plantC' }),
    A(() => K.cloud({ seed: 933, w: 2.4, stick: 4.4 }), -1.9, -1.5, { id: 'rain' }),
    // the drawing in the sand
    ...ring.map(([id, q]) => A(() => P.sandArc({ seed: 934 + q, r: R, a0: q / 4, a1: (q + 1) / 4, w: 0.2 }), CX, CZ + q * 0.001, { id })),
    ...ring.map(([id, q]) => A(() => P.sandSlice({ seed: 946 + q, r: R, q }), CX, CZ + q * 0.001, { id: 'p' + q })),
    A(() => P.sandLine({ seed: 938, l: R * 2, up: true }), CX, CZ - 0.07, { id: 'cutA' }),
    A(() => P.sandLine({ seed: 939, l: R * 2 }), CX, CZ - (R + 0.2) * 0.37 + 0.07, { id: 'cutB' }),
    // what Joha knows it was about
    A(() => P.bigTray({ seed: 940, r: 1.55 }), -2.45, 0.42, { id: 'tray' }),
    A(() => P.bigTray({ seed: 940, r: 1.55, taken: 3 }), -2.45, 0.42, { id: 'trayLeft' }),
    A(() => P.fire({ seed: 941, s: 1.1 }), -2.45, 0.55, { id: 'fire', life: 'flicker' }),
    A(() => P.nuts({ seed: 942 }), -2.45, 0.5, { id: 'nuts' }),
    A(() => who('wise', { props: { stick: { make: () => P.stick(), arm: 'R', y: 1.4 } } }), 1.2, 0.75, { id: 'wise', speaker: 'Wise man' }),
    A(() => joha({}, { props: { stick: { make: () => P.stick(), arm: 'L', y: 1.4 } } }), 4.55, 0.75, { id: 'joha', hero: true }),
    A(() => folk(1, { seed: 60 }), 2.2, -0.75, { id: 'neighbour', speaker: 'Neighbour' }),
    A(() => folk(3), 3.4, -0.8, { id: 'a' }),
    A(() => folk(4), 4.5, -0.7, { id: 'b' }),
    A(() => folk(0), 1.15, -0.85, { id: 'c' }),
    A(() => L.camel({ seed: 947 }), -4.55, -0.35, { scale: 0.72 }),
    A(() => K.chicken({ seed: 948 }), -1.1, 2.0, { life: 'peck' }),
    A(() => P.basket({ seed: 949, of: 'bread', s: 0.85 }), -3.6, 1.75),
    A(() => K.rock({ seed: 943, w: 1.4 }), -4.8, 2.2),
    A(() => L.pricklyPear({ seed: 944, s: 0.85 }), -5.1, 0.9),
    A(() => K.pot({ seed: 945, size: 1.0, col: K.INK.teal }), 5.1, 2.2),
  ],
  // The same four signs, told twice: first as philosophy, then as dessert.
  act: {
    open: {
      ...Object.fromEntries(ring.map(([id]) => [id, { fold: 0, on: 0 }])), ...Object.fromEntries(ring.map(([, q]) => ['p' + q, { fold: 0, on: 0 }])), cutA: { fold: 0, on: 0 }, cutB: { fold: 0, on: 0 }, globe: { up: 0 }, plantA: { up: 0 }, plantB: { up: 0 }, plantC: { up: 0 }, rain: { up: 0 },
      tray: { up: 0 }, trayLeft: { on: 0 }, fire: { up: 0 }, nuts: { on: 0 }, joha: { on: 0, x: 5.3, z: 0.6 }, wise: { x: 0.9, has: 'stick', R: 50 }, sun: { up: 1 },
    },
    lines: [
      { wise: [{ x: 1.3, z: 0.8, dur: 0.6 }, { act: 'bow', for: 1.6, dur: 0.2 }], neighbour: [{ wait: 0.8, L: 14, R: 130, dur: 0.4 }], joha: [{ wait: 0.9, dur: 0, on: 1 }, { x: 4.35, z: 0.8, dur: 0.9 }, { act: 'bow', for: 1.6, dur: 0.2 }], a: { wait: 1, act: 'nod', for: 1.6 } },
      { wise: [{ R: 30, x: 1.55, z: 1.0, nod: -10, dur: 0.3, act: 'sway', for: 1.6 }, { wait: 1.4, x: 1.3, z: 0.8, nod: 0, R: 50, dur: 0.4 }], q2: { wait: 0.4, dur: 0, on: 1 }, q1: { wait: 0.8, dur: 0, on: 1 }, q0: { wait: 1.2, dur: 0, on: 1 }, q3: { wait: 1.6, dur: 0, on: 1 }, neighbour: { R: 14 },
        joha: [{ wait: 2.1, has: 'stick', L: 30, x: 3.9, z: 1.0, nod: -10, dur: 0.4 }, { wait: 0.3, x: 4.35, z: 0.8, nod: 0, L: 50, dur: 0.4 }], cutA: { wait: 2.7, dur: 0, on: 1 } },
      { wise: [{ R: 30, x: 1.5, nod: -10, dur: 0.3 }, { wait: 0.5, R: 50, x: 1.3, nod: 0, dur: 0.3 }], cutB: [{ wait: 0.5, dur: 0, on: 1 }, { wait: 0.8, dur: 0, on: 0 }], cutA: { wait: 1.3, dur: 0, on: 0 }, joha: [{ wait: 1.2, has: '', L: 104, x: 4.1, lean: -8, dur: 0.4 }, { x: 4.65, lean: 5, L: 70, dur: 0.6, act: 'pull', for: 1 }, { lean: 0, dur: 0.2 }], ...Object.fromEntries(ring.map(([id]) => [id, { wait: 1.3, dur: 0, on: 0 }])),
        ...Object.fromEntries([0, 1, 2, 3].map((q) => ['p' + q, [{ wait: 1.3, dur: 0, on: 1 }, ...(q === 2 ? [] : [{ wait: 0.2, x: CX + 0.5, z: CZ + 0.06 + q * 0.001, dur: 0.6 }])]])) },
      { wise: { has: '', R: 96, L: 96, nod: 8, hop: 0.14, dur: 0.6, act: 'sway', for: 2 }, joha: [{ wait: 1, L: 138, R: 138, nod: -6, dur: 0.5, act: 'jingle', for: 2.4 }], c: { wait: 0.8, R: 120 }, b: { wait: 1.2, L: 120 } },
      { wise: { R: 60, L: 118, nod: 5, act: 'talk' }, joha: { L: 14, R: 14, nod: 0 }, globe: { wait: 0.4, up: 1, dur: 0.6, act: 'sway', for: 2 }, c: { R: 14 }, b: { L: 14 }, neighbour: { wait: 0.8, L: 100, R: 100 }, a: { wait: 0.9, L: 100, R: 100 } },
      { wise: { L: 140, R: 60, act: 'talk' }, rain: { wait: 0.9, up: 1, dur: 0.6, act: 'sway', for: 2.4 }, plantA: { wait: 0.3, up: 1, dur: 0.5 }, plantB: { wait: 0.5, up: 1, dur: 0.5 }, plantC: { wait: 0.7, up: 1, dur: 0.5 }, neighbour: { L: 14, R: 14, act: 'nod', for: 2 }, a: { L: 14, R: 14, act: 'nod', for: 2 } },
      { wise: [{ L: 14, R: 14, act: 'bow', for: 1.4, dur: 0.2 }, { wait: 0.9, x: 0.75, z: -0.15, dur: 0.6 }], neighbour: { x: 3.3, z: 0.45, R: 84, dur: 1, act: 'talk' }, globe: { up: 0, dur: 0.4 }, rain: { up: 0, dur: 0.4 }, plantA: { wait: 0.1, up: 0, dur: 0.4 }, plantB: { wait: 0.2, up: 0, dur: 0.4 }, plantC: { wait: 0.3, up: 0, dur: 0.4 } },
      { joha: { x: 4.0, z: 0.6, L: 106, R: 60, act: 'talk' }, neighbour: { x: 2.9, z: 0.35, R: 14, nod: 4 }, tray: [{ wait: 0.2, up: 1, dur: 0.6, act: 'sway', for: 1 }, { wait: 1.2, dur: 0, on: 0 }], trayLeft: [{ wait: 2.0, dur: 0, on: 1 }, { act: 'shake', for: 0.6, dur: 0.2 }] },
      { joha: { L: 144, R: 120, hop: 0.16, dur: 0.4, act: 'jingle', for: 2.6 }, trayLeft: { y: 0.3, dur: 0.5 }, fire: { wait: 0.4, up: 1, dur: 0.4 }, nuts: [{ wait: 1.2, dur: 0, on: 1, y: 2.3 }, { y: 1.28, dur: 0.6 }], neighbour: { wait: 1.6, act: 'laugh', for: 3 }, a: { wait: 1.8, act: 'laugh', for: 2.8 }, b: { wait: 1.9, act: 'laugh', for: 2.7 }, c: { wait: 2, act: 'laugh', for: 2.6 }, wise: { wait: 1.6, R: 150, nod: -10 } },
    ],
  },
  page(g, r) {
    const base = '#f0c998';
    g.fillStyle = base; g.fillRect(0, 0, CW, CH);
    for (let i = 0; i < 12; i++) patch(g, r() * CW, r() * CH, 180 + r() * 200, 50 + r() * 60, i % 2 ? '#e6b882' : '#f7dbb2', r);
    const [x, y] = px(CX, 1.0); patch(g, x, y, 560, 270, '#f6ddb6', r); patch(g, x, y, 500, 225, '#fae8c8', r, { fringe: false });      // smooth sand to draw on
    g.strokeStyle = 'rgba(176,116,62,.28)'; g.lineWidth = 3;
    for (let yy = 40; yy < CH - 30; yy += 36) { g.beginPath(); for (let xx = 30; xx < CW * 0.5; xx += 12) { const v = yy + Math.sin(xx * 0.013 + yy) * 8; if (Math.sin(xx * 0.007 + yy * 0.6) > -0.1) g.lineTo(xx, v); else g.moveTo(xx, v); } g.stroke(); }
    const [tx, ty] = px(-3.75, -0.2), [ux, uy] = px(-1.15, 1.25); kilim(g, tx, ty, ux - tx, uy - ty, ['#8f3f2a', '#b4563c', '#f0cf92', '#2f7f86'], 'steps');      // laid out for something sweet
    pebbles(g, 0, 0, CW * 0.5, CH, 60, 'rgba(150,92,48,.4)', r);
    frame(g, base);
  },
  // The golden hour: a low sun, long rose shadows, the town turning to honey.
  sky: {
    paper: '#fae6cc', ground: '#e6a878', shadow: '#6e2d1c',
    paint(k) {
      sky(k, 'rgba(232,150,120,0.55)', 'rgba(255,214,140,0.75)', [560, H0 - 60, 520, '#ffe08e', 0.8]);
      k.cloud(260, 170, 360, { light: '#ffeacf', shade: '#d08a78' }); k.cloud(1120, 130, 420, { light: '#ffeacf', shade: '#d08a78' }); k.cloud(1430, 250, 260, { light: '#ffeacf', shade: '#d08a78' });
      k.mountains({ y: H0 - 45, amp: 110, color: '#cf8f86', shade: '#a8646a', light: '#f8d4b4', peaks: 6, sharp: 0.5, alpha: 0.6 });
      k.dunes({ y: H0 + 6, amp: 70, color: '#eab583', shade: '#cc8258', light: '#fbdcae', peaks: 4 });
      town(k, H0 + 34, { n: 16, h: 66, walls: ['#f6d4a8', '#eec492', '#fae0ba'], domes: ['#2f8a86', '#c0603a'], dome: 0.4, trees: 0.35 });
      k.minaret(900, H0 + 34, 200, '#f8dab0', '#2f8a86'); k.minaret(1290, H0 + 34, 170, '#f8dab0', '#c0603a');
      ground(k, H0 + 46, 'rgba(234,182,130,0.75)', 'rgba(240,202,156,0.35)');
      for (let i = 0; i < 6; i++) k.camel(340 + i * 38, H0 + 130 - Math.sin(i) * 3, 16, '#8d5436', 0.8);
      k.palm(90, 712, 330, -0.1); k.palm(200, 706, 220, 0.12); k.palm(1500, 712, 330, 0.1); k.palm(1400, 706, 230, -0.1);
      for (const x of [140, 1360, 1460]) k.grass(x, 718, 22, ['#a8864a', '#c9a868', '#7e6238']);
      k.birds(820, 210, 6, '#7e4034');
    },
  },
};
