// What Is a King Worth?: the throne room, and one golden belt.
import * as K from '../pieces.js';
import * as L from '../places.js';
import * as P from '../props.js';
import { A, folk, joha, who } from '../cast.js';
import { frame, kilim, px, tiles, CW, CH } from '../print-tools.js';
import { ground, H0, sky } from '../painter.js';
import { town } from '../vistas.js';

const spear = { spear: { make: () => P.spear(), arm: 'R', y: 1.35 } };
const THRONE = 2.95;

export default {
  set: [
    A(() => L.kubba({ seed: 420, w: 4, h: 3.4, dome: K.INK.turquoise }), -2.9, -3.0, { scale: 1.15 }),
    A(() => L.kubba({ seed: 421, w: 4.4, h: 3.6, dome: K.INK.saffron, door: K.INK.plum }), 2.95, -3.0, { scale: 1.15 }),
    A(() => L.arcade({ seed: 422, w: 14, h: 4.9, n: 4, aw: 1.7, ah: 3.2, trim: K.INK.teal, accent: K.INK.plum }), -2.8, -2.3),
    A(() => L.arcade({ seed: 423, w: 14, h: 4.9, n: 4, aw: 1.7, ah: 3.2, trim: K.INK.teal, accent: K.INK.plum }), 2.8, -2.3),
    A(() => L.tower({ seed: 424, w: 1.8, h: 5.4, cap: K.INK.turquoise, band: K.INK.plum }), -5.15, -1.75),
    A(() => L.tower({ seed: 425, w: 1.8, h: 5.4, cap: K.INK.turquoise, band: K.INK.plum }), 5.15, -1.75),
    A(() => P.throne(), THRONE, -1.05, { scale: 1.12 }),
    A(() => K.lanterns({ seed: 426, w: 6.4, h: 4.6 }), -2.7, -1.2, { sway: 0.5 }),
    A(() => who('king', { sits: true }), THRONE, -0.68, { id: 'king', speaker: 'King' }),
    A(() => P.belt(), THRONE, -0.56, { id: 'belt' }),
    A(() => who('vizier'), 1.55, -0.3, { id: 'vizier', speaker: 'Vizier' }),
    A(() => joha(), -4.8, 1.2, { id: 'joha', hero: true }),
    A(() => who('guard', { props: spear }), 4.35, -0.75, { id: 'guardA' }),
    A(() => who('guard', { props: spear, look: { robe: K.INK.teal, robe2: '#1f5a60' } }), -4.35, -0.95, { id: 'guardB' }),
    A(() => folk(0), -2.9, -0.6, { id: 'ladyA' }),
    A(() => folk(3), -1.95, -0.45, { id: 'ladyB' }),
    A(() => folk(2), -0.95, -0.75, { id: 'lord' }),
    A(() => P.cushions({ seed: 427 }), 4.55, 0.65),
    A(() => P.cushions({ seed: 428, a: K.INK.teal, b: K.INK.terracotta }), 1.0, -1.25),
    A(() => P.chest({ seed: 429, col: K.INK.plum }), 4.9, 1.75),
    A(() => K.pot({ seed: 430, size: 1.2, col: K.INK.turquoise }), -5.0, 0.35),
    A(() => K.bush({ seed: 431, w: 1.4, flower: K.INK.terracotta }), -5.0, 2.2),
    A(() => K.pot({ seed: 432, size: 1.0, col: K.INK.saffron }), -0.75, 2.35),
    A(() => P.basket({ seed: 433, of: 'lemons', s: 0.85 }), 1.2, 2.35),
    A(() => K.palm({ seed: 434, height: 4.6 }), -3.95, -1.6, { sway: 0.6 }),
    A(() => K.palm({ seed: 435, height: 4.6 }), 4.2, -1.6, { sway: 0.6 }),
  ],
  // Joha walks round a king as he would round a donkey for sale. The belt changes its owner, and the king his price.
  act: {
    open: { king: { y: 0.46, sit: 1, L: 40, R: 40 }, belt: { y: 0.93 }, guardA: { has: 'spear', R: 48 }, guardB: { has: 'spear', R: 48 }, vizier: { L: -40, R: -40 } },
    lines: [
      { joha: [{ x: 1.55, z: 1.25, dur: 2.2 }, { act: 'bow', for: 1.8, dur: 0.2 }], ladyA: { wait: 0.6, yaw: 16 }, ladyB: { wait: 0.9, yaw: 16 } },
      { king: { R: 104, act: 'talk' }, joha: { nod: 5 } },
      { vizier: [{ x: 0.5, z: 0.95, dur: 0.8 }, { R: 128, L: 14, lean: 9, dur: 0.3, act: 'talk' }], king: { R: 40 } },
      { vizier: { x: 1.2, z: -0.15, lean: 0, R: 14, dur: 0.6 }, king: [{ z: 0.3, y: 0, sit: 0, hop: 0.2, dur: 0.6, L: 60, R: 60 }, { wait: 0.35, yaw: 360, dur: 1.2 }], belt: [{ z: 0.42, y: 0.47, hop: 0.2, dur: 0.6 }, { wait: 0.35, yaw: 360, dur: 1.2 }],
        joha: [{ x: 1.95, z: 1.2, dur: 0.4 }, { wait: 0.3, x: 3.75, z: 1.3, dur: 1.2, nod: 4 }, { x: 2.1, z: 1.2, dur: 1.1 }, { R: 92, L: 92, dur: 0.3, act: 'talk' }] },
      { king: { L: 142, R: 142, hop: 0.2, dur: 0.4, act: 'scold', for: 3 }, belt: { hop: 0.2, dur: 0.4, act: 'shake', for: 1.2 }, joha: { L: 14, R: 14, lean: -5 }, vizier: { L: 80, R: 80, lean: -6 }, ladyA: { L: 70, R: 70 }, ladyB: { L: 70, R: 70 }, lord: { R: 120 } },
      { joha: { lean: 0, R: 76, nod: -6, act: 'talk' }, king: { L: 40, R: 40, nod: -8 } },
      { king: [{ wait: 1.3, nod: 4, L: 104, R: 104, dur: 0.3, act: 'laugh', for: 3.6 }], belt: { wait: 1.4, dur: 0.2, act: 'sway', for: 3.4 }, vizier: [{ R: 150, nod: -14, L: 14, dur: 0.4 }, { wait: 1.9, R: 14, nod: 0, lean: 0, dur: 0.3, act: 'laugh', for: 2 }],
        ladyA: { wait: 2.1, act: 'laugh', for: 2.4 }, ladyB: { wait: 2.3, act: 'laugh', for: 2.2 }, lord: { wait: 2.2, R: 14, act: 'laugh', for: 2.3 }, joha: { R: 14, nod: 0 } },
      { king: { L: 74, R: 30, act: 'talk' }, belt: { wait: 0.3, x: 2.1, z: 1.32, hop: 0.5, dur: 0.8 }, joha: { wait: 0.5, L: 70, R: 70 }, ladyA: { L: 14, R: 14 }, ladyB: { L: 14, R: 14 } },
      { joha: [{ act: 'bow', for: 1.5, dur: 0.2, L: 14, R: 14 }, { wait: 1.2, R: 106, dur: 0.4, act: 'talk' }], king: { wait: 2.2, L: 14, R: 150, nod: -10 }, vizier: { wait: 2, R: 150, nod: -14 }, lord: { wait: 2.1, act: 'laugh', for: 2.6 }, ladyB: { wait: 2.2, act: 'laugh', for: 2.5 } },
    ],
  },
  page(g, r) {
    const base = '#efdfc4';
    g.fillStyle = base; g.fillRect(0, 0, CW, CH);
    const [x0, y0] = px(-5.3, -2.9), [x1, y1] = px(5.3, 2.75);
    tiles(g, x0, y0, x1, y1, '#e9d3cd', '#f4e8d2', '#a3566b');
    const [a, b] = px(-5.2, 0.55), [c, d] = px(3.4, 1.85);
    kilim(g, a, b, c - a, d - b, ['#7a3d50', '#93405a', '#e8b448', '#2f7f86'], 'stars');
    const [tx, ty] = px(1.7, -1.5), [ux, uy] = px(4.25, 0.25);
    kilim(g, tx, ty, ux - tx, uy - ty, ['#2f7f86', '#56aea4', '#f4e4c1', '#c0603a'], 'steps');
    frame(g, base);
  },
  // Outside the arches: a rose-coloured morning and the palace gardens on their hill.
  sky: {
    paper: '#f8ece3', ground: '#e8bdb0', shadow: '#66302e',
    paint(k) {
      sky(k, 'rgba(236,186,182,0.6)', 'rgba(250,226,196,0.6)', [800, H0 - 120, 460, '#fbd9b0', 0.5]);
      k.cloud(330, 150, 320, { light: '#fff6ee', shade: '#d7a9a4' }); k.cloud(1260, 190, 360, { light: '#fff6ee', shade: '#d7a9a4' });
      k.mountains({ y: H0 - 50, amp: 110, color: '#c3a6bd', shade: '#96789a', light: '#f0dfe4', peaks: 6, alpha: 0.6 });
      k.ridge({ y: H0 - 20, amp: 60, color: '#b5b884', base: H0 + 90, peaks: 2, sharp: 0.2, alpha: 0.14 });
      town(k, H0 + 14, { n: 13, h: 92, walls: ['#f8ecdc', '#f3e0cf', '#faf1e4'], domes: ['#5fa79e', '#d9a84a', '#a3566b'], dome: 0.6, trees: 0.6 });
      for (const [x, h] of [[210, 250], [520, 200], [1080, 210], [1390, 260]]) k.minaret(x, H0 + 14, h, '#faf1e4', '#5fa79e');
      ground(k, H0 + 22, 'rgba(232,190,172,0.7)', 'rgba(238,206,184,0.35)');
      for (const [x, h] of [[70, 330], [150, 260], [235, 200], [1370, 200], [1460, 270], [1545, 330]]) k.cypress(x, 716, h);
      for (const x of [40, 190, 1420, 1570]) k.grass(x, 720, 22);
      k.birds(690, 150, 5, '#7a5a5e');
    },
  },
};
