// The Guest of Honour: the great house by lamplight, and a guest who comes in by the wrong door.
import * as K from '../pieces.js';
import * as L from '../places.js';
import * as P from '../props.js';
import { A, folk, joha, who } from '../cast.js';
import { frame, kilim, px, tiles, CW, CH } from '../print-tools.js';
import { ground, H0 } from '../painter.js';
import { DARK, litTown, nightSky } from '../vistas.js';

const dusty = { robe: '#9a8a6c', robe2: '#7c6d52', sash: '#8a7a5a', band: '#8f867a' };
const carried = { tray: { make: () => P.tray(), arm: 'R', y: 0.12 }, loaf: { make: () => P.basket({ of: 'bread', s: 0.55 }), arm: 'R', y: 0.15 }, soup: { make: () => K.pot({ seed: 861, size: 0.85 }), arm: 'R', y: 0.1 }, tea: { make: () => P.teapot(), arm: 'R', y: 0.12 } };
const SEAT = 4.5;

export default {
  set: [
    A(() => P.chandelier({ seed: 862 }), 2.65, -1.0, { id: 'lamp', lamp: { y: 4.4, power: 14, front: 0.45, color: '#ffbe6e' } }),
    A(() => L.roomWall({ seed: 863, w: 14.4, h: 5.2, col: '#e2bf94', foot: K.INK.plum, band: K.INK.terracotta, window: 1.6, shelf: 5.0 }), -2.8, -2.45),
    A(() => L.arcade({ seed: 864, w: 14.4, h: 5.2, n: 4, aw: 1.6, ah: 3.4, col: '#e6c79c', trim: K.INK.plum, accent: K.INK.terracotta, foot: K.INK.plum, crown: false }), 2.8, -2.45),
    A(() => P.door({ seed: 865, w: 2.3, h: 4.2, col: K.INK.teal }), -4.35, -2.36, { id: 'door' }),
    A(() => K.lanterns({ seed: 866, w: 7, h: 4.9 }), -2.2, -1.9, { sway: 0.4 }),
    A(() => P.cupboard({ seed: 867, w: 2.4, h: 3.8 }), -0.7, -1.95),
    A(() => K.palm({ seed: 868, height: 4.4 }), 5.3, -1.9, { sway: 0.4 }),
    A(() => K.feast({ seed: 869, w: 7.6 }), 2.65, -0.15, { scale: 1.15 }),
    A(() => P.cushions({ seed: 870, a: K.INK.plum, w: 2.2 }), SEAT, -0.5),
    A(() => folk(0, { sits: true }), 1.1, -0.62, { id: 'a' }),
    A(() => folk(2, { sits: true }), 2.15, -0.72, { id: 'b' }),
    A(() => folk(3, { sits: true }), 3.3, -0.72, { id: 'c' }),
    A(() => who('innkeeper', { sits: true, look: { robe: K.INK.plum, robe2: '#5a2c3a', sash: K.INK.saffron, head: K.INK.saffron, band: K.INK.terracotta, kind: 'turban' }, props: carried }), 1.2, 1.15, { id: 'host', speaker: 'Host' }),
    A(() => joha(dusty, { sits: true, props: carried }), -4.35, -2.0, { id: 'joha', hero: true }),
    A(() => who('servant', { props: carried }), -1.9, 0.5, { id: 'servant', speaker: 'Servant' }),
    A(() => who('servant', { look: { robe: K.INK.teal, robe2: '#1f5a60', head: K.INK.terracotta }, props: carried }), -0.7, 1.4, { id: 'maid' }),
    A(() => P.oven({ seed: 871 }), -3.0, -1.75, { scale: 0.85 }),
    A(() => P.teaTable({ seed: 872 }), -2.9, -0.35, { scale: 0.95 }),
    A(() => P.basket({ seed: 873, of: 'bread' }), -4.9, 0.4),
    A(() => P.basket({ seed: 874, of: 'lemons', s: 0.8 }), -4.4, 1.15),
    A(() => K.pot({ seed: 875, size: 1.2 }), -5.1, -0.75),
    A(() => K.pot({ seed: 876, size: 0.9, col: K.INK.teal }), -3.8, 1.95),
    A(() => P.cushions({ seed: 877, a: K.INK.teal, b: K.INK.terracotta }), 4.9, 1.9),
    A(() => K.bush({ seed: 878, w: 1.3, flower: K.INK.terracotta }), 0.75, 2.45),
    A(() => P.chest({ seed: 879, w: 2, col: K.INK.teal }), -1.5, 2.2),
  ],
  // Joha works through his own dinner, and ends it in the best seat.
  act: {
    open: { joha: { up: 0, z: -2.05 }, a: { sit: 1, y: 0.06 }, b: { sit: 1, y: 0.06 }, c: { sit: 1, y: 0.06 }, servant: { has: 'loaf', R: 62 }, maid: { has: 'soup', R: 62 }, host: { x: 1.6 } },
    lines: [
      { host: [{ x: -0.6, z: 0.95, dur: 1, L: 120, R: 120 }, { x: 0.9, z: 1.1, dur: 0.8, act: 'scold', for: 2 }], servant: [{ x: -3.4, z: 0.6, dur: 0.8 }, { x: -1.7, z: 0.4, dur: 0.9 }], maid: [{ x: 1.9, z: 1.35, dur: 1.2 }, { x: -0.6, z: 1.55, dur: 1.2 }] },
      { door: [{ act: 'shake', for: 1, dur: 0.2 }, { wait: 0.9, x: -5.05, dur: 0.5 }], joha: [{ wait: 1.2, up: 1, dur: 0.4 }, { x: -3.95, z: -0.75, dur: 0.9 }, { act: 'bow', for: 1.7, dur: 0.2 }], host: { L: 14, R: 14, x: 1.6, dur: 0.6 }, servant: { wait: 0.4, yaw: -20 } },
      { servant: [{ yaw: 0, x: -2.75, z: 0.35, dur: 0.7 }, { R: 96, L: 60, dur: 0.2, act: 'scold', for: 2 }, { wait: 0.9, dur: 0, has: '' }], joha: [{ x: -3.75, z: 0.3, dur: 0.6 }, { wait: 1.5, dur: 0, has: 'tray', R: 74 }, { nod: -6, dur: 0.2 }], door: { wait: 0.8, x: -4.35, dur: 0.5 } },
      { servant: { R: 14, L: 14, x: -3.4, z: -0.55, dur: 0.8 },
        joha: [{ nod: 0, x: 0.95, z: 0.65, dur: 1.5 }, { dur: 0, has: '' }, { x: -0.5, z: 0.75, dur: 0.6 }, { dur: 0, has: 'loaf' }, { x: 2.4, z: 0.6, dur: 1.1 }, { dur: 0, has: '' }, { x: 0.6, z: 0.8, dur: 0.7 }, { dur: 0, has: 'soup' }, { x: 3.3, z: 0.6, dur: 1.1 }, { dur: 0, has: 'tea' }, { x: 2.6, z: 0.75, dur: 0.5 }],
        a: { wait: 1.2, act: 'eat', for: 4 }, b: { wait: 2.4, act: 'eat', for: 3 }, c: { wait: 3.4, act: 'eat', for: 2 }, maid: { act: 'nod', for: 2 }, host: { x: 4.0, z: 0.75, dur: 1.2 } },
      { host: { L: 70, R: 140, nod: 6, act: 'scold', for: 3 }, joha: { x: 2.5, act: 'nod', for: 0.6 }, a: { nod: -6 }, b: { wait: 0.5, yaw: 14 } },
      { joha: { L: 70, has: 'tea', act: 'talk' }, host: { L: 30, R: 30, nod: 0 }, a: { nod: 0 } },
      { host: [{ L: 130, R: 130, hop: 0.25, nod: 4, dur: 0.4 }, { wait: 0.8, sit: 1, L: 80, R: 80, nod: -14, dur: 0.3, act: 'bow', for: 1.8 }], a: { wait: 0.3, L: 110, R: 110 }, b: { wait: 0.4, L: 110, R: 110, yaw: 0 }, c: { wait: 0.5, L: 110, R: 110 }, servant: { wait: 0.5, L: 150, R: 150, nod: -14 }, maid: { wait: 0.6, L: 100, R: 100 } },
      { joha: [{ dur: 0.2, R: 84 }, { dur: 0, has: '' }, { L: 14, x: 3.6, z: 0.55, dur: 0.5 }, { x: SEAT, z: -0.44, y: 0.12, sit: 1, hop: 0.5, dur: 0.6, R: 40, L: 40 }, { R: 120, dur: 0.3, act: 'talk' }], host: [{ wait: 0.2, dur: 0, sit: 0, has: 'tray', R: 78, L: 14, nod: 0 }, { x: 3.2, z: 0.85, dur: 0.6 }, { wait: 0.3, act: 'bow', for: 1.6, dur: 0.2 }],
        a: { wait: 1.6, L: 14, R: 14, act: 'laugh', for: 2.8 }, b: { wait: 1.8, L: 14, R: 14, act: 'laugh', for: 2.6 }, c: { wait: 1.9, L: 14, R: 14, act: 'laugh', for: 2.4 }, maid: { wait: 1.6, L: 14, R: 14, act: 'laugh', for: 2.6 }, servant: { wait: 1.2, L: 14, R: 14 } },
    ],
  },
  page(g, r) {
    const base = '#c99a7a';
    g.fillStyle = base; g.fillRect(0, 0, CW, CH);
    const [x0, y0] = px(-5.45, -2.8), [x1, y1] = px(5.45, 2.85);
    tiles(g, x0, y0, x1, y1, '#b9836a', '#dcb892', '#6a2f3a');
    const [a, b] = px(0.45, -1.05), [c, d] = px(5.3, 1.6); kilim(g, a, b, c - a, d - b, ['#5a2634', '#7d3347', '#e8b448', '#f0dcb4'], 'stars');
    const [e, f] = px(-4.7, -0.95), [h, i] = px(-0.4, 1.35); kilim(g, e, f, h - e, i - f, ['#24525c', '#2f6f78', '#e7c98c', '#b9563a'], 'steps');
    for (let n = 0; n < 18; n++) { g.fillStyle = 'rgba(60,16,24,.05)'; g.beginPath(); g.ellipse(r() * CW, r() * CH, 120 + r() * 120, 50 + r() * 50, 0, 0, 7); g.fill(); }
    frame(g, base);
  },
  // Garnet night outside the arches: gardens, lamps, the last red of the west.
  sky: {
    paper: '#35203a', ground: '#6b3d4e', shadow: '#1a0812', night: true,
    paint(k) {
      nightSky(k, 'rgba(50,28,62,0.94)', 'rgba(168,74,78,0.75)', [1080, H0 - 10, 460, '#e8906a', 0.42], [0, 0, 0]);
      k.cloud(420, 190, 340, { light: '#b0708a', shade: '#3a2040', a: 0.55 }); k.cloud(1180, 240, 360, { light: '#b0708a', shade: '#3a2040', a: 0.5 });
      k.mountains({ y: H0 - 30, amp: 100, color: '#5a3350', shade: '#3c2038', light: '#9a6272', peaks: 6, alpha: 0.85 });
      litTown(k, H0 + 20, { n: 18, h: 76, wall: '#54304a', side: '#3a2036', dome: '#482840', light: 0.7, hi: '#94607a' });
      k.minaret(560, H0 + 22, 210, '#5a3550', '#361d32'); k.minaret(1300, H0 + 22, 240, '#5a3550', '#361d32');
      ground(k, H0 + 28, 'rgba(92,48,66,0.9)', 'rgba(66,34,54,0.6)');
      for (const [x, h] of [[70, 340], [150, 260], [230, 200], [1380, 210], [1460, 280], [1545, 350]]) k.cypress(x, 716, h, { ...DARK, leaf: ['#2c1830', '#3c2440', '#573452'], dark: '#1c0e20' });
    },
  },
};
