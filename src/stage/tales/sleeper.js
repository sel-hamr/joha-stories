// Are You Asleep, Joha?: one fig tree, one nap, one very patient friend.
import * as K from '../pieces.js';
import * as L from '../places.js';
import * as P from '../props.js';
import { A, folk, joha, who } from '../cast.js';
import { band, catmull, flower, frame, patch, px, tuft, CW, CH } from '../print-tools.js';
import { ground, H0, sky } from '../painter.js';
import { fields, town } from '../vistas.js';

const BED = [-2.15, 0.55];

export default {
  set: [
    A(() => K.hills({ seed: 720, w: 12, h: 2.5, col: '#cbd086' }), -2.9, -3.0),
    A(() => K.hills({ seed: 721, w: 12, h: 2.9, col: '#d8d694' }), 2.9, -3.0),
    A(() => L.parapet({ seed: 722, w: 13.6, h: 1.4, col: '#ead9b2', trim: K.INK.moss }), -2.8, -2.2),
    A(() => K.house({ seed: 723, w: 4.2, d: 2.6, h: 3.5, door: K.INK.moss, trim: K.INK.saffron }), 4.0, -1.7, { yaw: -0.1 }),
    A(() => L.figTree({ seed: 724, h: 7.0, w: 8.4 }), -2.5, -1.0, { sway: 0.7 }),
    A(() => K.olive({ seed: 725, height: 4 }), 1.75, -2.2, { sway: 1 }),
    A(() => P.zzz({ seed: 726 }), -3.35, 0.3, { id: 'zzz', life: 'wisp' }),
    A(() => P.sleeperLying({ seed: 727, joha: true }), ...BED, { id: 'sleeper' }),
    A(() => joha({}, { sits: true }), BED[0] - 0.1, BED[1], { id: 'awake' }),
    A(() => joha({ closed: true }, { sits: true, props: { cake: { make: () => P.cakes({ seed: 728, s: 0.5 }), arm: 'R', y: 0.1 } } }), BED[0] - 0.1, BED[1], { id: 'joha', hero: true }),
    A(() => P.rooster({ seed: 729 }), -4.75, -0.15, { id: 'rooster', scale: 1.15 }),
    A(() => folk(4, { height: 2.7, props: { drum: { make: () => P.drum({ s: 0.95 }), arm: 'L', x: 0.62, y: 0.55 } } }), 5.1, 1.7, { id: 'boy' }),
    A(() => who('friend', { props: { cakes: { make: () => P.cakes({ seed: 730, s: 0.8 }), arm: 'L', y: 0.1 } } }), 4.4, 0.35, { id: 'friend', speaker: 'Friend' }),
    A(() => P.cakes({ seed: 731, s: 1.0 }), -1.25, 1.1, { id: 'cakes' }),
    A(() => P.plate({ seed: 732, s: 1.0 }), -1.25, 1.1, { id: 'plate' }),
    A(() => K.figs({ seed: 733 }), -3.9, 1.35),
    A(() => L.sheep({ seed: 734, flip: true }), 2.6, -0.95, { id: 'sheep', scale: 0.8 }),
    A(() => L.sheep({ seed: 735 }), 1.5, -1.25, { scale: 0.65 }),
    A(() => P.basket({ seed: 736, of: 'lemons', s: 0.9 }), 5.0, -0.5),
    A(() => K.pot({ seed: 737, size: 1.0, col: K.INK.terracotta }), -5.1, 1.5),
    A(() => K.bush({ seed: 738, w: 1.9, flower: K.INK.terracotta }), 4.9, 2.3),
    A(() => K.bush({ seed: 739, w: 1.6, flower: K.INK.cream }), -4.4, 2.4),
    A(() => K.bush({ seed: 740, w: 1.4, flower: K.INK.saffron }), 0.85, 2.4),
    A(() => K.rock({ seed: 741, w: 1.3 }), 2.9, 2.5),
    A(() => L.wheat({ seed: 742, w: 1.6, h: 1.9 }), 5.2, 0.7, { sway: 1 }),
    A(() => L.wheat({ seed: 743, w: 1.4, h: 1.6 }), 0.8, -1.35, { sway: 1 }),
  ],
  // Nothing wakes him: not the rooster, not the drum, and certainly not a friend without money.
  act: {
    open: { joha: { on: 0, sit: 1 }, awake: { on: 0, sit: 1 }, cakes: { on: 0 }, plate: { on: 0 }, boy: { on: 0, has: 'drum', L: 48 }, friend: { on: 0, x: 5.1 } },
    lines: [
      { sleeper: { act: 'snore', for: 6 }, rooster: [{ wait: 0.3, hop: 0.2, lean: -8, dur: 0.35, act: 'sway', for: 1.6 }, { wait: 0.8, lean: 0, hop: 0.12, dur: 0.3 }] },
      { boy: [{ dur: 0, on: 1 }, { x: -0.55, z: 1.75, dur: 2.2, act: 'drum', for: 4.4 }, { wait: 0.6, x: -3.3, z: 2.0, dur: 1.5 }], sleeper: [{ wait: 1.6, hop: 0.12, dur: 0.3 }, { wait: 0.3, hop: 0.1, dur: 0.3, act: 'snore', for: 3 }], sheep: { wait: 0.8, hop: 0.2, dur: 0.4 } },
      { boy: { x: -5.1, z: 1.9, dur: 1.1, on: 0 }, friend: [{ dur: 0, on: 1 }, { x: 0.15, z: 0.75, dur: 2.2 }, { lean: -7, L: 62, dur: 0.3, act: 'talk' }], sleeper: { act: 'snore', for: 3 } },
      { zzz: { up: 0, dur: 0.2 }, sleeper: { wait: 0.15, dur: 0, on: 0 }, awake: [{ wait: 0.15, dur: 0, on: 1 }, { hop: 0.1, dur: 0.3, R: 70, L: 30, act: 'talk' }], joha: { act: 'nod', for: 0.1 }, friend: { lean: 0, L: 14 } },
      { friend: { L: 74, R: 74, act: 'talk' }, awake: { R: 14, L: 14, nod: 4 } },
      { awake: [{ dur: 0.15, nod: -10 }, { dur: 0, on: 0 }], sleeper: [{ wait: 0.15, dur: 0, on: 1 }, { hop: 0.08, dur: 0.25, act: 'snore', for: 4 }], zzz: { wait: 0.5, up: 1, dur: 0.4 }, friend: { wait: 0.7, L: 14, R: 150, nod: -8 } },
      { friend: [{ nod: 0, R: 14, x: 0.35, dur: 0.3 }, { dur: 0, has: 'cakes', L: 70 }, { hop: 0.12, dur: 0.35, act: 'talk' }], sleeper: { wait: 1.2, act: 'shake', for: 0.7, dur: 0.2 }, zzz: { wait: 1.2, up: 0.4, dur: 0.4 } },
      { friend: [{ dur: 0.2, L: 60 }, { dur: 0, has: '' }, { L: 14, dur: 0.2 }, { wait: 2.6, L: 70, R: 70, nod: -8, dur: 0.4 }], cakes: [{ wait: 0.2, dur: 0, on: 1, x: -0.15, z: 0.95, y: 0.35 }, { x: -1.25, z: 1.1, y: 0, hop: 0.3, dur: 0.45 }, { wait: 2.2, dur: 0, on: 0 }], plate: { wait: 2.85, dur: 0, on: 1 },
        sleeper: { wait: 0.5, dur: 0, on: 0 }, joha: [{ wait: 0.5, dur: 0, on: 1, has: 'cake', R: 70, L: 30 }, { act: 'eat', for: 4.2, dur: 0.2 }], zzz: { wait: 0.9, up: 1, dur: 0.3 }, rooster: { wait: 2.6, hop: 0.2, dur: 0.4 } },
    ],
  },
  page(g, r) {
    const base = '#cbc97e';
    g.fillStyle = base; g.fillRect(0, 0, CW, CH);
    for (let i = 0; i < 16; i++) patch(g, r() * CW, r() * CH, 120 + r() * 160, 60 + r() * 80, ['#bfc270', '#d5d190', '#b3b964'][i % 3], r);
    const [tx, ty] = px(-2.4, 0.5); patch(g, tx, ty, 520, 250, '#9aa457', r, { fringe: false }); patch(g, tx + 30, ty + 10, 420, 190, '#8c984e', r, { fringe: false });      // the fig tree's shade
    for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(232,222,150,.6)'; g.beginPath(); g.ellipse(tx - 380 + r() * 760, ty - 160 + r() * 320, 12 + r() * 12, 7 + r() * 7, r() * 3, 0, 7); g.fill(); }      // sun through the leaves
    band(g, catmull([[5.8, 1.4], [3.6, 1.1], [1.6, 1.35], [-0.6, 1.5], [-3, 1.9], [-5.8, 1.8]], 12), 0.7, '#e4d19a', r, '#f4e8c2');
    for (let i = 0; i < 110; i++) tuft(g, r() * CW, r() * CH, 14, '#71813c', r);
    for (let i = 0; i < 60; i++) flower(g, r() * CW, r() * CH, 9, ['#f6ecd2', '#d9644a', '#e8b448', '#b76a8a'][i % 4]);
    frame(g, base);
  },
  // A slow honey-coloured afternoon over orchards.
  sky: {
    paper: '#f6f0da', ground: '#c3cd8c', shadow: '#43491a',
    paint(k) {
      sky(k, 'rgba(162,204,196,0.6)', 'rgba(250,232,178,0.7)', [1180, 200, 460, '#ffedb4', 0.65]);
      k.cloud(420, 140, 360, { light: '#fffdf4', shade: '#bcbfa0' }); k.cloud(960, 200, 260, { light: '#fffdf4', shade: '#bcbfa0' }); k.cloud(1440, 120, 240, { light: '#fffdf4', shade: '#bcbfa0' });
      k.mountains({ y: H0 - 50, amp: 70, color: '#b4c0a4', shade: '#8fa083', light: '#eaeed6', peaks: 5, sharp: 0.3, alpha: 0.55 });
      fields(k, H0 - 8, ['#d6d796', '#c2cb7c', '#b4c06a', '#d2d08a'], { rows: 4, trees: 30, step: 26 });
      town(k, H0 + 8, { n: 6, h: 38, domes: ['#d9a84a'], trees: 0.6, x0: 980, x1: 1330 });
      ground(k, H0 + 118, 'rgba(196,206,130,0.75)', 'rgba(208,212,150,0.35)');
      k.tree(90, 718, 320, { spread: 1.2 }); k.tree(220, 716, 200); k.tree(1510, 718, 330, { spread: 1.2 }); k.tree(1380, 716, 210);
      for (const x of [40, 160, 290, 1320, 1450, 1570]) k.grass(x, 720, 26);
      k.birds(700, 260, 5);
    },
  },
};
