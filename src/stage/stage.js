// The stage: one renderer, the book, its pop-up sets, and the reading position (0 .. tales - 1, fractional mid-turn).
// Only the tales around the reader are built: the rest are made between frames as they come near (construct, tend) and
// thrown away again when they are far. A jump to a far tale turns one leaf only, straight onto that tale (setPosition).
// Motion contract (cloned from the reference, see .reanimate/folded-atlas/spec.md):
//   turning leaf    follows leafPoint(r, z, p) as p = position - floor(position) runs 0 -> 1
//   leaving pieces  rise = smooth(.09, .85, 1 - p), arriving pieces rise = smooth(.09, .85, p), both clipped so a
//                   piece never pokes through the page closing over it
//   camera          looks at y = 1.5 + .42 sin(pi p): it lifts mid-turn and settles
//   opening         setOpening(0..1, linear) opens the closed book: the board swings over, the pages fan after it, the
//                   first set unfolds between them as in a page turn, and the camera comes down from over the cover
//                   to the reader's seat
import * as THREE from 'three';
import { paperTextures, paperLights, PAPER_LIGHT } from '../paper/paperkit-3d.js';
import { windSway } from '../paper/paper-motion.js';
import { W, D, Y, TALL, buildBook, makeLeaf, leafPoint, arch, smooth } from './book.js';
import { usePaper } from './pieces.js';
import { UNIT, LIFE, buildSet } from './sets.js';
import { createAct } from './acts.js';
import { TALES } from './tales/index.js';
import { spreadTexture } from './prints.js';
import { sceneryTone, GROUND_SIZE } from './scenery.js';
import { coverPicture } from './vignette.js';
import { createTalk, spotFor } from './talk.js';
import { makeTable } from './tabletop.js';

const PI = Math.PI;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

// how tall the paper stands around the page [x, y, z]: the tallest pieces of the first tales. The camera is framed on
// these, so the reader's seat is the same in every tale; new sets stay under them.
const SKYLINE = [[-6.16, 2.28, 0.2], [-6, 2.49, -0.4], [-5.81, 1.29, 2.1], [-5.79, 2.65, -1.4], [-5.61, 1.33, -2.5], [-5.31, 0.3, 2.4], [-4.88, 2.16, -2.4],
  [-4.85, 1.15, -2.9], [-4.41, 1.96, -2.6], [-0.91, 1.66, -2.95], [-0.4, 0.22, 2.6], [1.29, 1.17, 1.75], [2.39, 1.88, -2.9], [2.61, 2.29, -2.6], [3.19, 2.29, -2.6],
  [3.83, 0.3, 2.6], [4.28, 2.73, -2], [4.94, 1.25, -2.8], [5.31, 0.44, 2.4], [5.85, 2.5, -1.1], [5.92, 2.73, -2], [6.14, 2.45, -1.5]];
const KEEP = 2;        // tales kept built on each side of the reader

/** @param {HTMLCanvasElement} canvas @param {import('../story').Chapter[]} chapters @param {{ start?: number, plate?: string, title?: string, imprint?: string, table?: { night: boolean }, onProgress?: (k: number) => void, onLight?: (k: number) => void, onSound?: (kind: string, pan: number, count?: number) => void }} [options] */
export async function createStage(canvas, chapters, { start = 0, plate = 'Plate', title = 'Tales of Joha', imprint = 'Paper Tales', table, onProgress, onLight, onSound } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: false });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);   // the painted scenery (a page behind the canvas) shows through
  renderer.localClippingEnabled = true;   // pieces sinking into the page (sets.js, slot)
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const DAY = { key: new THREE.Color('#ffe4c0'), keyI: 2.5, fill: new THREE.Color('#cfe0ee'), fillI: 0.75, sky: new THREE.Color('#fff2dc'), skyI: 1.9, leak: new THREE.Color('#a0602c') };
  const NIGHT = { key: new THREE.Color('#aebfff'), keyI: 1.25, fill: new THREE.Color('#7f95cc'), fillI: 0.4, sky: new THREE.Color('#8797c8'), skyI: 0.75, leak: new THREE.Color('#2a3566') };

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 175);

  const lights = paperLights(scene, { key: '#ffe4c0', keyIntensity: DAY.keyI, keyDir: [-0.55, 0.95, 0.55], fill: '#cfe0ee', fillIntensity: DAY.fillI, fillDir: [0.6, 0.5, -0.5], sky: '#fff2dc', ground: '#c8b797', skyIntensity: DAY.skyI, shadowExtent: 9, distance: 18 });
  lights.key.shadow.bias = -0.00024; lights.key.shadow.normalBias = 0.018;

  const paper = paperTextures(renderer, { color: '#f6efe2', unitsPerTile: 6 });
  usePaper(paper);

  await document.fonts.load('400 100px Rakkas', title + imprint).catch(() => {});   // the title is stamped on the cover once
  const world = new THREE.Group(); scene.add(world);   // the book and all that stands on it
  const book = buildBook(world, renderer, { title, imprint, makePicture: (w, h) => coverPicture(renderer, w, h) });

  const WOOD_SHADE = new THREE.Color('#1c0d05');
  // the floor is the painted scenery behind the canvas; only the book's shadow is drawn on it, by a shadow catcher
  const catcher = new THREE.Mesh(new THREE.PlaneGeometry(GROUND_SIZE, GROUND_SIZE), new THREE.ShadowMaterial({ color: sceneryTone(chapters[0].id).shadow, opacity: 0.32, depthWrite: false }));
  catcher.rotation.x = -PI / 2; catcher.position.y = -0.399; catcher.receiveShadow = true; catcher.renderOrder = -1; catcher.name = 'table';
  scene.add(catcher);
  const tabletop = table ? makeTable(scene, { ...table, width: canvas.clientWidth || 1, height: canvas.clientHeight || 1, dpr: Math.min(devicePixelRatio || 1, 1.7) }) : null;   // under the closed book only
  const shadowCol = chapters.map((ch) => new THREE.Color(sceneryTone(ch.id).shadow));
  const left = makeLeaf(-1), right = makeLeaf(1), front = makeLeaf(1), back = makeLeaf(1, { back: true });
  for (const s of [left, right, front, back]) world.add(s.mesh);

  // the one flame of the tale on the page (a street lamp, a candle): lit by that set's `lamp`
  const flame = new THREE.PointLight('#ffb35a', 0, 9, 1.6); scene.add(flame);

  // each tale's spread: its print, set, group and act, by the tale's number (a hole where it is not built)
  const prints = [], sets = [], groups = [], acts = [], glowing = [], making = new Map();
  let tales = chapters, plateWord = plate, gone = false;
  const LAST = chapters.length - 1;
  const yieldFrame = () => new Promise((r) => setTimeout(r, 0));
  const maps = (m) => [m.material].flat().flatMap((mat) => [mat.map, mat.emissiveMap]).filter((x) => x && x !== paper.map);
  /** Build tale n a piece at a time, and send each print to the graphics card while nobody is waiting for it. */
  function* construct(n) {
    const print = spreadTexture(chapters[n].id, n, renderer, n + 1);
    print.userData.relabel(tales[n].region, plateWord); renderer.initTexture(print);
    yield;
    const build = buildSet(chapters[n].id);
    let step; while (!(step = build.next()).done) yield;
    const set = step.value, g = new THREE.Group(), lit = [];
    g.visible = false;
    for (const a of set) {
      g.add(a.holder);
      a.holder.traverse((m) => { if (!m.isMesh) return; if (m.userData.setGlow && m.material?.[0]?.emissiveMap) lit.push(m); for (const t of maps(m)) renderer.initTexture(t); });
      yield;
    }
    const act = createAct(TALES[chapters[n].id].act, set, (kind, x, count) => onSound?.(kind, clamp(x / W, -1, 1), count));
    world.add(g);
    prints[n] = print; sets[n] = set; groups[n] = g; acts[n] = act; glowing[n] = lit;
    lit.forEach((m) => m.userData.setGlow(glowAt(mood)));
  }
  const work = (n) => { if (!making.has(n)) making.set(n, construct(n)); return making.get(n); };
  /** Tale n, built now if it is not yet. */
  function ensure(n) {
    if (acts[n]) return;
    const w = work(n); while (!w.next().done); making.delete(n);
  }
  /** Tale n, built a little at a time so the page keeps moving. */
  async function prepare(n, tick) {
    if (acts[n]) return;
    const w = work(n), total = TALES[chapters[n].id].set.length * 2 + 1;
    for (let i = 0, t0 = performance.now(); !gone && !acts[n]; i++) {
      if (w.next().done) { making.delete(n); break; }
      tick?.(i / total);
      if (performance.now() - t0 > 10) { await yieldFrame(); t0 = performance.now(); }
    }
  }
  function discard(n) {
    if (!acts[n]) return;
    world.remove(groups[n]); prints[n].dispose();
    groups[n].traverse((m) => { if (m.isMesh) { m.geometry.dispose(); maps(m).forEach((x) => x.dispose()); [m.material].flat().forEach((x) => x.dispose()); } });
    for (const list of [prints, sets, groups, acts, glowing]) delete list[n];
  }
  // between frames, while the reader reads: forget the far tales, then build the next one and the one before
  let tending = 0;
  const idleCall = window.requestIdleCallback ?? ((f) => setTimeout(() => f({ timeRemaining: () => 6 }), 30));
  function tend() { if (!tending && !gone) tending = idleCall(chores, { timeout: 600 }); }
  function chores(slot) {
    tending = 0;
    if (gone) return;
    if (opening > 0 && opening < 1) return void setTimeout(tend, 400);
    const at = tale(Math.round(position));
    if (position % 1) return void setTimeout(tend, 250);
    for (const n of [...acts.keys()]) if (acts[n] && Math.abs(n - at) > KEEP) discard(n);   // even for a reader who never pauses
    if (acts[at]?.busy()) return void setTimeout(tend, 250);
    const want = [at, at + 1, at - 1].find((n) => n >= 0 && n <= LAST && !acts[n]);
    if (want === undefined) return;
    const w = work(want);
    do { if (w.next().done) { making.delete(want); break; } } while (slot.timeRemaining() > 4);
    tend();
  }

  const talk = createTalk(scene, paper);
  const speakerOf = (n, who) => sets[n].find((a) => a.speaker === who) || (who === 'Joha' ? sets[n].find((a) => a.hero) : null) || null;

  let hour = 0;     // 0 day .. 1 night, as the tale's own light asks
  let position = clamp(start, 0, LAST), jump = null, mood = 0, opening = 0, posed = -1, lit = -1, swing = { page: 1, k: 1 }, yaw = 0.10, tilt = 0.37, zoom = 1.28, drawn = -1, shown = -1, last = performance.now(), frame = 0, t = 0;
  const pointer = { inside: false, x: 0, y: 0 };
  const target = new THREE.Vector3();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  /** Which tale lies at a place of the book: the same number, but for the leaf a jump turns to. */
  function tale(k) { return jump && k === jump.slot ? jump.tale : k; }
  const nights = chapters.map((c) => (sceneryTone(c.id).night ? 1 : 0));
  const glowAt = (k) => 0.15 + 1.35 * k;                  // lit panes and the moon: faint by day, bright at night

  await prepare(position, (k) => onProgress?.(0.9 * k));

  // Framing. The camera orbits a pivot over the spine; at the reader's seat (YAW0, TILT0, zoom 1) its distance is
  // fitted so the whole book (boards, fore edges and the tallest pop-up of any chapter) fills the free area between
  // the HUD blocks, and a view offset slides the picture so the book is centred in that area, not in the window.
  const YAW0 = 0.10, TILT0 = 0.37, ZOOM0 = 1.28, PIVOT_Y = 1.5;   // ZOOM0: the reader's seat sits closer than the full-book fit
  // CSS px the HUD covers on each side, plus an optional title block in the top-left corner (right/bottom edges)
  const safe = { top: 0, right: 0, bottom: 0, left: 0, titleRight: 0, titleBottom: 0 };
  const fitPoints = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (const y of [-0.37, Y + 0.17]) fitPoints.push(new THREE.Vector3(sx * (W + 0.13), y, sz * (D / 2 + 0.17)));
  for (const [x, y, z] of SKYLINE) fitPoints.push(new THREE.Vector3(x, Y + y, z));
  let fitDist = 30, offX = 0, offY = 0;
  const seen = { from: -W, to: W };   // how much of the spread a talk card may use: a phone held upright crops its sides
  // the closed book lies on the right half of the table: seen from above, square on, as one looks down at a cover
  const SHUT = { x: W / 2 - 0.15, y: 0.2, yaw: -0.035, tilt: 1.36, dist: 20 };
  const shutPoints = [-0.45, W + 0.13].flatMap((x) => [-1, 1].map((s) => new THREE.Vector3(x, 0.45, s * (D / 2 + 0.17) * TALL)));

  function aim(dist, az, el, lift, cx = 0, cy = PIVOT_Y + lift) {
    target.set(cx, cy, 0);
    camera.position.set(cx + dist * Math.sin(az) * Math.cos(el), cy + dist * Math.sin(el), dist * Math.cos(az) * Math.cos(el));
    camera.lookAt(target);
    camera.updateMatrixWorld();
  }

  function fit() {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    camera.aspect = w / h; camera.clearViewOffset(); camera.updateProjectionMatrix();
    const L = safe.left, R = w - safe.right, T = safe.top, B = h - safe.bottom;
    const sw = Math.max(60, R - L), sh = Math.max(60, B - T);
    const box = { x0: 0, x1: 0, y0: 0, y1: 0 }, px = new Float32Array(fitPoints.length), py = new Float32Array(fitPoints.length);
    // at a distance: project, centre the book's box in the free area (a view offset slides the frustum), then nudge it
    // down if a pop-up would stand behind the title block. True when it all fits.
    const tryAt = (dist) => {
      aim(dist, YAW0, TILT0, 0);
      box.x0 = box.y0 = Infinity; box.x1 = box.y1 = -Infinity;
      fitPoints.forEach((p, i) => {
        tmp.copy(p).project(camera);
        px[i] = (tmp.x * 0.5 + 0.5) * w; py[i] = (0.5 - tmp.y * 0.5) * h;
        box.x0 = Math.min(box.x0, px[i]); box.x1 = Math.max(box.x1, px[i]); box.y0 = Math.min(box.y0, py[i]); box.y1 = Math.max(box.y1, py[i]);
      });
      if (box.x1 - box.x0 > sw || box.y1 - box.y0 > sh) return false;
      offX = (box.x0 + box.x1) / 2 - (L + R) / 2;
      offY = (box.y0 + box.y1) / 2 - (T + B) / 2;
      if (safe.titleBottom > T) {
        for (let i = 0; i < px.length; i++) if (px[i] - offX < safe.titleRight) offY = Math.min(offY, py[i] - safe.titleBottom);
        if (box.y1 - offY > B) return false;
      }
      return true;
    };
    let lo = 8, hi = 160;
    for (let i = 0; i < 26; i++) { const mid = (lo + hi) / 2; if (tryAt(mid)) hi = mid; else lo = mid; }
    tryAt(hi);
    fitDist = hi;
    aim(fitDist / ZOOM0, YAW0, TILT0, 0);
    const shown = (x) => { const at = (tmp.set(x, Y + 3.4, 0.6).project(camera).x * 0.5 + 0.5) * w - offX; return at > 6 && at < w - 6; };
    for (seen.from = -W; seen.from < -2 && !shown(seen.from);) seen.from += 0.1;
    for (seen.to = W; seen.to > 2 && !shown(seen.to);) seen.to -= 0.1;
    // the closed book: centred in the window, as large as fits with air around it
    const shutFits = (dist) => {
      aim(dist, SHUT.yaw, SHUT.tilt, 0, SHUT.x, SHUT.y);
      return shutPoints.every((p) => { tmp.copy(p).project(camera); return Math.abs(tmp.x) < 0.84 && Math.abs(tmp.y) < 0.86; });
    };
    lo = 8; hi = 160;
    for (let i = 0; i < 26; i++) { const mid = (lo + hi) / 2; if (shutFits(mid)) hi = mid; else lo = mid; }
    SHUT.dist = hi;
  }

  function placeCamera() {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    camera.aspect = w / h;
    const e = opening * opening * opening * (opening * (opening * 6 - 15) + 10);   // how far the reader has sat down
    camera.setViewOffset(w, h, offX * e, offY * e, w, h);
    camera.updateProjectionMatrix();
    const to = (a, b) => a + (b - a) * e;
    // while the board and the pages stand on end the reader leans back, so they stay in the picture
    const lean = Math.sin(PI * clamp(opening / 0.94, 0, 1) ** 0.8) ** 1.6;
    if (opening < 1) aim(to(SHUT.dist, fitDist / zoom) * (1 + 0.46 * lean), to(SHUT.yaw, yaw), to(SHUT.tilt, tilt), 0, to(SHUT.x, 0), to(SHUT.y, PIVOT_Y) + 1.3 * lean);
    else aim(fitDist / zoom, yaw, tilt, Math.sin(PI * (position % 1)) * 0.42);   // the view lifts a little mid-turn
  }

  function setMood(k) {
    const mix = (a, b, out) => out.copy(a).lerp(b, k);
    mix(DAY.key, NIGHT.key, lights.key.color); lights.key.intensity = DAY.keyI + (NIGHT.keyI - DAY.keyI) * k;
    mix(DAY.fill, NIGHT.fill, lights.fill.color); lights.fill.intensity = DAY.fillI + (NIGHT.fillI - DAY.fillI) * k;
    mix(DAY.sky, NIGHT.sky, lights.sky.color); lights.sky.intensity = DAY.skyI + (NIGHT.skyI - DAY.skyI) * k;
    mix(DAY.leak, NIGHT.leak, PAPER_LIGHT.leak.value);
    mood = k;
    glowing.forEach((list) => list.forEach((m) => m.userData.setGlow(glowAt(k))));
  }

  /** The set's own flame stands where its lamp stands, as bright as the night is dark. */
  function light(n, rise) {
    const a = n === undefined ? null : sets[n]?.find((x) => x.lamp && x.holder.visible);
    if (!a) { flame.intensity = 0; return; }
    const { y = 3, color = '#ffb35a', power = 9, day = 0, front = 0.25 } = a.lamp;
    a.turn.getWorldPosition(flame.position); flame.position.y += y * UNIT * a.scale; flame.position.z += front;
    flame.color.set(color);
    flame.intensity = power * rise * (day + (1 - day) * mood) * (reduce.matches ? 1 : 1 + 0.05 * Math.sin(t * 9) + 0.03 * Math.sin(t * 14.3));
  }

  const tmp = new THREE.Vector3(), talking = { n: -1, who: null };
  /** Put an actor's pose on its groups; returns how far it stands up (its hinge times the page's). */
  function pose(a, o, lift, partial, page) {
    const up = clamp(o.up, 0, 1), turned = (1 - clamp(o.face, -1, 1)) * PI / 2, mirror = turned > PI / 2 ? -1 : 1;
    a.holder.visible = o.on > 0.5 && up > 0.004;
    a.hinge.position.y = o.y * lift - (1 - up) * a.height * 1.03;
    a.turn.rotation.y = a.yaw + o.yaw * PI / 180 + (mirror < 0 ? turned - PI : turned);
    a.scaled.rotation.z = -o.lean * PI / 180 * mirror;
    a.scaled.scale.x = UNIT * a.scale * mirror;
    a.slot.constant = up < 0.999 && !partial ? -page : 1e3;
    return lift * o.fold;
  }
  function placeSet(n, rise, p, incoming, partial, dt, idle, k = 1) {
    groups[n].visible = true;
    const open = incoming ? p : 1 - p;
    const act = acts[n], speaking = !partial && idle && talking.n === n ? talking.who : null;
    if (reduce.matches) act.update(0, t, true); else act.update(dt, t);
    for (const a of sets[n]) {
      const o = a.now || a, x = a.now ? o.x : a.x, z = a.now ? o.z : a.z;   // where it stands at this moment of the tale
      // on the turning leaf: the leaving set's right-page pieces, the arriving set's left-page pieces
      const onLeaf = partial && (incoming ? x < 0 : x > 0);
      const r = Math.abs(x);
      const q = onLeaf ? leafPoint(r, z, p, k) : { x, y: Y + arch(r) * k, phi: 0 };
      const rot = onLeaf ? q.phi - (incoming ? PI : 0) : 0;
      const up = a.stack + (onLeaf ? front.lift : 0);
      a.holder.position.set(q.x - Math.sin(rot) * up, q.y + Math.cos(rot) * up, z);
      a.holder.rotation.z = rot;
      let lift = rise;
      if (partial) {
        // a page closing over a piece: it must lie lower than the gap between the two sheets at its distance
        // from the spine. Gap height at radius r with the sheets open by angle (pi * open) ~ r tan(pi * open).
        const room = open >= 0.5 ? 1 : Math.asin(Math.min(1, (r * Math.tan(PI * open)) / (1.15 * a.height))) / (PI / 2);
        lift = Math.min(smooth(0.09, 0.85, open), room);
      }
      a.lift = lift;
      const sway = idle && a.sway ? windSway(t, a.x * 4, a.z * 4, { amp: 1.6 * a.sway, heroHeight: 1 }) : 0;
      if (a.now) lift = pose(a, o, lift, partial, q.y); else if (a.life) { a.scaled.rotation.z = 0; a.hinge.position.y = 0; }
      if (a.life && idle && !reduce.matches) { const [tip, hop] = LIFE[a.life](t, a.phase); a.scaled.rotation.z += tip; a.hinge.position.y += hop; }
      a.hinge.rotation.x = a.dir * (1 - lift) * (PI / 2 - 0.015) + sway * lift;
      a.piece.userData.follow?.(lift);
      if (a.head) {
        // the cast look toward the reader's pointer (and drift back to centre when it leaves)
        a.head.getWorldPosition(tmp).project(camera);
        const sx = (tmp.x * 0.5 + 0.5) * canvas.clientWidth, sy = (0.5 - tmp.y * 0.5) * canvas.clientHeight;
        const toward = speaking && speaking !== a ? clamp((speaking.now.x - x) / 2.2, -1, 1) * 0.75 : 0;   // they listen to whoever speaks
        const gx = pointer.inside && idle ? clamp((pointer.x - sx) / (canvas.clientWidth * 0.28), -1, 1) : idle ? toward : 0;
        const gy = pointer.inside && idle ? clamp((sy - pointer.y) / (canvas.clientHeight * 0.23), -1, 1) : 0;
        const e = 1 - Math.exp(-dt * 10);
        a.gaze = a.gaze || { x: 0, y: 0 };
        a.gaze.x += (gx - a.gaze.x) * e; a.gaze.y += (gy - a.gaze.y) * e;
        const breathe = idle && !reduce.matches ? Math.sin(t * 1.7 + a.x) * 0.02 : 0;
        a.head.rotation.set(-a.gaze.y * 0.12 + breathe - (o.nod || 0) * PI / 180, a.gaze.x * 0.45, -a.gaze.x * 0.05);
      }
    }
  }

  function paint(now) {
    frame = 0;
    const dt = clamp((now - last) / 1000, 0, 0.05); last = now; t += dt;
    const at = clamp(Math.floor(position), 0, LAST), p = position - at, partial = p > 0.00002 && at < LAST;
    const n = tale(at), m = partial ? tale(at + 1) : n;     // the tale lying open (its right page, mid-turn), and the one arriving
    ensure(n); ensure(m);
    if (drawn !== position || shown !== n) {
      left.setMap(prints[n]); right.setMap(prints[m]);
      front.mesh.visible = back.mesh.visible = partial;
      if (partial) { front.setMap(prints[n]); back.setMap(prints[m]); front.update(p, true); back.update(p, true); }
      drawn = position; shown = n;
    }
    // brown and heavy while the book lies on the wood, then light and in each tale's own colour on the painted scenery
    catcher.material.color.copy(shadowCol[n]).lerp(shadowCol[m], p).lerp(WOOD_SHADE, 1 - smooth(0, 0.7, opening));
    const dark = nights[n] + (nights[m] - nights[n]) * smooth(0, 1, p);      // a night tale brings its night with the page
    catcher.material.opacity = 0.32 + 0.14 * dark + 0.3 * (1 - smooth(0, 0.7, opening));
    if (posed !== opening) { swing = book.open(opening); left.open(swing.page, swing.k); right.open(0, swing.k); world.scale.z = TALL + (1 - TALL) * smooth(0, 0.72, opening); posed = opening; }
    // the night tale's dusk falls as the book opens: its cover is seen by lamplight
    const asked = partial || opening < 1 ? 0 : acts[n].light();
    hour += (asked - hour) * (reduce.matches ? 1 : 1 - Math.exp(-dt * 6)); if (Math.abs(asked - hour) < 0.002) hour = asked;
    const dusk = Math.max(hour, dark * (0.35 + 0.65 * smooth(0.2, 0.9, opening)));
    if (lit !== dusk) { setMood(dusk); lit = dusk; onLight?.(hour); }
    placeCamera();
    groups.forEach((g) => (g.visible = false));
    const idle = !partial && opening === 1;
    if (opening < 1) {
      const rise = smooth(0.09, 0.85, swing.page);
      if (rise > 0.001) placeSet(n, rise, swing.page, true, true, dt, false, swing.k);
    } else if (partial) {
      const leaving = smooth(0.09, 0.85, 1 - p), arriving = smooth(0.09, 0.85, p);
      if (leaving > 0.001) placeSet(n, leaving, p, false, true, dt, false);
      if (arriving > 0.001) placeSet(m, arriving, p, true, true, dt, false);
    } else placeSet(n, 1, 0, false, false, dt, idle);
    light(partial && p > 0.5 ? m : n, opening < 1 ? smooth(0.3, 0.9, swing.page) : partial ? Math.abs(2 * p - 1) : 1);
    tabletop?.update(opening, t, canvas.clientWidth, canvas.clientHeight, renderer.getPixelRatio());
    talk.update(t, camera, idle, n);
    renderer.render(scene, camera);
    // keep drawing while something can move: idle sway, gaze easing; stop when the tab is hidden
    if (!document.hidden && (!reduce.matches || talk.busy() || hour !== (acts[n].light()))) frame = requestAnimationFrame(paint);
  }
  const redraw = () => { if (!frame && !document.hidden) frame = requestAnimationFrame(paint); };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { last = performance.now(); redraw(); } });

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.7));
    renderer.setSize(w, h, false);
    fit(); placeCamera(); redraw();
  }
  const ro = new ResizeObserver(resize); ro.observe(canvas); resize();

  // picking: what is under the pointer, the paper (turn the page) or the table (orbit)
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function pick(x, y) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const objs = [left.mesh, right.mesh, front.mesh, ...groups.filter((g) => g.visible)];
    if (talk.hit(ray)) return 'talk';
    const hit = ray.intersectObjects(objs, true)[0];
    return hit ? 'page' : 'table';
  }

  function setView(az, el, z = zoom) {
    yaw = Math.atan2(Math.sin(az), Math.cos(az)); tilt = clamp(el, 0.13, 1.32); zoom = clamp(z, 0.74, 1.28); redraw();
  }

  return {
    /** jump: { slot, tale }, the leaf at `slot` carries a far tale while the book turns to it. */
    setPosition(v, /** @type {null | { slot: number, tale: number }} */ over = null) {
      position = clamp(v, 0, LAST); jump = over;
      const open = [tale(Math.floor(position)), tale(Math.ceil(position))];
      // a tale out of sight goes back to its beginning (or its end, when the reader is stepping back into it)
      acts.forEach((a, n) => { if (!open.includes(n)) { if (a.line() !== -1) a.snap(-1); } });
      if (position % 1 === 0) tend();
      redraw();
    },
    /** Build a far tale without holding up the page; then setPosition can jump to it. */
    prepare,
    setOpening(v) { opening = clamp(v, 0, 1); redraw(); },
    /** The closed book comes into view: let the light in over the table. */
    wake() { tabletop?.wake(); redraw(); },
    attend(x, y) {
      const r = canvas.getBoundingClientRect();
      pointer.inside = x !== null; if (pointer.inside) { pointer.x = x - r.left; pointer.y = y - r.top; }
      redraw();
    },
    orbit(dx, dy) { setView(yaw + dx, tilt + dy); },
    zoomBy(k) { setView(yaw, tilt, zoom * k); },
    resetView() { yaw = YAW0; tilt = TILT0; zoom = ZOOM0; redraw(); },
    /** CSS px of the canvas covered by HUD on each side; the book is framed in what is left. */
    setSafeArea(s) { Object.assign(safe, s); fit(); redraw(); },
    pick,
    /** Show line i of the talk of tale n, and play it: a bubble over its speaker, or a narrator caption. */
    say(line, n, i) {
      ensure(n);
      const anchor = line.who === 'narrator' ? null : speakerOf(n, line.who);
      const at = anchor?.now ? acts[n].at(anchor.id, i) : anchor;   // over the place the speaker is walking to
      talk.say(line, spotFor(line, anchor && { x: at.x, z: at.z, height: anchor.height + (at.y || 0) }), anchor, n, seen);
      talking.n = n; talking.who = anchor?.now ? anchor : null;
      if (reduce.matches) acts[n].snap(i); else acts[n].go(i, anchor?.id);
      redraw();
    },
    /** Reprint the page captions in another language: the same tales, translated, and the word for "Plate". */
    setTales(next, word) { tales = next; plateWord = word; prints.forEach((p, n) => p.userData.relabel(tales[n].region, word)); redraw(); },
    /** Fold the talk card away. */
    quiet() { talk.hide(); redraw(); },
    measure: () => ({ position, opening, yaw, tilt, zoom, built: [...acts.keys()].filter((n) => acts[n]), cards: sets.reduce((s, a) => s + a.length, 0), textures: renderer.info.memory.textures, calls: renderer.info.render.calls, talk: talk.state(), acting: !!acts[tale(Math.round(position))]?.busy() }),
    dispose() { gone = true; talk.dispose(); tabletop?.dispose(); ro.disconnect(); cancelAnimationFrame(frame); renderer.dispose(); },
  };
}
