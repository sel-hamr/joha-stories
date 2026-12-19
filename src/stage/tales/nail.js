// Joha's Nail: the house on the hill, late afternoon.
import * as K from '../pieces.js';
import { A, folk, joha } from '../cast.js';
import { patch, band, catmull, tuft, flower, frame, CW, CH } from '../print-tools.js';
import { sky, ground, H0, SW, rgba } from '../painter.js';

export default {
  set: [
    A(() => K.hills({ seed: 81, w: 11, h: 3, col: '#a9b479' }), 2.9, -2.8),
    A(() => K.hills({ seed: 82, w: 9, h: 2.2, col: '#b7bf82' }), -3.2, -2.9),
    A(() => K.cloud({ seed: 83, w: 2.4 }), 4.4, -2.2, { sway: 1 }),
    A(() => K.sun({ seed: 84, r: 0.75, stick: 5 }), 2.5, -2.45, { id: 'sun' }),
    A(() => K.house({ seed: 70, w: 5, d: 3.2, h: 3.8, wall: '#f2e6cf', door: K.INK.indigo, trim: K.INK.terracotta, nail: true }), -2.7, -1.2),
    A(() => K.hangingCoat({}), -2.293, -1.165, { id: 'coat', scale: 1.4 }),   // under the nail, against the wall
    A(() => K.pot({ seed: 72, size: 0.62, col: K.INK.turquoise }), -2.2, -1.1, { id: 'jug' }),
    A(() => K.fishBasket({}), -2.42, -1.03, { id: 'fish', scale: 0.85 }),
    A(() => K.moon({ seed: 73, r: 0.8, stick: 5.4 }), 2.9, -2.6, { id: 'moon' }),
    A(() => K.cypress({ seed: 85 }), -5.1, -1.6, { sway: 1 }),
    A(() => K.cypress({ seed: 86, height: 4.4 }), -0.6, -1.9, { sway: 1 }),
    A(() => K.olive({ seed: 87 }), 2.0, -1.4, { sway: 1 }),
    A(() => K.olive({ seed: 88, height: 3.4 }), 4.6, -0.9, { sway: 1 }),
    A(() => joha(), -1.45, 0.1, { id: 'joha', hero: true }),
    A(() => folk(2, { seed: 90 }), 0.0, 0.95, { id: 'merchant', speaker: 'Merchant' }),
    A(() => folk(4, { seed: 91 }), 4.85, 0.35, { id: 'friend' }),
    A(() => K.walkingDonkey({ seed: 92 }), 2.3, 1.1, { id: 'donkey' }),
    A(() => K.bush({ seed: 93, w: 2 }), 0.9, 2.3),
    A(() => K.bush({ seed: 94, w: 1.5, flower: K.INK.plum }), -4.9, 2.4),
    A(() => K.rock({ seed: 95 }), 5.0, 2.2),
    A(() => K.house({ seed: 96, w: 3.2, d: 2.2, h: 2.6, wall: '#efe3c9', door: K.INK.saffron, trim: K.INK.teal }), 3.9, -1.95, { yaw: -0.1 }),
    A(() => K.cypress({ seed: 97, height: 4.2 }), 0.7, -1.2, { sway: 1 }),
    A(() => K.chicken({ seed: 98 }), -2.2, 2.4),
    A(() => K.bush({ seed: 99, w: 1.5, flower: K.INK.plum }), 3.6, 2.4),
    A(() => K.rock({ seed: 89, w: 1.2 }), -4.6, 2.2),
  ],
  // The house changes hands, the nail does not. Dawn, noon and night pass over the wall.
  act: {
    open: { joha: { x: -0.95, z: 0.5 }, merchant: { x: 1.3, z: 1.0 }, coat: { on: 0, x: -1.5, z: -0.75 }, jug: { on: 0, x: -1.5, z: -0.75 }, fish: { on: 0, x: -1.5, z: -0.75 }, moon: { up: 0 } },
    lines: [
      { merchant: { x: 0.0, z: 0.95, dur: 0.9 }, joha: { x: -1.45, z: 0.1, L: 118, act: 'talk' } },
      { merchant: { L: 78, R: 78, act: 'talk' }, joha: { wait: 0.5, L: 20, act: 'nod', for: 1.4 } },
      { light: [[0.5, 0.85], [2.2, 0.3]], sun: [{ up: 0.3, dur: 0.7 }, { wait: 1.2, up: 0.68, dur: 1.2 }],
        merchant: [{ x: -3.0, z: -0.95, L: 14, R: 14, dur: 1.3 }, { up: 0, dur: 0.35 }], joha: [{ x: 0.6, z: 1.1, L: 14, dur: 0.9 }, { wait: 0.9, x: -2.35, z: -0.45, dur: 1.3, L: 14, R: 14 }, { L: 112, dur: 0.25, act: 'shake', for: 1.2 }] },
      { light: 0.12, merchant: [{ dur: 0, x: -3.45, z: -0.8 }, { up: 1, dur: 0.45, lean: -5, R: -60 }], sun: { up: 0.85 },
        joha: { x: -1.75, z: -0.72, dur: 0.5, L: 108 }, coat: [{ dur: 0, x: -1.75, z: -0.78, y: 0.2 }, { wait: 0.45, on: 1, dur: 0 }, { x: -2.293, z: -1.165, y: 0.12, hop: 0.2, dur: 0.6 }] },
      { light: [[0.2, 0], [2.1, 0.85]], sun: [{ up: 1, dur: 0.6 }, { wait: 1.0, up: 0, dur: 0.9 }], moon: { wait: 2.5, up: 1, dur: 0.9 },
        joha: [{ x: -0.5, z: 0.1, L: 14, dur: 0.6 }, { x: -1.7, z: -0.7, L: 110, dur: 0.6 }, { wait: 0.4, x: -0.4, z: 0.2, L: 14, dur: 0.6 }, { wait: 0.1, x: -1.65, z: -0.65, L: 100, dur: 0.6 }],
        jug: [{ wait: 0.55, dur: 0, x: -0.5, z: 0.04, y: 0.25, on: 1 }, { x: -1.75, z: -0.78, y: 0.4, dur: 0.6 }, { x: -2.2, z: -1.1, y: 0.56, hop: 0.15, dur: 0.4 }],
        fish: [{ wait: 2.2, dur: 0, x: -0.4, z: 0.14, y: 0.25, on: 1 }, { x: -1.75, z: -0.73, y: 0.4, dur: 0.6 }, { x: -2.42, z: -1.03, y: 0.36, hop: 0.2, dur: 0.45, act: 'sway', for: 2 }], merchant: { wait: 0.8, lean: 5, L: 90, R: -60 } },
      { light: [[0.8, 0]], moon: { up: 0, dur: 0.5 }, sun: { wait: 0.3, up: 1, dur: 0.8 },
        merchant: { x: -3.2, z: 0.55, lean: 0, L: 145, R: 145, hop: 0.15, dur: 0.6, act: 'scold', for: 3 }, joha: { x: -1.2, z: -0.2, L: 60, R: 60, hop: 0.1 } },
      { light: 0, merchant: [{ x: 0.2, z: 1.5, L: 14, R: 14, dur: 1.5 }, { x: 1.05, z: 1.45, R: 70, dur: 0.5 }, { x: 2.4, dur: 1.3 }], donkey: { wait: 2.0, x: 3.5, dur: 1.3 }, joha: [{ wait: 0.4, x: -1.6, z: -0.45, L: 112, R: 14, dur: 0.5 }, { act: 'laugh', for: 2.4 }], friend: { wait: 0.4, L: 120, act: 'talk' } },
    ],
  },
  page(g, r) {
    const ground = '#cfd39a';
    g.fillStyle = ground; g.fillRect(0, 0, CW, CH);
    for (let i = 0; i < 6; i++) patch(g, CW / 2, CH * (0.1 + i * 0.17), CW * (0.62 - i * 0.04), 70, i % 2 ? '#c2c98c' : '#b5bf7e', r, { lobes: 14 });
    band(g, catmull([[-5.4, 2.8], [-3.0, 2.0], [-1.0, 1.6], [0.6, 0.6], [1.6, -0.6]], 10), 0.9, '#e0c58c', r);
    for (let i = 0; i < 90; i++) tuft(g, r() * CW, r() * CH, 14 + r() * 10, i % 2 ? '#6f7f3d' : '#86954b', r);
    for (let i = 0; i < 26; i++) flower(g, r() * CW, r() * CH, 7, i % 3 ? K.INK.saffron : K.INK.plum);
    frame(g, ground);
  },
  // Late afternoon at the house on the hill: a golden glow, blue mountains, rolling green hills with olive groves, a
  // white house with a path winding up to it, a great olive on one side and cypresses on the other.
  sky: {
    paper: '#f5ecd9', ground: '#b7c493', shadow: '#3e3a1c',
    paint(k) {
      sky(k, 'rgba(140,178,204,0.7)', 'rgba(250,210,140,0.65)', [1260, 330, 380, '#fbcf88', 0.55]);
      k.cloud(420, 130, 320, { light: '#fffaf0', shade: '#c7b0a8' }); k.cloud(900, 200, 240, { light: '#fffaf0', shade: '#c7b0a8' });
      k.mountains({ y: H0 - 55, amp: 130, color: '#a2b0c8', shade: '#7988a8', light: '#e6e2e6', peaks: 4, sharp: 0.6, alpha: 0.7 });
      k.mist(H0 - 40, '#f6e6c8', 0.55, 44);
      k.dunes({ y: H0 - 5, amp: 95, color: '#aebf86', shade: '#7f9660', light: '#d6dca4', base: H0 + 140, peaks: 3, ripples: 0 });
      for (let row = 0; row < 3; row++) for (let i = 0; i < 26; i++) {   // olive groves in rows on the far slope
        const x = 600 + i * 34 + row * 17 + k.r() * 8, y = H0 + 10 + row * 22;
        k.foliage(x, y - 8, 11, 8, ['#6f8a50', '#8aa360', '#b4c27c'], '#4c6438', { n: 8 });
      }
      k.stroke(k.curve(540, H0 + 70, 380, H0 - 8, 450, H0 - 62, 14), 6, '#e2cf9e', { alpha: 0.6, passes: 3, taper: 0.6 });
      k.house(410, H0 - 60, 64, 42, { roof: '#c4704a' });
      k.cypress(500, H0 - 56, 100); k.cypress(380, H0 - 52, 76, { a: 0.9 }); k.tree(340, H0 - 50, 60, { a: 0.9 });
      k.dunes({ y: H0 + 40, amp: 60, color: '#9db374', shade: '#6f8a52', light: '#c8d498', base: H0 + 200, peaks: 3, ripples: 0 });
      ground(k, H0 + 100, 'rgba(176,192,128,0.7)', 'rgba(190,200,140,0.35)');
      k.tree(150, 720, 340, { spread: 1.25 }); k.rock(290, 718, 24, { color: '#a8a290' }); k.grass(60, 722, 26); k.grass(330, 724, 20);
      k.cypress(1400, 718, 330); k.cypress(1470, 716, 260, { a: 0.95 }); k.cypress(1530, 718, 200, { a: 0.9 }); k.rock(1320, 720, 20, { color: '#a8a290' }); k.grass(1580, 724, 24);
      for (let i = 0; i < 40; i++) k.dab(k.r() * SW, 700 + k.r() * 60, 2.4, 2.4, k.r() < 0.5 ? '#f4ecd6' : '#e8b440', 0.7);
      k.birds(1000, 170, 3);
    },
  },
};
