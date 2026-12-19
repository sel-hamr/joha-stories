// The people who walk from one tale into the next, and the shorthand the tales use to stand a piece on the page.
import * as K from './pieces.js';

/** One hinged piece at (x, z) on the spread; the options are described in sets.js. */
export const A = (make, x, z, o = {}) => ({ make, x, z, yaw: 0, scale: 1, sway: 0, ...o });

const { INK } = K, brown = '#4a3526', grey = '#8f867a';
export const SILK = { robe: INK.plum, robe2: '#5a2c3a', sash: INK.saffron, band: INK.saffron };

/** The company: whoever keeps a look from tale to tale. */
export const LOOKS = {
  joha: K.JOHA,
  young: { ...K.JOHA, robe: INK.turquoise, robe2: INK.teal, beard: null, band: INK.terracotta, sash: INK.saffron },
  wife: { robe: '#b4563c', robe2: '#8a3a28', sash: INK.saffron, head: INK.cream, band: INK.teal, skin: INK.skin, kind: 'scarf' },
  mother: { robe: INK.plum, robe2: '#5a2c3a', sash: INK.turquoise, head: INK.turquoise, band: INK.plum, skin: INK.skin, kind: 'scarf', wide: 1.1 },
  king: { robe: '#93405a', robe2: INK.saffron, sash: INK.saffron, head: INK.saffron, band: INK.terracotta, band2: brown, skin: INK.skin, beard: brown, kind: 'crown', wide: 1.2 },
  vizier: { robe: INK.teal, robe2: '#1f5a60', sash: INK.copperLight, head: INK.saffron, band: INK.plum, skin: INK.skin, beard: grey, moustache: grey, kind: 'cone', wide: 0.9 },
  guard: { robe: INK.indigo, robe2: INK.deepIndigo, sash: INK.terracotta, head: INK.terracotta, band: INK.ink, skin: INK.skinDark, moustache: INK.ink, kind: 'fez' },
  judge: { robe: '#4b4a55', robe2: '#34333d', sash: INK.saffron, head: INK.wash, band: INK.moss, skin: INK.skin, beard: '#cfc6b6', kind: 'turban', wide: 1.1 },
  cook: { robe: '#eadcbd', robe2: '#cdb88c', sash: INK.terracotta, head: INK.cream, band: INK.terracotta, skin: INK.skin, moustache: brown, kind: 'cap', wide: 1.25 },
  thief: { robe: '#4f5064', robe2: '#383949', sash: INK.rust, head: '#383949', band: '#26273a', skin: INK.skin, kind: 'mask' },
  fisher: { robe: INK.turquoise, robe2: INK.teal, sash: INK.cream, head: INK.saffron, band: INK.terracotta, skin: INK.skinDark, moustache: brown, kind: 'straw', wide: 1.15 },
  innkeeper: { robe: INK.moss, robe2: '#2c4527', sash: INK.saffron, head: INK.rust, band: INK.ink, skin: INK.skin, moustache: brown, kind: 'fez', wide: 1.3 },
  crier: { robe: INK.saffron, robe2: '#c08a2c', sash: INK.plum, head: INK.terracotta, band: INK.cream, skin: INK.skinDark, moustache: INK.ink, kind: 'cap' },
  friend: { robe: '#6b7f9c', robe2: INK.indigo, sash: INK.cream, head: INK.cream, band: INK.indigo, skin: INK.skin, beard: brown, kind: 'turban' },
  hooded: { robe: '#a98a5a', robe2: '#866a40', sash: INK.teal, head: '#98794c', band: INK.teal, skin: INK.skin, beard: brown, kind: 'hood' },
  poor: { robe: '#a79a84', robe2: '#877a66', sash: '#6f6552', head: INK.cream, band: grey, band2: brown, skin: INK.skinDark, beard: grey, kind: 'bare', wide: 0.9 },
  servant: { robe: INK.olive, robe2: '#5c6a30', sash: INK.cream, head: INK.teal, band: INK.saffron, skin: INK.skin, kind: 'cap' },
  nomad: { robe: INK.indigo, robe2: INK.deepIndigo, sash: INK.copper, head: '#4f6f9c', band: INK.deepIndigo, skin: INK.skinDark, beard: INK.ink, kind: 'turban' },
  astronomer: { robe: INK.indigo, robe2: INK.deepIndigo, sash: INK.saffron, head: INK.cream, band: INK.deepIndigo, skin: INK.skin, beard: grey, kind: 'cone' },
  geometer: { robe: INK.teal, robe2: '#1f5a60', sash: INK.cream, head: INK.saffron, band: INK.terracotta, skin: INK.skinDark, beard: INK.ink, kind: 'cone', wide: 1.1 },
  philosopher: { robe: INK.plum, robe2: '#5a2c3a', sash: INK.saffron, head: INK.wash, band: INK.plum, skin: INK.skin, beard: '#b5552f', kind: 'cone', wide: 1.05 },
  wise: { robe: '#e8dcc0', robe2: '#c9b88e', sash: INK.teal, head: INK.teal, band: INK.saffron, skin: INK.skin, beard: '#dcd4c6', kind: 'cone' },
};
const SEED = Object.fromEntries(Object.keys(LOOKS).map((n, i) => [n, 200 + i * 7]));
/** One of the company, by name. look: changes to the usual clothes. */
export const who = (name, { look = {}, ...o } = {}) => K.puppet({ look: { ...LOOKS[name], ...look }, seed: SEED[name], ...o });

export const joha = (look = {}, o = {}) => K.puppet({ look: { ...K.JOHA, ...look }, seed: 2, ...o });
/** One of the five townspeople who stand in every crowd. */
export const folk = (i, o = {}) => K.puppet({ look: K.CROWD[i], seed: 30 + i * 11, ...o });
