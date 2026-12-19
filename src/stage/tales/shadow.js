// The Donkey's Shadow: noon in the desert, one donkey, one shadow.
import * as K from '../pieces.js';
import * as L from '../places.js';
import * as P from '../props.js';
import { A, joha, who } from '../cast.js';
import { band, catmull, frame, patch, pebbles, CW, CH } from '../print-tools.js';
import { ground, H0, sky } from '../painter.js';

const Z = -0.32, RIDE = 0.537;
const rider = (c) => ({ x: c - 0.2, z: Z + 0.08, y: RIDE, sit: 1 });
const stick = { stick: { make: () => P.stick(), arm: 'R', y: 1.4 } };

export default {
  set: [
    A(() => K.hills({ seed: 440, w: 12, h: 3.2, col: '#e9c98a' }), -3.0, -3.0),
    A(() => K.hills({ seed: 441, w: 12, h: 2.7, col: '#e3bb74' }), 2.9, -3.05),
    A(() => K.hills({ seed: 442, w: 9, h: 1.7, col: '#d9a85e' }), 3.6, -2.5),
    A(() => K.hills({ seed: 443, w: 8, h: 1.5, col: '#dcae66' }), -1.7, -2.45),
    A(() => K.sun({ seed: 444, r: 1.15, stick: 4.6 }), 2.75, -2.7, { id: 'sun' }),
    A(() => L.tent({ seed: 445, w: 4.6, h: 3.2 }), -4.5, -1.9),
    A(() => K.palm({ seed: 446, height: 6 }), -5.35, -1.2, { sway: 1 }),
    A(() => K.palm({ seed: 447, height: 4.9 }), -3.35, -2.35, { sway: 1 }),
    A(() => L.camel({ seed: 448 }), 4.5, -2.2, { scale: 0.62 }),
    A(() => L.camel({ seed: 449 }), 3.2, -2.28, { scale: 0.55 }),
    A(() => L.pricklyPear({ seed: 450 }), 5.0, -1.0, { scale: 1.1 }),
    A(() => L.pricklyPear({ seed: 451, s: 0.8 }), -0.65, -1.45),
    A(() => L.pricklyPear({ seed: 452, s: 0.75 }), -4.9, 1.9),
    A(() => P.shadowCut(), -4.2, Z + 0.1, { id: 'shadow' }),
    A(() => K.walkingDonkey({ seed: 453 }), -4.2, Z, { id: 'donkey' }),
    A(() => joha({}, { sits: true }), -4.4, Z + 0.08, { id: 'joha', hero: true }),
    A(() => who('nomad', { props: stick }), -5.1, 0.5, { id: 'owner', speaker: 'Donkey owner' }),
    A(() => K.rock({ seed: 454, w: 2.0 }), 4.9, 1.3),
    A(() => K.rock({ seed: 455, w: 1.3 }), 0.9, -1.35),
    A(() => K.rock({ seed: 456, w: 1.4 }), -2.6, 2.3),
    A(() => K.rock({ seed: 457, w: 1.0 }), 3.6, 2.5),
    A(() => K.bush({ seed: 458, w: 1.3, col: '#8f9254', flower: K.INK.saffron }), -1.2, 2.5),
    A(() => K.bush({ seed: 459, w: 1.2, col: '#8f9254', flower: K.INK.terracotta }), 4.2, -0.7),
    A(() => L.bird({ seed: 460, stick: 5.3, kind: 'stork' }), -1.5, -2.8, { life: 'flutter' }),
    A(() => K.pot({ seed: 461, size: 0.8, col: K.INK.terracotta }), -3.5, -1.5),
  ],
  // The shadow is a sheet of its own: it goes wherever the donkey goes, and nobody can hold it back.
  act: {
    open: { shadow: { yaw: 180, fold: 0 }, joha: { ...rider(-4.2), L: 40, R: 50 }, owner: { has: 'stick', R: 50 }, sun: { up: 0.62 } },
    lines: [
      { donkey: { x: -1.6, dur: 2 }, shadow: { x: -1.6, dur: 2 }, joha: { x: -1.8, dur: 2 }, owner: { x: -2.7, z: 0.6, dur: 2 } },
      { donkey: [{ x: 1.75, dur: 2.1 }, { nod: 12, dur: 0.4 }], shadow: { x: 1.75, dur: 2.1 }, joha: [{ x: 1.55, dur: 2.1 }, { nod: -10, R: 150, dur: 0.4, act: 'sway', for: 2.4 }], owner: [{ x: 3.6, z: 0.9, dur: 2.3 }, { L: 140, dur: 0.3 }], sun: { wait: 0.6, up: 1, dur: 1.2 } },
      { joha: [{ x: 1.1, z: 0.55, y: 0, sit: 0, hop: 0.35, dur: 0.6, nod: 0, L: 14, R: 14 }, { x: 1.78, z: 0.42, dur: 0.5 }, { sit: 1, hop: 0.12, dur: 0.35, L: 66, R: 66, nod: 8, act: 'talk' }], owner: { L: 14 } },
      { owner: { x: 2.75, z: 0.75, dur: 0.6, L: 108, R: 60, act: 'scold', for: 3 }, joha: { nod: 6, L: 30, R: 30 } },
      { joha: [{ sit: 0, hop: 0.2, dur: 0.35, nod: 0, x: 1.7, z: 0.62 }, { R: 112, L: 50, dur: 0.3, act: 'scold', for: 3 }], owner: { L: 40 } },
      { joha: [{ x: 2.0, z: 0.95, dur: 0.5, L: 120, R: 104, act: 'pull', for: 4.5 }], owner: [{ has: '', x: 2.85, z: 0.98, dur: 0.5, L: 104, R: 130, act: 'scold', for: 4.5 }], donkey: { wait: 0.8, nod: -6, act: 'nod', for: 1.6 } },
      { donkey: [{ face: -1, dur: 0.5, nod: 4 }, { x: -3.9, dur: 3 }], shadow: [{ face: -1, dur: 0.5 }, { x: -3.9, dur: 3 }], joha: { act: 'scold', for: 3.6 }, owner: { act: 'scold', for: 3.6 } },
      { joha: { x: 1.85, L: 78, R: 78, nod: 8, act: 'talk' }, owner: { wait: 0.5, L: 14, R: 150, nod: -14 }, sun: { wait: 0.5, hop: 0.12, dur: 0.5 } },
    ],
  },
  page(g, r) {
    const base = '#f0d79c';
    g.fillStyle = base; g.fillRect(0, 0, CW, CH);
    for (let i = 0; i < 9; i++) patch(g, r() * CW, r() * CH, 200 + r() * 220, 40 + r() * 46, i % 2 ? '#e6c583' : '#f6e3b4', r);
    g.strokeStyle = 'rgba(176,128,60,.3)'; g.lineWidth = 3;        // wind ripples
    for (let y = 50; y < CH - 30; y += 34) { g.beginPath(); for (let x = 40; x < CW - 40; x += 12) { const yy = y + Math.sin(x * 0.012 + y) * 9 + Math.sin(x * 0.031 + y * 2) * 4; if (Math.sin(x * 0.006 + y * 0.7) > -0.2) g.lineTo(x, yy); else g.moveTo(x, yy); } g.stroke(); }
    band(g, catmull([[-5.8, 0.1], [-3, 0.35], [0, 0.1], [3, 0.4], [5.8, 0.1]], 10), 0.9, '#dfb86f', r, '#fbeecb');
    pebbles(g, 0, 0, CW, CH, 70, 'rgba(150,104,50,.4)', r);
    frame(g, base);
  },
  // White-hot noon: pale sky, three ranges of dunes, and far too much sun.
  sky: {
    paper: '#faf0d8', ground: '#eccb88', shadow: '#7a4a1c',
    paint(k) {
      sky(k, 'rgba(150,200,214,0.5)', 'rgba(252,232,178,0.65)', [1080, 170, 520, '#fff0be', 0.75]);
      k.mountains({ y: H0 - 60, amp: 70, color: '#d9b48c', shade: '#b98a62', light: '#f3dcb8', peaks: 7, sharp: 0.9, alpha: 0.5 });
      k.dunes({ y: H0 - 10, amp: 90, color: '#eccd92', shade: '#cf9c5c', light: '#fbebc4', peaks: 4 });
      k.dunes({ y: H0 + 50, amp: 80, color: '#e8bf7c', shade: '#c88d4c', light: '#f9e1ac', peaks: 3 });
      for (let i = 0; i < 6; i++) k.camel(360 + i * 38, H0 + 8 - Math.sin(i) * 3, 15, '#8d6440', 0.75);
      ground(k, H0 + 120, 'rgba(236,204,142,0.75)', 'rgba(240,214,160,0.35)');
      k.dunes({ y: H0 + 190, amp: 60, color: '#e9c585', shade: '#cb9552', light: '#faeabc', peaks: 2 });
      k.palm(110, 704, 330, -0.1); k.palm(220, 700, 230, 0.12); k.grass(160, 712, 22, ['#9a9a5a', '#c0b878', '#7a7a44']);
      k.rock(1440, 712, 40, { color: '#c9a070' }); k.rock(1530, 716, 24, { color: '#c9a070' });
    },
  },
};
