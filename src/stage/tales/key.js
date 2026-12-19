// The Lost Key: one lamp in a sleeping street, and the key far from it.
import * as K from '../pieces.js';
import * as L from '../places.js';
import * as P from '../props.js';
import { A, folk, joha, who } from '../cast.js';
import { band, catmull, frame, patch, px, tuft, CW, CH } from '../print-tools.js';
import { ground, H0 } from '../painter.js';
import { DARK, DARK_GRASS, litTown, nightSky } from '../vistas.js';

const lantern = { lamp: { make: () => P.handLamp(), arm: 'L', y: 1.08, s: 0.9 } };

export default {
  set: [
    A(() => P.crescent({ r: 0.85, stick: 5.2 }), -1.6, -2.75, { life: 'rock' }),
    A(() => K.star({ seed: 400, stick: 4.7 }), -3.2, -2.9, { sway: 0.5 }),
    A(() => K.star({ seed: 401, stick: 5.1 }), 1.0, -2.95, { sway: 0.5 }),
    A(() => K.star({ seed: 402, stick: 4.5 }), 4.6, -2.8, { sway: 0.5 }),
    A(() => L.minaret({ seed: 403, h: 6.6, wall: '#d9d0bd', trim: K.INK.indigo }), 2.9, -2.8),
    A(() => K.house({ seed: 404, w: 4.6, d: 2.8, h: 3.8, wall: '#e4d9c0', door: K.INK.teal, trim: K.INK.indigo, lit: false }), -3.5, -1.5, { yaw: 0.08 }),
    A(() => K.house({ seed: 405, w: 3.2, d: 2.2, h: 4.3, wall: '#dccfb4', door: K.INK.terracotta, trim: K.INK.turquoise }), -1.15, -2.15),
    A(() => K.house({ seed: 406, w: 3.4, d: 2.2, h: 4.0, wall: '#e8dcc4', door: K.INK.saffron, trim: K.INK.teal }), 1.35, -2.1),
    A(() => K.house({ seed: 407, w: 4.0, d: 2.4, h: 3.2, wall: '#dfd2b8', door: K.INK.plum, trim: K.INK.terracotta }), 4.15, -1.75, { yaw: -0.1 }),
    A(() => P.streetLamp({ h: 5.4 }), 2.5, -0.25, { lamp: { y: 4.4, power: 15, front: 0.3 } }),
    A(() => joha(), 2.1, 0.95, { id: 'joha', hero: true }),
    A(() => who('friend'), 5.0, 0.5, { id: 'man', speaker: 'Passer-by' }),
    A(() => folk(1, { props: lantern }), 1.35, -1.55, { id: 'a' }),
    A(() => folk(3), 4.0, -1.1, { id: 'b' }),
    A(() => folk(4, { height: 2.6 }), -1.0, -1.5, { id: 'c' }),
    A(() => P.bigKey({ s: 0.95 }), -2.45, 0.8, { id: 'key' }),
    A(() => K.walkingDonkey({ seed: 416 }), -3.75, 0.55, { id: 'donkey' }),      // it has known where the key is since line one
    A(() => K.cypress({ seed: 408, height: 4.6 }), -5.2, -1.1, { sway: 1 }),
    A(() => K.pot({ seed: 409, size: 0.9, col: K.INK.terracotta }), -4.7, 0.1),
    A(() => K.bush({ seed: 410, w: 1.8, col: '#4f6b3a', flower: K.INK.cream }), -4.8, 1.9),
    A(() => K.bush({ seed: 411, w: 1.5, col: '#4f6b3a', flower: K.INK.saffron }), 5.0, 2.2),
    A(() => P.basket({ of: 'lemons', s: 0.8 }), 4.95, -0.5),
    A(() => K.rock({ seed: 412, w: 1.1 }), -1.5, 2.4),
    A(() => K.pot({ seed: 413, size: 0.7, col: K.INK.turquoise }), 0.65, -1.1),
    A(() => K.olive({ seed: 414, height: 3.2 }), -5.0, 0.6, { sway: 1 }),
    A(() => K.rock({ seed: 415, w: 1.3 }), 3.6, 2.4),
  ],
  // Everyone searches inside the circle of light; the key lies at Joha's dark door the whole time.
  act: {
    open: { key: { fold: 0 }, donkey: { nod: -4 }, a: { up: 0 }, b: { up: 0 }, c: { up: 0 }, joha: { nod: -12 } },
    lines: [
      { joha: [{ act: 'search', for: 4 }, { x: 1.6, z: 1.1, dur: 1.4 }] },
      { man: { x: 3.5, z: 0.95, dur: 1.2, R: 40 } },
      { joha: { nod: 0, x: 2.0, z: 1.05, L: 62, R: 62, dur: 0.5, act: 'talk' }, man: { R: 14 } },
      { joha: { x: 1.7, z: 1.35, nod: -12, L: 14, R: 14, act: 'search', for: 5 }, man: [{ x: 3.15, z: 1.3, nod: -12, act: 'search', for: 5 }],
        a: [{ wait: 0.4, up: 1, dur: 0.4 }, { x: 1.2, z: 0.35, has: 'lamp', L: 55, dur: 1.1, act: 'search', for: 4 }], b: [{ wait: 0.8, up: 1, dur: 0.4 }, { x: 4.05, z: 0.45, dur: 1.1, nod: -12, act: 'search', for: 4 }],
        c: [{ wait: 1.1, up: 1, dur: 0.4 }, { x: 0.55, z: 1.55, dur: 1.6, nod: -10, act: 'search', for: 3 }] },
      { man: { x: 2.95, z: 1.1, nod: 0, R: 80, act: 'talk' }, joha: { nod: 0 }, a: { nod: 0 }, b: { nod: 0 }, c: { nod: 0 } },
      { joha: { L: 104, act: 'talk' }, man: { R: 14 }, key: [{ wait: 0.7, hop: 0.16, dur: 0.4 }, { hop: 0.08, dur: 0.3 }], c: { wait: 0.6, yaw: -25 }, a: { wait: 0.6, yaw: -20 } },
      { man: { L: 78, R: 78, act: 'scold', for: 3 }, joha: { L: 14 }, b: { L: 60, R: 60 }, c: { yaw: 0 }, a: { yaw: 0 } },
      { joha: { R: 142, L: 20, hop: 0.12, act: 'talk' }, man: { wait: 0.9, L: 14, R: 150, nod: -12 }, b: { wait: 1, L: 14, R: 14, act: 'laugh', for: 3 }, c: { wait: 1.2, act: 'laugh', for: 3 }, a: { wait: 1.1, act: 'laugh', for: 2.6 }, donkey: { wait: 1.2, nod: 34, dur: 0.6 }, key: { wait: 1.9, hop: 0.2, dur: 0.45 } },
    ],
  },
  page(g, r) {
    const base = '#b9b49f';
    g.fillStyle = base; g.fillRect(0, 0, CW, CH);
    for (let y = 30; y < CH - 20; y += 44) for (let x = 30 + (Math.floor(y / 44) % 2) * 26; x < CW - 30; x += 54) { g.fillStyle = ['#aca68f', '#c6c1ad', '#b3ad97'][Math.floor(r() * 3)]; g.beginPath(); g.roundRect(x, y, 48 + r() * 5, 38, 11); g.fill(); }
    band(g, catmull([[-5.8, 0.6], [-3, 0.9], [0, 1.1], [3, 0.9], [5.8, 1.2]], 10), 1.5, '#a29b83', r, '#cbc4ad');
    const [lx, ly] = px(2.45, 0.6);      // the ring of lamplight, printed
    patch(g, lx, ly, 400, 270, '#d8c793', r, { fringe: false }); patch(g, lx, ly, 300, 200, '#ecdba0', r, { fringe: false });
    for (let i = 0; i < 40; i++) { g.strokeStyle = 'rgba(110,90,50,.28)'; g.lineWidth = 2; g.beginPath(); g.roundRect(lx - 280 + r() * 520, ly - 150 + r() * 270, 46, 34, 10); g.stroke(); }
    for (let i = 0; i < 30; i++) tuft(g, r() * CW, r() * CH, 12, '#6f7a4c', r);
    frame(g, base);
  },
  sky: {
    paper: '#1c2c42', ground: '#2f4a66', shadow: '#050c18', night: true,
    paint(k) {
      nightSky(k, 'rgba(22,44,74,0.92)', 'rgba(70,104,134,0.75)', [420, 150, 320, '#9fc0d8', 0.28], [0, 0, 0]);
      k.cloud(980, 210, 340, { light: '#7f9ab4', shade: '#1c3350', a: 0.6 }); k.cloud(160, 260, 240, { light: '#7f9ab4', shade: '#1c3350', a: 0.5 });
      litTown(k, H0 + 2, { n: 22, h: 96, wall: '#27415e', side: '#1b3049', dome: '#213a56', light: 0.5, hi: '#4d7392' });
      k.minaret(300, H0 + 6, 250, '#2c4866', '#1d344f'); k.minaret(1290, H0 + 6, 210, '#2c4866', '#1d344f');
      ground(k, H0 + 8, 'rgba(42,68,96,0.9)', 'rgba(32,52,78,0.6)');
      litTown(k, H0 + 60, { n: 13, h: 120, wall: '#1f3650', side: '#162a40', dome: '#1a3049', light: 0.7, hi: '#41668a' });
      k.cypress(90, 712, 300, DARK); k.cypress(1510, 712, 320, DARK); k.cypress(1430, 714, 220, DARK); k.grass(200, 714, 24, DARK_GRASS); k.grass(1330, 714, 22, DARK_GRASS);
    },
  },
};
