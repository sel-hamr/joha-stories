// Dinner by Candle: a white mountain on one page, a warm yard on the other, and one candle for both.
import * as K from '../pieces.js';
import * as L from '../places.js';
import * as P from '../props.js';
import { A, folk, joha, who } from '../cast.js';
import { band, catmull, frame, kilim, patch, px, CW, CH } from '../print-tools.js';
import { ground, H0, sky } from '../painter.js';

const FIRE = 2.55;

export default {
  set: [
    A(() => P.candle({ seed: 830, h: 1.5 }), 4.35, -1.12, { id: 'far', scale: 0.8, y: 0.62, lamp: { y: 1.5, power: 4, front: 0.2 } }),
    A(() => L.peak({ seed: 831, w: 8, h: 6.4, col: '#8e9ab0' }), -3.5, -2.9),
    A(() => L.peak({ seed: 832, w: 6, h: 4.6, col: '#a3aec0' }), -1.2, -2.95),
    A(() => L.peak({ seed: 833, w: 5, h: 3.4, col: '#b2bccb' }), 1.2, -3.0),
    A(() => L.drift({ seed: 834, w: 7.5, h: 1.5 }), -3.4, -2.3),
    A(() => L.fir({ seed: 835, h: 4.6 }), -5.15, -1.9, { sway: 0.6 }),
    A(() => L.fir({ seed: 836, h: 3.8 }), -4.2, -1.7, { sway: 0.6 }),
    A(() => L.fir({ seed: 837, h: 4.2 }), -1.3, -2.0, { sway: 0.6 }),
    A(() => L.fir({ seed: 838, h: 3.2 }), -0.6, -1.5, { sway: 0.6 }),
    A(() => L.fir({ seed: 839, h: 3.4 }), -5.25, -0.2, { sway: 0.6 }),
    A(() => L.drift({ seed: 840, w: 4.6, h: 1.0 }), -4.0, -0.95),
    A(() => L.drift({ seed: 841, w: 3.4, h: 0.8 }), -1.2, -0.8),
    A(() => K.house({ seed: 842, w: 5.2, d: 2.6, h: 4.2, wall: '#ead9bb', door: K.INK.teal, trim: K.INK.terracotta }), 3.7, -1.5),
    A(() => P.snowman({ seed: 843 }), -3.75, 0.95, { id: 'snowman' }),
    A(() => joha(), 0.95, 0.65, { id: 'joha', hero: true }),
    A(() => who('friend'), 2.2, 0.75, { id: 'friend', speaker: 'Friend' }),
    A(() => folk(0), 3.55, 0.5, { id: 'a' }),
    A(() => folk(1, { seed: 60 }), 4.6, 0.75, { id: 'b' }),
    A(() => P.tripod({ seed: 844, h: 5.4 }), FIRE, -0.35, { id: 'tripod' }),
    A(() => K.pot({ seed: 845, size: 1.25 }), FIRE, -0.3, { id: 'pot' }),
    A(() => P.candle({ seed: 846, h: 0.9 }), FIRE, -0.18, { id: 'little', lamp: { y: 1.1, power: 9, front: 0.25 } }),
    A(() => L.drift({ seed: 847, w: 3.2, h: 0.7 }), -4.3, 1.95),
    A(() => L.drift({ seed: 848, w: 2.6, h: 0.6 }), -1.6, 2.0),
    A(() => L.fir({ seed: 849, h: 2.2 }), -4.75, 0.6, { sway: 0.6 }),
    A(() => K.pot({ seed: 850, size: 0.9, col: K.INK.terracotta }), 5.15, -0.55),
    A(() => P.basket({ seed: 851, of: 'bread', s: 0.85 }), 5.05, 1.75),
    A(() => P.cushions({ seed: 852, a: K.INK.terracotta }), 1.1, 1.95),
    A(() => L.drift({ seed: 853, w: 2.2, h: 0.5 }), 3.5, 2.5),
  ],
  // Night on the mountain and evening in the yard: the reader turns the hours. The pot hangs as far from its candle as it can.
  act: {
    open: { far: { on: 0 }, tripod: { up: 0 }, pot: { on: 0, y: 1.2 }, little: { on: 0 } },
    lines: [
      { friend: { L: 118, R: 60, act: 'talk' }, joha: { nod: 6, L: 50 }, a: { wait: 0.6, act: 'laugh', for: 2 }, b: { wait: 0.8, act: 'laugh', for: 2 } },
      { light: [[0.5, 1]], joha: [{ L: 14, nod: 0, x: -2.45, z: 0.35, dur: 2 }, { L: -62, R: -62, dur: 0.3, act: 'shiver', for: 5 }], friend: [{ wait: 0.4, L: 14, R: 14, x: 3.35, z: -0.95, dur: 1.3 }, { up: 0, dur: 0.3 }], a: [{ wait: 0.2, x: 3.75, z: -1.0, dur: 1 }, { up: 0, dur: 0.3 }], b: [{ wait: 0.3, x: 4.1, z: -1.0, dur: 1.1 }, { up: 0, dur: 0.3 }],
        far: [{ wait: 1.4, dur: 0, on: 1 }, { hop: 0.05, dur: 0.3 }], snowman: { wait: 2.2, act: 'shiver', for: 3 } },
      { light: [[0.2, 0]], far: { dur: 0, on: 0 }, joha: [{ L: 40, R: 40, act: 'shiver', for: 1.6, dur: 0.2 }, { wait: 0.4, x: 0.95, z: 0.75, dur: 1.9 }, { L: 128, R: 128, hop: 0.16, dur: 0.35, act: 'shiver', for: 2.4 }], friend: [{ wait: 0.4, up: 1, dur: 0.35 }, { x: 2.3, z: 0.7, dur: 1 }], a: [{ wait: 0.6, up: 1, dur: 0.35 }, { x: 3.55, z: 0.5, dur: 0.9 }], b: [{ wait: 0.8, up: 1, dur: 0.35 }, { x: 4.6, z: 0.75, dur: 0.9 }] },
      { friend: { L: 80, R: 112, act: 'talk' }, joha: { L: 30, R: 30, nod: -8 }, a: { R: 100 }, b: { act: 'nod', for: 2 } },
      { joha: { nod: 0, L: 14, R: 74, act: 'bow', for: 1.8 }, friend: { L: 14, R: 14 }, a: { R: 14 } },
      { light: [[0.2, 0.45], [1.6, 0.75], [3.0, 1]], joha: [{ R: 14, x: 1.25, z: 0.5, dur: 0.6 }, { R: 80, dur: 0.2, act: 'knock', for: 0.8 }], friend: [{ x: 3.75, z: 0.95, dur: 0.9 }, { wait: 1.4, R: -70, nod: -10, dur: 0.4 }, { wait: 0.7, nod: -20, lean: 6, dur: 0.5, act: 'snore', for: 1.4 }], a: [{ x: 4.5, z: 0.35, dur: 0.6 }, { wait: 1.6, nod: -20, lean: 6, dur: 0.5 }], b: [{ x: 5.05, z: 0.95, dur: 0.6 }, { wait: 1.9, nod: -20, lean: -6, dur: 0.5 }],
        tripod: { wait: 0.5, up: 1, dur: 0.6 }, pot: [{ wait: 1.1, dur: 0, on: 1 }, { act: 'sway', for: 1.6, dur: 0.2 }], little: [{ wait: 1.6, dur: 0, on: 1 }, { hop: 0.08, dur: 0.25 }] },
      { light: 1, friend: { x: 3.55, z: 0.75, nod: 10, lean: 0, L: 140, R: 60, dur: 0.5, act: 'scold', for: 3 }, a: { wait: 0.3, nod: 8, lean: 0 }, b: { wait: 0.4, nod: 8, lean: 0 } },
      { light: 1, joha: { x: 1.2, z: 0.6, L: 108, R: 60, act: 'talk' }, friend: [{ wait: 1.3, L: 14, R: 150, nod: -12, dur: 0.4 }], a: { wait: 1.4, act: 'laugh', for: 3, nod: 0 }, b: { wait: 1.6, act: 'laugh', for: 2.8, nod: 0 }, little: { wait: 1, hop: 0.06, dur: 0.3 }, pot: { wait: 0.8, act: 'sway', for: 1.6 }, snowman: { wait: 1.6, act: 'laugh', for: 2.6 } },
    ],
  },
  page(g, r) {
    const base = '#e9ebea';
    g.fillStyle = base; g.fillRect(0, 0, CW, CH);
    for (let i = 0; i < 14; i++) patch(g, r() * CW * 0.55, r() * CH, 130 + r() * 160, 50 + r() * 60, i % 2 ? '#d7dee5' : '#f5f4ef', r, { fringe: false });
    const [yx, yy] = px(3.5, 0.55);      // the swept yard
    patch(g, yx, yy, 560, 330, '#cfd5da', r, { fringe: false }); patch(g, yx, yy, 525, 300, '#dcc79c', r);
    for (let i = 0; i < 70; i++) { g.fillStyle = r() < 0.5 ? '#cdb586' : '#e6d4ae'; const a = r() * 6.3, d = Math.sqrt(r()) * 0.82; g.beginPath(); g.ellipse(yx + Math.cos(a) * d * 520, yy + Math.sin(a) * d * 290, 20, 12, r() * 3, 0, 7); g.fill(); }
    const [kx, ky] = px(3.0, 0.45), [lx, ly] = px(5.3, 1.45); kilim(g, kx, ky, lx - kx, ly - ky, ['#8f4526', '#b4563c', '#f4e4c1', '#36527c'], 'stripes');
    band(g, catmull([[0.9, 0.9], [-0.6, 0.75], [-1.8, 0.6], [-2.8, 0.35], [-3.8, -0.2]], 12), 0.6, '#d3dbe3', r, '#f7f7f3');
    g.fillStyle = 'rgba(112,130,156,.55)';      // Joha's footprints, up and back
    for (let i = 0; i < 26; i++) { const [x, y] = px(0.7 - i * 0.13, 0.78 - i * 0.016 + (i % 2) * 0.12); g.beginPath(); g.ellipse(x, y, 10, 5.5, 0.1, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(160,178,200,.6)'; for (let i = 0; i < 120; i++) { g.beginPath(); g.arc(r() * CW * 0.52, r() * CH, 2.5 + r() * 2, 0, 7); g.fill(); }
    frame(g, base);
  },
  // A white winter day; the light of this tale falls and comes back line by line.
  sky: {
    paper: '#eef0ee', ground: '#cad4dd', shadow: '#2f4058',
    paint(k) {
      sky(k, 'rgba(160,184,206,0.65)', 'rgba(244,234,222,0.6)', [1180, 210, 420, '#fbeeda', 0.55]);
      k.cloud(330, 150, 420, { light: '#ffffff', shade: '#a8b6c8' }); k.cloud(980, 120, 380, { light: '#ffffff', shade: '#a8b6c8' }); k.cloud(1440, 230, 300, { light: '#ffffff', shade: '#a8b6c8' });
      k.mountains({ y: H0 - 10, amp: 190, color: '#b3c1d2', shade: '#8093ac', light: '#f6f6f2', peaks: 5, alpha: 0.75 });
      k.mountains({ y: H0 + 40, amp: 120, color: '#c6d0dc', shade: '#97a7ba', light: '#fbfaf6', peaks: 7, alpha: 0.7 });
      ground(k, H0 + 54, 'rgba(222,230,236,0.85)', 'rgba(232,236,238,0.5)');
      const pine = { trunk: '#5a4a42', bark: '#3d322c', leaf: ['#5f7a78', '#7c9694', '#a9bcbb'], dark: '#3f5654' };
      for (const [x, y, h] of [[60, 716, 330], [150, 714, 240], [240, 716, 180], [1370, 714, 190], [1450, 714, 260], [1540, 716, 340], [560, H0 + 96, 60], [600, H0 + 98, 74], [1010, H0 + 100, 64], [1050, H0 + 98, 50]]) k.cypress(x, y, h, pine);
      const { g } = k; g.save(); g.fillStyle = '#ffffff';      // snow still in the air
      for (let i = 0; i < 260; i++) { g.globalAlpha = 0.35 + k.r() * 0.5; g.beginPath(); g.arc(k.r() * 1600, k.r() * 900, 1.4 + k.r() * 2.6, 0, 7); g.fill(); } g.restore();
    },
  },
};
