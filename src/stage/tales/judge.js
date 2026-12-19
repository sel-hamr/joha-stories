// The Smell of the Soup: the court, with the soup pot standing at its gate.
import * as K from '../pieces.js';
import * as L from '../places.js';
import * as P from '../props.js';
import { A, folk, joha, who } from '../cast.js';
import { frame, kilim, px, tiles, tuft, CW, CH } from '../print-tools.js';
import { ground, H0, sky } from '../painter.js';
import { fields, town } from '../vistas.js';

const BENCH = 2.3;

export default {
  set: [
    A(() => L.kubba({ seed: 500, w: 4.4, h: 4, dome: K.INK.moss, door: K.INK.terracotta }), 2.4, -3.0, { scale: 1.12 }),
    A(() => K.cypress({ seed: 501, height: 5.8 }), 4.9, -2.85, { sway: 1 }),
    A(() => L.arcade({ seed: 502, w: 13.6, h: 4.7, n: 3, aw: 2.1, ah: 3.2, trim: K.INK.terracotta, accent: K.INK.moss, foot: K.INK.olive }), 2.8, -2.2),
    A(() => L.arcade({ seed: 503, w: 7, h: 4.2, n: 2, aw: 1.6, ah: 2.8, trim: K.INK.terracotta, accent: K.INK.moss, foot: K.INK.olive }), -1.5, -2.25),
    A(() => K.house({ seed: 504, w: 3.6, d: 2.4, h: 3.2, door: K.INK.terracotta, trim: K.INK.moss }), -4.3, -1.9, { yaw: 0.14 }),
    A(() => K.lanterns({ seed: 505, w: 6, h: 4.4 }), 2.9, -1.45, { sway: 0.5 }),
    A(() => P.books({ seed: 506 }), 4.5, -1.15),
    A(() => joha({ robe: K.INK.moss, robe2: '#2c4527', sash: K.INK.saffron, band: K.INK.terracotta }, { props: { purse: { make: () => P.coinBag(), arm: 'R', y: 0.85 } } }), BENCH, -0.45, { id: 'joha', hero: true }),
    A(() => P.bench({ seed: 507, w: 4.8, h: 1.55, cloth: K.INK.terracotta }), BENCH, 0.02),
    A(() => P.scales({ seed: 508, h: 2.5 }), 0.75, -0.55, { id: 'even' }),
    A(() => P.scales({ seed: 508, h: 2.5, tip: 15 }), 0.75, -0.55, { id: 'tipped' }),
    A(() => P.cauldron({ seed: 509, s: 1.05 }), -3.7, 0.55),
    A(() => P.steam({ seed: 510, stick: 2.2, h: 2.6 }), -3.95, 0.45, { life: 'wisp' }),
    A(() => P.steam({ seed: 511, stick: 2.1, h: 2.1, col: '#eadfca' }), -3.45, 0.42, { life: 'wisp' }),
    A(() => who('cook'), -2.6, 0.75, { id: 'cook', speaker: 'Cook' }),
    A(() => who('poor', { props: { loaf: { make: () => P.loaf(), arm: 'R', y: 0.3 } } }), -3.1, 1.2, { id: 'poor', speaker: 'Poor man' }),
    A(() => who('guard', { props: { spear: { make: () => P.spear(), arm: 'R', y: 1.35 } } }), 5.0, 0.15, { id: 'guard' }),
    A(() => folk(3), -1.0, -0.85, { id: 'ladyA' }),
    A(() => folk(4), -1.9, -1.05, { id: 'boy' }),
    A(() => folk(0), 3.95, 1.2, { id: 'ladyB' }),
    A(() => P.basket({ seed: 512, of: 'bread' }), -4.9, 1.3),
    A(() => K.pot({ seed: 513, size: 0.9 }), -4.6, -0.2),
    A(() => P.cushions({ seed: 514, a: K.INK.moss, b: K.INK.saffron }), 4.9, 1.9),
    A(() => K.bush({ seed: 515, w: 1.7, flower: K.INK.cream }), -1.3, 2.4),
    A(() => K.chicken({ seed: 516 }), -2.6, 2.4),
    A(() => K.pot({ seed: 517, size: 1.1, col: K.INK.olive }), 1.1, 2.3),
    A(() => K.olive({ seed: 518, height: 3.6 }), -5.2, -0.7, { sway: 1 }),
  ],
  // The smell is weighed against the sound, and the scales agree.
  act: {
    open: { poor: { has: 'loaf', R: 78, x: -3.0, z: 1.15 }, cook: { x: -4.75, z: 0.9 }, tipped: { on: 0 }, guard: { has: 'spear', R: 48 }, joha: { y: 0.12, L: 30, R: 30 } },
    lines: [
      { cook: [{ x: -2.4, z: 1.0, dur: 1.1 }, { L: 70, dur: 0.2 }, { x: 0.75, z: 1.05, dur: 1.5 }], poor: [{ wait: 1.2, R: 60, dur: 0.1 }, { x: -0.05, z: 1.2, dur: 1.6, lean: 5 }], ladyA: { wait: 1.6, yaw: 18 } },
      { cook: { R: 112, L: 40, act: 'scold', for: 3.2 }, poor: { lean: 0, R: 30, nod: -14 }, boy: { R: 110 } },
      { poor: { R: 74, L: 56, nod: 0, act: 'talk' }, cook: { R: 20, L: 14 }, boy: { R: 14 } },
      { joha: { L: 96, act: 'talk' }, cook: [{ wait: 1.1, x: 1.5, z: 1.0, dur: 0.6 }, { x: 3.65, z: 0.55, dur: 1.1 }], poor: { R: 40, L: 14, nod: -8 }, ladyB: { wait: 1.4, x: 4.5, z: 1.15, dur: 0.5 } },
      { joha: [{ L: 20, x: 2.6, dur: 0.3 }, { has: 'purse', R: 112, lean: 5, dur: 0.35, act: 'jingle', for: 3.2 }], cook: { wait: 0.5, lean: -6, nod: 4 }, ladyB: { wait: 0.9, R: 120 }, poor: { nod: 0 } },
      { joha: { lean: 0, L: 74, act: 'talk' }, cook: { lean: 0 }, ladyB: { R: 14 } },
      { cook: { L: 92, R: 60, hop: 0.12, dur: 0.35, act: 'talk' }, joha: { L: 20, R: 96 } },
      { joha: [{ has: '', R: 20, x: BENCH, dur: 0.4 }, { L: 100, R: 60, dur: 0.3, act: 'talk' }], even: { wait: 0.5, dur: 0, on: 0 }, tipped: [{ wait: 0.5, dur: 0, on: 1 }, { dur: 0.4, act: 'sway', for: 1.6 }],
        cook: { wait: 1.5, L: 14, R: 14, nod: -16, lean: 4 }, poor: { wait: 1.4, L: 130, R: 130, hop: 0.28, dur: 0.5, act: 'laugh', for: 3 }, ladyA: { wait: 1.6, act: 'laugh', for: 3 }, boy: { wait: 1.7, act: 'laugh', for: 2.8 }, ladyB: { wait: 1.8, act: 'laugh', for: 2.6 } },
    ],
  },
  page(g, r) {
    const base = '#e6dcb6';
    g.fillStyle = base; g.fillRect(0, 0, CW, CH);
    const [x0, y0] = px(0.2, -2.8), [x1, y1] = px(5.4, 2.7);
    tiles(g, x0, y0, x1, y1, '#dfe0bf', '#f2ead0', '#8f9a55');
    const [kx, ky] = px(0.55, 0.55), [lx, ly] = px(4.6, 1.75);
    kilim(g, kx, ky, lx - kx, ly - ky, ['#8f4526', '#c0603a', '#f4e4c1', '#3f5f36'], 'steps');
    for (let y = 60; y < CH - 50; y += 60) for (let x = 60 + (y % 120 ? 34 : 0); x < x0 - 60; x += 76) { g.fillStyle = r() < 0.5 ? '#d6ca9f' : '#eee5c6'; g.beginPath(); g.roundRect(x, y, 66, 48, 14); g.fill(); }
    for (let i = 0; i < 26; i++) tuft(g, r() * x0, r() * CH, 13, '#84904a', r);
    frame(g, base);
  },
  // Midday over green country: olive terraces and the town the judge looks after.
  sky: {
    paper: '#f5f0dd', ground: '#cdc892', shadow: '#4f4620',
    paint(k) {
      sky(k, 'rgba(142,188,196,0.65)', 'rgba(244,234,200,0.6)', [1200, 160, 360, '#fdf0c0', 0.5]);
      k.cloud(300, 190, 300); k.cloud(820, 120, 360); k.cloud(1360, 250, 260);
      k.mountains({ y: H0 - 55, amp: 120, color: '#a9b7a8', shade: '#7f937f', light: '#e6ecdc', peaks: 5, sharp: 0.5, alpha: 0.65 });
      fields(k, H0 - 10, ['#c3c888', '#b1bb74', '#cfcf94'], { rows: 3, trees: 14, step: 30 });
      town(k, H0 + 46, { n: 15, h: 58, domes: ['#7d9a62', '#c98a6e'], trees: 0.45 });
      k.minaret(960, H0 + 46, 170, '#f6ecdd', '#7d9a62');
      ground(k, H0 + 56, 'rgba(214,208,154,0.75)', 'rgba(222,216,170,0.35)');
      k.tree(120, 718, 270, { spread: 1.1 }); k.tree(260, 716, 180); k.cypress(1390, 715, 260); k.cypress(1460, 712, 330); k.tree(1550, 718, 220);
      for (const x of [60, 340, 1330, 1580]) k.grass(x, 720, 24);
      k.birds(560, 200, 4);
    },
  },
};
