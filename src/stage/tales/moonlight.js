// Sun or Moon?: tea on the roof, and a sky that rises and sinks with the argument.
import * as K from '../pieces.js';
import * as L from '../places.js';
import * as P from '../props.js';
import { A, folk, joha, who } from '../cast.js';
import { frame, kilim, px, tiles, CW, CH } from '../print-tools.js';
import { ground, H0 } from '../painter.js';
import { DARK, litTown, nightSky } from '../vistas.js';

const STARS = [[-5.0, 5.3], [-4.2, 6.1], [-2.45, 5.5], [-1.55, 6.3], [1.6, 6.2], [2.35, 5.3], [4.35, 6.2], [5.1, 5.2]];
const glass = { glass: { make: () => P.glass(), arm: 'R', y: 0.2 } };

export default {
  set: [
    ...STARS.map(([x, stick], i) => A(() => K.star({ seed: 600 + i, stick, r: 0.36 }), x, -2.98 + i * 0.012, { id: 's' + i, sway: 0.5 })),
    A(() => K.sun({ seed: 610, r: 1.15, stick: 4.7 }), 3.5, -2.72, { id: 'sun' }),
    A(() => K.moon({ seed: 611, r: 1.1, stick: 4.9 }), -3.3, -2.74, { id: 'moon' }),
    A(() => P.crescent({ seed: 612, r: 1.0, stick: 5.2 }), 3.3, -2.8, { id: 'new' }),
    A(() => L.kubba({ seed: 613, w: 3.4, h: 2.6, dome: K.INK.turquoise, wall: '#e4d4b8' }), 1.35, -2.62),
    A(() => K.house({ seed: 614, w: 3.2, d: 1.0, h: 2.9, wall: '#dccbb0', trim: K.INK.plum, door: K.INK.teal }), 4.6, -2.4),
    A(() => K.house({ seed: 615, w: 3.6, d: 1.0, h: 2.6, wall: '#e0cfb2', trim: K.INK.terracotta, door: K.INK.saffron }), -1.6, -2.45),
    A(() => L.tower({ seed: 616, w: 1.5, h: 4.4, wall: '#d8c6a8', band: K.INK.plum, cap: K.INK.teal }), -5.1, -2.35),
    A(() => L.parapet({ seed: 617, w: 15, h: 1.35, col: '#e6d6b8', trim: K.INK.turquoise }), -2.85, -1.75),
    A(() => L.parapet({ seed: 618, w: 15, h: 1.35, col: '#e6d6b8', trim: K.INK.turquoise }), 2.85, -1.75),
    A(() => K.lanterns({ seed: 619, w: 8, h: 4.2 }), -3.1, -1.35, { sway: 0.5 }),
    A(() => P.teaTable({ seed: 620 }), 2.75, 0.75, { scale: 1.1 }),
    A(() => P.handLamp({ seed: 621 }), 2.0, 1.25, { scale: 0.95, lamp: { y: 0.7, power: 5, front: 0.3 } }),
    A(() => joha({}, { sits: true, props: glass }), 4.1, 0.4, { id: 'joha', hero: true }),
    A(() => who('friend', { sits: true, props: glass }), 1.35, 0.35, { id: 'friend', speaker: 'Friend' }),
    A(() => folk(1, { seed: 60, props: { pot: { make: () => P.teapot(), arm: 'R', y: 0.12 } } }), -3.6, 0.2, { id: 'neighbour', speaker: 'Neighbour' }),
    A(() => folk(4, { sits: true, height: 2.7 }), -1.35, 0.75, { id: 'boy' }),
    A(() => P.cushions({ seed: 622, a: K.INK.plum }), 5.05, 0.95),
    A(() => P.cushions({ seed: 623, a: K.INK.teal, b: K.INK.terracotta }), 0.75, 1.15),
    A(() => P.cushions({ seed: 624, a: K.INK.indigo }), -2.4, 1.25),
    A(() => K.pot({ seed: 625, size: 1.1, col: K.INK.terracotta }), -5.0, -0.9),
    A(() => K.bush({ seed: 626, w: 1.7, col: '#4f6b3a', flower: K.INK.terracotta }), -4.9, 0.9),
    A(() => K.bush({ seed: 627, w: 1.5, col: '#4f6b3a', flower: K.INK.cream }), 5.1, -1.05),
    A(() => K.cypress({ seed: 628, height: 3.4 }), 0.6, -1.3, { sway: 1 }),
    A(() => P.basket({ seed: 629, of: 'lemons', s: 0.8 }), -4.3, 1.9),
    A(() => K.chicken({ seed: 630 }), -0.9, 2.2),
  ],
  // Whoever wins the argument gets the sky: the sun comes up for the friend and goes down for Joha.
  act: {
    open: {
      sun: { up: 0 }, moon: { up: 0.62 }, new: { up: 0 }, joha: { sit: 1, y: 0.1, has: 'glass', R: 60 }, friend: { sit: 1, y: 0.1, has: 'glass', R: 60 }, boy: { sit: 1, y: 0.05 }, neighbour: { x: -5.0, z: -0.2 },
      ...Object.fromEntries(STARS.map((_, i) => ['s' + i, { up: 0 }])),
    },
    lines: [
      { neighbour: [{ x: -2.9, z: 0.35, dur: 1.4 }, { R: 60 }], joha: { act: 'eat', for: 2.6 }, friend: { wait: 0.5, act: 'eat', for: 2.4 } },
      { sun: { up: 1, dur: 0.9, act: 'sway', for: 2.6 }, moon: { up: 0, dur: 0.5 }, friend: { has: '', L: 120, R: 60, act: 'talk' }, boy: { nod: 8 } },
      { sun: { up: 0.45, dur: 1 }, moon: { wait: 0.3, up: 1, dur: 1, act: 'sway', for: 2.4 }, joha: { has: '', L: 122, R: 30, act: 'talk' }, friend: { L: 14, R: 30 } },
      { friend: { L: 74, R: 74, nod: 5, act: 'talk' }, joha: { L: 14 }, neighbour: { x: -2.3, z: 0.4, dur: 0.6 } },
      { joha: { R: 134, L: 60, act: 'talk' }, friend: { L: 14, R: 14, nod: 0 }, sun: [{ wait: 0.5, act: 'shake', for: 0.8, dur: 0.2 }, { up: 0, dur: 0.7 }], moon: { wait: 0.6, hop: 0.2, dur: 0.6 }, boy: { wait: 1, act: 'laugh', for: 2 } },
      { neighbour: { x: -1.9, z: 0.3, L: 108, R: 30, dur: 0.5, act: 'talk' }, new: { wait: 0.5, up: 1, dur: 1 }, joha: { R: 14, L: 14, nod: 4 }, boy: { nod: 10 } },
      {
        joha: { L: 128, R: 132, act: 'talk' }, moon: [{ wait: 0.5, act: 'shake', for: 0.9, dur: 0.2 }, { wait: 0.4, up: 0, dur: 0.6 }],
        ...Object.fromEntries(STARS.map((_, i) => ['s' + i, { wait: 1.5 + ((i * 5) % 8) * 0.13, up: 1, dur: 0.5, act: 'sway', for: 1.6 }])),
        boy: { wait: 1.6, L: 130, R: 130, hop: 0.2, dur: 0.4 }, neighbour: { wait: 1.8, L: 70, nod: 10 }, friend: { wait: 1.8, R: 148, nod: -12 },
      },
    ],
  },
  page(g, r) {
    const base = '#c9ab92';
    g.fillStyle = base; g.fillRect(0, 0, CW, CH);
    const [x0, y0] = px(-5.4, -2.9), [x1, y1] = px(5.4, 2.8);
    tiles(g, x0, y0, x1, y1, '#bf9a84', '#d6bca2', '#7c4a5e');
    const [a, b] = px(0.5, -0.55), [c, d] = px(5.2, 1.75);
    kilim(g, a, b, c - a, d - b, ['#6a2f45', '#8a3f55', '#e8b448', '#2f7f86'], 'steps');
    const [e, f] = px(-4.2, -0.35), [h, i] = px(-0.5, 1.6);
    kilim(g, e, f, h - e, i - f, ['#2d4366', '#3f5c88', '#e7c98c', '#b9563a'], 'stripes');
    for (let n = 0; n < 24; n++) { g.fillStyle = 'rgba(60,30,50,.05)'; g.beginPath(); g.ellipse(r() * CW, r() * CH, 90 + r() * 120, 40 + r() * 60, 0, 0, 7); g.fill(); }
    frame(g, base);
  },
  // The last of the evening: plum overhead, a band of rose and amber where the sun has just gone.
  sky: {
    paper: '#3b2d56', ground: '#6b4a78', shadow: '#150a24', night: true,
    paint(k) {
      nightSky(k, 'rgba(58,44,96,0.92)', 'rgba(224,134,110,0.8)', [800, H0 + 10, 520, '#f5b878', 0.55], [0, 0, 0]);
      k.cloud(300, 250, 330, { light: '#d79a9a', shade: '#4a3566', a: 0.6 }); k.cloud(1270, 200, 380, { light: '#c98a9c', shade: '#4a3566', a: 0.55 });
      k.mountains({ y: H0 - 30, amp: 80, color: '#7a4f7c', shade: '#55365f', light: '#c98a9a', peaks: 7, alpha: 0.8 });
      litTown(k, H0 + 22, { n: 20, h: 78, wall: '#57406f', side: '#402e56', dome: '#4b3763', light: 0.55, hi: '#a7788e' });
      k.minaret(240, H0 + 24, 230, '#5d4576', '#3c2b52'); k.minaret(1180, H0 + 24, 190, '#5d4576', '#3c2b52');
      ground(k, H0 + 30, 'rgba(92,66,110,0.9)', 'rgba(70,50,92,0.6)');
      litTown(k, H0 + 150, { n: 11, h: 130, wall: '#463461', side: '#33254a', dome: '#3c2c55', light: 0.6, hi: '#8c6488' });
      k.palm(90, 716, 320, -0.1, DARK); k.palm(1530, 716, 300, 0.1, DARK); k.cypress(1430, 714, 230, DARK);
    },
  },
};
