// What stands on each spread. Every entry is one hinged piece: built in kit units, scaled onto the page, hinged at
// (x, z) on the page (x < 0 left page, x > 0 right page; z < 0 far, z > 0 near the reader). speaker: the name this
// piece answers to in the tale's talk (story.ts), so the talk card can stand over it; Joha defaults to the hero. id: the
// name it acts under (acts.js moves it line by line). Pieces fold flat toward the middle of the page when the book closes
// and stand back up as it opens. sway: how much the wind moves it. life: a small idle movement of its own (LIFE). lamp: it
// sheds light at night, { y: height of the flame in kit units, color, power, day: how much of it by day }.
import * as THREE from 'three';
import { TALES } from './tales/index.js';

export const UNIT = 0.37; // kit units -> world units (Joha ~1.35 tall on a 5.9-wide page)

/** Idle life, kept small and slow: t seconds, p a phase per piece. Returns [tip in radians, lift in world units]. */
export const LIFE = {
  peck: (t, p) => { const u = (t * 0.22 + p) % 1; return [u < 0.2 ? -0.42 * Math.max(0, Math.sin(u * 5 * Math.PI * 4)) * Math.sin(u * 5 * Math.PI) : 0, 0]; },
  flicker: (t, p) => [0.05 * Math.sin(t * 7.3 + p * 9) + 0.03 * Math.sin(t * 12.1 + p * 5), 0.006 * Math.sin(t * 9 + p * 7)],
  flutter: (t, p) => [0.12 * Math.sin(t * 2.1 + p * 6), 0.07 * Math.sin(t * 1.3 + p * 6)],
  wisp: (t, p) => [0.09 * Math.sin(t * 1.5 + p * 6), 0.03 * Math.sin(t * 0.9 + p * 6)],
  rock: (t, p) => [0.035 * Math.sin(t * 1.4 + p * 6), 0],
  wave: (t, p) => [0.02 * Math.sin(t * 0.9 + p * 6), 0.025 * Math.sin(t * 1.2 + p * 9)],
};

/**
 * Build one chapter's set: a holder per piece (placed on its leaf every frame), a hinge under it (folds about the
 * piece's base line), the scaled piece. Returns anchors with what the stage needs to fold and place them; those with an
 * id are the cast that acts.js moves. A generator: it yields after every piece, so a set can be built between frames.
 */
export function* buildSet(id) {
  const built = [];
  for (const [i, a] of TALES[id].set.entries()) {
    const piece = a.make(), rig = piece.userData.rig;
    const box = new THREE.Box3().setFromObject(piece);
    const height = Math.max(0.2, box.max.y) * UNIT * a.scale;
    const halfWidth = Math.max(0.1, Math.abs(box.min.x), Math.abs(box.max.x)) * UNIT * a.scale;
    const holder = new THREE.Group();
    const hinge = new THREE.Group();
    const turn = new THREE.Group(); turn.rotation.y = a.yaw;
    const scaled = new THREE.Group(); scaled.scale.setScalar(UNIT * a.scale);
    scaled.add(piece); turn.add(scaled); hinge.add(turn); holder.add(hinge);
    holder.userData.anchor = i;
    // a piece that sinks into the page is cut off at the paper by its own plane
    let slot = null;
    if (a.id) {
      slot = new THREE.Plane(new THREE.Vector3(0, 1, 0), 1e3);
      piece.traverse((m) => { if (m.isMesh) for (const mat of [m.material].flat()) { mat.clippingPlanes = [slot]; mat.clipShadows = true; } });
    }
    built.push({
      ...a, holder, hinge, turn, scaled, piece, height, halfWidth, slot, lift: 1,
      rig: rig?.arms ? rig : null, legs: rig?.legs ? rig : null,   // a person's joints, or the donkey's
      dir: a.z < -0.1 ? 1 : -1,       // far pieces fold toward the reader, near pieces away: both lie flat on the page
      stack: 0.004 + i * 0.0016,      // flat pieces never share a plane
      head: piece.userData.head || null,
      phase: (i * 0.618) % 1,
    });
    yield;
  }
  return built;
}
