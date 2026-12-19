// The table under the closed book, drawn as the home page's posters are (src/home/art/scenes.tsx): flat shapes in the
// same few colours, shade made of ink dots. On it an open book and nothing else.
// What stirs (the book's ribbon) is drawn apart, with whatever lies over it.
// Units: ten to a hundredth of the closed book's height, so the book is 700 x 1000 in the middle of the picture.
import { C, khatam } from '../home/art/cast';

const TAU = Math.PI * 2;
export const WIDE = [2116, 1190], TALL = [840, 1820];

/** @typedef {{ canvas: HTMLCanvasElement, box: number[], pivot: number[], s: number, move?: (t: number) => number[] }} Part
 * a piece laid over the picture: its box and pivot in the picture's units, y down; move gives [x, y, degrees, scale] with x, y
 * in the drawing's own units, s of the picture's to one */
/** @param {number} cssScale CSS pixels to a unit @param {number} dpr @param {{ tall: boolean, night: boolean }} o @returns {{ canvas: HTMLCanvasElement, parts: Part[] }} */
export function drawTable(cssScale, dpr, { tall, night }) {
  const [W, H] = tall ? TALL : WIDE, k = Math.min(cssScale * dpr, 3200 / Math.max(W, H)), dot = Math.max(1.05 / cssScale, 1 / k);
  const canvas = document.createElement('canvas'); canvas.width = Math.round(W * k); canvas.height = Math.round(H * k);
  let g = canvas.getContext('2d'); g.scale(k, k); g.lineJoin = 'round';
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // ---- the poster's few tools ------------------------------------------------------------------------------------
  const P = (d) => (typeof d === 'string' ? new Path2D(d) : d);
  const fill = (d, c, o = 1) => { g.globalAlpha = o; g.fillStyle = c; g.fill(P(d)); g.globalAlpha = 1; };
  const line = (d, c, w, { o = 1, dash, cap = 'butt' } = {}) => { g.globalAlpha = o; g.strokeStyle = c; g.lineWidth = w; g.lineCap = cap; g.setLineDash(dash ?? []); g.stroke(P(d)); g.setLineDash([]); g.globalAlpha = 1; };
  const circle = (x, y, r, ry = r) => { const p = new Path2D(); p.ellipse(x, y, r, ry, 0, 0, TAU); return p; };
  const at = (x, y, draw, s = 1, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot * Math.PI / 180); g.scale(s, Math.abs(s)); draw(); g.restore(); };
  const star = (x, y, r, c) => at(x, y, () => fill(khatam(r), c));
  const within = (d, draw) => { g.save(); g.clip(P(d)); draw(); g.restore(); };
  /** Ink dots in a box, gathering toward its bottom edge; `from` is how dense they already are at the top. */
  const dots = (x, y, w, h, { rot = 0, o = 0.75, from = 0, to = 0.62, pow = 1.7 } = {}) => {
    const m = g.getTransform(), size = dot * k / Math.hypot(m.a, m.b), nw = Math.max(1, Math.ceil(w / size)), nh = Math.max(1, Math.ceil(h / size));
    const c = document.createElement('canvas'); c.width = nw; c.height = nh;
    const q = c.getContext('2d'), im = q.createImageData(nw, nh), px = new Uint32Array(im.data.buffer), ink = 0xff13181f;
    for (let j = 0, i = 0; j < nh; j++) { const t = from + (to - from) * (j / nh) ** pow; for (let e = 0; e < nw; e++, i++) if (rnd() < t) px[i] = ink; }
    q.putImageData(im, 0, 0);
    g.save(); g.globalAlpha = o; g.translate(x + w / 2, y + h / 2); g.rotate(rot * Math.PI / 180); g.drawImage(c, -w / 2, -h / 2, nw * size, nh * size); g.restore();
  };
  const shade = (d, ...box) => within(d, () => dots(...box));
  /** a flat shadow, up and to the right as the book's own falls, whatever way the thing is turned */
  const cast = (shape, lift = 20) => { const m = g.getTransform(); g.save(); g.setTransform(m.a, m.b, m.c, m.d, m.e + lift * k, m.f - lift * 0.75 * k); fill(shape, C.ink, night ? 0.5 : 0.26); g.restore(); };

  /** @type {Part[]} */ const parts = [];
  /** Draws onto a sheet of its own, as big as `box`, instead of onto the picture. */
  const part = ([x, y, w, h], draw, { pivot = [x + w / 2, y + h / 2], ...how } = {}) => {
    const m = g.getTransform(), c = [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([a, b]) => m.transformPoint({ x: a, y: b })), p = m.transformPoint({ x: pivot[0], y: pivot[1] });
    const x0 = Math.floor(Math.min(...c.map((q) => q.x))), y0 = Math.floor(Math.min(...c.map((q) => q.y))), sheet = document.createElement('canvas'), under = g;
    sheet.width = Math.ceil(Math.max(...c.map((q) => q.x))) - x0; sheet.height = Math.ceil(Math.max(...c.map((q) => q.y))) - y0;
    g = sheet.getContext('2d'); g.lineJoin = 'round'; g.setTransform(m.a, m.b, m.c, m.d, m.e - x0, m.f - y0); draw(); g = under;
    parts.push({ canvas: sheet, box: [x0 / k, y0 / k, sheet.width / k, sheet.height / k], pivot: [p.x / k, p.y / k], s: Math.hypot(m.a, m.b) / k, ...how });
  };

  // ---- wood and cloth --------------------------------------------------------------------------------------------
  function planks() {
    const tones = night ? ['#4b3836', '#42313a', '#533e38', '#463437'] : [C.gold, '#dd9f48', '#eab866', '#e0a650'], n = tall ? 8 : 5, h = H / n;
    const joints = tall ? [0.58, 0.42, 0.5, 0.5, 0.5, 0.5, 0.55, 0.47] : [0.26, 0.49, 0.97, 0.03, 0.6];   // where bare wood shows, clear of the things
    for (let i = 0; i < n; i++) {
      const y = i * h, board = `M0 ${y}H${W}V${y + h}H0Z`; fill(board, tones[(i * 3) % 4]);
      within(board, () => {
        const knots = Array.from({ length: tall ? 1 : 2 }, (_, q) => [W * ((q + 0.15 + rnd() * 0.7) / (tall ? 1 : 2)), y + h * (0.3 + rnd() * 0.4), 11 + rnd() * 9]);
        for (let q = 0; q < 8; q++) {   // the grain runs along the board and opens round each knot
          const y0 = y + h * (q + 0.5 + (rnd() - 0.5) * 0.5) / 8, a = rnd() * 9; let d = '';
          for (let x = -10; x <= W + 10; x += 14) { let v = y0 + 4 * Math.sin(x * 0.006 + a) + 2 * Math.sin(x * 0.017 + a * 2); for (const [kx, ky, r] of knots) { const u = (x - kx) / (r * 4.2), e = v - ky; v += (e < 0 ? -1 : 1) * r * 1.7 * Math.exp(-u * u) * Math.exp(-Math.abs(e) / (r * 2.6)); } d += `${d ? 'L' : 'M'}${x} ${v.toFixed(1)}`; }
          line(d, C.ink, 1.8, { o: night ? 0.55 : 0.34 });
        }
        for (const [x, ky, r] of knots) { fill(circle(x, ky, r * 1.5, r), night ? '#241b20' : '#b06a2c', night ? 1 : 0.8); line(circle(x, ky, r * 0.85, r * 0.5), C.ink, 1.8, { o: 0.5 }); line(circle(x, ky, r * 2.2, r * 1.45), C.ink, 1.8, { o: 0.4 }); }
        dots(0, y, W, h, { o: 0.42, from: 0.02, to: 0.3, pow: 2.6 });
        const joint = W * joints[i];
        line(`M${joint} ${y}v${h}`, C.ink, 4); for (const s of [-1, 1]) for (const v of [0.2, 0.8]) fill(circle(joint + s * 20, y + h * v, 4.5), C.ink);
      });
      line(`M0 ${y}H${W}`, C.ink, 5);
    }
  }

  function runner() {
    const x0 = 628, x1 = W - 628, y0 = 338, y1 = H - 338, b = 62, L = tall ? W : H;
    const cloth = tall ? `M0 ${y0}H${W}V${y1}H0Z` : `M${x0} 0H${x1}V${H}H${x0}Z`;
    cast(cloth, 12); fill(cloth, night ? '#34382f' : C.olive); within(cloth, () => dots(0, 0, W, H, { o: 0.5, from: 0.16, to: 0.3 }));
    // the two woven edges, as on the feast's tablecloth
    for (const [a, flip] of tall ? [[y0, 1], [y1, -1]] : [[x0, 1], [x1, -1]]) {
      g.save(); if (tall) g.transform(0, flip, 1, 0, 0, a); else g.transform(flip, 0, 0, 1, a, 0);
      const band = `M0 0H${b}V${L}H0Z`; fill(band, night ? '#5a2216' : C.wine);
      for (let i = 0, y = 4; y < L; y += 46, i++) fill(`M${b / 2} ${y}l17 20l-17 20l-17 -20z`, i % 2 ? C.gold : C.cream, 0.92);
      within(band, () => dots(0, 0, b, L, { o: 0.45, from: 0.12, to: 0.2 }));
      line(`M4 0V${L}M${b} 0V${L}`, C.gold, 4); line(`M${b + 9} 0V${L}`, C.gold, 1.6);
      g.restore();
    }
  }

  // ---- what is on it: a book -------------------------------------------------------------------------------------
  /** Someone's book, left open. Middle at (0, 0). */
  function book() {
    const cover = new Path2D(); cover.roundRect(-252, -172, 504, 350, 16); cast(cover, 18); fill(cover, night ? '#4d522e' : C.olive); shade(cover, -252, -172, 504, 350, { o: 0.6, to: 0.4 });
    for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) fill(`M${x * 248} ${3 + y * 171}h${-x * 46}l${x * 46} ${-y * 46}z`, C.gold);
    const leaf = 'M0 -146C36 -170 170 -164 232 -152V152C170 140 36 136 0 160Z';
    for (const s of [-1, 1]) at(0, 0, () => {
      for (const n of [2, 1]) at(n * 4, n * 4, () => { fill(leaf, C.sand); line(leaf, C.ink, 1.6, { o: 0.6 }); });
      fill(leaf, C.paper); line(leaf, C.ink, 1.6, { o: 0.6 }); shade(leaf, -150, -90, 320, 160, { rot: 90, o: 0.5, to: 0.5, pow: 3 });   // darker into the fold
    }, s);
    // left: a page of writing, its first letter a star
    const row = (x0, x1, y) => line(`M${x0} ${y}Q${(x0 + x1) / 2} ${y - 7} ${x1} ${y - 3}`, C.ink, 4, { o: 0.62, cap: 'round' });
    star(-190, -104, 24, C.rust); star(-190, -104, 9, C.gold);
    for (let i = 0; i < 8; i++) row(i < 2 ? -152 : -208, [-40, -34, -46, -34, -60, -38, -34, -116][i], -110 + i * 31);
    // right: a picture over a few lines
    const pic = 'M34 -126Q120 -144 206 -130V26Q120 12 34 30Z';
    fill(pic, C.gold); within(pic, () => { fill(circle(128, -44, 44), C.rust); fill('M20 -14C70 -44 112 -8 150 -22S200 -34 216 -26V40H20Z', C.bark); dots(30, -140, 180, 170, { o: 0.5, from: 0.04, to: 0.4 }); }); line(pic, C.ink, 2.6);
    for (let i = 0; i < 3; i++) row(36, [202, 196, 132][i], 62 + i * 30);
    line('M0 -146V160', C.ink, 2.6, { o: 0.7 });
    part([-34, 140, 84, 110], () => fill('M-7 152H9C12 180 4 200 12 232L2 222L-10 234C-14 204 -4 182 -7 152Z', C.rust), { pivot: [0, 152], move: (t) => [0, 0, 4 * Math.sin(t * 1.5), 1] });
  }

  // ---- laying the table --------------------------------------------------------------------------------------------
  planks(); runner();
  if (tall) { at(566, 1654, book, 0.78, 6); }
  else { at(1802, 820, book, 1, 8); }
  return { canvas, parts };
}
