// Eat, My Coat, Eat!: the wedding house at noon.
import * as K from '../pieces.js';
import { A, SILK, folk, joha } from '../cast.js';
import { px, tuft, flower, tiles, kilim, frame, CW, CH } from '../print-tools.js';
import { sky, ground, H0, ellipse, rgba } from '../painter.js';

export default {
  set: [
    A(() => K.archWall({ seed: 19, w: 6.4, h: 4.4 }), -2.7, -2.3, { scale: 1.24 }),
    A(() => K.house({ seed: 23, w: 5, d: 2.8, h: 3.6, wall: '#f4e8d2', door: K.INK.terracotta, trim: K.INK.turquoise }), 2.9, -2.0),
    A(() => K.cypress({ seed: 9 }), -0.8, -2.5, { sway: 1 }),
    A(() => K.cypress({ seed: 10, height: 5.6 }), 0.8, -2.7, { sway: 1 }),
    A(() => K.palm({ seed: 21 }), -5.0, -1.4, { sway: 1 }),
    A(() => K.palm({ seed: 22, height: 5.4 }), 5.1, -1.1, { sway: 1 }),
    A(() => K.lanterns({ seed: 21, h: 5.6 }), -2.6, -0.7, { sway: 0.6 }),
    A(() => K.lanterns({ seed: 24, w: 5.4 }), 2.9, -0.4, { sway: 0.6 }),
    A(() => joha({ robe: '#9a8a70', robe2: '#776a52', sash: '#8a7a5e' }, { patched: true }), 0.1, 1.35, { id: 'ragged', hero: true }),
    A(() => folk(4), -1.3, 0.1, { id: 'guestC' }),
    A(() => K.platter({}), 2.5, 1.42, { id: 'platter' }),
    A(() => K.feast({ w: 7.4 }), 2.9, 1.5),
    A(() => folk(2), 1.15, 0.45, { id: 'host', speaker: 'Host' }),
    A(() => folk(3, { sits: true }), 4.0, 0.8, { id: 'guestB' }),
    A(() => joha(SILK, { sits: true, seed: 3 }), 2.95, 0.72, { id: 'silk', hero: true, speaker: 'Joha' }),
    A(() => K.bush({ seed: 31, w: 1.8 }), -4.4, 1.6),
    A(() => K.bush({ seed: 32, w: 1.6, flower: K.INK.cream }), 4.9, 2.2),
    A(() => K.pot({ seed: 33, size: 1.0, col: K.INK.turquoise }), -5.0, 0.2),
    A(() => K.villager(0, { flip: true }), -4.3, -0.5),
    A(() => folk(1, { sits: true }), 1.95, 0.85, { id: 'guestA' }),
    A(() => K.pot({ seed: 34, size: 0.8, col: K.INK.terracotta }), 4.9, 1.2),
    A(() => K.bush({ seed: 35, w: 1.4, flower: K.INK.saffron }), -0.9, 2.4),
    A(() => K.bush({ seed: 36, w: 1.5 }), 0.9, -0.9),
    A(() => K.chicken({ seed: 37 }), -3.4, 2.5),
    A(() => K.olive({ seed: 38, height: 3.4 }), -4.9, -2.5, { sway: 1 }),
  ],
  // In by the gate in rags, out by the gate, and in again in silk.
  act: {
    open: { ragged: { x: -4.7, z: 0.9 }, silk: { x: -3.75, z: -2.75, up: 0 }, host: { x: 1.15, z: 0.45 }, platter: { y: 0, on: 0 }, guestA: { sit: 1 }, guestB: { sit: 1 }, guestC: { x: -1.3, z: 0.1 } },
    lines: [
      { ragged: [{ x: 0.1, z: 1.35, dur: 2.1 }, { R: 88, L: 40, dur: 0.4 }], host: { wait: 1.9, x: 1.35, yaw: 32, R: 30 }, guestA: { wait: 2.1, yaw: 30, lean: -3 }, guestC: { wait: 1.1, x: -3.4, z: 0.25, dur: 1 } },
      { ragged: [{ x: -2.7, z: -1.7, R: 14, L: 14, nod: -8, dur: 1.5 }, { x: -3.7, z: -2.75, dur: 0.55 }, { up: 0, dur: 0.2 }],
        silk: [{ wait: 2.2, up: 1, dur: 0.25 }, { x: -2.7, z: -2.2, dur: 0.45 }, { x: -0.95, z: 0.95, R: 40, L: 40, dur: 1.5 }] },
      { host: [{ x: -0.22, z: 0.7, yaw: 0, dur: 0.7, R: 75 }, { wait: 0.25, x: 1.0, z: 0.35, dur: 0.9, R: 105, L: 30 }],
        silk: [{ wait: 0.7, x: 1.6, z: 0.35, dur: 1.2, R: 14, L: 14 }, { x: 2.95, z: 0.72, dur: 0.7 }, { sit: 1, hop: 0.12, dur: 0.35, R: 28, L: 28 }], platter: [{ wait: 2.5, on: 1, dur: 0 }, { y: 0.3, dur: 0.5 }], guestA: { wait: 1, yaw: 0, lean: 0 }, guestC: { wait: 0.8, x: -2.0, z: 0.6, R: 80 } },
      { silk: { R: 22, L: 22, dur: 0.3, act: 'eat', for: 5 }, host: { R: 14, L: 14 }, guestC: { R: 14 }, platter: { wait: 0.4, act: 'shake', for: 3 } },
      { host: { x: 1.2, z: 0.75, lean: 5, L: 110, R: 112, dur: 0.4, hop: 0.12 }, guestA: { L: 70, R: 70 }, guestB: { L: 72, R: 70 }, guestC: { x: -0.6, z: 1.0, R: 100 }, silk: { R: 30, L: 24 } },
      { silk: [{ sit: 0, hop: 0.1, dur: 0.3 }, { R: 92, L: 92, dur: 0.4, act: 'talk' }], host: { wait: 0.4, lean: 0, L: 30, R: 30 }, guestA: { wait: 1, L: 110, R: 110, act: 'laugh', for: 3 }, guestB: { wait: 1.2, L: 110, R: 110, act: 'laugh', for: 3 }, guestC: { wait: 1.1, act: 'laugh', for: 3 } },
    ],
  },
  page(g, r) {
    const ground = '#ead6a8';
    g.fillStyle = ground; g.fillRect(0, 0, CW, CH);
    const [x0, y0] = px(-4.6, -2.6), [x1, y1] = px(4.6, 2.4);
    g.save(); g.shadowColor = 'rgba(70,40,15,.3)'; g.shadowBlur = 6; g.shadowOffsetY = 3; g.fillStyle = '#f3e7cc'; g.fillRect(x0 - 10, y0 - 10, x1 - x0 + 20, y1 - y0 + 20); g.restore();
    tiles(g, x0, y0, x1, y1, '#dbe6d9', '#f1e7cf', '#4e9e98');
    const [rx0, ry0] = px(-3.4, -0.2), [rx1, ry1] = px(3.4, 1.3);
    kilim(g, rx0, ry0, rx1 - rx0, ry1 - ry0, ['#a84a32', '#c9653d', '#e8b448', '#36527c']);
    for (let i = 0; i < 30; i++) tuft(g, r() < 0.5 ? r() * x0 : x1 + r() * (CW - x1), r() * CH, 14, '#8c9650', r);
    frame(g, ground);
  },
  // Noon at the wedding house: a high bright sky, a white town of domes and minarets with cypresses between them,
  // lanterns strung across the sky, an olive tree and cypresses at the edges of the garden.
  sky: {
    paper: '#f6eddf', ground: '#e9bfa6', shadow: '#6a3424',
    paint(k) {
      sky(k, 'rgba(110,170,210,0.75)', 'rgba(240,228,208,0.5)');
      k.cloud(380, 190, 300); k.cloud(1180, 120, 340); k.cloud(1500, 270, 220);
      k.mountains({ y: H0 - 35, amp: 110, color: '#a9b4c9', shade: '#8290ad', light: '#e3e8f0', peaks: 5, sharp: 0.3, alpha: 0.7 });
      k.mist(H0 - 20, '#f4ece0', 0.6, 40);
      const walls = ['#f3e6d2', '#efdcc6', '#f6ecdd'], domes = ['#d4917a', '#c98a6e', '#8fb0a0'];
      for (let i = 0; i < 17; i++) {
        const x = 30 + i * 96 + k.r() * 36, h = 32 + k.r() * 44, w = 50 + k.r() * 38;
        if (k.r() < 0.45) k.dome(x, H0 + 12, w, h, walls[i % 3], domes[i % 3]);
        else k.house(x - w / 2, H0 + 12, w, h, { wall: walls[i % 3], door: null });
        if (k.r() < 0.35) k.cypress(x + w * 0.55, H0 + 14, 60 + k.r() * 30, { a: 0.9 });
      }
      k.minaret(260, H0 + 12, 170, '#f3e6d2', '#c98a6e'); k.minaret(1330, H0 + 12, 190, '#f6ecdd', '#d4917a');
      ground(k, H0 + 12, 'rgba(232,190,158,0.7)', 'rgba(236,198,170,0.35)');
      k.tree(130, 720, 260, { spread: 1.15 }); k.cypress(280, 715, 300); k.cypress(340, 712, 220, { a: 0.9 });
      k.cypress(1440, 715, 320); k.cypress(1520, 712, 240, { a: 0.9 }); k.tree(1340, 720, 190);
      for (const [x, s] of [[200, 24], [420, 18], [1250, 22], [1580, 26]]) k.grass(x, 720, s);
      // a string of lanterns across the top, between the title and the tools
      const ln = k.curve(560, 30, 800, 150, 1060, 40, 18);
      k.stroke(ln, 1.4, '#6d5446', { alpha: 0.55, passes: 2, taper: 0 });
      const lc = ['#d9534a', '#e9b046', '#4f9a92', '#d9534a', '#e9b046', '#c96a9a'];
      for (let i = 2; i < ln.length - 1; i += 2) {
        const [x, y] = ln[i], c = lc[i / 2 % lc.length];
        k.puff(x, y + 16, 26, c, 0.3);
        k.wash(ellipse(x, y + 16, 7, 10, 10, 0.05), k.rgrad(x - 2, y + 13, 1, 11, rgba('#fff4d0', 0.95), c), { alpha: 0.85, layers: 1, rim: 0.4 });
        k.stroke([[x, y], [x, y + 6]], 1, '#5a4438', { alpha: 0.6, passes: 1, taper: 0 });
      }
    },
  },
};
