// Every tale of the book, by the id it has in story.ts. One file holds all of one tale's paper:
//   set    what stands on the page (the format is in ../sets.js)
//   act    what the cast does on each line (../acts.js)
//   page   the print on the ground, page(g, r), drawn with ../print-tools.js
//   sky    the watercolour behind the book, { paper, ground, shadow, night?, paint(k) }, drawn with ../painter.js
// To add a tale: write its file, list it here, and give it its words in story.ts, story.fr.ts and story.ar.ts.
import donkey from './donkey.js';
import key from './key.js';
import pot from './pot.js';
import coat from './coat.js';
import king from './king.js';
import shadow from './shadow.js';
import fish from './fish.js';
import judge from './judge.js';
import thief from './thief.js';
import moonlight from './moonlight.js';
import moon from './moon.js';
import neighbour from './neighbour.js';
import eggs from './eggs.js';
import sleeper from './sleeper.js';
import price from './price.js';
import questions from './questions.js';
import candle from './candle.js';
import dinner from './dinner.js';
import door from './door.js';
import wise from './wise.js';
import nail from './nail.js';

export const TALES = {
  donkey, key, pot, coat, king, shadow, fish, judge, thief, moonlight, moon,
  neighbour, eggs, sleeper, price, questions, candle, dinner, door, wise, nail,
};
