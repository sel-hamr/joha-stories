// The printed page under a tale: its own drawing (tales/<id>.js), then the stock's fibre and the two captions.
import * as THREE from 'three';
import { paperSheet, rng } from '../paper/paperkit-2d.js';
import { CW, CH, label } from './print-tools.js';
import { TALES } from './tales/index.js';


/** The printed spread. tex.userData.relabel(region, plate) reprints its two captions, for a change of language. */
export function spreadTexture(id, chapterIndex, renderer, seed = 1) {
  const c = document.createElement('canvas'); c.width = CW; c.height = CH;
  const g = c.getContext('2d');
  const r = rng(seed * 101 + 7);
  TALES[id].page(g, r);
  // the page stock: fibre and tooth over everything
  const sheet = paperSheet({ size: 512, color: '#ffffff', seed: seed + 3, mottle: 0.05 });
  g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.55;
  g.fillStyle = g.createPattern(sheet, 'repeat'); g.fillRect(0, 0, CW, CH); g.restore();
  const stripY = CH - 84, blank = g.getImageData(0, stripY, CW, 48);   // the caption strip before printing
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  tex.userData.relabel = (region, plate) => {
    g.putImageData(blank, 0, stripY);
    label(g, region, 60, CH - 52, 'left');
    label(g, `${plate} ${String(chapterIndex + 1).padStart(2, '0')}`, CW - 60, CH - 52, 'right');
    tex.needsUpdate = true;
  };
  return tex;
}
