// Guard the Door!: young Joha, his mother's house, and the village fair.
import * as K from '../pieces.js';
import * as L from '../places.js';
import * as P from '../props.js';
import { A, folk, joha, LOOKS, who } from '../cast.js';
import { band, catmull, flower, frame, patch, px, tuft, CW, CH } from '../print-tools.js';
import { ground, H0, sky } from '../painter.js';
import { fields, town } from '../vistas.js';

const HX = -3.5, HZ = -0.95, DOOR = { w: 1.15, h: 2.0, col: '#a5402f', seed: 881 };      // the door fits the doorway of the house at scale 1.45
const loot = (o) => ({ sack: { make: () => P.sack({ seed: 882, s: 0.85 }), arm: 'R', y: 1.8, x: 0.15, z: -0.3 }, chest: { make: () => P.chest({ seed: 883, w: 1.7, col: K.INK.plum }), arm: 'R', y: 0.35 }, ...o });

export default {
  set: [
    A(() => K.hills({ seed: 884, w: 12, h: 2.7, col: '#d9cf8c' }), -2.9, -3.0),
    A(() => K.hills({ seed: 885, w: 12, h: 2.3, col: '#cfc27c' }), 2.9, -3.05),
    A(() => K.house({ seed: 880, w: 3.9, d: 2.2, h: 3.1, door: K.INK.terracotta, trim: K.INK.turquoise, doorless: true }), HX, HZ, { scale: 1.45 }),
    A(() => P.door(DOOR), HX, HZ + 0.06, { id: 'door', scale: 1.45 }),
    A(() => K.olive({ seed: 886, height: 4.4 }), -1.25, -1.9, { sway: 1 }),
    A(() => L.tent({ seed: 887, w: 5.2, h: 4.0, a: K.INK.terracotta }), 1.75, -2.25, { id: 'tentA' }),
    A(() => L.tent({ seed: 888, w: 4.6, h: 3.5, a: K.INK.teal }), 4.45, -2.3, { id: 'tentB' }),
    A(() => L.bunting({ seed: 889, w: 13.4, h: 5.6, n: 16 }), 2.85, -1.45, { id: 'flags' }),
    A(() => P.bazaar({ seed: 890, w: 4, h: 3.8, goods: 'fruit', a: K.INK.saffron }), 4.55, -0.95, { id: 'stall' }),
    A(() => folk(4, { props: { drum: { make: () => P.drum(), arm: 'L', x: 0.62, y: 0.55 } } }), 1.1, -0.95, { id: 'drumA' }),
    A(() => folk(2, { props: { drum: { make: () => P.drum({ seed: 891 }), arm: 'L', x: 0.62, y: 0.55 } } }), 2.1, -1.1, { id: 'drumB' }),
    A(() => folk(3), 3.15, -1.0, { id: 'dancer' }),
    A(() => L.camel({ seed: 892 }), 5.1, 0.75, { id: 'camel', scale: 0.7 }),
    A(() => joha(LOOKS.young, { height: 3.2, props: { door: { make: () => P.door({ ...DOOR, w: 2.1, h: 3.7 }), arm: 'L', x: 0.85, y: 2.5, z: -0.3 } } }), -2.2, 0.35, { id: 'joha', hero: true }),
    A(() => who('mother', { props: { basket: { make: () => P.basket({ seed: 893, of: 'bread', s: 0.55 }), arm: 'L', y: 0.2 } } }), -3.3, 0.6, { id: 'mother', speaker: 'Mother' }),
    A(() => folk(1, { seed: 60 }), 4.0, 0.85, { id: 'neighbour', speaker: 'Neighbour' }),
    A(() => who('thief', { props: loot() }), HX, HZ + 0.1, { id: 'thiefA' }),
    A(() => who('thief', { look: { robe: '#5a4f48', robe2: '#403833', head: '#403833', band: '#2c2622' }, props: loot() }), HX, HZ + 0.1, { id: 'thiefB' }),
    A(() => K.pot({ seed: 894, size: 1.1 }), -5.1, -0.3, { id: 'pot' }),
    A(() => P.bedroll({ seed: 895 }), -4.75, 0.35, { id: 'roll', scale: 0.8 }),
    A(() => K.chicken({ seed: 896 }), -1.6, 1.8, { life: 'peck' }),
    A(() => K.bush({ seed: 897, w: 1.8, flower: K.INK.terracotta }), -4.7, 2.2),
    A(() => K.bush({ seed: 898, w: 1.5, flower: K.INK.saffron }), 4.8, 2.3),
    A(() => K.rock({ seed: 899, w: 1.2 }), 1.2, 2.5),
    A(() => L.sheep({ seed: 900, flip: true }), -0.75, -1.35, { scale: 0.7 }),
    A(() => P.basket({ seed: 901, of: 'lemons', s: 0.85 }), 3.4, 2.2),
  ],
  // He keeps every word of his promise. While he dances, the rest of the house walks out behind him.
  act: {
    open: { joha: { x: -1.6, z: 0.45 }, mother: { has: 'basket', L: 60 }, thiefA: { up: 0 }, thiefB: { up: 0 }, neighbour: { on: 0, x: 5.2 }, camel: { up: 0 }, ...Object.fromEntries(['tentA', 'tentB', 'flags', 'stall', 'drumA', 'drumB', 'dancer'].map((k) => [k, { up: 0 }])), drumA: { up: 0, has: 'drum', L: 48 }, drumB: { up: 0, has: 'drum', L: 48 } },
    lines: [
      { mother: { x: -2.9, R: 130, act: 'scold', for: 2.8 }, joha: { nod: 8 } },
      { joha: { nod: 0, R: 148, act: 'nod', for: 2 }, mother: [{ wait: 0.5, R: 14, x: -5.3, z: 1.2, dur: 1.7 }, { dur: 0, on: 0 }] },
      { tentA: { wait: 0.1, up: 1, dur: 0.6 }, tentB: { wait: 0.3, up: 1, dur: 0.6 }, stall: { wait: 0.6, up: 1, dur: 0.5 }, flags: { wait: 0.8, up: 1, dur: 0.6 }, drumA: [{ wait: 1.1, up: 1, dur: 0.35 }, { act: 'drum', for: 4 }], drumB: [{ wait: 1.3, up: 1, dur: 0.35 }, { act: 'drum', for: 3.8 }], dancer: [{ wait: 1.5, up: 1, dur: 0.35 }, { act: 'dance', for: 3.6 }], camel: { wait: 1.7, up: 1, dur: 0.4 }, joha: [{ R: 14, dur: 0.2 }, { wait: 1.3, x: -1.1, hop: 0.2, dur: 0.4, L: 70, R: 70 }] },
      { joha: [{ x: HX + 0.45, z: HZ + 0.5, L: 60, R: 60, dur: 1 }, { act: 'pull', for: 0.9, dur: 0.2 }, { wait: 0.7, L: 150, R: 152, dur: 0.2 }, { dur: 0, has: 'door' }, { x: -1.4, z: 0.75, lean: 4, dur: 1.2, act: 'talk' }], door: [{ wait: 1.1, act: 'shake', for: 0.9, dur: 0.2 }, { wait: 0.75, dur: 0, on: 0 }] },
      { joha: [{ lean: 0, x: 2.3, z: 1.05, dur: 1.9 }, { act: 'dance', for: 5, dur: 0.2 }], neighbour: [{ wait: 0.8, dur: 0, on: 1 }, { x: 4.0, z: 0.95, dur: 0.8 }, { wait: 0.2, R: 90, L: 60, dur: 0.3, act: 'talk' }], drumA: { act: 'drum', for: 6 }, drumB: { act: 'drum', for: 6 }, dancer: { act: 'dance', for: 5 },
        thiefA: [{ wait: 1.5, up: 1, dur: 0.35, has: 'sack', R: 148 }, { x: -5.3, z: 0.9, dur: 1.9 }, { dur: 0, on: 0 }], pot: [{ wait: 2.6, dur: 0, on: 0 }], roll: { wait: 2.9, dur: 0, on: 0 } },
      { joha: { R: 152, nod: 4, act: 'talk' }, neighbour: { L: 14, R: 150, nod: -6 }, drumA: { act: 'drum', for: 3 }, thiefB: [{ wait: 0.2, up: 1, dur: 0.35, has: 'chest', R: 76 }, { x: -5.3, z: 0.6, lean: -4, dur: 1.9 }, { dur: 0, on: 0 }] },
      { mother: [{ dur: 0, on: 1, has: '', L: 14, x: -5.3, z: 0.9 }, { x: HX + 0.6, z: HZ + 0.75, dur: 1 }, { wait: 0.3, L: 144, R: 144, hop: 0.25, dur: 0.4 }, { x: 0.8, z: 1.25, dur: 1.7, act: 'scold', for: 4 }], joha: { wait: 2.2, nod: 0, x: 2.5 }, dancer: { wait: 2.4, L: 100, R: 100 } },
      { joha: [{ dur: 0.2, R: 60, L: 100 }, { dur: 0, has: '' }, { R: 14, L: 92, nod: 6, x: 2.95, dur: 0.4, act: 'talk' }], door: [{ wait: 0.2, dur: 0, on: 1, x: 1.9, z: 1.05, y: 0.3 }, { y: 0, hop: 0.12, dur: 0.35 }], mother: [{ wait: 1, L: 14, R: 14, lean: -4, nod: -18, dur: 0.5 }], neighbour: { wait: 1, R: 14, nod: 0, act: 'laugh', for: 3 }, dancer: { wait: 1.2, L: 14, R: 14, act: 'laugh', for: 2.8 } },
    ],
  },
  page(g, r) {
    const base = '#e2cf98';
    g.fillStyle = base; g.fillRect(0, 0, CW, CH);
    for (let i = 0; i < 14; i++) patch(g, r() * CW, r() * CH, 130 + r() * 150, 60 + r() * 70, ['#d4c384', '#ecdcae', '#cbbf7a'][i % 3], r);
    band(g, catmull([[-3.4, -0.5], [-2.8, 0.5], [-1.2, 0.95], [0.8, 1.05], [3, 0.95], [5.8, 1.15]], 12), 0.95, '#f0dfb2', r, '#fbf1d2');
    const [fx, fy] = px(2.9, -0.2); patch(g, fx, fy, 560, 260, '#dfb27c', r); patch(g, fx, fy, 470, 200, '#e8c294', r, { fringe: false });      // the trampled fairground
    for (let i = 0; i < 130; i++) { g.save(); g.translate(fx - 540 + r() * 1080, fy - 240 + r() * 520); g.rotate(r() * 6); g.fillStyle = ['#c0603a', '#e8b448', '#56aea4', '#f6ecd2', '#93405a'][i % 5]; g.fillRect(-8, -4, 16, 8); g.restore(); }      // paper confetti
    for (let i = 0; i < 70; i++) tuft(g, r() * CW * 0.6, r() * CH, 14, '#8a8c42', r);
    for (let i = 0; i < 40; i++) flower(g, r() * CW * 0.5, r() * CH, 9, ['#f6ecd2', '#d9644a', '#e8b448'][i % 3]);
    frame(g, base);
  },
  // A bright fair day: paper kites over the fields.
  sky: {
    paper: '#f8f0dc', ground: '#decb8e', shadow: '#5c4316',
    paint(k) {
      sky(k, 'rgba(120,192,204,0.65)', 'rgba(250,232,190,0.6)', [320, 180, 400, '#fff1c6', 0.6]);
      k.cloud(900, 130, 400); k.cloud(180, 220, 260); k.cloud(1400, 190, 320);
      k.mountains({ y: H0 - 50, amp: 70, color: '#b6c0b0', shade: '#94a08c', light: '#eceede', peaks: 6, sharp: 0.4, alpha: 0.5 });
      fields(k, H0 - 6, ['#dcd292', '#cfc57a', '#e2d8a0', '#c6c276'], { rows: 4, trees: 16, step: 32 });
      town(k, H0 + 18, { n: 9, h: 50, domes: ['#d9644a', '#5fa79e'], trees: 0.5, x0: 240, x1: 760 });
      ground(k, H0 + 122, 'rgba(224,206,144,0.75)', 'rgba(232,216,164,0.35)');
      const { g } = k;
      for (const [x, y, s, c, d, a] of [[560, 190, 34, '#d9644a', '#f6ecdc', 0.3], [1160, 150, 40, '#56aea4', '#e8b448', -0.25], [1300, 290, 28, '#e8b448', '#93405a', 0.2]]) {      // kites
        const p = (u, v) => [x + (u * Math.cos(a) - v * Math.sin(a)) * s, y + (u * Math.sin(a) + v * Math.cos(a)) * s, 0.01];
        k.wash([p(0, -1.3), p(0.85, 0), p(0, 1.5), p(-0.85, 0)], c, { alpha: 0.85, layers: 2, rim: 0.4 }); k.wash([p(0, -1.3), p(0.85, 0), p(0, 0)], d, { alpha: 0.85, layers: 2, rim: 0.2 });
        g.save(); g.strokeStyle = '#7a5a3a'; g.globalAlpha = 0.7; g.lineWidth = 1.6; const [tx, ty] = p(0, 1.5); g.beginPath(); g.moveTo(tx, ty); g.bezierCurveTo(tx + s, ty + s * 2, tx - s * 2, ty + s * 4, tx - s * 0.4, ty + s * 6.5); g.stroke(); g.restore();
      }
      k.tree(100, 718, 290, { spread: 1.15 }); k.tree(230, 716, 180); k.tree(1500, 718, 300, { spread: 1.1 }); k.cypress(1390, 714, 220);
      for (const x of [50, 180, 300, 1340, 1440, 1570]) k.grass(x, 720, 24);
    },
  },
};
