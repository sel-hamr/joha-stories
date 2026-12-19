// The Finest Donkey in the Market: Joha comes to sell, and is sold.
import * as K from '../pieces.js';
import * as L from '../places.js';
import * as P from '../props.js';
import { A, folk, joha, who } from '../cast.js';
import { band, catmull, frame, patch, pebbles, px, CW, CH } from '../print-tools.js';
import { ground, H0, sky } from '../painter.js';
import { town } from '../vistas.js';

const purse = { purse: { make: () => P.coinBag(), arm: 'R', y: 0.85 } };
const Z = 0.35, RIDE = 0.537;

export default {
  set: [
    A(() => L.kubba({ seed: 760, w: 3.6, h: 2.8, dome: K.INK.saffron, door: K.INK.terracotta }), -0.95, -2.9),
    A(() => L.minaret({ seed: 761, h: 6.6, trim: K.INK.terracotta }), 1.0, -2.85),
    A(() => L.tent({ seed: 762, w: 5.0, h: 3.7, a: K.INK.terracotta }), -3.7, -2.15),
    A(() => L.tent({ seed: 763, w: 4.4, h: 3.3, a: K.INK.teal }), 2.8, -2.35),
    A(() => P.bazaar({ seed: 764, w: 3.8, h: 3.9, goods: 'cloth', a: K.INK.plum }), 4.75, -1.6, { yaw: -0.12 }),
    A(() => L.bunting({ seed: 765, w: 13, h: 5.2, n: 15 }), -2.8, -1.5, { sway: 0.5 }),
    A(() => L.bunting({ seed: 766, w: 13, h: 5.2, n: 15 }), 2.8, -1.5, { sway: 0.5 }),
    A(() => L.camel({ seed: 767 }), -4.6, -0.95, { id: 'camel', scale: 0.8 }),
    A(() => P.tag({ seed: 768, marks: 3, stick: 1.3 }), -5.25, 0.25),
    A(() => K.donkey({ seed: 769, flip: true }), 4.3, -0.65, { id: 'other', scale: 0.95 }),
    A(() => P.tag({ seed: 770, marks: 2, stick: 1.2 }), 5.2, 0.1),
    A(() => L.sheep({ seed: 771 }), -2.95, -0.95, { scale: 0.75 }),
    A(() => K.walkingDonkey({ seed: 772 }), -0.95, Z, { id: 'donkey' }),
    A(() => joha({}, { sits: true, props: purse }), -2.1, 0.6, { id: 'joha', hero: true }),
    A(() => who('crier', { props: { scroll: { make: () => P.scroll(), arm: 'L', y: 0.6 } } }), 5.0, 0.8, { id: 'crier', speaker: 'Crier' }),
    A(() => folk(2, { props: purse }), 1.95, 0.75, { id: 'buyer', speaker: 'Buyer' }),
    A(() => folk(3, { props: purse }), 3.0, 0.45, { id: 'buyerB' }),
    A(() => folk(1, { seed: 60, props: purse }), 1.1, -0.75, { id: 'buyerC' }),
    A(() => folk(4), -3.3, 1.5, { id: 'boy' }),
    A(() => P.tag({ seed: 773, marks: 1, stick: 1.5 }), 0.75, 1.5, { id: 'bid1' }),
    A(() => P.tag({ seed: 774, marks: 3, stick: 1.5 }), 0.75, 1.5, { id: 'bid3' }),
    A(() => P.basket({ seed: 775, of: 'bread', s: 0.9 }), 3.9, 1.7),
    A(() => K.pot({ seed: 776, size: 1.0 }), 4.95, 2.1),
    A(() => K.palm({ seed: 777, height: 5.6 }), -5.3, -1.7, { sway: 1 }),
    A(() => L.pricklyPear({ seed: 778, s: 0.8 }), -5.0, 2.1),
    A(() => K.rock({ seed: 779, w: 1.3 }), 2.2, 2.45),
    A(() => P.cushions({ seed: 780, a: K.INK.terracotta }), 2.2, -1.2),
    A(() => K.chicken({ seed: 781 }), -1.7, 2.3, { life: 'peck' }),
  ],
  // The donkey does exactly what Joha says he does. Then the crier speaks, and the donkey begins to believe it too.
  act: {
    open: { bid1: { up: 0 }, bid3: { up: 0 }, crier: { has: 'scroll', L: 60 }, joha: { x: -2.0, z: 0.75 } },
    lines: [
      { joha: { R: 88, L: 50, act: 'talk' }, donkey: [{ wait: 0.7, nod: 16, dur: 0.2 }, { nod: -10, dur: 0.2 }, { wait: 0.4, lean: 9, hop: 0.12, dur: 0.25 }, { lean: 0, dur: 0.25 }, { nod: 0 }], buyer: [{ wait: 0.8, hop: 0.2, x: 2.15, lean: 6, dur: 0.35 }, { lean: 0 }] },
      { buyer: [{ L: 70, R: 70, dur: 0.25, act: 'talk' }, { wait: 0.9, x: 3.15, z: 1.0, dur: 0.9 }], buyerB: { wait: 1, x: 3.75, z: 0.5, dur: 0.6 }, joha: { R: 14, L: 14, nod: -8 }, donkey: { nod: 10 } },
      { crier: [{ x: 1.35, z: 1.0, dur: 1.7 }, { R: 80, dur: 0.3, act: 'talk' }], joha: { nod: 0, x: -2.15 }, buyer: { L: 14, R: 14 } },
      { crier: { L: 128, R: 122, hop: 0.2, dur: 0.4, act: 'scold', for: 3.4 }, donkey: [{ wait: 0.8, nod: -14, hop: 0.16, dur: 0.4 }, { wait: 0.4, hop: 0.12, dur: 0.35, act: 'nod', for: 1.6 }], buyer: { wait: 1.2, x: 2.45, z: 0.8, dur: 0.7, nod: 5 }, buyerB: { wait: 1.4, x: 3.2, z: 0.4, dur: 0.6, nod: 5 }, buyerC: { wait: 1, x: 0.95, z: -0.55, nod: 5 }, boy: { wait: 1, L: 120, R: 120, hop: 0.15, dur: 0.4 } },
      { buyer: [{ has: 'purse', R: 128, L: 50, nod: 0, dur: 0.3, act: 'jingle', for: 3 }], bid1: { wait: 0.3, up: 1, dur: 0.4 }, bid3: { wait: 1.6, up: 1, dur: 0.1 }, buyerB: { wait: 1.2, has: 'purse', R: 128, nod: 0 }, buyerC: { wait: 1.6, has: 'purse', R: 128, nod: 0 }, crier: { L: 60, R: 40 }, joha: { R: 150, nod: 4 } },
      { joha: { x: -1.95, R: -70, L: 40, nod: 4, act: 'nod', for: 3 }, donkey: { act: 'nod', for: 2.4 }, bid3: { act: 'sway', for: 1.4 } },
      { joha: [{ nod: 0, has: 'purse', R: 142, L: 120, hop: 0.35, x: -1.75, z: 0.95, dur: 0.5, act: 'jingle', for: 2.6 }], crier: [{ wait: 0.6, L: 120, R: 110, hop: 0.2, dur: 0.4 }], buyer: { wait: 0.9, has: '', R: 14, L: 14, nod: -14 }, buyerB: { wait: 1, has: '', R: 14, nod: -14 }, buyerC: { wait: 1.1, has: '', R: 14, nod: -14 }, bid1: { wait: 0.4, up: 0, dur: 0.3 }, bid3: { wait: 0.4, up: 0, dur: 0.3 }, donkey: { wait: 0.4, hop: 0.2, nod: -10, dur: 0.4 } },
      { joha: [{ has: '', R: 40, L: 40, x: -1.15, z: Z + 0.08, dur: 0.4 }, { x: -0.75, y: RIDE, sit: 1, hop: 0.5, dur: 0.55 }, { wait: 0.25, x: -3.1, dur: 2.1 }, { R: 140, dur: 0.3, act: 'talk' }], donkey: [{ wait: 0.4, face: -1, dur: 0.55, nod: 0 }, { wait: 0.25, x: -3.3, dur: 2.1 }], boy: { x: -4.3, z: 1.6 }, crier: [{ wait: 0.8, L: 40, R: 135, dur: 0.3, act: 'laugh', for: 3 }], buyer: { wait: 1.2, nod: 0, R: 130, act: 'laugh', for: 3 }, buyerB: { wait: 1.4, nod: 0, act: 'laugh', for: 2.8 }, buyerC: { wait: 1.5, nod: 0, act: 'laugh', for: 2.6 } },
    ],
  },
  page(g, r) {
    const base = '#ecd0a0';
    g.fillStyle = base; g.fillRect(0, 0, CW, CH);
    for (let i = 0; i < 12; i++) patch(g, r() * CW, r() * CH, 150 + r() * 180, 50 + r() * 60, i % 2 ? '#e2c08a' : '#f4dfb8', r);
    band(g, catmull([[-5.8, 1.15], [-3.2, 0.85], [0, 1.15], [3, 0.9], [5.8, 1.2]], 12), 1.4, '#dcb87f', r, '#f8e9c8');
    g.fillStyle = 'rgba(140,92,48,.4)';      // a market day's worth of hoofprints
    for (let k = 0; k < 5; k++) for (let i = 0; i < 24; i++) { const [x, y] = px(-5.4 + i * 0.46 + r() * 0.12, 0.4 + k * 0.42 + Math.sin(i * 0.6 + k) * 0.12); g.beginPath(); g.ellipse(x, y, 7, 5, 0, 0, 7); g.ellipse(x + 13, y + 3, 5, 4, 0, 0, 7); g.fill(); }
    const [kx, ky] = px(0.75, 1.5); patch(g, kx, ky, 120, 60, '#c98f52', r, { fringe: false });
    pebbles(g, 0, 0, CW, CH, 60, 'rgba(140,96,52,.4)', r);
    frame(g, base);
  },
  // Market morning: dust in the light and a white town on its hill.
  sky: {
    paper: '#f8efdc', ground: '#e4c08c', shadow: '#6b3d18',
    paint(k) {
      sky(k, 'rgba(128,190,200,0.65)', 'rgba(252,228,184,0.65)', [520, 190, 420, '#fff0c6', 0.6]);
      k.cloud(1060, 130, 400); k.cloud(260, 180, 280); k.cloud(1450, 240, 240);
      k.mountains({ y: H0 - 55, amp: 100, color: '#c3ab9a', shade: '#9c8478', light: '#f2e4d4', peaks: 6, sharp: 0.5, alpha: 0.6 });
      k.ridge({ y: H0 - 30, amp: 90, color: '#dcbc8a', base: H0 + 90, peaks: 2, sharp: 0.2, alpha: 0.2 });
      town(k, H0 + 4, { n: 22, h: 60, walls: ['#fbf1df', '#f3e2c6', '#f8ead2'], domes: ['#d9644a', '#5fa79e', '#e0a94a'], dome: 0.4, trees: 0.3 });
      k.minaret(420, H0 + 4, 190, '#fbf1df', '#d9644a'); k.minaret(1330, H0 + 4, 220, '#fbf1df', '#5fa79e');
      ground(k, H0 + 18, 'rgba(230,196,142,0.75)', 'rgba(238,210,164,0.35)');
      for (let i = 0; i < 5; i++) k.camel(700 + i * 40, H0 + 92, 17, '#8d6440', 0.8);
      k.palm(90, 710, 330, -0.1); k.palm(200, 704, 230, 0.1); k.palm(1500, 712, 330, 0.1); k.grass(150, 716, 22, ['#9a9a5a', '#c0b878', '#7a7a44']); k.grass(1400, 716, 22, ['#9a9a5a', '#c0b878', '#7a7a44']);
      k.birds(820, 240, 5);
    },
  },
};
