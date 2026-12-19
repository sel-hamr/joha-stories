// The Moon in the Well: the courtyard at night.
import * as K from '../pieces.js';
import { A, folk, joha } from '../cast.js';
import { px, patch, tuft, flower, frame, CW, CH } from '../print-tools.js';
import { sky, ground, H0, SW, PI, rect, rgba } from '../painter.js';

export default {
  set: [
    A(() => K.moon({}), 3.5, -2.4, { id: 'moon' }),
    A(() => K.star({ seed: 100 }), 1.1, -2.7, { sway: 0.5 }),
    A(() => K.star({ seed: 101, stick: 4.8 }), 2.5, -2.9, { sway: 0.5 }),
    A(() => K.star({ seed: 102, stick: 4.4 }), -2.0, -2.8, { sway: 0.5 }),
    A(() => K.star({ seed: 103, stick: 5.0 }), -4.3, -2.6, { sway: 0.5 }),
    A(() => K.star({ seed: 104, stick: 3.6 }), 5.0, -1.7, { sway: 0.5 }),
    A(() => K.house({ seed: 105, w: 4.4, d: 2.8, h: 3.6, wall: '#efe0c4', door: K.INK.teal, trim: K.INK.indigo }), -3.0, -1.5),
    A(() => K.cypress({ seed: 106 }), -0.9, -2.0, { sway: 1 }),
    A(() => K.cypress({ seed: 107, height: 4.4 }), -5.1, -0.6, { sway: 1 }),
    A(() => K.cypress({ seed: 108, height: 4.8 }), 4.8, -0.6, { sway: 1 }),
    A(() => K.moon({ seed: 120, r: 0.78, stick: 1.75 }), 1.85, 0.02, { id: 'wellmoon' }),
    A(() => K.well({}), 1.85, 0.15),
    A(() => K.haulRope({ dx: 2.1, dy: 0.95 }), 1.08, 0.75, { id: 'rope', y: 0.7 }),
    A(() => joha(), 0.55, 0.85, { id: 'joha', hero: true }),
    A(() => K.bush({ seed: 109, w: 1.8, col: '#4f6b3a', flower: K.INK.cream }), -2.0, 1.4),
    A(() => K.pot({ seed: 110, size: 1.0 }), -3.6, 1.0),
    A(() => K.chicken({ seed: 111, flip: true }), 3.8, 1.9, { id: 'hen' }),
    A(() => K.star({ seed: 112, stick: 4.2 }), -0.8, -2.95, { sway: 0.5 }),
    A(() => K.house({ seed: 113, w: 3.0, d: 2.2, h: 2.8, wall: '#e8dcc2', door: K.INK.terracotta, trim: K.INK.turquoise }), 3.2, -1.9, { yaw: -0.12 }),
    A(() => K.olive({ seed: 114, height: 3.2 }), -2.6, 0.1, { sway: 1 }),
    A(() => K.bush({ seed: 115, w: 1.4, col: '#4f6b3a' }), 4.9, 2.3),
    A(() => folk(3), -4.3, 2.0, { id: 'watcher' }),
  ],
  // The moon is down the well until Joha pulls too hard. Then it is where it always was.
  act: {
    open: { joha: { x: -2.6, z: 1.2 }, moon: { up: 0.4 }, wellmoon: { up: 0 }, rope: { on: 0, lean: 70 } },
    lines: [
      { joha: { x: 0.55, z: 0.85, dur: 1.7 } },
      { wellmoon: { up: 1, dur: 0.9, act: 'sway', for: 4 }, joha: [{ wait: 0.3, x: 0.72, lean: -9, L: 110, R: 104, dur: 0.4, act: 'talk' }] },
      { rope: [{ wait: 0.35, dur: 0, on: 1 }, { lean: 0, dur: 0.5 }], joha: [{ x: 0.55, lean: 0, L: -62, R: 108, dur: 0.4 }, { wait: 0.35, lean: 11, dur: 0.4, act: 'pull', for: 4.5 }], wellmoon: { wait: 0.9, act: 'sway', for: 4 } },
      { rope: [{ lean: -95, dur: 0.3 }, { dur: 0, on: 0 }], joha: { x: -0.75, z: 1.35, fold: 0.07, lean: 4, hop: 0.85, L: 120, R: 124, dur: 0.75 }, wellmoon: { up: 0, dur: 0.35 }, hen: [{ wait: 0.5, x: 4.4, z: 1.6, hop: 0.35, dur: 0.5 }, { x: 4.8, z: 1.9, hop: 0.2, dur: 0.4 }] },
      { moon: { up: 1, dur: 1.5 }, joha: [{ fold: 1, dur: 0.6, lean: 0, L: -50, R: 30 }, { wait: 0.2, R: 138, L: 20, dur: 0.4, act: 'talk' }], watcher: { wait: 1, R: 135 } },
    ],
  },
  page(g, r) {
    const ground = '#d8cfb4';
    g.fillStyle = ground; g.fillRect(0, 0, CW, CH);
    for (let y = 40; y < CH - 30; y += 52) for (let x = 40 + (Math.floor(y / 52) % 2) * 30; x < CW - 40; x += 62) {
      g.fillStyle = r() < 0.5 ? '#cbc0a2' : '#e2d9c0'; g.beginPath(); g.roundRect(x, y, 56 + r() * 6, 46, 10); g.fill();
    }
    const [wx, wy] = px(1.8, 0.4);
    patch(g, wx, wy, 210, 140, '#b9ad8f', r, { fringe: true });
    patch(g, wx, wy, 120, 80, '#2f3d5e', r, { fringe: false });
    g.fillStyle = 'rgba(255,240,190,.9)'; g.beginPath(); g.arc(wx + 18, wy - 6, 26, 0, 7); g.fill();      // the moon in the water
    for (let i = 0; i < 40; i++) tuft(g, r() * CW, r() * CH, 14, '#7a8650', r);
    frame(g, ground);
  },
  // Night in the courtyard: an indigo sheet, moonlight (the moon is the pop-up's: only one moon in this tale), stars,
  // moonlit clouds, a dark range, sleeping roofs with lit windows, palms and a cypress in silhouette.
  sky: {
    paper: '#1f2744', ground: '#34407a', shadow: '#060a1a', night: true,
    paint(k) {
      sky(k, 'rgba(30,40,84,0.9)', 'rgba(74,88,146,0.75)', [1230, 170, 360, '#a6b0e0', 0.35]);
      for (let i = 0; i < 170; i++) {
        const x = k.r() * SW, y = k.r() * (H0 - 30), s = k.r() < 0.08 ? 2.4 : 0.9 + k.r() * 0.9;
        if (Math.hypot(x - 1230, y - 170) < 70) continue;
        if (s > 2) k.puff(x, y, 9, '#f4ecd0', 0.35);
        k.g.save(); k.g.globalAlpha = 0.35 + k.r() * 0.55; k.g.fillStyle = '#f4ecd0'; k.g.beginPath(); k.g.arc(x, y, s, 0, 2 * PI); k.g.fill(); k.g.restore();
      }
      k.cloud(500, 230, 340, { light: '#8a94c4', shade: '#232c58', a: 0.7 }); k.cloud(1460, 320, 260, { light: '#8a94c4', shade: '#232c58', a: 0.6 });
      k.mountains({ y: H0 - 30, amp: 120, color: '#2c3666', shade: '#161d40', light: '#5a66a0', peaks: 5, alpha: 0.9 });
      k.mist(H0 - 10, '#3e4a84', 0.45, 36);
      for (let i = 0; i < 17; i++) {
        const x = -10 + i * 98 + k.r() * 30, w = 60 + k.r() * 40, h = 30 + k.r() * 52;
        if (k.r() < 0.3) k.dome(x + w / 2, H0 + 16, w, h, '#313c70', '#2a3364', 0.95, '#5a66a0');
        else k.house(x, H0 + 16, w, h, { wall: '#323d72', side: '#232b56', door: null, win: null, a: 0.95 });
        for (let j = 0; j < 2; j++) if (k.r() < 0.55) {
          const wx = x + 8 + k.r() * (w - 20), wy = H0 + 16 - h * (0.3 + k.r() * 0.45);
          k.puff(wx + 4, wy + 5, 20, '#f6c46e', 0.4);
          k.wash(rect(wx, wy, wx + 7, wy + 10, 0.01), '#fad384', { alpha: 0.85, layers: 1, rim: 0 });
        }
      }
      ground(k, H0 + 16, 'rgba(44,54,102,0.85)', 'rgba(36,44,86,0.55)');
      const night = { trunk: '#1a2140', bark: '#0f1430', leaf: ['#1c2446', '#26305a', '#3a4878'], dark: '#10162e' };
      k.palm(150, 700, 360, -0.1, night); k.palm(270, 690, 260, 0.1, night); k.rock(330, 712, 22, { color: '#232b52', light: '#4a5690', dark: '#0e1228' });
      k.palm(1470, 700, 350, 0.12, night); k.cypress(1360, 712, 240, { leaf: ['#1c2446', '#26305a', '#4a5890'], dark: '#0e1430' });
      k.grass(100, 712, 24, ['#1a2244', '#2a3460', '#10162e']); k.grass(1560, 714, 24, ['#1a2244', '#2a3460', '#10162e']);
    },
  },
};
