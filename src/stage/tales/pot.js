// The Pot That Gave Birth: the copper souk in the afternoon.
import * as K from '../pieces.js';
import { A, folk, joha } from '../cast.js';
import { px, flower, kilim, frame, CW, CH } from '../print-tools.js';
import { sky, ground, H0, DRY, rgba } from '../painter.js';

export default {
  set: [
    A(() => K.hills({ seed: 77, w: 10, h: 2.3, col: '#dcb37c' }), -3.0, -2.8),
    A(() => K.house({ seed: 41, w: 3.8, d: 2.6, h: 3.2, door: K.INK.saffron, trim: K.INK.teal }), -3.7, -1.5, { yaw: 0.12 }),
    A(() => K.house({ seed: 43, w: 3.6, d: 2.2, h: 3.4, door: K.INK.indigo, trim: K.INK.terracotta }), -1.3, -2.1, { yaw: -0.1 }),
    A(() => K.stall({}), 2.9, -1.5),
    A(() => K.counter({}), 2.9, -0.75),
    A(() => K.palm({ seed: 47 }), 5.1, -2.0, { sway: 1 }),
    A(() => K.olive({ seed: 48 }), 0.8, -2.6, { sway: 1 }),
    A(() => joha(), -2.15, 1.1, { id: 'joha', hero: true }),
    A(() => K.pot({ seed: 51, size: 1.6 }), -3.35, 1.25, { id: 'pot' }),
    A(() => K.pot({ seed: 52, size: 0.65 }), -2.4, 1.75, { id: 'baby' }),
    A(() => folk(1, { seed: 60 }), -4.3, 0.9, { id: 'neighbour', speaker: 'Neighbour' }),
    A(() => K.villager(4, { pose: 'point', flip: true }), 4.1, 0.9),
    A(() => K.pot({ seed: 53, size: 1.3 }), 1.6, 0.6),
    A(() => K.pot({ seed: 54, size: 0.9, col: '#b8692f' }), 2.5, 1.2),
    A(() => K.pot({ seed: 55, size: 1.1 }), 3.4, 0.45),
    A(() => K.chicken({ seed: 56 }), 1.3, 2.3),
    A(() => K.bush({ seed: 57, w: 1.6 }), -0.8, 2.2),
    A(() => K.rock({ seed: 58, w: 1.3 }), 4.9, 2.4),
    A(() => K.villager(3, { flip: true }), 0.9, 0.2),
    A(() => K.villager(2, { pose: 'point', flip: true }), 4.75, -0.35),
    A(() => K.pot({ seed: 59, size: 0.7 }), 4.4, 1.6),
    A(() => K.pot({ seed: 66, size: 1.0, col: '#b8692f' }), 5.0, 1.1),
    A(() => K.palm({ seed: 67, height: 5 }), -5.2, -0.4, { sway: 1 }),
    A(() => K.bush({ seed: 68, w: 1.6, flower: K.INK.cream }), -1.2, 2.5),
    A(() => K.chicken({ seed: 69, flip: true }), -3.9, 2.3),
  ],
  // The big pot goes to Joha's door and back with a little one in its mouth; the next time only Joha stays.
  act: {
    open: { joha: { x: -0.7, z: 1.0 }, pot: {}, baby: { x: -0.4, z: -2.6, up: 0 } },
    lines: [
      { joha: { x: -2.15, z: 1.1, dur: 0.9, L: 92, act: 'talk' }, neighbour: { yaw: 10 } },
      { light: [[1.2, 0.75], [2.3, 0]],
        joha: [{ L: 30, x: -1.3, z: -0.9, dur: 1.1 }, { up: 0, z: -1.5, dur: 0.35 }, { wait: 0.5, up: 1, dur: 0.3 }, { x: -1.85, z: 1.15, dur: 1.1 }],
        pot: [{ x: -2.0, z: -0.65, dur: 1.1, act: 'sway', for: 0.9 }, { x: -1.75, z: -1.5, up: 0, dur: 0.35 }, { wait: 0.5, up: 1, dur: 0.3 }, { x: -2.75, z: 1.2, dur: 1.1, act: 'sway', for: 1 }],
        baby: [{ wait: 1.4, x: -1.75, z: -1.53, y: 0.64, dur: 0 }, { wait: 0.55, up: 1, dur: 0.3 }, { x: -2.75, z: 1.16, dur: 1.1, act: 'sway', for: 1 }], neighbour: { yaw: 0 } },
      { joha: { L: 100, R: 125, act: 'talk' }, baby: { x: -2.35, z: 1.75, y: 0, hop: 0.45, dur: 0.6 }, neighbour: { wait: 0.7, L: 60, R: 60 } },
      { neighbour: { act: 'laugh', for: 3, x: -4.15, z: 0.95, L: 90, R: 100 }, pot: { wait: 0.3, x: -3.4, z: 1.25, dur: 0.6, act: 'sway', for: 0.6 }, baby: { wait: 0.5, x: -3.0, z: 1.85, hop: 0.15, dur: 0.6 }, joha: { L: 14, R: 14 } },
      { light: [[0.6, 0.6], [1.4, 0]],
        joha: [{ x: -2.3, z: 1.1, dur: 0.35, L: 70 }, { x: -0.9, z: -0.8, dur: 1.2, L: 40 }, { x: -1.0, z: -0.75, L: 14 }], pot: [{ wait: 0.35, x: -1.5, z: -0.9, dur: 1.2, act: 'sway', for: 1.2 }, { x: -1.4, z: -1.5, up: 0, dur: 0.4 }], neighbour: { L: 14, R: 14, x: -4.3, z: 0.9 } },
      { neighbour: { x: -2.25, z: -0.1, dur: 1.4, R: 85, L: 60, act: 'talk' } },
      { joha: { x: -0.95, z: -0.2, nod: -12, R: -50, L: 24, dur: 0.6, act: 'nod', for: 2.5 }, neighbour: { R: 30, L: 30 } },
      { neighbour: { L: 145, R: 145, hop: 0.3, dur: 0.45, act: 'scold', for: 3 }, joha: { nod: -6 }, baby: { act: 'shake', for: 1.4 } },
      { joha: { x: -0.85, z: 0.55, nod: 0, R: 60, L: 128, dur: 0.7, act: 'talk' }, neighbour: { wait: 0.6, L: 14, R: -70, nod: -8 }, baby: [{ wait: 0.6, hop: 0.3, dur: 0.45 }, { wait: 0.1, hop: 0.18, dur: 0.35 }] },
    ],
  },
  page(g, r) {
    const ground = '#e2c591';
    g.fillStyle = ground; g.fillRect(0, 0, CW, CH);
    for (let i = 0; i < 260; i++) { const x = r() * CW, y = r() * CH; g.fillStyle = r() < 0.5 ? '#d6b47c' : '#ecd3a2'; g.beginPath(); g.ellipse(x, y, 18 + r() * 14, 12 + r() * 9, r() * 3, 0, 7); g.fill(); g.strokeStyle = 'rgba(120,85,45,.25)'; g.lineWidth = 2; g.stroke(); }
    const [kx0, ky0] = px(0.8, -0.6), [kx1, ky1] = px(4.8, 1.9);
    kilim(g, kx0, ky0, kx1 - kx0, ky1 - ky0, ['#36527c', '#4f6f9c', '#e8b448', '#c0603a']);
    const [lx0, ly0] = px(-4.8, 0.4), [lx1, ly1] = px(-1.4, 2.4);
    kilim(g, lx0, ly0, lx1 - lx0, ly1 - ly0, ['#7a3d50', '#a35466', '#f4e4c1', '#56aea4']);
    for (let i = 0; i < 40; i++) { g.strokeStyle = 'rgba(200,160,70,.55)'; g.lineWidth = 2; const x = r() * CW, y = r() * CH; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 14 * Math.cos(r() * 6), y + 14 * Math.sin(r() * 6)); g.stroke(); }
    frame(g, ground);
  },
  // Afternoon in the copper souk: warm hazy light, a mauve range, a dense town of flat roofs, doors and awnings,
  // a date palm and a fig at the edges.
  sky: {
    paper: '#f5ead8', ground: '#e4b585', shadow: '#5e2f14',
    paint(k) {
      sky(k, 'rgba(150,184,204,0.7)', 'rgba(246,210,160,0.6)', [1150, H0 - 70, 420, '#f6c98e', 0.45]);
      k.cloud(520, 140, 280, { light: '#fff8ec', shade: '#c9a99a' }); k.cloud(1300, 200, 320, { light: '#fff8ec', shade: '#c9a99a' });
      k.mountains({ y: H0 - 40, amp: 120, color: '#b8a3b4', shade: '#8a7390', light: '#ecdfe2', peaks: 6, alpha: 0.65 });
      k.mist(H0 - 25, '#f6e2c4', 0.6, 44);
      const tones = ['#e2b685', '#d7a372', '#ebc89c', '#cf9763'];
      for (let row = 0; row < 2; row++) for (let i = 0; i < 18; i++) {
        const x = -30 + i * 94 + k.r() * 30 + row * 40, w = 66 + k.r() * 48, h = (row ? 30 : 50) + k.r() * 50, yb = H0 + 22 + row * 16;
        k.house(x, yb, w, h, { wall: tones[(i + row) % 4], side: '#b98a62', door: k.r() < 0.6 ? '#8a5a40' : null, win: '#7a5040', a: 0.95 });
        if (k.r() < 0.3) for (let s = 0; s < 4; s++) k.wash([[x + s * w / 4, yb - h * 0.45, 0.01], [x + (s + 1) * w / 4, yb - h * 0.45, 0.01], [x + (s + 1) * w / 4 + 3, yb - h * 0.3, 0.01], [x + s * w / 4 + 3, yb - h * 0.3, 0.01]], s % 2 ? '#f3e4c8' : '#c4553f', { alpha: 0.6, layers: 2, rim: 0.2 });
      }
      ground(k, H0 + 38, 'rgba(232,192,144,0.7)', 'rgba(232,196,152,0.35)');
      k.palm(170, 705, 360, -0.08); k.rock(250, 712, 22, { color: '#b49a7c' }); k.grass(110, 714, 22, DRY);
      k.tree(1440, 715, 240, { leaf: ['#647f46', '#86a15a', '#b8c47c'] }); k.rock(1330, 716, 20, { color: '#b49a7c' });
      k.birds(820, 190, 3, '#6b5a52');
    },
  },
};
