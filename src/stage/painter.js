// Watercolour scenery. Behind the book, each tale's world is painted loosely on a sheet of paper (sky, far hills, a
// few landmarks of the story) and fades out into bare paper at the edges, like a page of an illustrated book. It is
// kept pale and low in contrast: the pop-up is the subject, the painting is only the world it sits in.
export const PI = Math.PI;
export const SW = 1600, SH = 1000;   // backdrop canvas, shown with object-fit: cover
export const GROUND_SIZE = 34;       // world units of the shadow catcher under the book (centred on the spine)

export function rand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const gauss = (r) => (r() + r() + r() - 1.5) * 1.15;
export function rgba(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

// recursive midpoint displacement: every vertex carries its own variance, so some stretches of an edge stay calm and
// others bloom, which is what pigment does on damp paper
function deform(pts, depth, r) {
  let p = pts;
  for (let d = 0; d < depth; d++) {
    const out = [];
    for (let i = 0; i < p.length; i++) {
      const a = p[i], b = p[(i + 1) % p.length];
      out.push(a);
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]), v = (a[2] + b[2]) / 2;
      out.push([(a[0] + b[0]) / 2 + gauss(r) * len * v * 0.5, (a[1] + b[1]) / 2 + gauss(r) * len * v * 0.5, v * (0.55 + r() * 0.5)]);
    }
    p = out;
  }
  return p;
}
function trace(g, pts) {
  g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
  g.closePath();
}

export const ellipse = (cx, cy, rx, ry, n = 16, v) => Array.from({ length: n }, (_, i) => {
  const a = (i / n) * 2 * PI; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, v];
});
export const rect = (x0, y0, x1, y1, v) => [[x0, y0, v], [x1, y0, v], [x1, y1, v], [x0, y1, v]];

/** A painter bound to one canvas: washes, strokes and the small vocabulary of things the tales need. */
export function painter(g, seed) {
  const r = rand(seed);
  const k = { g, r };

  /** One shape laid in many thin, slightly different glazes: the middle evens out, the edge blooms and pools. */
  k.wash = (shape, fill, { v = 0.25, alpha = 0.06, layers = 18, rim = 0.1, rimWidth = 1.3 } = {}) => {
    // a gradient laid in many faint glazes rounds to the same 8-bit steps every time and bands; lay the same total
    // density in a few stronger glazes instead
    if (typeof fill !== 'string' && layers > 2) { const total = 1 - (1 - alpha) ** layers; layers = 2; alpha = 1 - (1 - total) ** (1 / 2); }
    const base = deform(shape.map((p) => [p[0], p[1], p[2] ?? v]), 3, r);
    g.save();
    g.fillStyle = fill;
    g.globalAlpha = alpha;
    for (let i = 0; i < layers; i++) { trace(g, deform(base, 2, r)); g.fill(); }
    if (rim) { g.globalAlpha = rim; g.strokeStyle = fill; g.lineWidth = rimWidth; trace(g, base); g.stroke(); }
    g.restore();
  };
  /** A vertical gradient (top colour to bottom colour), for skies and for things whose feet melt into the ground. */
  k.vgrad = (y0, y1, c0, c1) => { const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, c0); gr.addColorStop(1, c1); return gr; };
  k.rgrad = (x, y, r0, r1, c0, c1) => { const gr = g.createRadialGradient(x, y, r0, x, y, r1); gr.addColorStop(0, c0); gr.addColorStop(1, c1); return gr; };

  /** A range of hills or mountains: a jagged (sharp > 0.5) or rolling top edge, fading into the ground at its feet. */
  k.ridge = ({ y, amp, color, base = y + 90, peaks = 5, sharp = 0.6, x0 = -80, x1 = SW + 80, n = 36, alpha = 0.07, layers = 16, fade = 0 }) => {
    const ps = Array.from({ length: peaks }, () => ({ x: x0 + r() * (x1 - x0), h: 0.35 + r() * 0.65, w: (x1 - x0) / peaks * (0.4 + r() * 0.6) }));
    const top = [];
    for (let i = 0; i <= n; i++) {
      const x = x0 + ((x1 - x0) * i) / n;
      let h = 0;
      for (const p of ps) { const d = Math.abs(x - p.x) / p.w; h = Math.max(h, p.h * Math.max(0, sharp > 0.5 ? 1 - d : Math.cos(Math.min(1, d) * PI / 2))); }
      top.push([x, y - amp * h + gauss(r) * amp * 0.04, 0.07]);
    }
    const shape = [...top, [x1, base, 0.3], [x0, base, 0.3]];
    k.wash(shape, k.vgrad(y - amp, base, color, rgba(color.slice(0, 7), fade)), { alpha, layers, rim: 0.08 });
  };
  /** A loose brush line: the same path laid a few times, each a little off, thinning toward its end. */
  k.stroke = (pts, width, color, { alpha = 0.35, passes = 4, taper = 0.5 } = {}) => {
    g.save(); g.strokeStyle = color; g.lineCap = 'round'; g.lineJoin = 'round';
    for (let s = 0; s < passes; s++) {
      g.globalAlpha = alpha / (1 + s * 0.35);
      for (let i = 1; i < pts.length; i++) {
        const t = i / (pts.length - 1);
        g.lineWidth = Math.max(0.6, width * (1 - taper * t) * (0.75 + r() * 0.4));
        g.beginPath();
        g.moveTo(pts[i - 1][0] + gauss(r) * 0.8, pts[i - 1][1] + gauss(r) * 0.8);
        g.lineTo(pts[i][0] + gauss(r) * 0.8, pts[i][1] + gauss(r) * 0.8);
        g.stroke();
      }
    }
    g.restore();
  };
  const curve = (x0, y0, cx, cy, x1, y1, n = 10) => Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, m = 1 - t; return [m * m * x0 + 2 * m * t * cx + t * t * x1, m * m * y0 + 2 * m * t * cy + t * t * y1];
  });
  k.curve = curve;

  // ---- realistic brushes: everything below is built from washes, dabs and fine strokes ----------------------------
  const line = (x0, y0, x1, y1, w, color, a) => {
    g.save(); g.globalAlpha = a; g.strokeStyle = color; g.lineWidth = w; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.restore();
  };
  /** One brush dab: a small irregular blot whose edge dries a little darker. */
  k.dab = (x, y, rx, ry, color, a = 0.5, rot = r() * PI) => {
    const c = Math.cos(rot), s = Math.sin(rot);
    const pts = deform(ellipse(0, 0, rx, ry, 7, 0.3).map(([px, py, v]) => [x + px * c - py * s, y + px * s + py * c, v]), 2, r);
    g.save(); g.globalAlpha = a; g.fillStyle = color; trace(g, pts); g.fill();
    g.globalAlpha = a * 0.5; g.strokeStyle = color; g.lineWidth = 0.8; g.stroke(); g.restore();
  };
  /** A soft, wet-in-wet puff: one radial gradient, so it never bands. */
  const puff = (x, y, rad, color, a) => {
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, rgba(color, a)); gr.addColorStop(0.6, rgba(color, a * 0.55)); gr.addColorStop(1, rgba(color, 0));
    g.save(); g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); g.restore();
  };
  k.puff = puff;

  /** A cumulus with a clean edge: a flat, cool shadow along its base, rounded lobes on top, a crisp rim. */
  k.cloud = (x, y, w, { light = '#ffffff', shade = '#a9b8c9', a = 1 } = {}) => {
    k.wash(ellipse(x + w * 0.04, y + w * 0.035, w * 0.48, w * 0.06, 16, 0.08), shade, { alpha: 0.32 * a, layers: 2, rim: 0.3 * a });
    const lobes = 5;
    if (a < 1) {      // a thin night cloud is one sheet: its lobes must not show through one another
      const E = Array.from({ length: lobes }, (_, i) => { const t = (i + 0.5) / lobes, hh = Math.sin(t * PI), ry = w * (0.06 + 0.07 * hh); return [(t - 0.5) * w * 0.82, -ry * 0.55, w * (0.1 + 0.08 * hh), ry]; });
      const top = (u) => Math.max(...E.map(([ex, ey, rx, ry]) => { const q = 1 - ((u - ex) / rx) ** 2; return q > 0 ? -ey + ry * Math.sqrt(q) : 0; })), m = 48, pts = [];
      for (let i = 0; i <= m; i++) { const u = (i / m - 0.5) * w; pts.push([x + u, y - top(u), 0.02]); }
      for (let i = m; i >= 0; i--) { const u = (i / m - 0.5) * w; pts.push([x + u, y + w * 0.045 * Math.sqrt(Math.max(0, 1 - (2 * u / w) ** 2)), 0.02]); }
      k.wash(pts, light, { alpha: 0.6 * a, layers: 2, rim: 0.35 * a, rimWidth: 1 });
      return;
    }
    for (let i = 0; i < lobes; i++) {
      const t = (i + 0.5) / lobes, hh = Math.sin(t * PI), rx = w * (0.1 + 0.08 * hh), ry = w * (0.06 + 0.07 * hh);
      k.wash(ellipse(x + (t - 0.5) * w * 0.82, y - ry * 0.55, rx, ry, 14, 0.06), light, { alpha: 0.6 * a, layers: 2, rim: 0.35 * a, rimWidth: 1 });
    }
  };
  k.birds = (x, y, n, color = '#5d6670') => {
    for (let i = 0; i < n; i++) {
      const bx = x + gauss(r) * 60, by = y + gauss(r) * 24, s = 5 + r() * 5;
      g.save(); g.globalAlpha = 0.6; g.strokeStyle = color; g.lineWidth = 1.5; g.lineCap = 'round';
      g.beginPath(); g.moveTo(bx - s, by - s * 0.2); g.quadraticCurveTo(bx - s * 0.45, by - s * 0.7, bx, by);
      g.quadraticCurveTo(bx + s * 0.45, by - s * 0.7, bx + s, by - s * 0.25); g.stroke(); g.restore();
    }
  };

  /**
   * A mountain range lit from the upper left: a silhouette, then (clipped to it) shadowed right-hand faces, gullies
   * running down from the crest and a few lit faces, fading into haze at its feet.
   */
  k.mountains = ({ y, amp, color, shade, light, base = y + 110, peaks = 5, sharp = 0.8, alpha = 0.85, fadeTo = 0.15, detail = 1 }) => {
    const x0 = -80, x1 = SW + 80, n = 80;
    const ps = Array.from({ length: peaks }, (_, i) => ({ x: x0 + (x1 - x0) * (i + 0.2 + r() * 0.6) / peaks, h: 0.4 + r() * 0.6, w: (x1 - x0) / peaks * (0.6 + r() * 0.6) }));
    const hAt = (x) => { let h = 0; for (const p of ps) { const d = Math.abs(x - p.x) / p.w; h = Math.max(h, p.h * Math.max(0, sharp > 0.5 ? 1 - d ** 0.9 : Math.cos(Math.min(1, d) * PI / 2))); } return h; };
    const top = [];
    for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n; top.push([x, y - amp * hAt(x) + gauss(r) * amp * 0.025, 0.015]); }
    const sil = deform([...top, [x1, base, 0.05], [x0, base, 0.05]], 2, r);
    g.save();
    g.globalAlpha = alpha; g.fillStyle = k.vgrad(y - amp, base, color, rgba(color, fadeTo)); trace(g, sil); g.fill();
    g.clip();
    for (const p of ps) {
      const ay = y - amp * hAt(p.x);
      const face = deform([[p.x, ay - 4, 0.02], [p.x + p.w * (0.7 + r() * 0.3), base, 0.12], [p.x + p.w * 0.08 * gauss(r), base, 0.12]], 3, r);
      g.globalAlpha = 0.5; g.fillStyle = k.vgrad(ay, base, shade, rgba(shade, 0)); trace(g, face); g.fill();
      for (let c = 0; c < 9 * detail; c++) {   // gullies: jagged lines falling from the crest
        let gx = p.x + gauss(r) * p.w * 0.35, gy = y - amp * hAt(gx) + 3;
        const len = (base - gy) * (0.3 + r() * 0.4), steps = 7, right = gx > p.x, col = right ? shade : light;
        for (let s = 0; s < steps; s++) {
          const nx = gx + gauss(r) * 5 + (right ? 3 : -3), ny = gy + len / steps;
          line(gx, gy, nx, ny, 1.4 * (1 - s / steps) + 0.4, col, (right ? 0.3 : 0.35) * (1 - s / steps));
          gx = nx; gy = ny;
        }
      }
      if (light) for (let c = 0; c < 3; c++) {   // sunlit faces on the left
        const lx = p.x - p.w * (0.1 + r() * 0.3), ly = y - amp * hAt(lx) + 6;
        k.dab(lx, ly + 18, 10 + r() * 14, 22 + r() * 20, light, 0.18, 0.3 + gauss(r) * 0.2);
      }
    }
    g.restore();
  };
  k.mist = () => {};   // (haze puffs muddied the sheet; ranges are parted by their own fades)
  /** Rolling ground (dunes or fields), the lee sides shaded, with fine ripple strokes. */
  k.dunes = ({ y, amp, color, shade, light, base = y + 160, peaks = 3, ripples = 40 }) => {
    const ps = Array.from({ length: peaks }, (_, i) => ({ x: -80 + (SW + 160) * (i + r()) / peaks, h: 0.5 + r() * 0.5, w: SW / peaks * (0.8 + r() * 0.6) }));
    const hAt = (x) => { let h = 0; for (const p of ps) h = Math.max(h, p.h * Math.cos(Math.min(1, Math.abs(x - p.x) / p.w) * PI / 2) ** 2); return h; };
    const top = []; for (let i = 0; i <= 50; i++) { const x = -80 + (SW + 160) * i / 50; top.push([x, y - amp * hAt(x), 0.01]); }
    const sil = [...top, [SW + 80, base, 0.05], [-80, base, 0.05]];
    g.save(); g.globalAlpha = 0.85; g.fillStyle = k.vgrad(y - amp, base, color, rgba(color, 0.35)); trace(g, sil); g.fill(); g.clip();
    for (const p of ps) {   // the lee side of each dune: a band hugging the crest, deepest just under it
      const crest = [], under = [], depth = amp * p.h * 0.55;
      for (let i = 0; i <= 12; i++) {
        const x = p.x + p.w * 0.75 * (i / 12), cy = y - amp * hAt(x);
        crest.push([x, cy, 0.01]); under.push([x - 6, cy + depth * Math.sin((1 - i / 12) * PI / 2) * (0.6 + 0.4 * (1 - i / 12)) + 2, 0.08]);
      }
      g.globalAlpha = 0.32; g.fillStyle = shade;
      trace(g, deform([...crest, ...under.reverse()], 2, r)); g.fill();
    }
    for (let i = 0; i < ripples; i++) {
      const x = r() * SW, yy = y - amp * hAt(x) + 8 + r() * (base - y) * 0.6, L = 30 + r() * 70;
      g.globalAlpha = 0.25; g.strokeStyle = r() < 0.5 ? shade : light; g.lineWidth = 1;
      g.beginPath(); g.moveTo(x, yy); g.quadraticCurveTo(x + L / 2, yy - 4, x + L, yy + 2); g.stroke();
    }
    g.restore();
  };
  /** Foliage with a clean silhouette: a body wash with a crisp rim, then dabs kept inside it (lit upper left, darker
   *  lower right), so the crown reads as one shape and never as a blur. */
  k.foliage = (cx, cy, rx, ry, leaf, dark, { n = 70, a = 1 } = {}) => {
    const body = deform(ellipse(cx, cy, rx, ry, 14, 0.18), 3, r);
    g.save();
    g.globalAlpha = 0.85 * a; g.fillStyle = leaf[1]; trace(g, body); g.fill();
    g.clip();
    for (let i = 0; i < n * 0.6; i++) {
      const u = gauss(r) * 0.5, v = gauss(r) * 0.5, lit = -u * 0.6 - v * 0.9 + gauss(r) * 0.25;
      if (lit > 0.25) k.dab(cx + u * rx, cy + v * ry, rx * (0.12 + r() * 0.08), ry * (0.1 + r() * 0.06), leaf[2], 0.7 * a);
    }
    for (let i = 0; i < n * 0.5; i++) k.dab(cx + (0.25 + gauss(r) * 0.3) * rx, cy + (0.35 + gauss(r) * 0.25) * ry, rx * 0.14, ry * 0.11, dark, 0.55 * a);
    g.restore();
    g.save(); g.globalAlpha = 0.5 * a; g.strokeStyle = dark; g.lineWidth = 1.1; trace(g, body); g.stroke(); g.restore();
  };
  /** A broadleaf tree (olive, fig): a leaning trunk forking into branches, a foliage cluster on each. */
  k.tree = (x, y, h, { leaf = ['#6d8a4e', '#8fa864', '#bfc884'], dark = '#45603a', trunk = '#6e5640', bark = '#4a3a2c', a = 1, spread = 1 } = {}) => {
    const fx = x + gauss(r) * h * 0.05, fy = y - h * 0.45;
    k.stroke(curve(x, y, x - h * 0.06, y - h * 0.25, fx, fy, 8), h * 0.07, trunk, { alpha: 0.85 * a, passes: 2, taper: 0.45 });
    k.stroke(curve(x + h * 0.02, y, x - h * 0.03, y - h * 0.25, fx + h * 0.015, fy, 8), h * 0.025, bark, { alpha: 0.6 * a, passes: 1, taper: 0.4 });
    const ends = [[fx, fy - h * 0.15]];
    for (let b = 0; b < 4; b++) {
      const ang = -PI / 2 + (b - 1.5) * 0.55 * spread + gauss(r) * 0.12, L = h * (0.25 + r() * 0.15);
      const ex = fx + Math.cos(ang) * L * spread, ey = fy + Math.sin(ang) * L;
      k.stroke(curve(fx, fy, (fx + ex) / 2 + gauss(r) * 6, (fy + ey) / 2, ex, ey, 6), h * 0.028, trunk, { alpha: 0.8 * a, passes: 1, taper: 0.6 });
      ends.push([ex, ey]);
    }
    k.dab(x + h * 0.15, y + 2, h * 0.35 * spread, h * 0.04, dark, 0.22 * a, 0);   // its shadow on the ground
    for (const [ex, ey] of ends) k.foliage(ex, ey - h * 0.05, h * 0.2 * spread, h * 0.15, leaf, dark, { n: 55, a });
  };
  /** A cypress: a tall, clean flame shape, lit down its left edge, shaded down its right. */
  k.cypress = (x, y, h, { leaf = ['#4f6d45', '#64844f', '#93a86c'], dark = '#2f4630', a = 1 } = {}) => {
    const w = h * 0.12, prof = (t) => w * Math.sin(Math.pow(t, 0.7) * PI) * (1 - t * 0.25);
    const pts = [];
    for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push([x + prof(t), y - h * t, 0.06]); }
    for (let i = 14; i >= 0; i--) { const t = i / 14; pts.push([x - prof(t), y - h * t, 0.06]); }
    const body = deform(pts, 2, r);
    k.dab(x + h * 0.08, y + 1, h * 0.12, h * 0.02, dark, 0.25 * a, 0);
    g.save();
    g.globalAlpha = 0.9 * a; g.fillStyle = leaf[1]; trace(g, body); g.fill();
    g.clip();
    g.globalAlpha = 0.55 * a; g.fillStyle = dark; g.fillRect(x + w * 0.05, y - h, w * 2, h);
    for (let i = 0; i < h * 0.18; i++) {
      const t = r() * 0.95, py = y - h * t;
      k.dab(x - prof(t) * (0.2 + r() * 0.6), py, w * 0.28, w * 0.16, leaf[2], 0.6 * a, -0.4);
    }
    g.restore();
    g.save(); g.globalAlpha = 0.5 * a; g.strokeStyle = dark; g.lineWidth = 1; trace(g, body); g.stroke(); g.restore();
  };
  /** A date palm: a ringed, curving trunk; arching fronds of fine leaflets; a few dead fronds and dates. */
  k.palm = (x, y, h, lean = 0, { trunk = '#8a6a4a', bark = '#5a4430', leaf = ['#5b8448', '#7ea25a', '#aebf72'], dark = '#3c5a32', a = 1 } = {}) => {
    const tx = x + lean * h, ty = y - h, sp = curve(x, y, x + lean * h * 0.1, y - h * 0.55, tx, ty, 22);
    for (let i = 1; i < sp.length; i++) {
      const w = h * 0.048 * (1 - (i / sp.length) * 0.35);
      line(sp[i - 1][0], sp[i - 1][1], sp[i][0], sp[i][1], w, trunk, 0.9 * a);
      line(sp[i - 1][0] + w * 0.25, sp[i - 1][1], sp[i][0] + w * 0.25, sp[i][1], w * 0.45, bark, 0.45 * a);
      if (i > 1) line(sp[i][0] - w * 0.5, sp[i][1], sp[i][0] + w * 0.5, sp[i][1] + 2.5, 1.1, bark, 0.6 * a);   // leaf-base rings
    }
    k.dab(x + h * 0.12, y + 2, h * 0.3, h * 0.035, dark, 0.2 * a, 0);
    for (let i = 0; i < 4; i++) {   // dead fronds hanging under the crown
      const ang = PI / 2 + (i - 1.5) * 0.5, L = h * 0.22;
      k.stroke(curve(tx, ty, tx + Math.cos(ang) * L * 0.6, ty + L * 0.2, tx + Math.cos(ang) * L, ty + Math.sin(ang) * L, 6), 3, '#9c7a4e', { alpha: 0.6 * a, passes: 1, taper: 0.7 });
    }
    for (let i = 0; i < 12; i++) {
      const ang = -PI / 2 + (i - 5.5) * 0.3 + gauss(r) * 0.07, L = h * (0.34 + r() * 0.12), side = Math.abs(Math.cos(ang));
      const ex = tx + Math.cos(ang) * L, ey = ty + Math.sin(ang) * L * 0.45 + L * 0.45 * side;
      const mx = tx + Math.cos(ang) * L * 0.55, my = ty + Math.sin(ang) * L * 0.7 - L * 0.08;
      const rach = curve(tx, ty, mx, my, ex, ey, 18);
      for (let j = 1; j < rach.length; j++) line(rach[j - 1][0], rach[j - 1][1], rach[j][0], rach[j][1], 2.2 * (1 - j / rach.length) + 0.6, dark, 0.8 * a);
      for (let j = 2; j < rach.length; j++) {
        const [px, py] = rach[j], [qx, qy] = rach[j - 1], tg = Math.atan2(py - qy, px - qx), t = j / rach.length;
        const len = L * 0.2 * Math.sin(t * PI * 0.85 + 0.25);
        for (const sgn of [-1, 1]) {
          const da = tg + sgn * 0.75, lx = px + Math.cos(da) * len, ly = py + Math.sin(da) * len + len * 0.35;
          line(px, py, lx, ly, 1.8, leaf[sgn < 0 ? 2 - (j % 2) : (j % 3 === 0 ? 0 : 1)], 0.75 * a);
        }
      }
    }
    for (let i = 0; i < 7; i++) k.dab(tx + gauss(r) * h * 0.04, ty + h * 0.05 + r() * h * 0.05, 3, 3, r() < 0.5 ? '#c9772e' : '#a85a26', 0.8 * a);
  };
  /** A rock: a lit top, a shaded flank, a dark rim and a contact shadow. */
  k.rock = (x, y, s, { color = '#a89a88', light = '#d8ccb8', dark = '#5f5447', a = 1 } = {}) => {
    k.dab(x + s * 0.25, y + 1, s * 1.15, s * 0.22, dark, 0.3 * a, 0);
    const body = deform([[x - s, y, 0.05], [x - s * 0.8, y - s * 0.55, 0.12], [x - s * 0.2, y - s * 0.85, 0.12], [x + s * 0.55, y - s * 0.6, 0.12], [x + s, y, 0.05]], 2, r);
    g.save(); g.globalAlpha = 0.92 * a; g.fillStyle = color; trace(g, body); g.fill(); g.clip();
    g.globalAlpha = 0.55 * a; g.fillStyle = light; trace(g, deform(ellipse(x - s * 0.35, y - s * 0.6, s * 0.55, s * 0.3, 8, 0.2), 2, r)); g.fill();
    g.globalAlpha = 0.5 * a; g.fillStyle = dark; trace(g, deform([[x + s * 0.1, y - s, 0.1], [x + s * 1.2, y - s, 0.1], [x + s * 1.2, y + 2, 0.1], [x + s * 0.3, y + 2, 0.1]], 2, r)); g.fill();
    g.restore();
    g.save(); g.globalAlpha = 0.45 * a; g.strokeStyle = dark; g.lineWidth = 1; trace(g, body); g.stroke(); g.restore();
  };
  /** A tuft of grass: fine curved blades. */
  k.grass = (x, y, s, colors = ['#6f8a4a', '#9aae62', '#4f6a3a'], a = 1) => {
    for (let i = 0; i < 9; i++) {
      const bx = x + gauss(r) * s * 0.4, ang = -PI / 2 + gauss(r) * 0.45, L = s * (0.6 + r() * 0.7);
      g.save(); g.globalAlpha = 0.7 * a; g.strokeStyle = colors[i % colors.length]; g.lineWidth = 1.3; g.lineCap = 'round';
      g.beginPath(); g.moveTo(bx, y); g.quadraticCurveTo(bx + Math.cos(ang) * L * 0.4, y + Math.sin(ang) * L * 0.6, bx + Math.cos(ang) * L + gauss(r) * 3, y + Math.sin(ang) * L); g.stroke(); g.restore();
    }
  };
  /** A camel and rider far off, as a tiny silhouette. */
  k.camel = (x, y, s, color = '#8a6a50', a = 0.8) => {
    k.dab(x, y - s * 0.75, s * 0.55, s * 0.22, color, a, 0);
    k.dab(x - s * 0.05, y - s * 0.95, s * 0.2, s * 0.15, color, a, 0);              // hump
    line(x + s * 0.45, y - s * 0.8, x + s * 0.7, y - s * 1.15, s * 0.12, color, a);  // neck
    k.dab(x + s * 0.78, y - s * 1.18, s * 0.14, s * 0.08, color, a, 0);             // head
    for (const lx of [-0.35, -0.2, 0.25, 0.4]) line(x + lx * s, y - s * 0.6, x + lx * s + gauss(r), y, s * 0.07, color, a);
    line(x - s * 0.05, y - s * 1.05, x - s * 0.05, y - s * 1.45, s * 0.16, color, a);  // rider
    k.dab(x - s * 0.05, y - s * 1.52, s * 0.09, s * 0.09, color, a, 0);
  };
  /** A house seen from afar: lit face, shaded side, roof, door, windows and a cast shadow. */
  k.house = (x, y, w, h, { wall = '#f3e7d2', side = '#c9bcb8', roof = null, door = '#7b5a48', win = '#6d5a52', a = 1 } = {}) => {
    k.dab(x + w * 0.9, y + 1, w * 0.7, h * 0.08, '#6a5a50', 0.2 * a, 0);
    k.wash(rect(x, y - h, x + w, y, 0.02), wall, { alpha: 0.45 * a, layers: 3, rim: 0.2 * a });
    k.wash(rect(x + w, y - h + 1, x + w * 1.3, y, 0.02), side, { alpha: 0.45 * a, layers: 3, rim: 0.2 * a });
    if (roof) {
      k.wash([[x - w * 0.06, y - h, 0.02], [x + w * 0.5, y - h - w * 0.36, 0.02], [x + w * 1.36, y - h, 0.02]], roof, { alpha: 0.5 * a, layers: 3, rim: 0.3 * a });
      line(x - w * 0.06, y - h + 1, x + w * 1.36, y - h + 1, 1.2, '#5a3a2a', 0.4 * a);
    } else line(x - 1, y - h, x + w * 1.3, y - h, 2, side, 0.6 * a);
    if (door) k.wash(rect(x + w * 0.4, y - h * 0.45, x + w * 0.58, y, 0.02), door, { alpha: 0.5 * a, layers: 2, rim: 0 });
    if (win && w > 26) for (const fx of [0.15, 0.72]) k.wash(rect(x + w * fx, y - h * 0.75, x + w * (fx + 0.12), y - h * 0.55, 0.02), win, { alpha: 0.45 * a, layers: 2, rim: 0 });
  };
  /** A domed building: walls lit and shaded, a dome modelled by a radial wash, a finial. */
  k.dome = (x, y, w, h, wall, dome, a = 1, hi = '#ffffff') => {
    k.wash(rect(x - w / 2, y - h, x + w / 2, y, 0.02), wall, { alpha: 0.45 * a, layers: 3, rim: 0.2 * a });
    k.wash(rect(x + w * 0.15, y - h, x + w / 2, y, 0.02), '#b9a8a4', { alpha: 0.25 * a, layers: 2, rim: 0 });
    const d = []; for (let i = 0; i <= 14; i++) { const t = (i / 14) * PI; d.push([x - Math.cos(t) * w * 0.42, y - h - Math.sin(t) * w * 0.48, 0.02]); }
    k.wash(d, k.rgrad(x - w * 0.15, y - h - w * 0.3, 1, w * 0.6, rgba(hi, 0.9), dome), { alpha: 0.55 * a, layers: 2, rim: 0.3 * a });
    line(x, y - h - w * 0.48, x, y - h - w * 0.66, 1.5, '#8a6a3a', 0.7 * a);
    k.wash(rect(x - 3, y - h * 0.55, x + 3, y - h * 0.15, 0.02), '#6d5a52', { alpha: 0.45 * a, layers: 2, rim: 0 });
  };
  k.minaret = (x, y, h, wall, cap, a = 1) => {
    const w = h * 0.075;
    k.wash(rect(x - w / 2, y - h, x + w / 2, y, 0.01), wall, { alpha: 0.5 * a, layers: 3, rim: 0.25 * a });
    k.wash(rect(x + w * 0.1, y - h, x + w / 2, y, 0.01), '#b9a8a4', { alpha: 0.3 * a, layers: 2, rim: 0 });
    k.wash(rect(x - w * 0.85, y - h * 0.72, x + w * 0.85, y - h * 0.68, 0.01), cap, { alpha: 0.55 * a, layers: 2, rim: 0 });
    k.wash([[x - w * 0.6, y - h, 0.01], [x, y - h - w * 2.4, 0.01], [x + w * 0.6, y - h, 0.01]], cap, { alpha: 0.55 * a, layers: 3, rim: 0.3 * a });
    for (let i = 0; i < 3; i++) k.wash(rect(x - 1.5, y - h * (0.5 - i * 0.12), x + 1.5, y - h * (0.45 - i * 0.12), 0.01), '#6d5a52', { alpha: 0.5 * a, layers: 1, rim: 0 });
  };
  return k;
}
// ---- the tales --------------------------------------------------------------------------------------------------
// Composition, in a 1600 x 1000 sheet: the book covers the middle (about x 300-1300, y 230-880 on a wide screen),
// so the painting lives in the sky band, along the horizon (y ~ 400) and in the side margins. The title sits top left
// and the page controls along the bottom, so those corners stay pale.

export const H0 = 410;   // horizon

/** Sky, top to horizon, in one smooth gradient wash, plus soft light where the sun stands. */
export function sky(k, top, bottom, glow) {
  k.wash(rect(-60, -60, SW + 60, H0 + 60, 0.08), k.vgrad(0, H0 + 60, top, bottom), { alpha: k.night ? 0.9 : 0.55, layers: 1, rim: 0 });
  if (glow) k.puff(glow[0], glow[1], glow[2], glow[3], glow[4] ?? 0.5);
}
/** Ground from a line down: a band that fades out to bare paper (by day) a little way below. */
export function ground(k, y, top, bottom) {
  const end = k.night ? SH : y + 300;
  k.wash(rect(-60, y, SW + 60, end + 60, 0.04), k.vgrad(y, end, top, k.night ? bottom : top.replace(/,[\d.]+\)$/, ',0)')), { alpha: k.night ? 0.85 : 0.6, layers: 1, rim: 0 });
}
export const DRY = ['#9a9a5a', '#c0b878', '#7a7a44'];
