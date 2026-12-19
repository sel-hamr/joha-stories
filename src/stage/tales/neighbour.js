// The Donkey Who Was Not There: Joha's yard, a stable, and two grey ears.
import * as K from '../pieces.js';
import * as L from '../places.js';
import * as P from '../props.js';
import { A, folk, joha } from '../cast.js';
import { band, catmull, flower, frame, patch, px, tuft, CW, CH } from '../print-tools.js';
import { ground, H0, sky } from '../painter.js';
import { fields, town } from '../vistas.js';

const DOOR = 3.1;

export default {
  set: [
    A(() => K.hills({ seed: 640, w: 12, h: 2.6, col: '#c9cf8a' }), -2.9, -3.0),
    A(() => K.hills({ seed: 641, w: 11, h: 2.2, col: '#b7c274' }), 3.1, -3.0),
    A(() => K.house({ seed: 642, w: 4.6, d: 2.8, h: 3.7, door: K.INK.terracotta, trim: K.INK.moss }), -3.3, -1.6, { yaw: 0.12 }),
    A(() => L.figTree({ seed: 643, h: 5.4, w: 4.8 }), -0.95, -1.9, { sway: 1 }),
    A(() => L.stable({ seed: 644, w: 6.4, h: 4.5 }), DOOR, -1.45),
    A(() => L.wheat({ seed: 645, w: 1.7, h: 1.7 }), 4.15, -1.25, { id: 'straw' }),
    A(() => K.walkingDonkey({ seed: 646 }), DOOR - 0.05, -1.1, { id: 'donkey', speaker: 'Donkey' }),
    A(() => L.halfDoor({ seed: 647, w: 4.3, h: 1.75 }), DOOR, -0.72, { id: 'gate' }),
    A(() => joha(), 1.35, 0.55, { id: 'joha', hero: true }),
    A(() => folk(1, { seed: 60, props: { rope: { make: () => P.halter(), arm: 'L', y: 0.95 } } }), -3.2, 0.6, { id: 'neighbour', speaker: 'Neighbour' }),
    A(() => L.sheep({ seed: 648 }), 4.6, 0.85, { id: 'sheep', scale: 0.85 }),
    A(() => K.well({ seed: 649, r: 1.15, h: 1.2 }), -4.6, 0.15),
    A(() => K.chicken({ seed: 650 }), -1.7, 2.1, { life: 'peck' }),
    A(() => K.chicken({ seed: 651, flip: true }), 2.6, 1.9, { id: 'hen' }),
    A(() => P.chick({ seed: 652 }), 3.2, 2.1, { id: 'chickA' }),
    A(() => P.chick({ seed: 653, flip: true }), 2.1, 2.25, { id: 'chickB' }),
    A(() => P.broom({ seed: 654 }), 5.2, -0.65, { yaw: -0.2 }),
    A(() => P.basket({ seed: 655, of: 'eggs', s: 0.9 }), -2.2, -0.9),
    A(() => K.pot({ seed: 656, size: 1.0, col: K.INK.terracotta }), -5.0, -0.8),
    A(() => K.bush({ seed: 657, w: 1.9, flower: K.INK.terracotta }), -4.6, 1.95),
    A(() => K.bush({ seed: 658, w: 1.5, flower: K.INK.cream }), 5.0, 2.1),
    A(() => K.rock({ seed: 659, w: 1.2 }), 0.9, 2.5),
    A(() => K.olive({ seed: 660, height: 3.4 }), 0.75, -1.5, { sway: 1 }),
    A(() => P.sack({ seed: 661, s: 0.7 }), 1.55, -0.95),
    A(() => L.bird({ seed: 662, stick: 5.6, kind: 'stork' }), -5.1, -2.2, { life: 'flutter' }),
  ],
  // The donkey answers for himself, twice. Joha stands by his word, and in front of the door.
  act: {
    open: { donkey: { up: 0.4, nod: 6 }, neighbour: { x: -4.0, z: 0.9, has: 'rope' }, joha: { L: 30, R: 30 } },
    lines: [
      { neighbour: [{ x: -0.8, z: 0.75, dur: 1.9 }, { R: 92, dur: 0.3, act: 'talk' }], joha: { nod: 4 } },
      { joha: { L: 80, R: 80, nod: 0, act: 'talk' }, neighbour: { R: 14 } },
      { donkey: [{ up: 1, nod: -18, dur: 0.35, act: 'bray', for: 1.9 }, { wait: 1.7, up: 0.4, nod: 6, dur: 0.35 }], gate: { wait: 0.2, act: 'shake', for: 1.6 }, joha: { wait: 0.3, L: 30, R: 30, hop: 0.16, dur: 0.3 }, neighbour: { wait: 0.4, nod: 6, lean: 5 },
        hen: [{ wait: 0.3, x: 1.95, z: 1.75, hop: 0.4, dur: 0.45 }, { x: 1.5, z: 2.0, hop: 0.2, dur: 0.3 }], straw: { wait: 0.2, act: 'sway', for: 1.8 } },
      { neighbour: { lean: 0, nod: 0, R: 106, x: -0.5, dur: 0.4, act: 'talk' }, joha: { L: 14, R: 14 } },
      { joha: { x: 1.6, z: 0.5, R: 112, L: 40, dur: 0.6, act: 'talk' }, straw: [{ wait: 0.6, act: 'sway', for: 3, dur: 0.3 }], neighbour: { R: 14, nod: 5 } },
      { donkey: [{ up: 1.0, nod: -24, hop: 0.22, dur: 0.3, act: 'bray', for: 2.8 }, { wait: 2.6, up: 0.72, nod: 8, dur: 0.4 }], gate: { act: 'shake', for: 2.8 }, joha: { x: 1.9, L: 104, R: 104, dur: 0.4 }, neighbour: { nod: 0, hop: 0.2, dur: 0.35, L: 60, R: 60 },
        hen: [{ x: 0.9, z: 1.8, hop: 0.4, dur: 0.5 }], chickA: [{ wait: 0.2, x: 3.7, z: 2.3, hop: 0.3, dur: 0.4 }], chickB: [{ wait: 0.1, x: 1.6, z: 2.45, hop: 0.3, dur: 0.4 }], sheep: { wait: 0.4, hop: 0.15, dur: 0.4 }, straw: { act: 'shake', for: 2 } },
      { neighbour: [{ x: 0.45, z: 0.8, L: 20, R: 118, dur: 0.7, act: 'scold', for: 3 }], donkey: [{ wait: 0.9, up: 0.64, dur: 0.3 }, { wait: 0.5, up: 0.72, dur: 0.3 }] },
      { joha: { x: 1.45, z: 0.75, L: 92, R: -70, dur: 0.5, act: 'scold', for: 3 }, neighbour: { wait: 0.5, x: -0.25, lean: -5, R: 14, L: 14, nod: -10 }, donkey: [{ wait: 1.4, up: 1, nod: -8, dur: 0.5 }, { act: 'nod', for: 2.4 }], sheep: { wait: 1.6, act: 'laugh', for: 2.2 } },
    ],
  },
  page(g, r) {
    const base = '#d8cd92';
    g.fillStyle = base; g.fillRect(0, 0, CW, CH);
    for (let i = 0; i < 12; i++) patch(g, r() * CW, r() * CH, 130 + r() * 150, 60 + r() * 70, ['#c6c57a', '#d0c686', '#bcc072'][i % 3], r);
    const [yx, yy] = px(2.6, 0.3); patch(g, yx, yy, 560, 250, '#e6d3a0', r);      // the trodden yard
    band(g, catmull([[-5.8, 1.1], [-3.6, 0.9], [-1.4, 1.05], [0.6, 0.8]], 12), 0.75, '#e2cc98', r, '#f3e5bd');
    g.strokeStyle = 'rgba(170,122,50,.6)'; g.lineWidth = 4; g.lineCap = 'round';      // straw on the ground
    for (let i = 0; i < 90; i++) { const [sx, sy] = px(1.4 + r() * 3.9, -0.5 + r() * 1.5), a = r() * 3.1; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + Math.cos(a) * 24, sy + Math.sin(a) * 9); g.stroke(); }
    for (let i = 0; i < 80; i++) tuft(g, r() * CW, r() * CH, 14, '#7c8a42', r);
    for (let i = 0; i < 34; i++) flower(g, r() * CW * 0.5, r() * CH, 9, ['#f6ecd2', '#d9644a', '#e8b448'][i % 3]);
    frame(g, base);
  },
  // A cool clear morning over soft green fields.
  sky: {
    paper: '#f5f2e2', ground: '#c9d095', shadow: '#47491d',
    paint(k) {
      sky(k, 'rgba(150,198,206,0.65)', 'rgba(250,236,200,0.6)', [430, 190, 400, '#fff0c4', 0.6]);
      k.cloud(760, 130, 380); k.cloud(1290, 200, 300); k.cloud(180, 260, 220);
      k.mountains({ y: H0 - 50, amp: 80, color: '#a8bcc0', shade: '#8199a2', light: '#e6eeea', peaks: 6, sharp: 0.5, alpha: 0.55 });
      fields(k, H0 - 6, ['#cdd69a', '#bcc97f', '#d8d79a', '#adbd6c'], { rows: 4, trees: 18, step: 32 });
      town(k, H0 + 24, { n: 8, h: 44, domes: ['#c98a6e', '#8aa86a'], trees: 0.5, x0: 180, x1: 620 });
      ground(k, H0 + 122, 'rgba(204,210,146,0.75)', 'rgba(214,216,164,0.35)');
      k.tree(110, 718, 290, { spread: 1.15 }); k.tree(1490, 718, 310, { spread: 1.1 }); k.cypress(1380, 714, 230); k.cypress(250, 714, 210);
      for (const x of [40, 190, 300, 1330, 1430, 1570]) k.grass(x, 720, 24);
      k.birds(1010, 250, 5);
    },
  },
};
