// The talk card: a paper card inside the book that carries the tale's conversation, one line per arrow press. A
// spoken line is a speech bubble standing over its speaker, its tail pointing down at them; a narrator line is a
// plain caption over the middle of the spread. Lines change with a quiet crossfade.
import * as THREE from 'three';
import { paperMaterial } from '../paper/paperkit-3d.js';
import { W, D, Y } from './book.js';

const PX = 220;               // texture px per world unit
const THICK = 0.035;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const ARABIC = /[\u0600-\u06ff]/;

const SPEECH = { font: '600 {s}px \'Outfit Variable\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', system-ui, sans-serif', size: 0.19, lead: 1.3, maxW: 2.9, minW: 1.25, pad: 0.17 };
const NARRATE = { font: '500 {s}px \'Outfit Variable\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', system-ui, sans-serif', size: 0.18, lead: 1.35, maxW: 3.4, minW: 1.6, pad: 0.2 };

function wrap(g, text, maxPx) {
  const words = text.split(/[ \n]+/), lines = [];   // not \s: French non-breaking spaces must hold
  let cur = '';
  for (const w of words) {
    const t = cur ? cur + ' ' + w : w;
    if (g.measureText(t).width > maxPx && cur) { lines.push(cur); cur = w; } else cur = t;
  }
  if (cur) lines.push(cur);
  return lines;
}

/** Outline of a speech bubble (world units, y up, tail tip at the origin) or of a plain caption card (centred). */
function outline(kind, w, h, tailX) {
  const s = new THREE.Shape();
  if (kind === 'narrator') {
    const r = Math.min(0.2, h / 2), x0 = -w / 2, x1 = w / 2, y0 = -h / 2, y1 = h / 2;
    s.moveTo(x0 + r, y0); s.lineTo(x1 - r, y0); s.quadraticCurveTo(x1, y0, x1, y0 + r);
    s.lineTo(x1, y1 - r); s.quadraticCurveTo(x1, y1, x1 - r, y1);
    s.lineTo(x0 + r, y1); s.quadraticCurveTo(x0, y1, x0, y1 - r);
    s.lineTo(x0, y0 + r); s.quadraticCurveTo(x0, y0, x0 + r, y0);
    return s;
  }
  // bubble body sits above the tail, centred on tailX's opposite so the tail lands on the speaker
  const r = Math.min(0.24, h / 2), T = 0.36, x0 = -tailX - w / 2, x1 = x0 + w, y0 = T, y1 = T + h;
  const tl = clamp(-0.12, x0 + r, x1 - r - 0.3), tr = tl + 0.3;
  s.moveTo(x0 + r, y0);
  s.lineTo(tl, y0); s.quadraticCurveTo(tl + 0.06, y0 * 0.45, 0, 0); s.quadraticCurveTo(tr - 0.1, y0 * 0.55, tr, y0);
  s.lineTo(x1 - r, y0); s.quadraticCurveTo(x1, y0, x1, y0 + r);
  s.lineTo(x1, y1 - r); s.quadraticCurveTo(x1, y1, x1 - r, y1);
  s.lineTo(x0 + r, y1); s.quadraticCurveTo(x0, y1, x0, y1 - r);
  s.lineTo(x0, y0 + r); s.quadraticCurveTo(x0, y0, x0 + r, y0);
  return s;
}

/** Build the card for one line: geometry cut to the bubble, the words printed on its face. */
function buildCard(line, { x = 0, accent = '#9a5a28', from = -W, to = W } = {}) {
  const kind = line.who === 'narrator' ? 'narrator' : line.who === 'Joha' ? 'joha' : 'other';
  const rtl = ARABIC.test(line.say);
  const base = kind === 'narrator' ? NARRATE : SPEECH;
  const S = rtl ? { ...base, size: base.size * 1.08, lead: 1.5 } : base;   // Arabic letters sit smaller and need taller lines
  const meas = document.createElement('canvas').getContext('2d');
  const fpx = S.size * PX;
  meas.font = S.font.replace('{s}', fpx);
  const lines = wrap(meas, line.say, (S.maxW - 2 * S.pad) * PX);
  const textW = Math.max(...lines.map((l) => meas.measureText(l).width)) / PX;
  const label = kind === 'narrator' ? 0 : rtl ? 0.26 : 0.2;
  const name = line.name || line.who;
  // Latin names are set in small spaced capitals; Arabic letters join, so they are left as they are
  const tag = rtl ? name : name.toUpperCase().split('').join(String.fromCharCode(8202));
  const tagFont = rtl ? `600 ${0.15 * PX}px 'Segoe UI', system-ui, sans-serif` : `500 ${0.12 * PX}px ui-monospace, "SF Mono", "Cascadia Mono", Consolas, monospace`;
  meas.font = tagFont;
  const tagW = kind === 'narrator' ? 0 : meas.measureText(tag).width / PX;
  const w = clamp(Math.max(textW, tagW) + 2 * S.pad, S.minW, S.maxW);
  const h = label + lines.length * S.size * S.lead + 2 * S.pad - 0.04;
  // the tail stays on the speaker; the body slides along so it never hangs off the page, or off a narrow screen
  const cx = kind === 'narrator' ? x : clamp(x, from + w / 2 + 0.15, to - w / 2 - 0.15), tailX = x - cx;

  const shape = outline(kind === 'narrator' ? 'narrator' : 'bubble', w, h, tailX);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: THICK, bevelEnabled: false, curveSegments: 6 });
  geo.translate(0, 0, -THICK / 2);
  geo.computeBoundingBox();
  const bb = geo.boundingBox, bw = bb.max.x - bb.min.x, bh = bb.max.y - bb.min.y;
  // UVs: the whole outline's box maps to the print, so the canvas can be drawn in the same units
  const pos = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) - bb.min.x) / bw, (pos.getY(i) - bb.min.y) / bh);
  // groups: ExtrudeGeometry puts both lids first (back then front), then the sides
  const lids = geo.groups.find((g) => g.materialIndex === 0), sides = geo.groups.find((g) => g.materialIndex === 1);
  geo.clearGroups();
  geo.addGroup(lids.start, lids.count / 2, 2);
  geo.addGroup(lids.start + lids.count / 2, lids.count / 2, 0);
  geo.addGroup(sides.start, sides.count, 1);

  // the print
  const cv = document.createElement('canvas');
  cv.width = Math.ceil(bw * PX); cv.height = Math.ceil(bh * PX);
  const g = cv.getContext('2d');
  const X = (x) => (x - bb.min.x) * PX, Yp = (y) => (bb.max.y - y) * PX;   // world -> canvas
  // clean faces: plain paper white for the cast and the storyteller, a soft warm tint for Joha
  const face = kind === 'joha' ? '#fde9c4' : '#fffdf7';
  g.fillStyle = face; g.fillRect(0, 0, cv.width, cv.height);

  const left = kind === 'narrator' ? -w / 2 + S.pad : -tailX - w / 2 + S.pad;
  const edge = rtl ? left + w - 2 * S.pad : left;   // where a line starts: the right side in Arabic
  g.direction = rtl ? 'rtl' : 'ltr';
  let top = kind === 'narrator' ? h / 2 - S.pad : 0.36 + h - S.pad;
  if (kind !== 'narrator') {
    g.font = tagFont;
    g.textAlign = rtl ? 'right' : 'left';
    g.fillStyle = kind === 'joha' ? '#a0622e' : accent;
    g.textBaseline = 'top';
    g.fillText(tag, X(edge), Yp(top) - 2);
    top -= label;
  }
  g.font = S.font.replace('{s}', fpx);
  g.fillStyle = kind === 'narrator' ? '#6b5442' : '#2f2318';
  g.textBaseline = 'top';
  g.textAlign = kind === 'narrator' ? 'center' : rtl ? 'right' : 'left';
  lines.forEach((l, i) => g.fillText(l, kind === 'narrator' ? X(0) : X(edge), Yp(top - i * S.size * S.lead) + 1));

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const mats = [
    paperMaterial({ color: '#ffffff', map: tex }),
    new THREE.MeshLambertMaterial({ color: kind === 'joha' ? '#efcf98' : '#ece4d4' }),
    paperMaterial({ color: '#efe6d6' }),   // plain back
  ];
  const mesh = new THREE.Mesh(geo, mats);
  mesh.castShadow = true; mesh.receiveShadow = true;
  mesh.userData.talkCard = true;
  return { mesh, kind, height: kind === 'narrator' ? h : h + 0.36, dispose() { geo.dispose(); tex.dispose(); mats.forEach((m) => m.dispose()); } };
}

/**
 * The talk card controller. Calm on purpose: a new line fades in where it belongs (rising a hair as it appears), the
 * old one fades out where it was. Nothing flips, bounces or floats. While a page turns the card fades away and comes
 * back if the turn settles on the same tale.
 */
const IN = 0.32, OUT = 0.2, RISE = 0.06;
const easeOut = (u) => 1 - (1 - u) ** 3;

export function createTalk(scene) {
  let cur = null, now = 0;
  const leaving = [];

  const mount = (line, spot, chapter, seen) => {
    const c = { ...buildCard(line, { x: spot.x, ...seen }), spot, chapter, state: 'in', t0: now, a: 0, a0: 0, group: new THREE.Group() };
    for (const m of c.mesh.material) { m.transparent = true; m.opacity = 0; }
    c.mesh.castShadow = false;               // a shadow cannot fade with the card, so it casts none
    c.group.add(c.mesh); c.group.visible = false;
    scene.add(c.group);
    return c;
  };
  const retire = (c) => { if (!c) return; c.state = 'out'; c.t0 = now; c.a0 = c.a; leaving.push(c); };
  const drop = (c) => { scene.remove(c.group); c.dispose(); };

  function pose(c, camera) {
    const e = now - c.t0;
    let rise = 0;
    if (c.state === 'in') {
      const u = clamp(e / IN, 0, 1), k = easeOut(u);
      c.a = c.a0 + (1 - c.a0) * k; rise = -(1 - k) * RISE;
      if (u >= 1) c.state = 'shown';
    } else if (c.state === 'out' || c.state === 'away') {
      const u = clamp(e / OUT, 0, 1);
      c.a = c.a0 * (1 - u);
    } else c.a = 1;
    for (const m of c.mesh.material) m.opacity = c.a;
    c.group.visible = c.a > 0.002;
    c.group.position.set(c.spot.x, c.spot.y + rise, c.spot.z);
    // face the reader: turn about the vertical toward the camera, lean back a little with its height
    const dx = camera.position.x - c.spot.x, dz = camera.position.z - c.spot.z;
    c.group.rotation.set(0, Math.atan2(dx, dz), 0);
    c.group.rotateX(-Math.atan2(camera.position.y - c.spot.y, Math.hypot(dx, dz)) * 0.55);
  }

  return {
    /** Show a line. spot: where the card's foot goes ({ x, y, z }). */
    say(line, spot, _anchor, chapter, seen) { retire(cur); cur = mount(line, spot, chapter, seen); },
    /** Fade the card away. */
    hide() { retire(cur); cur = null; },
    state() { return { phase: cur?.state ?? 'none', visible: !!cur && cur.a > 0.002, leaving: leaving.length }; },
    busy() { return leaving.length > 0 || (!!cur && (cur.state === 'in' || (cur.state === 'away' && cur.a > 0.002))); },
    hit(ray) { return !!cur && cur.state !== 'away' && cur.a > 0.5 && ray.intersectObject(cur.mesh, false).length > 0; },
    /** Per frame: t seconds, camera for facing, allowed false while a page turns, the tale on the page. */
    update(t, camera, allowed, chapter) {
      now = t;
      if (cur) {
        if (!allowed && cur.state !== 'away') { cur.state = 'away'; cur.t0 = now; cur.a0 = cur.a; }
        else if (allowed && cur.state === 'away' && cur.chapter === chapter) { cur.state = 'in'; cur.t0 = now; cur.a0 = cur.a; }
        pose(cur, camera);
      }
      for (let i = leaving.length - 1; i >= 0; i--) {
        pose(leaving[i], camera);
        if (leaving[i].a <= 0.002) { drop(leaving[i]); leaving.splice(i, 1); }
      }
    },
    dispose() { if (cur) drop(cur); leaving.forEach(drop); leaving.length = 0; },
  };
}

/** Where a line's card goes on the current spread. Keeps bubbles over the page; narrator captions float mid-spread. */
export function spotFor(line, anchor) {
  if (line.who === 'narrator' || !anchor) return { x: 0, y: Y + 2.35, z: -0.4 };
  return { x: anchor.x, y: Y + anchor.height + 0.1, z: clamp(anchor.z + 0.15, -D / 2 + 0.5, D / 2 - 0.5) };
}
