// Three Hard Questions: the town square, three tall hats, and one donkey with all the answers.
import * as K from '../pieces.js';
import * as L from '../places.js';
import * as P from '../props.js';
import { A, folk, joha, who } from '../cast.js';
import { frame, patch, px, star, CW, CH } from '../print-tools.js';
import { ground, H0, sky } from '../painter.js';
import { town } from '../vistas.js';

const Z = 0.3, RIDE = 0.537;
const read = { scroll: { make: () => P.scroll(), arm: 'R', y: 0.6 } };

export default {
  set: [
    A(() => L.kubba({ seed: 800, w: 5, h: 4, dome: K.INK.plum, door: K.INK.teal }), 2.5, -3.0, { scale: 1.1 }),
    A(() => L.minaret({ seed: 801, h: 7.4, trim: K.INK.plum }), 4.85, -2.75),
    A(() => L.arcade({ seed: 802, w: 13.6, h: 4.1, n: 5, aw: 1.35, ah: 2.7, trim: K.INK.plum, accent: K.INK.teal, foot: K.INK.plum }), 2.8, -2.15),
    A(() => K.house({ seed: 803, w: 3.8, d: 2.4, h: 4.2, door: K.INK.plum, trim: K.INK.teal }), -4.1, -1.85, { yaw: 0.12 }),
    A(() => K.house({ seed: 804, w: 3.2, d: 2.2, h: 3.4, door: K.INK.saffron, trim: K.INK.plum }), -1.75, -2.2),
    A(() => K.cypress({ seed: 805, height: 5.2 }), -0.6, -2.45, { sway: 1 }),
    A(() => K.star({ seed: 806, stick: 5.4, r: 0.4 }), 0.95, -2.5, { id: 'starA' }),
    A(() => K.star({ seed: 807, stick: 6.2, r: 0.34 }), 1.75, -2.55, { id: 'starB' }),
    A(() => K.star({ seed: 808, stick: 5.8, r: 0.38 }), 4.1, -2.45, { id: 'starC' }),
    A(() => P.books({ seed: 809 }), 4.95, -0.75, { id: 'books' }),
    A(() => who('astronomer', { props: read }), 1.45, -0.3, { id: 'first', speaker: 'First scholar' }),
    A(() => who('geometer', { props: read }), 2.75, -0.45, { id: 'second', speaker: 'Second scholar' }),
    A(() => who('philosopher', { look: { beard: '#b5552f' } }), 4.05, -0.25, { id: 'third', speaker: 'Third scholar' }),
    A(() => K.walkingDonkey({ seed: 810 }), -4.6, Z, { id: 'donkey' }),
    A(() => joha({}, { sits: true }), -4.8, Z + 0.08, { id: 'joha', hero: true }),
    A(() => P.groundMark({ seed: 811 }), -0.9, 0.62, { id: 'mark' }),
    A(() => folk(0), -4.4, -0.5, { id: 'a' }),
    A(() => folk(1, { seed: 60 }), -3.3, -0.75, { id: 'b' }),
    A(() => folk(3), -2.2, -0.85, { id: 'c' }),
    A(() => folk(4), -1.2, -0.95, { id: 'd' }),
    A(() => folk(2), 5.05, 0.75, { id: 'e' }),
    A(() => K.bush({ seed: 812, w: 1.7, flower: K.INK.plum }), -4.7, 2.2),
    A(() => K.pot({ seed: 813, size: 1.1, col: K.INK.plum }), 4.9, 1.95),
    A(() => K.bush({ seed: 814, w: 1.4, flower: K.INK.cream }), 3.8, 2.4),
    A(() => K.chicken({ seed: 815 }), -2.7, 2.3, { life: 'peck' }),
    A(() => L.bird({ seed: 816, stick: 6.0, kind: 'stork' }), -3.0, -2.7, { life: 'flutter' }),
    A(() => P.cushions({ seed: 817, a: K.INK.plum }), 1.0, 1.9),
  ],
  // One foot, one coat of grey hair, one tail: everything Joha needs to beat three scholars.
  act: {
    open: { joha: { x: -4.8, y: RIDE, sit: 1 }, mark: { fold: 0, on: 0 }, first: { has: 'scroll', R: 62 }, second: { has: 'scroll', R: 62 }, starA: { up: 0 }, starB: { up: 0 }, starC: { up: 0 } },
    lines: [
      { donkey: { x: -1.5, dur: 2.2 }, joha: [{ x: -1.7, dur: 2.2 }, { x: -2.35, z: 0.85, y: 0, sit: 0, hop: 0.3, dur: 0.55 }], a: { wait: 0.3, R: 130 }, b: { wait: 0.7, R: 130 }, c: { wait: 1.1, R: 130 }, d: { wait: 1.5, R: 130 }, first: { wait: 1.6, nod: 6 } },
      { first: { z: 0.2, L: 112, dur: 0.5, nod: 0, act: 'talk' }, a: { R: 14 }, b: { R: 14 }, c: { R: 14 }, d: { R: 14 } },
      { joha: { x: -2.1, z: 1.0, R: 70, L: 60, act: 'talk' }, donkey: [{ wait: 0.5, hop: 0.16, dur: 0.35 }, { hop: 0.1, dur: 0.3, act: 'nod', for: 1.4 }], mark: { wait: 0.8, dur: 0, on: 1 }, first: [{ wait: 1.4, L: 14, has: '', R: 150, nod: -14 }] },
      { first: { z: -0.3, R: 14, nod: 0 }, second: { z: 0.15, L: 148, dur: 0.5, nod: 8, act: 'talk' }, starA: { wait: 0.4, up: 1, dur: 0.5, act: 'sway', for: 2 }, starB: { wait: 0.6, up: 1, dur: 0.5, act: 'sway', for: 2 }, starC: { wait: 0.8, up: 1, dur: 0.5, act: 'sway', for: 2 }, mark: { dur: 0, on: 0 } },
      { joha: { x: -2.0, z: 0.85, R: 96, L: 40, act: 'talk' }, donkey: [{ wait: 0.6, act: 'shake', for: 1.2, dur: 0.2 }], second: [{ wait: 1.1, has: '', L: 14, x: -0.1, z: 0.75, dur: 0.8 }, { nod: -10, R: -60, dur: 0.3, act: 'nod', for: 1.8 }], starA: { wait: 0.6, up: 0, dur: 0.5 }, starB: { wait: 0.7, up: 0, dur: 0.5 }, starC: { wait: 0.8, up: 0, dur: 0.5 } },
      { second: [{ R: 14, nod: 0, x: 2.75, z: -0.45, dur: 1 }, { nod: -12 }], third: { z: 0.4, x: 3.2, R: -118, L: 60, nod: 5, dur: 0.6, act: 'talk' }, joha: { R: 14, L: 14 } },
      { joha: [{ x: -2.55, z: 0.62, dur: 0.4 }, { R: 84, L: 30, dur: 0.25, act: 'pull', for: 3.4 }], donkey: [{ wait: 0.8, nod: -22, hop: 0.2, dur: 0.35, act: 'shake', for: 1 }], third: [{ wait: 1.3, R: 60, L: 60, lean: 5, nod: 0, dur: 0.3 }], b: { wait: 1, act: 'laugh', for: 2.6 }, d: { wait: 1.2, act: 'laugh', for: 2.4 } },
      { third: [{ L: -136, R: -136, x: 3.75, z: 0.1, hop: 0.25, dur: 0.45, act: 'shake', for: 2.4 }], joha: { R: 100, x: -2.2, z: 0.9, dur: 0.4 }, donkey: { nod: 0 }, first: { wait: 0.7, x: 1.75, R: 100, L: 100 }, second: { wait: 0.8, R: 100, L: 100 }, a: { wait: 0.8, L: 140, R: 140, hop: 0.2, dur: 0.4 }, b: { wait: 1, act: 'laugh', for: 3 }, c: { wait: 0.9, L: 140, R: 140, hop: 0.2, dur: 0.4 }, d: { wait: 1.1, L: 140, R: 140, hop: 0.2, dur: 0.4 }, e: { wait: 1, act: 'laugh', for: 3 } },
    ],
  },
  page(g, r) {
    const base = '#ddd0c6';
    g.fillStyle = base; g.fillRect(0, 0, CW, CH);
    for (let y = 18, n = 0; y < CH; y += 54, n++) for (let x = -(n % 2) * 40; x < CW; x += 80) { g.fillStyle = ['#d3c3ba', '#e6dbd0', '#d9cac0', '#cdbcb6'][Math.floor(r() * 4)]; g.beginPath(); g.roundRect(x, y, 75, 49, 9); g.fill(); }
    const [cx, cy] = px(0, 0.6);      // a great compass star laid in the middle of the square
    g.save(); g.translate(cx, cy); g.scale(1, 0.62);
    for (const [q, c] of [[520, '#b58d96'], [490, '#eadfd2'], [470, '#a9808e'], [452, '#efe5d8']]) { g.fillStyle = c; g.beginPath(); g.arc(0, 0, q, 0, 7); g.fill(); }
    star(g, 0, 0, 440, 0.6, '#7d4a5c'); star(g, 0, 0, 350, 0.6, '#e8b448'); star(g, 0, 0, 300, 0.6, '#efe5d8'); star(g, 0, 0, 210, 0.5, '#2f7f86'); star(g, 0, 0, 120, 0.6, '#efe5d8');
    g.restore();
    for (let i = 0; i < 8; i++) patch(g, r() * CW, r() * CH, 60 + r() * 90, 20 + r() * 30, 'rgba(120,90,90,.10)', r, { fringe: false });
    frame(g, base);
  },
  // A mild mauve afternoon over slate roofs.
  sky: {
    paper: '#f4ece8', ground: '#d2bec4', shadow: '#44263a',
    paint(k) {
      sky(k, 'rgba(160,176,206,0.6)', 'rgba(246,220,206,0.65)', [1120, 190, 420, '#ffe9d0', 0.55]);
      k.cloud(340, 150, 340, { light: '#fffaf6', shade: '#b8a4b4' }); k.cloud(900, 120, 300, { light: '#fffaf6', shade: '#b8a4b4' }); k.cloud(1400, 220, 320, { light: '#fffaf6', shade: '#b8a4b4' });
      k.mountains({ y: H0 - 50, amp: 110, color: '#a99ab8', shade: '#83739a', light: '#e4dce8', peaks: 6, alpha: 0.6 });
      town(k, H0 + 16, { n: 22, h: 80, walls: ['#f3e6dc', '#e9d8d0', '#f7ece2'], domes: ['#8a4f66', '#5f93a0', '#d9a84a'], dome: 0.45, trees: 0.35 });
      for (const [x, h] of [[330, 230], [700, 180], [1120, 250]]) k.minaret(x, H0 + 18, h, '#f5eae0', '#8a4f66');
      ground(k, H0 + 26, 'rgba(212,190,192,0.75)', 'rgba(222,204,200,0.35)');
      town(k, H0 + 150, { n: 10, h: 120, walls: ['#ecdcd2', '#e2cec6', '#f1e4da'], domes: ['#8a4f66', '#5f93a0'], dome: 0.2, trees: 0.4 });
      k.cypress(90, 716, 330); k.cypress(180, 714, 240); k.cypress(1440, 714, 260); k.cypress(1530, 716, 340);
      for (const x of [50, 220, 1400, 1570]) k.grass(x, 720, 20);
      k.birds(620, 230, 6, '#5d4a64');
    },
  },
};
