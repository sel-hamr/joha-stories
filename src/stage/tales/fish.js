// The Fish Joha Caught: the harbour market, and a fish with its ticket on.
import * as K from '../pieces.js';
import * as L from '../places.js';
import * as P from '../props.js';
import { A, folk, joha, who } from '../cast.js';
import { frame, kilim, patch, px, CW, CH } from '../print-tools.js';
import { H0, SW, rect, sky } from '../painter.js';
import { town } from '../vistas.js';

const catchOf = (arm, o = {}) => ({ fish: { make: () => P.fish({ s: 0.95, price: true }), arm, y: 0.5, ...o } });

export default {
  set: [
    A(() => L.sea({ seed: 470, w: 14, h: 1.7, col: '#6fa9b0' }), -2.85, -3.0, { life: 'wave' }),
    A(() => L.sea({ seed: 471, w: 14, h: 1.7, col: '#6fa9b0' }), 2.85, -3.0, { life: 'wave' }),
    A(() => L.boat({ seed: 472 }), -4.1, -2.75, { life: 'rock' }),
    A(() => L.boat({ seed: 473, w: 3.8, sail: K.INK.saffron }), -1.4, -2.8, { life: 'rock' }),
    A(() => L.sea({ seed: 474, w: 14, h: 1.1, col: '#4f8c98' }), -2.85, -2.45, { life: 'wave' }),
    A(() => L.sea({ seed: 475, w: 14, h: 1.1, col: '#4f8c98' }), 2.85, -2.45, { life: 'wave' }),
    A(() => L.tower({ seed: 476, w: 1.9, h: 5.6, wall: K.INK.wash, band: K.INK.terracotta, cap: K.INK.indigo }), 5.0, -1.75),
    A(() => L.bird({ seed: 477, stick: 5.2 }), -2.8, -2.3, { life: 'flutter' }),
    A(() => L.bird({ seed: 478, stick: 5.7, flip: true }), 1.0, -2.6, { life: 'flutter' }),
    A(() => L.bird({ seed: 479, stick: 4.4 }), -5.0, -1.5, { life: 'flutter' }),
    A(() => P.bazaar({ seed: 480, w: 5.4, goods: 'fish', a: K.INK.indigo }), 2.75, -1.25),
    A(() => P.bazaar({ seed: 481, w: 3.6, h: 3.8, goods: 'fruit', a: K.INK.terracotta }), -4.35, -0.75, { yaw: 0.14 }),
    A(() => joha({}, { sits: true, props: { rod: { make: () => P.rod(), arm: 'R', y: 0.25 }, ...catchOf('R') } }), -2.3, -1.0, { id: 'joha', hero: true }),
    A(() => P.slipper(), -1.5, -1.25, { id: 'slipper' }),
    A(() => who('fisher', { props: catchOf('L') }), 2.8, 0.1, { id: 'monger', speaker: 'Fishmonger' }),
    A(() => P.fish({ s: 0.95, price: true }), 2.3, 0.2, { id: 'fish' }),
    A(() => who('wife', { height: 3.3 }), -5.1, 1.3, { id: 'wife', speaker: 'Wife' }),
    A(() => folk(4, { height: 2.6 }), 4.6, 0.5, { id: 'boy' }),
    A(() => folk(2), 1.0, -1.1, { id: 'man' }),
    A(() => P.basket({ seed: 482, of: 'fish' }), 4.1, 1.55),
    A(() => P.basket({ seed: 483, of: 'fish', s: 0.8 }), 1.55, 1.95),
    A(() => P.basket({ seed: 484, of: 'lemons', s: 0.85 }), -4.5, 0.15),
    A(() => K.pot({ seed: 485, size: 1.1, col: K.INK.terracotta }), 5.0, 1.9),
    A(() => K.palm({ seed: 486, height: 5 }), -5.3, 0.6, { sway: 1 }),
    A(() => K.rock({ seed: 487, w: 1.5 }), -3.6, 2.4),
    A(() => P.chest({ seed: 488, w: 1.7, col: K.INK.indigo }), 0.7, -1.75),
    A(() => K.rock({ seed: 489, w: 1.1 }), 2.9, 2.5),
  ],
  // One slipper from the sea, one fish through the air: both of them caught fair and square.
  act: {
    open: { joha: { sit: 1, R: 68, has: 'rod' }, slipper: { up: 0 }, monger: { has: 'fish', L: 64 }, fish: { on: 0 }, wife: { on: 0 } },
    lines: [
      { joha: { act: 'pull', for: 2.6 }, slipper: [{ wait: 1.5, up: 1, dur: 0.3 }, { x: -1.85, z: -0.55, hop: 0.7, dur: 0.7, act: 'shake', for: 0.8 }], boy: { wait: 2.2, act: 'laugh', for: 2 } },
      { joha: [{ has: '', sit: 0, hop: 0.15, dur: 0.35, R: 14 }, { x: 1.35, z: 0.95, dur: 1.7 }, { R: 88, dur: 0.3, act: 'talk' }], monger: { wait: 1.4, x: 2.75, z: 0.55 } },
      { monger: { R: 80, act: 'talk' }, joha: { R: 14, act: 'nod', for: 1.2 } },
      { joha: [{ x: -1.35, z: 1.0, dur: 1.3 }, { L: 132, R: 132, hop: 0.12, dur: 0.35, act: 'talk' }], monger: { R: 14 } },
      { monger: [{ L: 150, lean: 8, dur: 0.45 }, { L: 84, lean: -8, has: '', dur: 0.22 }, { wait: 0.3, L: 20, lean: 0, dur: 0.4 }], fish: [{ wait: 0.55, dur: 0, on: 1, x: 2.4, z: 0.7, y: 1.05 }, { x: -1.15, z: 1.08, y: 0.8, lean: -360, hop: 1.15, dur: 1.15 }, { dur: 0, on: 0 }],
        joha: [{ wait: 1.0, L: 110, R: 96, dur: 0.6 }, { wait: 0.1, dur: 0, has: 'fish' }, { hop: 0.22, dur: 0.4, L: 60 }], boy: { wait: 0.6, x: 3.5, z: 1.1, dur: 0.6, R: 140 }, man: { wait: 0.8, R: 120 } },
      { wife: [{ on: 1, dur: 0, x: -5.1 }, { x: -2.75, z: 1.05, dur: 1.2 }, { L: 88, R: 88, dur: 0.3, act: 'talk' }], joha: { wait: 0.9, L: 14, R: 80 }, boy: { R: 14 }, man: { R: 14 } },
      { joha: { R: 130, L: 120, hop: 0.16, dur: 0.4, act: 'talk' }, wife: { L: 30, R: 30 } },
      { wife: { x: -2.35, z: 1.2, R: 76, nod: -6, act: 'talk' }, joha: [{ R: 74, L: 14, dur: 0.4 }, { wait: 0.9, nod: -10, L: 150, dur: 0.4 }], monger: { wait: 1.4, act: 'laugh', for: 3 }, boy: { wait: 1.6, act: 'laugh', for: 3 } },
    ],
  },
  page(g, r) {
    const base = '#dccba6';
    g.fillStyle = base; g.fillRect(0, 0, CW, CH);
    const [, sy] = px(0, -1.75);
    g.fillStyle = '#5f9aa6'; g.fillRect(0, 0, CW, sy); g.strokeStyle = 'rgba(233,243,232,.65)'; g.lineWidth = 4;
    for (let y = 26; y < sy - 20; y += 30) for (let x = 20 + (y % 60); x < CW - 40; x += 110) { g.beginPath(); g.arc(x, y, 18, Math.PI * 1.1, Math.PI * 1.9); g.arc(x + 34, y, 18, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
    g.fillStyle = '#b59a6c'; g.fillRect(0, sy - 12, CW, 16);
    for (let y = sy + 6, n = 0; y < CH; y += 58, n++) for (let x = -(n % 2) * 70; x < CW; x += 142) { g.fillStyle = ['#e4d4b0', '#d6c49c', '#dfcda6'][Math.floor(r() * 3)]; g.fillRect(x + 2, y + 2, 138, 54); }    // the quay's flagstones
    const [kx, ky] = px(1.2, -0.55), [lx, ly] = px(4.5, 1.25);
    kilim(g, kx, ky, lx - kx, ly - ky, ['#36527c', '#4f6f9c', '#f4e4c1', '#c0603a'], 'stripes');
    for (let i = 0; i < 5; i++) patch(g, r() * CW, sy + 60 + r() * (CH - sy - 90), 40 + r() * 40, 14 + r() * 12, '#a9c3bd', r, { fringe: false });    // puddles
    frame(g, base);
  },
  // Morning over the bay: open water with sails, a white town on the far shore.
  sky: {
    paper: '#eef3ec', ground: '#a9cfca', shadow: '#1f4f58',
    paint(k) {
      sky(k, 'rgba(112,178,206,0.75)', 'rgba(246,232,204,0.6)', [380, 220, 380, '#fff0c8', 0.55]);
      k.cloud(960, 130, 380); k.cloud(250, 120, 260); k.cloud(1430, 230, 280);
      k.mountains({ y: H0 - 55, amp: 90, color: '#9db6c4', shade: '#7493a6', light: '#e2ecee', peaks: 5, sharp: 0.4, alpha: 0.65 });
      town(k, H0 - 4, { n: 26, h: 44, walls: ['#fbf4e6', '#f3e6d2'], domes: ['#5f9aa6', '#d4917a'], dome: 0.3, trees: 0.15, x0: 880 });
      k.minaret(1180, H0 - 4, 120, '#fbf4e6', '#5f9aa6');
      const { g } = k;
      k.wash(rect(-60, H0 - 2, SW + 60, 1000, 0.02), k.vgrad(H0, 1000, 'rgba(96,164,176,0.95)', 'rgba(150,200,196,0.5)'), { alpha: 0.75, layers: 1, rim: 0 });
      g.save(); g.strokeStyle = 'rgba(240,248,240,0.75)'; g.lineWidth = 2.2; g.lineCap = 'round';
      for (let i = 0; i < 150; i++) { const y = H0 + 10 + k.r() ** 1.5 * 420, x = k.r() * SW, w = 14 + (y - H0) * 0.1; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w / 2, y - 4, x + w, y); g.stroke(); }
      g.restore();
      for (const [x, y, s, c] of [[300, H0 + 18, 46, '#d9644a'], [520, H0 + 8, 30, '#f6ecdc'], [640, H0 + 34, 60, '#e8b448'], [1480, H0 + 46, 74, '#f6ecdc'], [90, H0 + 60, 84, '#f6ecdc']]) {
        k.wash([[x - s * 0.5, y, 0.02], [x + s * 0.5, y, 0.02], [x + s * 0.34, y + s * 0.16, 0.02], [x - s * 0.36, y + s * 0.16, 0.02]], '#4a5f78', { alpha: 0.8, layers: 2, rim: 0.3 });
        k.wash([[x - s * 0.06, y - s * 0.05, 0.02], [x + s * 0.06, y - s * 1.05, 0.02], [x + s * 0.46, y - s * 0.08, 0.02]], c, { alpha: 0.8, layers: 2, rim: 0.3 });
      }
      k.birds(620, 180, 5, '#4d6a78'); k.birds(1040, 250, 4, '#4d6a78');
    },
  },
};
