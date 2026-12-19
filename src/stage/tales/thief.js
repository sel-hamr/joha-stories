// Joha and the Thief: Joha's room on the left page, the thief's house on the right, and the night between them.
import * as K from '../pieces.js';
import * as L from '../places.js';
import * as P from '../props.js';
import { A, joha, who } from '../cast.js';
import { band, catmull, frame, kilim, patch, px, tuft, CW, CH } from '../print-tools.js';
import { ground, H0 } from '../painter.js';
import { DARK, DARK_GRASS, litTown, nightSky } from '../vistas.js';

const SACK = [-1.75, 0.85];
const into = (wait) => [{ wait, x: SACK[0], z: SACK[1] - 0.06, y: 0.45, hop: 0.6, dur: 0.6 }, { dur: 0, on: 0 }];

export default {
  set: [
    A(() => K.moon({ seed: 520, r: 1.0, stick: 5.4 }), 1.35, -2.8),
    A(() => K.star({ seed: 521, stick: 5.0 }), 2.7, -2.9, { sway: 0.5 }),
    A(() => K.star({ seed: 522, stick: 4.4 }), 5.1, -2.5, { sway: 0.5 }),
    A(() => K.star({ seed: 523, stick: 5.5 }), -0.7, -2.95, { sway: 0.5 }),
    A(() => L.roomWall({ seed: 524, w: 13.4, h: 4.9, col: '#d9c08f', window: 1.2, shelf: 4.4, hang: -4.6 }), -2.9, -1.75),
    A(() => P.cupboard({ seed: 525 }), -1.45, -1.25, { id: 'cupboard' }),
    A(() => P.sleeperLying({ joha: true }), -4.15, -0.55, { id: 'sleeper' }),
    A(() => P.zzz(), -4.75, -0.75, { id: 'zzz', life: 'wisp' }),
    A(() => P.chest({ seed: 526, col: K.INK.teal }), -2.45, -0.95, { id: 'chest' }),
    A(() => K.pot({ seed: 527, size: 1.0 }), -3.0, 0.45, { id: 'pot' }),
    A(() => P.handLamp({ seed: 528 }), -3.5, 0.95, { id: 'lamp', scale: 1.1, lamp: { y: 0.5, power: 5, front: 0.1 } }),
    A(() => P.sack({ seed: 529, s: 0.6 }), ...SACK, { id: 'sackS' }),
    A(() => P.sack({ seed: 529, s: 1.0 }), ...SACK, { id: 'sackL' }),
    A(() => joha({}, { props: { bed: { make: () => P.bedroll(), arm: 'R', y: 0.2, s: 0.8, z: 0.2 } } }), -4.2, 0.0, { id: 'joha', hero: true }),
    A(() => who('thief', { props: { sack: { make: () => P.sack({ seed: 529, s: 0.95 }), arm: 'R', y: 1.9, x: 0.15, z: -0.3 } } }), -1.1, 0.4, { id: 'thief', speaker: 'Thief' }),
    A(() => P.bedroll({ seed: 530 }), 1.7, 1.5, { id: 'roll' }),
    A(() => K.house({ seed: 531, w: 4.6, d: 2.8, h: 3.6, wall: '#cfc3ae', door: K.INK.rust, trim: K.INK.plum }), 3.6, -1.45, { yaw: -0.08, lamp: { y: 1.7, power: 11, front: 0.9 } }),
    A(() => L.tower({ seed: 532, w: 1.6, h: 4.6, wall: '#c9bca4', band: K.INK.plum, cap: K.INK.indigo }), 5.2, -1.95),
    A(() => K.cypress({ seed: 533, height: 4.8 }), 1.0, -1.75, { sway: 1 }),
    A(() => K.cypress({ seed: 534, height: 3.8 }), 2.0, -2.2, { sway: 1 }),
    A(() => L.pricklyPear({ seed: 535, s: 0.8 }), 5.0, -0.35),
    A(() => K.bush({ seed: 536, w: 1.6, col: '#4f6b3a', flower: K.INK.cream }), 4.9, 2.1),
    A(() => K.bush({ seed: 537, w: 1.5, col: '#4f6b3a', flower: K.INK.plum }), -4.9, 2.3),
    A(() => K.rock({ seed: 538, w: 1.2 }), 0.9, 2.4),
    A(() => P.cushions({ seed: 539, a: K.INK.indigo, b: K.INK.terracotta }), -5.0, 0.75),
    A(() => K.pot({ seed: 540, size: 0.7, col: K.INK.plum }), 2.55, -0.65),
  ],
  // Everything goes into the sack but the bed, and the bed comes along on its own feet.
  act: {
    open: { joha: { on: 0 }, sackL: { on: 0 }, roll: { on: 0 }, thief: { x: -0.75, z: -0.4, nod: -4 } },
    lines: [
      { thief: [{ x: -1.35, z: 0.45, dur: 0.9 }, { act: 'search', for: 3, dur: 0.2 }], sleeper: { act: 'snore', for: 5 } },
      { thief: [{ x: -2.35, z: 0.2, dur: 0.6, L: 90, R: 60 }, { wait: 0.9, x: -1.35, z: 0.35, dur: 0.6, L: 60, R: 90 }], pot: into(0.5), chest: into(1.0), lamp: into(1.6), cupboard: [{ wait: 2.2, x: -1.65, z: 0.5, y: 0.2, hop: 0.4, dur: 0.6, act: 'shake', for: 0.6 }, { up: 0, dur: 0.35 }],
        sackS: [{ wait: 1.1, act: 'shake', for: 0.5, dur: 0.3 }, { wait: 0.2, dur: 0, on: 0 }], sackL: [{ wait: 1.6, dur: 0, on: 1 }, { wait: 0.6, act: 'shake', for: 1.4, dur: 0.2 }], sleeper: { act: 'snore', for: 4 } },
      { sackL: { wait: 0.4, dur: 0, on: 0 }, thief: [{ dur: 0.4, L: 14, R: 150 }, { dur: 0, has: 'sack' }, { x: 2.9, z: 0.35, lean: 5, dur: 2.5 }],
        sleeper: { wait: 0.7, dur: 0, on: 0 }, zzz: { wait: 0.5, up: 0, dur: 0.2 }, joha: [{ wait: 0.7, dur: 0, on: 1, has: 'bed', R: 78 }, { hop: 0.15, dur: 0.3 }, { wait: 0.2, x: 1.25, z: 1.0, dur: 2.5 }] },
      { thief: { lean: 0, hop: 0.25, dur: 0.35, L: 106, act: 'scold', for: 3 }, joha: { nod: 6 } },
      { joha: { x: 1.5, nod: 0, L: 72, act: 'talk' }, thief: { L: 14, nod: 6 } },
      { thief: [{ dur: 0.3, R: 60 }, { dur: 0, has: '' }, { nod: 0, L: 142, R: 142, x: 3.25, dur: 0.3, act: 'scold', for: 3.2 }], sackL: [{ wait: 0.3, dur: 0, on: 1, x: 2.75, z: 0.95 }, { act: 'shake', for: 0.6, dur: 0.2 }],
        pot: [{ wait: 0.8, dur: 0, on: 1, x: 2.75, z: 0.9, y: 0.4 }, { x: 3.75, z: 1.4, y: 0, hop: 0.5, dur: 0.55 }], chest: [{ wait: 1.1, dur: 0, on: 1, x: 2.75, z: 0.9, y: 0.4 }, { x: 2.2, z: 1.95, y: 0, hop: 0.5, dur: 0.55 }],
        lamp: [{ wait: 1.4, dur: 0, on: 1, x: 2.75, z: 0.9, y: 0.4 }, { x: 3.2, z: 1.75, y: 0, hop: 0.5, dur: 0.55 }], joha: { L: 14, lean: -4 } },
      { joha: [{ lean: 0, R: 30, dur: 0.3 }, { dur: 0, has: '' }, { R: 104, L: 50, dur: 0.3, act: 'talk' }], roll: [{ wait: 0.3, dur: 0, on: 1, x: 0.85, z: 1.65 }], thief: { wait: 1.2, L: 14, R: 150, nod: -14 } },
    ],
  },
  page(g, r) {
    const base = '#a9a3b0';
    g.fillStyle = base; g.fillRect(0, 0, CW, CH);
    const [, y0] = px(0, -1.8), [x1, y1] = px(-0.35, 2.2);
    for (let x = 60, n = 0; x < x1; x += 66, n++) { g.fillStyle = n % 2 ? '#a98660' : '#b8956d'; g.fillRect(x, y0, 64, y1 - y0); g.fillStyle = 'rgba(80,50,25,.3)'; for (let y = y0 + r() * 160; y < y1; y += 210) g.fillRect(x, y, 64, 4); }    // Joha's floor boards
    const [kx, ky] = px(-4.4, -0.05), [lx, ly] = px(-1.9, 1.35);
    kilim(g, kx, ky, lx - kx, ly - ky, ['#36527c', '#4f6f9c', '#e8b448', '#c0603a']);
    for (let i = 0; i < 10; i++) patch(g, CW * 0.52 + r() * CW * 0.46, r() * CH, 70 + r() * 110, 34 + r() * 50, i % 2 ? '#9a95a6' : '#b7b2bc', r);
    band(g, catmull([[-0.4, 0.9], [1.2, 0.9], [2.6, 0.5], [3.5, -0.6]], 12), 0.95, '#c7bda8', r, '#dcd5c6');
    for (let i = 0; i < 46; i++) tuft(g, CW * 0.5 + r() * CW * 0.5, r() * CH, 13, '#66705a', r);
    frame(g, base);
  },
  sky: {
    paper: '#2b2547', ground: '#4b4176', shadow: '#0c0820', night: true,
    paint(k) {
      nightSky(k, 'rgba(44,34,88,0.92)', 'rgba(112,88,150,0.72)', [760, 190, 340, '#c3b2e4', 0.32], [0, 0, 0]);
      k.cloud(380, 220, 360, { light: '#9585bd', shade: '#31265c', a: 0.65 }); k.cloud(1240, 160, 300, { light: '#9585bd', shade: '#31265c', a: 0.6 });
      k.mountains({ y: H0 - 40, amp: 130, color: '#43366f', shade: '#2a2050', light: '#7d6cac', peaks: 6, alpha: 0.85 });
      litTown(k, H0 + 22, { n: 14, h: 50, wall: '#4a3d78', side: '#34295c', dome: '#3d3268', light: 0.35, hi: '#8474b4' });
      ground(k, H0 + 26, 'rgba(62,50,104,0.9)', 'rgba(48,38,86,0.6)');
      k.cypress(110, 712, 330, DARK); k.cypress(200, 714, 230, DARK); k.tree(1480, 716, 250, DARK); k.cypress(1370, 714, 260, DARK);
      for (const x of [60, 280, 1300, 1570]) k.grass(x, 716, 24, DARK_GRASS);
    },
  },
};
