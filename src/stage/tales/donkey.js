// Joha and the Donkey: the market road at morning.
import * as K from '../pieces.js';
import { A, folk, joha } from '../cast.js';
import { patch, band, catmull, tuft, flower, pebbles, frame, CW, CH } from '../print-tools.js';
import { sky, ground, H0, DRY, rgba } from '../painter.js';

const RIDE = 0.537;                                      // the donkey's back
const rider = (c) => ({ x: c - 0.2, z: 0.62, y: RIDE, sit: 1 }), boy = (c) => ({ x: c + 0.16, z: 0.67, y: RIDE, sit: 1 });

export default {
  set: [
    A(() => K.hills({ seed: 41, w: 10, h: 2.8 }), -3.0, -2.9),
    A(() => K.hills({ seed: 52, w: 9, h: 2.3, col: '#d9b884' }), 1.6, -3.0),
    A(() => K.sun({}), -4.4, -2.4),
    A(() => K.cloud({ seed: 39 }), -1.5, -2.7, { sway: 1 }),
    A(() => K.cloud({ seed: 61, w: 2.6, stick: 4.6 }), 1.9, -2.6, { sway: 1 }),
    A(() => K.archWall({ seed: 20, w: 6.4, h: 4.4 }), 3.7, -2.2),
    A(() => K.house({ seed: 17, w: 4.2, d: 2.6, h: 3.0 }), -4.3, -1.55, { yaw: 0.15 }),
    A(() => K.house({ seed: 18, w: 3.4, d: 2.2, h: 3.6, door: K.INK.terracotta, trim: K.INK.indigo }), -2.4, -2.15, { yaw: 0.05 }),
    A(() => K.palm({ seed: 7 }), -0.9, -1.7, { sway: 1 }),
    A(() => K.palm({ seed: 8, height: 5.2 }), 1.3, -1.9, { sway: 1 }),
    A(() => K.palm({ seed: 12, height: 5.6 }), 5.3, -1.5, { sway: 1 }),
    A(() => K.palm({ seed: 16, height: 4.8 }), -5.3, 0.2, { sway: 1 }),
    A(() => K.olive({ seed: 11, height: 3.4 }), -5.1, 2.1, { sway: 1 }),
    A(() => K.walkingDonkey(), -3.75, 0.55, { id: 'donkey' }),
    A(() => joha({}, { sits: true }), -3.95, 0.62, { id: 'joha', hero: true }),
    A(() => K.puppet({ look: K.SON, height: 2.7, seed: 5, sits: true }), -4.95, 0.85, { id: 'son' }),
    A(() => folk(1), -1.75, -0.35, { id: 'farmer', speaker: 'Farmer' }),
    A(() => folk(0), 1.0, 1.75, { id: 'figseller', speaker: 'Fig seller' }),
    A(() => K.figs({}), 1.6, 2.15),
    A(() => folk(2), 3.4, -0.5, { id: 'waterseller', speaker: 'Water-seller' }),
    A(() => K.well({}), 4.75, -0.1, { scale: 0.8 }),
    A(() => folk(4, { height: 2.6 }), 4.3, 1.35, { id: 'boyA', speaker: 'Boys at the well' }),
    A(() => K.puppet({ look: { ...K.SON, robe: K.INK.indigo, robe2: K.INK.deepIndigo, head: K.INK.saffron }, height: 2.4, seed: 8 }), 5.05, 1.2, { id: 'boyB' }),
    A(() => K.pot({ seed: 62, size: 0.9, col: K.INK.terracotta }), 4.0, -0.6),
    A(() => K.bush({ seed: 13 }), -0.9, -0.45),
    A(() => K.bush({ seed: 14, w: 1.8, flower: K.INK.saffron }), 1.9, -1.0),
    A(() => K.bush({ seed: 63, w: 1.6, flower: K.INK.cream }), -2.3, 2.45),
    A(() => K.bush({ seed: 64, w: 1.5 }), 3.4, 2.6),
    A(() => K.rock({ seed: 15 }), -4.2, -0.1),
    A(() => K.rock({ seed: 65, w: 1.1 }), -0.2, 2.6),
    A(() => K.chicken({ seed: 5 }), -1.0, 2.2),
    A(() => K.chicken({ seed: 6, flip: true }), 5.1, 2.4),
  ],
  // The road runs across the whole book: the party sets out on the left and meets everyone on the way.
  act: {
    open: { donkey: { x: -4.9 }, joha: { ...rider(-4.9), L: 40, R: 50 }, son: { x: -5.5 }, farmer: { R: 20 }, boyB: { R: 14 } },
    lines: [
      { donkey: { x: -3.75, dur: 1.5 }, joha: { x: -3.95, dur: 1.5 }, son: { x: -4.95, dur: 1.5 } },
      { farmer: { R: 128, act: 'scold', for: 3 }, joha: { wait: 0.5, nod: -6, R: 30 }, donkey: { nod: 8 } },
      { joha: [{ x: -3.5, z: 1.25, y: 0, sit: 0, hop: 0.35, dur: 0.6, L: 14, R: 14 }, { x: -2.5, z: 0.85, dur: 0.6, L: 60 }],
        son: [{ wait: 0.75, x: -4.45, dur: 0.35 }, { ...boy(-3.95), x: -3.79, hop: 0.45, dur: 0.6, R: 45, L: 35 }], farmer: { R: 14 }, donkey: { wait: 1.5, nod: 0 } },
      { donkey: { x: -1.45, dur: 1.7 }, son: { x: -1.29, dur: 1.7 }, joha: { x: -0.35, dur: 1.6 }, figseller: { wait: 1.2, R: 124, act: 'scold', for: 3 }, farmer: { L: 70, wait: 0.4 } },
      { joha: [{ x: -1.15, z: 1.25, dur: 0.5 }, { ...rider(-1.45), x: -1.82, hop: 0.5, dur: 0.65, L: 40, R: 50 }], donkey: { wait: 1.1, nod: 14, dur: 0.3 }, figseller: { R: 14 }, farmer: { L: 14 } },
      { donkey: { x: 1.7, dur: 2.1 }, son: { x: 1.86, dur: 2.1 }, joha: { x: 1.33, dur: 2.1 }, figseller: { x: 0.35, z: 1.95, dur: 0.8 }, waterseller: { wait: 1.2, L: 126, act: 'scold', for: 3 } },
      { joha: [{ x: 1.2, z: 1.35, y: 0, sit: 0, hop: 0.3, dur: 0.55, L: 14, R: 14 }, { x: 0.6, z: 0.95, dur: 0.4 }],
        son: [{ wait: 0.3, x: 2.15, z: 1.35, y: 0, sit: 0, hop: 0.3, dur: 0.55, L: 14, R: 14 }, { x: 2.85, z: 0.9, dur: 0.45, L: 55 }], donkey: { wait: 0.9, nod: 0 }, waterseller: { L: 14 } },
      { donkey: { x: 2.35, dur: 1 }, son: { x: 3.45, dur: 1 }, joha: { x: 1.25, dur: 1 }, boyA: { wait: 0.6, R: 120, act: 'laugh', for: 3.4 }, boyB: { wait: 0.8, L: 120, act: 'laugh', for: 3.2 } },
      { joha: { x: 2.4, z: 1.7, dur: 0.9, R: -72 }, son: { x: 3.4, z: 1.6, dur: 0.6, L: 14, nod: -5 }, boyA: { R: 14 }, boyB: { L: 14 }, donkey: { wait: 0.8, act: 'nod', for: 2 } },
    ],
  },
  page(g, r) {
    const ground = '#e8d09a';
    g.fillStyle = ground; g.fillRect(0, 0, CW, CH);
    for (let i = 0; i < 14; i++) patch(g, r() * CW, r() * CH, 80 + r() * 160, 40 + r() * 80, i % 3 ? '#d9bf84' : '#cdd29a', r);
    band(g, catmull([[-5.6, -2.4], [-3.2, -1.2], [-1.0, 0.4], [1.4, 0.9], [3.6, 0.2], [5.6, 1.4]], 10), 1.25, '#d2a865', r);
    pebbles(g, 0, 0, CW, CH, 90, 'rgba(140,105,60,.35)', r);
    for (let i = 0; i < 70; i++) tuft(g, r() * CW, r() * CH, 14 + r() * 10, i % 2 ? '#7f8c45' : '#93a058', r);
    for (let i = 0; i < 22; i++) flower(g, r() * CW, r() * CH, 7, i % 2 ? K.INK.terracotta : K.INK.cream);
    frame(g, ground);
  },
  // Morning on the market road: a fresh sky warm where the sun is up (the sun itself is the pop-up's), a far blue
  // range, rocky mesas, dunes with a little caravan crossing them, palm groves with rocks and grass at the roadside.
  sky: {
    paper: '#f5ecdb', ground: '#e6c493', shadow: '#6a3c1c',
    paint(k) {
      sky(k, 'rgba(126,172,206,0.75)', 'rgba(246,222,182,0.55)', [1240, 190, 320, '#fbe0a8', 0.55]);
      k.cloud(420, 150, 320); k.cloud(960, 100, 230); k.cloud(1420, 240, 280);
      k.mountains({ y: H0 - 45, amp: 150, color: '#9aaccb', shade: '#6f80a4', light: '#dfe6ef', peaks: 6, alpha: 0.75 });
      k.mist(H0 - 30, '#f3e6cf', 0.55, 46);
      k.mountains({ y: H0 + 5, amp: 70, color: '#d4a066', shade: '#9c6a3e', light: '#f0cf98', peaks: 4, sharp: 0.9, alpha: 0.75, base: H0 + 90, detail: 0.6 });
      k.dunes({ y: H0 + 40, amp: 40, color: '#e9c68e', shade: '#c49058', light: '#f8e3b8' });
      for (let i = 0; i < 4; i++) k.camel(1010 + i * 34, H0 + 18 - i * 2, 15, '#8d6b4f', 0.75);
      ground(k, H0 + 120, 'rgba(236,206,152,0.7)', 'rgba(236,210,160,0.35)');
      k.palm(150, 700, 380, -0.12); k.palm(275, 690, 280, 0.12, { a: 0.95 }); k.tree(60, 720, 180, { a: 0.9 });
      k.rock(220, 705, 26); k.rock(330, 712, 16); k.grass(110, 712, 26, DRY); k.grass(380, 716, 20, DRY);
      k.palm(1470, 700, 360, 0.1); k.palm(1350, 690, 250, -0.1, { a: 0.95 });
      k.rock(1400, 712, 30); k.rock(1530, 716, 18); k.grass(1290, 714, 24, DRY);
      k.birds(720, 170, 4); k.birds(1100, 230, 2);
    },
  },
};
