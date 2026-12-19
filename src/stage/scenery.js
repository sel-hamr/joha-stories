// The painted sheet behind one tale's book: the tale's own watercolour (tales/<id>.js) on cold-press paper.
import { SW, SH, gauss, painter, rand, rect } from './painter.js';
import { TALES } from './tales/index.js';

export { GROUND_SIZE } from './painter.js';

// ---- paper ------------------------------------------------------------------------------------------------------

let grainTile = null;
function grain() {
  if (grainTile) return grainTile;
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'), img = g.createImageData(256, 256), r = rand(77);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 128 + gauss(r) * 38; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return (grainTile = c);
}
/** Cold-press paper: a flat sheet, a few soft clouds of darker sizing, then a fine tooth over everything. */
function paperBase(g, w, h, color, r) {
  g.fillStyle = color; g.fillRect(0, 0, w, h);
  g.save();
  for (let i = 0; i < 0; i++) {
    const x = r() * w, y = r() * h, s = 120 + r() * 260, dark = r() < 0.5;
    const gr = g.createRadialGradient(x, y, 0, x, y, s);
    gr.addColorStop(0, dark ? 'rgba(120,90,50,0.035)' : 'rgba(255,255,255,0.05)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(x - s, y - s, s * 2, s * 2);
  }
  g.restore();
}
function tooth(g, w, h, amount = 0.09) {
  g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = amount;
  g.fillStyle = g.createPattern(grain(), 'repeat'); g.fillRect(0, 0, w, h);
  g.restore();
}

export const sceneryTone = (id) => (TALES[id] ?? TALES.donkey).sky;

/** The painted sheet behind one tale's book: a canvas of SW x SH. */
export function paintBackdrop(id, seed = 1) {
  const s = sceneryTone(id), r = rand(seed * 131 + 7);
  const sheet = document.createElement('canvas'); sheet.width = SW; sheet.height = SH;
  const g = sheet.getContext('2d');
  paperBase(g, SW, SH, s.paper, r);

  // the painting is made on its own layer, then cut by a soft, ragged vignette so it fades out into bare paper
  const layer = document.createElement('canvas'); layer.width = SW; layer.height = SH;
  const pk = painter(layer.getContext('2d'), seed * 977 + 3); pk.night = !!s.night;
  s.paint(pk);
  const mask = document.createElement('canvas'); mask.width = SW; mask.height = SH;
  const m = painter(mask.getContext('2d'), seed * 53 + 11);
  for (let i = 0; i < 4; i++) {
    const ix = 8 + i * 16, iy = 14 + i * 34;   // a narrow fade at the sides keeps the trees there whole
    m.wash(rect(ix, iy * 0.75, SW - ix, SH - iy * 0.9, 0.12), '#000', { alpha: 0.07, layers: 9, rim: 0 });
  }
  const lg = layer.getContext('2d');
  lg.globalCompositeOperation = 'destination-in'; lg.drawImage(mask, 0, 0);
  g.drawImage(layer, 0, 0);
  tooth(g, SW, SH, s.night ? 0.05 : 0.07);
  return sheet;
}
