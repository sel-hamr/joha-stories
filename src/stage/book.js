// The book on the table: two leaves that meet at a stitched gutter, a page block and cloth boards under them,
// a ribbon bookmark, and one turning leaf that bends as it travels from the right page to the left.
// Closed, its left half lies folded over the right one; everything in it swings about the same axis (the gutter, at
// x = 0, y = Y): first the board, then the pages in a fan, the printed left page last.
// Units: world units, the page is W wide and D deep, y up, the spine along z at x = 0, the reader at +z.
import * as THREE from 'three';
import { paperMaterial } from '../paper/paperkit-3d.js';
import { coverMaterial, endpaperTexture, plainMaterial, spineMaterial } from './binding.js';

export const W = 5.9;
export const D = 6.88;
export const Y = 0.036;
const PI = Math.PI;

export const clamp01 = (x) => Math.max(0, Math.min(1, x));
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };

/** The shallow arch a resting page makes as it rises out of the gutter. r = distance from the spine. */
export function arch(r) {
  return 0.17 * (1 - Math.exp(-r * 2.9)) * (1 - 0.73 * (r / W) ** 1.5);
}

/**
 * Where a point of a page sits when its leaf is turned by p (0 = lying right, 1 = lying left).
 * The leaf leaves the spine at angle `a` and curls along a circular arc whose curvature peaks mid-turn; the far
 * corner lags a little behind the near one, so the sheet twists as a real page does. Returns x (signed, right +),
 * y, and the surface angle phi at that point. k flattens the arch of the page (0 = pressed flat in a closed book).
 */
export function leafPoint(r, z, p, k = 1) {
  const s = Math.sin(PI * p);
  const kappa = 0.6 * s;                        // total bend of the leaf, radians across its width
  const a = PI * p + s * (-0.29 + 0.17 * z / D);  // angle at the spine
  const phi = a + kappa * r / W;
  let x, y;
  if (Math.abs(kappa) < 1e-5) { x = r * Math.cos(a); y = r * Math.sin(a); }
  else { x = W * (Math.sin(phi) - Math.sin(a)) / kappa; y = W * (Math.cos(a) - Math.cos(phi)) / kappa; }
  const c = arch(r) * k;
  return { x: x - Math.sin(phi) * Math.cos(phi) * c, y: Y + y + Math.cos(phi) ** 2 * c, phi };
}

/** A page surface: a grid mesh whose vertices follow leafPoint. side -1 = left leaf, +1 = right (and turning). */
export function makeLeaf(side, { back = false, nx = 28, nz = 7 } = {}) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array((nx + 1) * (nz + 1) * 3);
  const uv = [], idx = [];
  for (let j = 0; j <= nz; j++) {
    for (let i = 0; i <= nx; i++) {
      // UVs address a whole spread (u 0..1 = left outer edge .. right outer edge, v 1 = far edge)
      const r = i / nx;
      const u = back || side < 0 ? 0.5 - r * 0.5 : 0.5 + r * 0.5;
      uv.push(u, 1 - j / nz);
      if (i < nx && j < nz) {
        const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1;
        idx.push(...(side < 0 ? [a, b, c, b, d, c] : [a, c, b, b, c, d]));
      }
    }
  }
  const attr = new THREE.BufferAttribute(pos, 3);
  attr.setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('position', attr);
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  const mat = paperMaterial({ color: '#ffffff', side: back ? THREE.BackSide : THREE.FrontSide });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true; mesh.castShadow = true; mesh.frustumCulled = false;
  const lift = 0.022; // a turning leaf floats a hair above the resting ones
  function update(p, turning) {
    let k = 0;
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
      const r = W * i / nx, z = D * (j / nz - 0.5), q = leafPoint(r, z, turning ? p : 0);
      pos[k++] = side * q.x; pos[k++] = q.y + (turning ? lift : 0); pos[k++] = z;
    }
    attr.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere();
  }
  /** The book opening: the left page swings over by p (0 = lying on the right page, 1 = home); k is the arch. */
  function open(p, k) {
    let n = 0;
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
      const z = D * (j / nz - 0.5), q = leafPoint(W * i / nx, z, side < 0 ? p : 0, k);
      pos[n++] = q.x; pos[n++] = q.y; pos[n++] = z;
    }
    attr.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere();
  }
  function setMap(tex) { if (mat.map !== tex) { mat.map = tex; mat.needsUpdate = true; } }
  update(0, false);
  return { mesh, update, open, setMap, lift };
}

const SHEETS = 11;                 // gatherings in each half of the page block
const BLOCK = 0.295;               // depth of the page block under the page surface
const BOARD = 0.298, THICK = 0.11; // where a cover board starts under the page surface, and its thickness
const JOINT = 0.1;                 // the boards stop this far from the spine; the spine's cloth fills the gap
const BW = W + 0.115 - JOINT, BD = D + 0.31;
/** Shut, the book is taller than its open spread (which is wide for the pop-ups): its depth eases from this to 1. */
export const TALL = 1.26;
const EDGES = ['#d3b683', '#e6d0a0', '#b49566', '#ecd8ae'], SIDES = ['#c8ad82', '#e2caa0', '#eedbb4'], BLANK = '#f2deb4';

/**
 * Half of the page block: gatherings that bend and turn like the leaf over them, each folded round the spine into its
 * twin in the other half. side 1 stays on the table; side -1 swings. update(progress of each gathering, arch).
 */
function makeBlock(scene, side) {
  const NA = side < 0 ? 8 : 0, NX = 16, NZ = 3, M = NA + NX + 1;
  const verts = [], idx = [], col = [], c = new THREE.Color();
  // one grid of vertices per face, so the gatherings keep crisp edges: each vertex is [sheet, boundary, i along, z]
  const face = (rows, colour) => {
    const base = verts.length, n = rows[0].length;
    c.set(colour);
    for (const row of rows) for (const v of row) { verts.push(v); col.push(c.r, c.g, c.b); }
    for (let a = 0; a < rows.length - 1; a++) for (let b = 0; b < n - 1; b++) { const q = base + a * n + b; idx.push(q, q + 1, q + n, q + 1, q + n + 1, q + n); }
  };
  const run = (L, e, z) => Array.from({ length: M }, (_, i) => [L, e, i, z]);
  for (let L = 0; L < SHEETS; L++) {
    const zf = D / 2 + 0.016 + 0.008 * Math.sin(L * 3), zs = Array.from({ length: NZ + 1 }, (_, j) => -D / 2 + (zf + D / 2) * j / NZ);
    face(zs.map((z) => run(L, L, z)), BLANK);
    face(zs.map((z) => run(L, L + 1, z)), BLANK);
    for (const z of [zs[0], zf]) face([run(L, L, z), run(L, L + 1, z)], EDGES[L % 4]);
    face([L, L + 1].map((e) => zs.map((z) => [L, e, M - 1, z])), SIDES[L % 3]);
  }
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(verts.length * 3), attr = new THREE.BufferAttribute(pos, 3);
  attr.setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('position', attr); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(idx);
  const mesh = new THREE.Mesh(geo, paperMaterial({ vertexColors: true, side: THREE.DoubleSide }));
  mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; scene.add(mesh);
  function update(turn, k) {
    let n = 0;
    for (const [L, e, i, z] of verts) {
      const p = side < 0 ? turn[L] : 0, depth = 1 - e / SHEETS;
      let x, y;
      if (i < NA) {   // the fold round the spine, from the half on the table up to this one
        const a = PI * p + Math.sin(PI * p) * (-0.29 + 0.17 * z / D), th = PI + (a - PI) * i / NA, d = (BLOCK - 0.012) * depth + 0.012;
        x = -d * Math.sin(th); y = Y + d * Math.cos(th);
      } else {
        const r = (W + 0.012 + 0.008 * Math.sin(L * 2)) * (i - NA) / NX, q = leafPoint(r, z, p, k), d = (BLOCK - 0.012 + arch(r) * k) * depth + 0.012;
        if (side > 0) { x = r; y = q.y - d; } else { x = q.x - Math.sin(q.phi) * d; y = q.y + Math.cos(q.phi) * d; }
      }
      pos[n++] = x; pos[n++] = y; pos[n++] = z;
    }
    attr.needsUpdate = true; geo.computeVertexNormals();
  }
  return { update };
}

/** A cover board: rounded at the fore edge, its outer face and worn edges from `skin`, the endpaper inside, brass on its corners. */
function makeBoard(side, skin, lining, brass) {
  const s = new THREE.Shape(), R = 0.2, e = 0.022;   // e: the bevel softens the edge
  s.moveTo(e, e); s.lineTo(BW - R, e); s.quadraticCurveTo(BW - e, e, BW - e, R); s.lineTo(BW - e, BD - R); s.quadraticCurveTo(BW - e, BD - e, BW - R, BD - e); s.lineTo(e, BD - e); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: THICK - 2 * e, bevelEnabled: true, bevelThickness: e, bevelSize: e, bevelSegments: 2, curveSegments: 6 });
  const p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const a = p.getX(i), b = p.getY(i), c = p.getZ(i) + e;       // along the board, up it, through it (outer face last)
    uv.setXY(i, a / BW, side < 0 ? b / BD : 1 - b / BD);
    p.setXYZ(i, side * (JOINT + a), -BOARD - c, side < 0 ? BD / 2 - b : b - BD / 2);
  }
  geo.computeVertexNormals();
  const board = new THREE.Mesh(geo, skin);
  const inside = new THREE.Mesh(new THREE.PlaneGeometry(BW - 0.06, BD - 0.06), paperMaterial({ map: lining }));
  inside.rotation.x = -PI / 2; inside.position.set(side * (JOINT + BW / 2), -BOARD + 0.002, 0);
  board.castShadow = board.receiveShadow = inside.receiveShadow = true;
  const g = new THREE.Group(); g.add(board, inside); g.position.y = Y;
  // brass caps folded over the two corners of the fore edge, with a scooped inner edge
  for (const end of [-1, 1]) {
    const c = new THREE.Shape(), q = 0.72, o = 0.018;   // q: how far along the edges; o: how far it stands off the cloth
    c.moveTo(o, -q); c.lineTo(o, -R); c.quadraticCurveTo(o, o, -R, o); c.lineTo(-q, o); c.lineTo(-q, -0.14);
    c.quadraticCurveTo(-0.5, -0.12, -0.46, -0.26); c.quadraticCurveTo(-0.26, -0.26, -0.26, -0.46); c.quadraticCurveTo(-0.12, -0.5, -0.14, -q); c.closePath();
    const cap = new THREE.Mesh(new THREE.ExtrudeGeometry(c, { depth: THICK + 0.012, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2, curveSegments: 8 }), brass);
    cap.scale.y = end; cap.rotation.x = PI / 2; cap.position.set(side * (JOINT + BW), -BOARD + 0.002, end * BD / 2);
    if (side < 0) cap.scale.x = -1;
    cap.castShadow = cap.receiveShadow = true; g.add(cap);
  }
  return g;
}

/** The spine: cloth wrapped round the folds from board to board, with low ribs. It rolls flat as the book opens. */
function makeSpine(scene, renderer, title) {
  const bands = [0.17, 0.36, 0.7, 0.86], NA = 18, NZ = 120, M = NA + 1;
  const geo = new THREE.BufferGeometry(), pos = new Float32Array((M * (NZ + 1) + M * 4) * 3), uv = [], idx = [];
  for (let j = 0; j <= NZ; j++) for (let i = 0; i < M; i++) {
    uv.push(i / NA, 1 - j / NZ);
    if (i < NA && j < NZ) { const a = j * M + i; idx.push(a, a + 1, a + M, a + 1, a + M + 1, a + M); }
  }
  for (let e = 0; e < 2; e++) for (let k = 0; k < 2; k++) for (let i = 0; i < M; i++) {   // the two ends, head and tail
    uv.push(i / NA, e ? 0.004 : 0.996);
    if (k === 0 && i < NA) { const a = M * (NZ + 1) + e * 2 * M + i; idx.push(a, a + 1, a + M, a + 1, a + M + 1, a + M); }
  }
  const attr = new THREE.BufferAttribute(pos, 3); attr.setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('position', attr); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
  const mesh = new THREE.Mesh(geo, spineMaterial(renderer, bands, title));
  mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; scene.add(mesh);
  function update(p) {
    const end = PI * p;
    let n = 0;
    const put = (i, R, z, cord) => {
      const u = clamp01((i - 1) / (NA - 2)), th = PI + (end - PI) * u, over = i === 0 ? -JOINT : i === NA ? JOINT : 0;
      R += cord * Math.sin(PI * u) ** 0.5 * (1 - p);
      const c = Math.cos(th), s = Math.sin(th);
      pos[n++] = -R * s + (i === 0 ? JOINT : over * c); pos[n++] = Y + R * c + (i === 0 ? 0 : over * s); pos[n++] = z;
    };
    for (let j = 0; j <= NZ; j++) {
      const v = j / NZ, cord = 0.022 * Math.max(0, ...bands.map((b) => 1 - ((v - b) / 0.016) ** 2)) ** 0.5;
      for (let i = 0; i < M; i++) put(i, BOARD + THICK, BD * (v - 0.5), cord);
    }
    for (const z of [-BD / 2, BD / 2]) for (const R of [BOARD, BOARD + THICK]) for (let i = 0; i < M; i++) put(i, R, z, 0);
    attr.needsUpdate = true; geo.computeVertexNormals();
  }
  return { update };
}

/**
 * Everything under the pages: boards, spine, page block, gutter stitches, ribbon. (The floor is the scenery's.)
 * open(v) poses it from closed (0) to open (1) and returns how far the printed left page has swung and how much the
 * pages arch, for the leaves and the pop-ups that ride on them.
 */
export function buildBook(scene, renderer, { title, imprint, makePicture }) {
  const aspect = BD * TALL / BW, lining = endpaperTexture(renderer, aspect);
  const brass = new THREE.MeshPhongMaterial({ color: '#8f713f', specular: '#d8b878', shininess: 34, side: THREE.DoubleSide });
  const front = makeBoard(-1, coverMaterial(renderer, { title, imprint, aspect, makePicture }), lining, brass), rear = makeBoard(1, plainMaterial(renderer), lining, brass);
  scene.add(front, rear);
  const spine = makeSpine(scene, renderer, title), fixed = makeBlock(scene, 1), swung = makeBlock(scene, -1);

  const box = (x, y, w, h, d, color) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color }));
    m.position.set(x, y, 0); m.castShadow = m.receiveShadow = true; scene.add(m); return m;
  };
  const seam = box(0, Y + 0.029, 0.038, 0.012, D, '#8a6e4c'); seam.castShadow = false;
  const stitchMat = new THREE.MeshLambertMaterial({ color: '#b4472f' });
  for (let z = -D * 0.44; z < D * 0.48; z += 0.44) {
    const st = new THREE.Mesh(new THREE.BoxGeometry(0.069, 0.018, 0.082), stitchMat);
    st.position.set(0, Y + 0.042, z); st.rotation.y = 0.4; scene.add(st);
  }
  const rib = new THREE.Shape();
  rib.moveTo(0, 0); rib.lineTo(0.28, 0); rib.lineTo(0.28, 0.91); rib.lineTo(0.14, 0.75); rib.lineTo(0, 0.91); rib.closePath();
  const ribbon = new THREE.Mesh(new THREE.ShapeGeometry(rib), new THREE.MeshLambertMaterial({ color: '#c1452f', side: THREE.DoubleSide }));
  ribbon.rotation.x = PI / 2; ribbon.rotation.z = -0.1; ribbon.position.set(0.41, -0.225, D * 0.5 - 0.03);
  scene.add(ribbon);

  function open(v) {
    const board = smooth(0, 0.64, v), page = smooth(0.32, 1, v), k = smooth(0.3, 1, page);
    front.rotation.z = -PI * (1 - board);
    spine.update(board);
    swung.update(Array.from({ length: SHEETS }, (_, L) => { const late = 0.05 + 0.25 * L / (SHEETS - 1); return smooth(late, late + 0.64 + 0.04 * L / (SHEETS - 1), v); }), k);
    fixed.update(null, k);
    return { page, k };
  }
  return { open };
}
