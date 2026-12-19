// Backdrops the later tales share, built from painter.js: night skies, sleeping streets, towns and fields. k is a painter.
import { H0, PI, SW, rect, sky } from './painter.js';

/** Plants as black shapes against a night sky. */
export const DARK = { trunk: '#1a2140', bark: '#0f1430', leaf: ['#1c2446', '#26305a', '#3a4878'], dark: '#10162e' };
export const DARK_GRASS = ['#1a2244', '#2a3460', '#10162e'];

/** Scattered stars; none within r of (x, y), where a moon or a title stands. */
export function stars(k, n = 150, [x0, y0, r0] = [0, 0, 0], color = '#f4ecd0') {
  for (let i = 0; i < n; i++) {
    const x = k.r() * SW, y = k.r() * (H0 - 30), s = k.r() < 0.08 ? 2.4 : 0.9 + k.r() * 0.9;
    if (Math.hypot(x - x0, y - y0) < r0) continue;
    if (s > 2) k.puff(x, y, 9, color, 0.35);
    k.g.save(); k.g.globalAlpha = 0.35 + k.r() * 0.55; k.g.fillStyle = color; k.g.beginPath(); k.g.arc(x, y, s, 0, 2 * PI); k.g.fill(); k.g.restore();
  }
}
/** A row of sleeping houses and domes with a few lit windows. */
export function litTown(k, y, { n = 17, h = 52, wall = '#323d72', side = '#232b56', dome = '#2a3364', light = 0.55, hi = '#5a66a0' } = {}) {
  const step = (SW + 60) / n;
  for (let i = 0; i < n; i++) {
    const x = -20 + i * step + k.r() * 26, w = step * (0.62 + k.r() * 0.4), hh = h * (0.55 + k.r() * 0.9);
    if (k.r() < 0.25) k.dome(x + w / 2, y, w * 0.9, hh, wall, dome, 0.95, hi); else k.house(x, y, w, hh, { wall, side, door: null, win: null, a: 0.95 });
    for (let j = 0; j < 3; j++) if (k.r() < light) {
      const wx = x + 8 + k.r() * (w - 20), wy = y - hh * (0.25 + k.r() * 0.5);
      k.puff(wx + 4, wy + 5, 20, '#f6c46e', 0.4); k.wash(rect(wx, wy, wx + 7, wy + 10, 0.01), '#fad384', { alpha: 0.85, layers: 1, rim: 0 });
    }
  }
}
/** A day town: houses, some domes, cypresses between them. */
export function town(k, y, { n = 17, h = 56, walls = ['#f3e6d2', '#efdcc6', '#f6ecdd'], domes = ['#d4917a', '#8fb0a0', '#7aa0b4'], dome = 0.35, trees = 0.3, door = null, a = 0.95, x0 = -20, x1 = SW + 40 } = {}) {
  const step = (x1 - x0) / n;
  for (let i = 0; i < n; i++) {
    const x = x0 + i * step + k.r() * 24, w = step * (0.6 + k.r() * 0.42), hh = h * (0.55 + k.r() * 0.8);
    if (k.r() < dome) k.dome(x + w / 2, y, w * 0.9, hh, walls[i % walls.length], domes[i % domes.length], a); else k.house(x, y, w, hh, { wall: walls[i % walls.length], door: k.r() < 0.5 ? door : null, a });
    if (k.r() < trees) k.cypress(x + w * 1.2, y + 2, h * (1.1 + k.r() * 0.6), { a: 0.9 });
  }
}
/** Ploughed and green fields: long bands with rows of little trees. */
export function fields(k, y, colors, { rows = 4, trees = 10, step = 34 } = {}) {
  for (let i = 0; i < rows; i++) {
    const y0 = y + i * step;
    k.ridge({ y: y0, amp: 14, color: colors[i % colors.length], base: y0 + 90, peaks: 3, sharp: 0.2, alpha: 0.16 });
    for (let t = 0; t < trees / (i + 1); t++) { const x = k.r() * SW; k.tree(x, y0 + 12 + k.r() * 8, 26 + i * 12, { a: 0.85 }); }
  }
}
/** A wide calm night: the sky of a tale told after dark. */
export function nightSky(k, top, bottom, glow, hole) { sky(k, top, bottom, glow); stars(k, 150, hole); }
