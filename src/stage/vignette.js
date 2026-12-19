// The picture in the cover's window: a portrait of Joha, made of the same paper cards as the Joha inside the book,
// photographed once and aged like an old plate.
import * as THREE from 'three';
import { paperLights, printScale, setPrintScale } from '../paper/paperkit-3d.js';
import * as K from './pieces.js';

/** @returns {HTMLCanvasElement} w x h px. Borrows the renderer (and its size) for one frame. */
export function coverPicture(renderer, w, h) {
  const scene = new THREE.Scene();
  paperLights(scene, { key: '#ffe4c0', keyIntensity: 2.3, keyDir: [-0.6, 0.8, 0.9], fill: '#e8dcc8', fillIntensity: 0.7, sky: '#fff2dc', ground: '#c8b797', skyIntensity: 1.7, shadowExtent: 4, distance: 20 });
  const was = printScale();
  setPrintScale(3.4);   // seen far closer than on the page, so printed finer
  const joha = K.person({ look: { ...K.JOHA, hat: 0.19 }, seed: 2 });
  setPrintScale(was);
  joha.userData.head.rotation.set(0, 0.16, -0.03);
  scene.add(joha);

  const tall = 2.45, away = 14;                       // what the window shows: from the chest to above the turban
  const cam = new THREE.PerspectiveCamera(2 * Math.atan(tall / 2 / away) * 180 / Math.PI, w / h, 0.1, 100);
  cam.position.set(0, 2.78, away); cam.lookAt(0, 2.78, 0);
  renderer.setPixelRatio(1); renderer.setSize(w, h, false);
  renderer.render(scene, cam);

  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#b9c6c2'); sky.addColorStop(0.5, '#ecd9b0'); sky.addColorStop(0.8, '#e9bd82');
  g.fillStyle = sky; g.fillRect(0, 0, w, h);
  // the low sun behind his turban, and two lines of dunes
  g.fillStyle = 'rgba(250,226,170,.5)'; g.beginPath(); g.arc(w / 2, h * 0.47, w * 0.47, 0, 7); g.fill();
  g.fillStyle = '#f6dda4'; g.beginPath(); g.arc(w / 2, h * 0.47, w * 0.41, 0, 7); g.fill();
  for (const [y, col, q] of [[0.76, '#d3a873', 1], [0.84, '#bd8b58', -1]]) { g.fillStyle = col; g.beginPath(); g.moveTo(0, h * (y + 0.02 * q)); g.bezierCurveTo(w * 0.3, h * (y - 0.05 * q), w * 0.6, h * (y + 0.06 * q), w, h * (y - 0.02 * q)); g.lineTo(w, h); g.lineTo(0, h); g.fill(); }
  g.drawImage(renderer.domElement, 0, 0);
  // an old colour plate: the inks have faded toward brown
  g.globalCompositeOperation = 'saturation'; g.globalAlpha = 0.3; g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.5; g.fillStyle = '#ecd0a0'; g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
  const v = g.createRadialGradient(w / 2, h * 0.48, h * 0.24, w / 2, h * 0.48, h * 0.66);
  v.addColorStop(0, 'rgba(90,50,24,0)'); v.addColorStop(1, 'rgba(90,50,24,.5)');
  g.fillStyle = v; g.fillRect(0, 0, w, h);
  return c;
}
