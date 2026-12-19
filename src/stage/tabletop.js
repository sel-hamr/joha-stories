// The table the closed book lies on, and the light that crosses it.
//   picture   drawn by table-art.js in the manner of the home page's posters, behind everything and covering the window
//   parts     the bits of it that stir, a little: each a sheet of its own laid over the picture
//   light     sun through two arched windows with a pierced screen (by night: a pierced lantern). Its edges break
//             into dots as the posters' shading does. It is laid over the table and the book alike, so both stand in it
//   dust      gold motes that only show where the light falls
// All of it is gone once the book is open.
import * as THREE from 'three';
import { smooth } from './book.js';
import { drawTable, WIDE, TALL } from './table-art.js';

const TAU = Math.PI * 2;

/** One piece of the pierced screen, to be repeated: an eight-pointed star, a small lozenge in each gap between four. */
function starTile() {
  const N = 256, c = document.createElement('canvas'); c.width = c.height = N;
  const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, N, N); g.fillStyle = '#fff';
  const star = (x, y, n, R, r) => { g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, q = i % 2 ? r : R; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill(); };
  star(N / 2, N / 2, 8, 112, 62);
  for (const x of [0, N]) for (const y of [0, N]) star(x, y, 4, 44, 18);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t;
}

/** Two tall arched windows. */
function windowTexture() {
  const N = 1024, c = document.createElement('canvas'); c.width = c.height = N;
  const g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, N, N); g.fillStyle = '#f00';
  for (const x0 of [60, 536]) { const w = 428, r = w / 2; g.beginPath(); g.moveTo(x0, 990); g.lineTo(x0, 40 + r); g.arc(x0 + r, 40 + r, r, Math.PI, 0); g.lineTo(x0 + w, 990); g.closePath(); g.fill(); }
  const tex = new THREE.CanvasTexture(c); tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.anisotropy = 4;
  return tex;
}

// how much light reaches a point of the table; p in hundredths of the book's height from the middle of the picture, y up
const LIGHT = /* glsl */`
  uniform sampler2D uScreen, uStars; uniform float uTime, uNight, uCome;
  float stars(vec2 q, float blur){ float e = .004 * exp2(blur); return .25 * (textureLod(uStars, q + vec2(e, 0.), blur).r + textureLod(uStars, q - vec2(e, 0.), blur).r + textureLod(uStars, q + vec2(0., e), blur).r + textureLod(uStars, q - vec2(0., e), blur).r); }
  float lightAt(vec2 p){
    float day, lamp;
    { // the window's uprights lie along the sun's path; it creeps over the table as one watches
      vec2 d = p - vec2(4. - 16. * (1. - uCome) + .55 * uTime, -2. - 9. * (1. - uCome) + .3 * uTime);
      vec2 q = vec2(dot(d, vec2(.0060, -.0030)), dot(d, vec2(.0033, .0041))) + .5;
      float pane = textureLod(uScreen, q, 2.5).r;   // softer the farther the light has come
      day = pane * smoothstep(.04, .8, stars(q * vec2(6.5, 6.5) + vec2(.11, 0.), mix(1.6, 2.6, clamp(q.y, 0., 1.))));
    }
    { // a lantern hangs beyond the top left corner and swings a little: its stars grow with distance
      vec2 d = p - vec2(-112., 78.); float a = atan(d.y, d.x) + .03 * sin(uTime * .9), r = length(d) + 2. * sin(uTime * 1.27);
      lamp = smoothstep(.04, .8, stars(vec2(a, log(max(r, 1.))) * 5.6, 2.9)) * smoothstep(300., 90., r);
      lamp *= 1. + .06 * sin(uTime * 7.1) * sin(uTime * 4.3) + .04 * sin(uTime * 12.7);
    }
    return clamp(mix(day, lamp, uNight), 0., 1.) * uCome;
  }`;

/** @param {THREE.Scene} scene @param {{ night: boolean, width: number, height: number, dpr: number }} o the window in CSS pixels */
export function makeTable(scene, { night, width, height, dpr }) {
  const G = new THREE.Group(); G.name = 'tabletop'; scene.add(G);
  const tall = width < height, [aw, ah] = tall ? TALL : WIDE;
  const { canvas: drawn, parts } = drawTable(Math.max(width / aw, height / ah), dpr, { tall, night });
  const map = new THREE.CanvasTexture(drawn), screen = windowTexture(), stars = starTile();
  map.minFilter = THREE.LinearMipmapLinearFilter; map.anisotropy = 4;
  const shared = { uScreen: { value: screen }, uStars: { value: stars }, uTime: { value: 0 }, uNight: { value: night ? 1 : 0 }, uCome: { value: 1 }, uFade: { value: 1 }, uSize: { value: new THREE.Vector2(aw, ah) }, uView: { value: new THREE.Vector2(1, 1) }, uPx: { value: 1 } };

  // screen position <-> picture, as object-fit: cover; the picture's height is 119 u when wide, 84 u across when upright
  const COVER = /* glsl */`
    uniform vec2 uSize, uView;
    vec2 cover(){ float a = uView.x / uView.y, b = uSize.x / uSize.y; return a > b ? vec2(1., b / a) : vec2(a / b, 1.); }
    vec2 units(){ return uSize.x > uSize.y ? vec2(119.05 * uSize.x / uSize.y, 119.05) : vec2(84., 84. * uSize.y / uSize.x); }`;
  const sheet = (o) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: shared, transparent: true, depthWrite: false, toneMapped: false, ...o })); m.frustumCulled = false; G.add(m); return m; };

  const picture = sheet({
    uniforms: { ...shared, uMap: { value: map } },
    vertexShader: `${COVER} varying vec2 vUv; void main(){ vUv = .5 + .5 * position.xy * cover(); gl_Position = vec4(position.xy, .99999, 1.); }`,
    fragmentShader: 'varying vec2 vUv; uniform sampler2D uMap; uniform float uFade; void main(){ gl_FragColor = vec4(texture2D(uMap, vUv).rgb, uFade); }',
  });
  picture.renderOrder = -10;

  // laid on so that picture and parts fade as one sheet: the alpha below stays what it was
  const moving = parts.map(({ canvas, box, pivot, s, move }, i) => {
    const tex = new THREE.CanvasTexture(canvas); tex.premultiplyAlpha = true; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.anisotropy = 4;
    const pose = new THREE.Vector4(0, 0, 0, 1);
    const m = sheet({
      uniforms: { ...shared, uMap: { value: tex }, uBox: { value: new THREE.Vector4(...box) }, uPivot: { value: new THREE.Vector2(...pivot) }, uPose: { value: pose } },
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.DstAlphaFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `${COVER} uniform vec4 uBox, uPose; uniform vec2 uPivot; varying vec2 vUv;
        void main(){ vUv = .5 + .5 * position.xy; vec2 p = uBox.xy + uBox.zw * vec2(vUv.x, 1. - vUv.y) - uPivot; float c = cos(uPose.z), s = sin(uPose.z);
          p = uPivot + uPose.xy + uPose.w * vec2(c * p.x - s * p.y, s * p.x + c * p.y);
          gl_Position = vec4((p / uSize * 2. - 1.) * vec2(1., -1.) / cover(), .99999, 1.); }`,
      fragmentShader: `varying vec2 vUv; uniform sampler2D uMap; uniform float uFade;
        void main(){ vec4 c = texture2D(uMap, vUv); gl_FragColor = vec4(c.rgb * uFade, c.a); }`,
    });
    m.renderOrder = -9 + i * 0.01;
    return { tex, pose: (t) => { if (!move) return; const [x, y, deg, k] = move(t); pose.set(x * s, y * s, deg * Math.PI / 180, k); } };
  });

  // multiplies what is drawn by 0..2: shade is cooler and darker, light warmer and brighter. Leaves the alpha alone
  const light = sheet({
    depthTest: false, blending: THREE.CustomBlending, blendSrc: THREE.DstColorFactor, blendDst: THREE.SrcColorFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
    vertexShader: `${COVER} varying vec2 vP; void main(){ vP = .5 * position.xy * cover() * units(); gl_Position = vec4(position.xy, 0., 1.); }`,
    fragmentShader: `varying vec2 vP; uniform float uFade, uPx; ${LIGHT}
      float grain(vec2 c){ return fract(sin(dot(floor(c / (1.15 * uPx)), vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){ float l = lightAt(vP), dotted = step(grain(gl_FragCoord.xy), smoothstep(.30, .62, l / max(uCome, .01)));
        vec2 b = smoothstep(vec2(40., 56.), vec2(26., 42.), abs(vP)); l = mix(mix(l, dotted * uCome, .92), .5 * l + .31 * uCome, b.x * b.y);   // calmer over the cover: it is there to be read
        vec3 shade = mix(vec3(.93, .865, .80), vec3(.88, .82, .86), uNight), lit = mix(vec3(1.09, 1.07, 1.03), vec3(1.42, 1.28, 1.06), uNight);
        gl_FragColor = vec4(.5 * mix(vec3(1.), mix(shade, lit, l), uFade), 1.); }`,
  });
  light.renderOrder = 998;

  const M = 90, seeds = new Float32Array(M * 3); for (let i = 0; i < M * 3; i++) seeds[i] = (Math.sin(i * 127.1 + 3) * 43758.5453) % 1;
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(seeds.map(Math.abs), 3));
  const dust = new THREE.Points(geo, new THREE.ShaderMaterial({
    uniforms: shared, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
    vertexShader: `${COVER} ${LIGHT} uniform float uPx, uFade; varying vec3 vC;
      void main(){ vec3 s = position; vec2 p = fract(s.xy + vec2(.011, .006) * (s.z - .25) * uTime + .012 * vec2(sin(uTime * .5 + s.y * 40.), cos(uTime * .37 + s.x * 40.))) * 2. - 1.;
        float l = lightAt(.5 * p * cover() * units());
        vC = mix(vec3(1., .86, .62), vec3(1., .72, .42), uNight) * l * uFade * (.16 + .3 * s.z * s.z) * (.65 + .35 * sin(uTime * (.6 + s.x) + s.y * 30.));
        gl_PointSize = uPx * mix(2.2, 8., s.z * s.z); gl_Position = vec4(p, 0., 1.); }`,
    fragmentShader: 'varying vec3 vC; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vC * pow(max(0., 1. - d), 1.6), 1.); }',
  }));
  dust.frustumCulled = false; dust.renderOrder = 999; G.add(dust);

  let born = -1;
  return {
    /** the sheet has lifted: let the light in */
    wake() { born = -2; },
    /** opening 0..1; t seconds; w, h, px: the canvas in CSS pixels and its pixel ratio */
    update(opening, t, w, h, px) {
      if (opening >= 0.62) { G.visible = false; return; }
      G.visible = true;
      if (born === -2) born = t;
      const age = born < 0 ? 0 : t - born;
      shared.uTime.value = age; shared.uCome.value = 0.12 + 0.88 * smooth(0.25, 1.9, age);
      shared.uFade.value = 1 - smooth(0.1, 0.6, opening); shared.uView.value.set(w, h); shared.uPx.value = px;
      for (const m of moving) m.pose(age);
    },
    dispose() { map.dispose(); for (const m of moving) m.tex.dispose(); screen.dispose(); stars.dispose(); G.traverse((m) => { m.geometry?.dispose(); m.material?.dispose(); }); scene.remove(G); },
  };
}
