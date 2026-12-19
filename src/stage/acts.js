// The acting: what the cast and the set do on every line of a tale. Nothing here runs on a timer of its own: the
// reader presses next, stage.js calls go(line), and that line's moves play once and settle.
//
// a tale's act (tales/<id>.js) = { open: { id: pose }, lines: [ { id: move | [moves], light } ] }, ids from the tale's set.
//   open    how the page looks as it unfolds, just before the first line plays
//   a move  { wait, dur, hop, act, for, ...pose }: after the actor's previous move, go to this pose. Only what changes
//           is written. hop: height of the jump on the way. dur 0: at once (a swap out of sight).
//   pose    x, z   place on the page (world units, sets.js)      y      height over the page
//           up     1 standing .. 0 sunk into a slot in the page  fold   1 upright .. 0 lying back on the page
//           face   1 looking right, -1 left (the donkey)         lean   degrees, tipping sideways about the feet
//           L, R   arms, degrees out from hanging (pieces.js)    sit    1 in the seated robe
//           nod    head, degrees: a person looks up (+) or down (-), the donkey the other way   yaw   degrees   on   0 hidden (a swap, for small things in a hand)
//           has    the name of the thing in a puppet's hand ('' for none): see puppet({ props }) in pieces.js
//   act     a gesture that plays for a while and dies away: see GESTURES. Whoever speaks the line 'talk's by default.
//   light   0 day .. 1 night, or [[seconds, light], ...] when the hour changes within the line
import { armTo } from './pieces.js';

const REST = { y: 0, up: 1, fold: 1, face: 1, lean: 0, L: 14, R: 14, sit: 0, nod: 0, yaw: 0, on: 1, has: '' };
const KEYS = ['x', 'z', ...Object.keys(REST)], SWAP = { sit: true, on: true, has: true };   // SWAP: cannot be halfway
const PACE = 1.9;                                       // walking, world units a second
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const ease = (u) => u * u * (3 - 2 * u);
const spring = (u) => 1 + 2.4 * (u - 1) ** 3 + 1.4 * (u - 1) ** 2;   // a card standing up: a little past upright, then home
const RAD = Math.PI / 180;

/** Each adds to the pose `o`: k fades in and out, t seconds since the gesture began. */
const GESTURES = {
  talk: (o, k, t) => { o.R += k * 13 * Math.sin(t * 6.4); o.nod += k * 3.5 * Math.sin(t * 5.1); o.lean += k * 1.6 * Math.sin(t * 3.2); },
  scold: (o, k, t) => { o.R += k * 20 * Math.sin(t * 8.5); o.nod += k * 4 * Math.sin(t * 8.5); o.lean += k * 3 * Math.sin(t * 4.2); },
  laugh: (o, k, t) => { o.y += k * 0.07 * Math.abs(Math.sin(t * 8)); o.lean += k * 5 * Math.sin(t * 8); o.L += k * 12 * Math.sin(t * 16); o.R -= k * 12 * Math.sin(t * 16); },
  eat: (o, k, t) => { const d = Math.max(0, Math.sin(t * 4.4)); o.R += k * 34 * d; o.nod += k * 7 * d; o.L += k * 24 * Math.max(0, Math.sin(t * 4.4 + Math.PI)); },
  pull: (o, k, t) => { const d = Math.sin(t * 4.6); o.lean += k * 7 * d; o.x -= k * 0.06 * d; o.R += k * 6 * d; o.L += k * 5 * d; },
  knock: (o, k, t) => { o.R += k * 24 * Math.sin(t * 17); },
  sway: (o, k, t) => { o.lean += k * 5 * Math.sin(t * 5); },
  nod: (o, k, t) => { o.nod += k * 7 * Math.sin(t * 6); },
  bow: (o, k, t) => { const d = Math.max(0, Math.sin(Math.min(t, 1.6) / 1.6 * Math.PI)); o.lean += k * 24 * d; o.nod -= k * 16 * d; },
  search: (o, k, t) => { o.nod -= k * (14 + 6 * Math.sin(t * 2.6)); o.yaw += k * 26 * Math.sin(t * 2.1); o.lean += k * 4 * Math.sin(t * 2.1); },
  shiver: (o, k, t) => { o.lean += k * 1.8 * Math.sin(t * 40); o.L += k * 5 * Math.sin(t * 38); o.R -= k * 5 * Math.sin(t * 38); },
  dance: (o, k, t) => { o.y += k * 0.09 * Math.abs(Math.sin(t * 5.2)); o.lean += k * 9 * Math.sin(t * 5.2); o.L += k * 24 * Math.sin(t * 5.2); o.R += k * 24 * Math.sin(t * 5.2); },
  drum: (o, k, t) => { o.R += k * 26 * Math.sin(t * 13); o.L -= k * 26 * Math.sin(t * 13); o.nod += k * 5 * Math.sin(t * 6.5); },
  bray: (o, k, t) => { o.nod -= k * 30 * Math.abs(Math.sin(t * 4.4)); o.lean += k * 2 * Math.sin(t * 8.8); },
  snore: (o, k, t) => { o.y += k * 0.025 * Math.sin(t * 2.4); o.lean += k * 1.4 * Math.sin(t * 2.4); },
  jingle: (o, k, t) => { o.R += k * 13 * Math.sin(t * 22); o.y += k * 0.015 * Math.abs(Math.sin(t * 11)); },
  shake: (o, k, t) => { o.lean += k * 2.4 * Math.sin(t * 34); },
};

const list = (m) => (Array.isArray(m) ? m : m ? [m] : []);

/**
 * Plays one tale. set: the anchors of sets.js, those with an id are the cast. onSound(kind, x): 'step', 'land', 'rise'
 * or 'sink'. The pose to draw is left on each anchor: a.now (same keys as a pose, gestures and walking included).
 */
export function createAct(act, set, onSound = () => {}) {
  const cast = set.filter((a) => a.id), ids = Object.fromEntries(cast.map((a) => [a.id, a]));
  // the settled pose of everyone at every line: each line only writes what changes
  const poses = [];
  const merge = (prev, moves) => Object.fromEntries(cast.map((a) => {
    const p = { ...prev[a.id] };
    for (const m of list(moves[a.id])) for (const k of KEYS) if (m[k] !== undefined) p[k] = m[k];
    return [a.id, p];
  }));
  poses.push(merge(Object.fromEntries(cast.map((a) => [a.id, { ...REST, x: a.x, z: a.z, y: a.y ?? 0 }])), act.open));
  for (const line of act.lines) poses.push(merge(poses[poses.length - 1], line));
  const lightAt = (i) => { const l = act.lines[i]?.light; return Array.isArray(l) ? l[l.length - 1][1] : l ?? 0; };

  let cur = -1, clock = 0, light = 0, lights = [], steps = 0;
  const st = new Map(cast.map((a) => [a, { p: { ...poses[0][a.id] }, queue: [], walk: 0, phase: 0, act: null }]));
  for (const a of cast) a.now = { ...poses[0][a.id] };

  const walkTime = (from, m) => clamp(Math.hypot((m.x ?? from.x) - from.x, (m.z ?? from.z) - from.z) / PACE, 0.4, 2.4);

  /** Line i is on the card. who: the anchor id that speaks it, if any. */
  function go(i, who) {
    i = clamp(i, -1, act.lines.length - 1);
    if (i === cur) return;
    const forward = i === cur + 1, goal = poses[i + 1], line = act.lines[i] ?? {};
    cur = i; clock = 0;
    let back = 0.45;                                     // everyone takes as long as the farthest walk, so riders stay on
    if (!forward) for (const a of cast) back = Math.max(back, Math.min(1.1, walkTime(st.get(a).p, goal[a.id])));
    for (const a of cast) {
      const s = st.get(a), moves = forward ? list(line[a.id]) : [], g = goal[a.id];
      s.act = null; s.queue = [];
      let t = 0, at = { ...s.p };
      for (const m of moves) {
        const start = t + (m.wait ?? 0), to = {};
        for (const k of KEYS) if (m[k] !== undefined) to[k] = m[k];
        const dur = m.dur ?? walkTime(at, m);
        s.queue.push({ start, dur, to, hop: m.hop ?? 0, act: m.act, hold: m.for });
        Object.assign(at, to); t = start + dur;
      }
      // whatever the moves do not mention but is not where it should be (next was pressed early, or we stepped back)
      const said = new Set(s.queue.flatMap((q) => Object.keys(q.to))), rest = {};
      for (const k of KEYS) if (!said.has(k) && s.p[k] !== g[k]) rest[k] = g[k];
      if (Object.keys(rest).length) s.queue.unshift({ start: 0, dur: back, to: rest, hop: 0 });
      if (a.id === who && !moves.some((m) => m.act) && a.rig) s.act = { name: 'talk', t: 0, hold: 2.8, wait: 0.25 };
    }
    lights = forward && Array.isArray(line.light) ? line.light.map(([at, v]) => ({ at, v })) : [{ at: 0, v: lightAt(i) }];
  }

  /** Straight to line i's settled pose, nothing moving (off the page, or reduced motion). */
  function snap(i) {
    cur = clamp(i, -1, act.lines.length - 1);
    for (const a of cast) { const s = st.get(a); s.p = { ...poses[cur + 1][a.id] }; s.queue = []; s.act = null; s.walk = 0; }
    light = lightAt(cur); lights = [];
    update(0, 0, true);
  }

  function update(dt, time, still = false) {
    clock += dt;
    while (lights.length > 1 && clock >= lights[1].at) lights.shift();
    if (lights.length && clock >= lights[0].at) light += (lights[0].v - light) * (1 - Math.exp(-dt * 3.4));
    for (const a of cast) {
      const s = st.get(a), p = s.p, x0 = p.x, z0 = p.z;
      let hop = 0, jump = false;
      for (const q of s.queue) {
        if (clock < q.start || q.done) continue;
        if (!q.from) {
          q.from = { ...p };
          if (q.act) s.act = { name: q.act, t: 0, hold: q.hold ?? 2.8, wait: 0 };
          if (q.to.up !== undefined && q.dur > 0 && q.to.up !== p.up) onSound(q.to.up > p.up ? 'rise' : 'sink', p.x);
          jump = q.dur === 0;
        }
        const u = q.dur > 0 ? clamp((clock - q.start) / q.dur, 0, 1) : 1, e = ease(u);
        for (const k in q.to) {
          const f = q.from[k], g = q.to[k];
          if (SWAP[k]) p[k] = u >= 0.5 ? g : f;
          else if (k === 'up' || k === 'fold') p[k] = f + (g - f) * (g > f ? spring(u) : u * u);
          else p[k] = f + (g - f) * e;
        }
        if (q.hop) { hop = q.hop * 4 * u * (1 - u); if (u >= 1) onSound('land', p.x); }
        if (u >= 1) { Object.assign(p, q.to); q.done = true; }
      }
      const o = Object.assign(a.now, p);
      o.y += hop;
      // walking: driven by the ground covered, so feet never slide
      const d = jump ? 0 : Math.hypot(p.x - x0, p.z - z0), walking = dt > 0 && d / dt > 0.12 && !hop ? 1 : 0;
      s.walk += (walking - s.walk) * (1 - Math.exp(-dt * 14));
      const beat = Math.floor(s.phase / Math.PI);
      s.phase += d * 10.5;
      const w = s.walk, stride = Math.sin(s.phase), dir = Math.sign(p.x - x0);
      o.stride = w * stride;
      if (w > 0.01) {
        const riding = p.sit || (!a.rig && !a.legs);
        o.y += w * (riding ? 0.012 : 0.03) * Math.abs(stride);
        if (a.rig && !p.sit) { o.lean += w * 2.6 * stride; o.L += w * 12 * stride; o.R -= w * 12 * stride; }
        if (a.rig && walking) o.yaw += w * 16 * dir;
        if (walking && (a.legs || (a.rig && !p.sit)) && Math.floor(s.phase / Math.PI) !== beat) onSound('step', p.x, steps++);
      }
      if (s.act) {
        const g = s.act; g.t += dt;
        const t = g.t - g.wait, k = clamp(t / 0.2, 0, 1) * clamp((g.hold - t) / 0.5, 0, 1);
        if (t > g.hold) s.act = null; else if (t > 0) GESTURES[g.name](o, k, t);
      }
      if (a.legs && !still) o.nod += 2 * Math.sin(time * 1.1);      // the donkey is never quite still
      dress(a, o);
    }
  }

  /** Put the pose on the joints (the stage places the piece itself). */
  function dress(a, o) {
    if (a.rig) {
      armTo(a.rig.arms[0], -1, o.L); armTo(a.rig.arms[1], 1, o.R);
      a.rig.feet.forEach((f, i) => { f.rotation.z = (i ? -1 : 1) * o.stride * 0.3; f.visible = !o.sit; });
      a.rig.stand.visible = !o.sit; if (a.rig.sit) a.rig.sit.visible = !!o.sit;
      for (const name in a.rig.props) {   // a thing in the hand hangs upright, a stick turns with the arm
        const h = a.rig.props[name]; h.group.visible = o.has === name;
        if (h.level) h.group.rotation.z = -h.arm.rotation.z;
      }
    } else if (a.legs) {
      a.legs.legs.forEach((l, i) => { l.rotation.z = (i % 3 ? -1 : 1) * o.stride * 0.34; });
      a.legs.neck.rotation.z = -o.nod * RAD;
    }
  }

  snap(-1);
  return {
    go, snap, update, ids,
    line: () => cur,
    light: () => light,
    /** True while a move or a change of light (not a gesture) is still to come or playing. */
    busy: () => lights.length > 1 || (lights.length > 0 && Math.abs(light - lights[0].v) > 0.02) || [...st.values()].some((s) => s.queue.some((q) => !q.done)),
    /** Where someone stands once line i has played: the talk card goes there. */
    at: (id, i) => poses[clamp(i, -1, act.lines.length - 1) + 1][id],
  };
}
