// The cast of the home page, drawn as flat poster shapes with stippled shading: the donkey, Joha, his son and the
// townspeople. Everyone stands on y = 0 of their own group unless noted, so scenes place them with one translate.
import { useId, type ReactNode } from 'react';
import ink from '../img/stipple-ink.png';
import cream from '../img/stipple-cream.png';

export const C = {
  cream: '#f8ecd6', paper: '#fdf5e4', sand: '#e6d0a6', ink: '#1f1813', bark: '#3a2c22', rust: '#bf4f2a', wine: '#7a2a16',
  olive: '#5b5e33', moss: '#3f4224', gold: '#e6ae58', skin: '#d49a6a', skinDark: '#a8683f',
};

/** Stipple clipped to a shape: dots gather along the bottom edge of the box; turn it with `rot` to move the shadow. */
export function Shade({ clip, x, y, w, h, rot = 0, light = false, o = 1 }: { clip: string; x: number; y: number; w: number; h: number; rot?: number; light?: boolean; o?: number }) {
  return (
    <g clipPath={`url(#${clip})`}>
      <image href={light ? cream : ink} x={x} y={y} width={w} height={h} preserveAspectRatio="none" opacity={o} transform={rot ? `rotate(${rot} ${x + w / 2} ${y + h / 2})` : undefined} />
    </g>
  );
}

/** The eight-pointed khatam: two squares, one turned. */
export function khatam(r: number, inner = 0.765, points = 8) {
  return Array.from({ length: points * 2 }, (_, i) => {
    const a = (i * Math.PI) / points - Math.PI / 2, q = i % 2 ? r * inner : r;
    return `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(2)} ${(Math.sin(a) * q).toFixed(2)}`;
  }).join('') + 'Z';
}
export function Khatam({ x = 0, y = 0, r = 10, fill, stroke, sw = 1.5 }: { x?: number; y?: number; r?: number; fill?: string; stroke?: string; sw?: number }) {
  return <path d={khatam(r)} transform={`translate(${x} ${y})`} fill={stroke ? 'none' : fill} stroke={stroke} strokeWidth={stroke ? sw : undefined} strokeLinejoin="round" />;
}

/** A line-drawn zellige rosette, grown from star polygons. */
export function Rosette({ r = 100, n = 16, color = 'currentColor', sw = 1 }: { r?: number; n?: number; color?: string; sw?: number }) {
  const pt = (k: number, q: number) => { const a = (k * 2 * Math.PI) / n - Math.PI / 2; return `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; };
  const star = (q: number, step: number) => Array.from({ length: n }, (_, k) => `M${pt(k, q)}L${pt(k + step, q)}`).join('');
  const petals = Array.from({ length: n }, (_, k) => `M${pt(k, r * 0.36)}L${pt(k + 0.5, r * 0.62)}L${pt(k + 1, r * 0.36)}M${pt(k + 0.5, r * 0.62)}L${pt(k + 0.5, r)}`).join('');
  return (
    <g fill="none" stroke={color} strokeWidth={sw} vectorEffect="non-scaling-stroke">
      <circle r={r} /><circle r={r * 0.955} />
      <path d={star(r * 0.955, Math.round(n * 0.375))} /><path d={star(r * 0.955, Math.round(n * 0.25))} /><path d={petals} />
      <path d={khatam(r * 0.2)} /><circle r={r * 0.07} />
    </g>
  );
}

/** Donkey facing right. Stands on y = 0; its back (the seat) is at about (150, -196). */
export function Donkey({ blanket = true, tone = C.bark, alive = true }: { blanket?: boolean; tone?: string; alive?: boolean }) {
  const id = useId();
  const body = 'M58 -190C30 -184 20 -156 24 -124C28 -98 46 -86 72 -86L236 -88C268 -90 284 -112 294 -142C306 -166 320 -190 332 -214L288 -250C274 -218 260 -196 234 -190C190 -182 112 -200 58 -190Z';
  const head = 'M284 -250C292 -276 320 -282 340 -266C364 -246 388 -216 406 -190C416 -174 410 -156 392 -154C376 -152 364 -158 354 -170C340 -186 320 -196 304 -206C284 -216 278 -232 284 -250Z';
  return (
    <g className={alive ? 'donkey' : undefined}>
      <defs>
        <clipPath id={`${id}b`}><path d={body} /></clipPath>
        <clipPath id={`${id}h`}><path d={head} /></clipPath>
        <clipPath id={`${id}c`}><path d="M104 -196C140 -202 176 -200 206 -193L212 -116C176 -110 136 -110 100 -116Z" /></clipPath>
      </defs>
      {/* far legs */}
      <g className="leg hind far"><path d="M84 -100L96 -50L92 0L112 0L118 -52L128 -100Z" fill="#2a1f18" /><path d="M93 -11L92 0L112 0L113 -11Z" fill="#8d7a5a" /></g>
      <g className="leg fore far"><path d="M204 -100L214 -52L214 0L234 0L236 -52L246 -100Z" fill="#2a1f18" /><path d="M214 -11L214 0L234 0L234 -11Z" fill="#8d7a5a" /></g>
      <g className="trunk">
      {/* tail */}
      <g className="tail">
        <path d="M30 -166C8 -152 8 -116 12 -86" fill="none" stroke={tone} strokeWidth="9" strokeLinecap="round" />
        <path d="M5 -94C-2 -70 2 -52 12 -40C22 -54 24 -74 19 -94Z" fill={C.ink} />
      </g>
      <path d={body} fill={tone} />
      </g>
      {/* near legs */}
      <g className="leg hind"><path d="M26 -130C22 -96 50 -76 48 -54C46 -38 40 -20 42 0L64 0C64 -26 72 -42 78 -60C84 -78 96 -92 100 -110Z" fill={tone} /><path d="M41 -12L42 0L64 0L65 -12Z" fill={C.sand} /></g>
      <g className="leg fore"><path d="M236 -120C238 -90 244 -70 244 -52L240 0L262 0L270 -52C274 -76 284 -100 288 -126Z" fill={tone} /><path d="M241 -12L240 0L262 0L264 -12Z" fill={C.sand} /></g>
      <g className="trunk">
      <Shade clip={`${id}b`} x={0} y={-230} w={340} h={146} o={0.9} />
      <Shade clip={`${id}b`} x={190} y={-260} w={170} h={110} rot={150} light o={0.22} />
      {/* mane */}
      <path d="M292 -262L276 -262L280 -248L264 -244L270 -230L254 -224L258 -211L240 -208L244 -197L230 -196C256 -202 276 -224 290 -250Z" fill={C.ink} />
      {blanket && (
        <g>
          <g clipPath={`url(#${id}c)`}>
            <rect x="96" y="-204" width="122" height="96" fill={C.rust} />
            <path d="M96 -146H218V-126H96Z" fill={C.gold} />
            <path d="M96 -184H218V-178H96Z" fill={C.cream} />
            {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${98 + i * 21} -162l10.5 -11l10.5 11l-10.5 11z`} fill={i % 2 ? C.cream : C.ink} />)}
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <path key={i} d={`M${96 + i * 13} -126l6.5 -13l6.5 13z`} fill={C.ink} />)}
          </g>
          <Shade clip={`${id}c`} x={90} y={-200} w={130} h={110} o={0.45} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${103 + i * 17.4} ${-115 + Math.sin(i / 2) * 3}v11`} stroke={i % 2 ? C.gold : C.cream} strokeWidth="4.5" strokeLinecap="round" />)}
        </g>
      )}
      {/* head */}
      <g className="nod">
        <g className="ear-far"><path d="M316 -262C318 -304 338 -338 366 -356C370 -322 358 -284 334 -258Z" fill="#2a1f18" /></g>
        <path d={head} fill={tone} />
        <Shade clip={`${id}h`} x={276} y={-290} w={140} h={140} o={0.85} />
        <g clipPath={`url(#${id}h)`}><ellipse cx="398" cy="-168" rx="31" ry="30" fill={C.sand} /></g>
        <path d="M400 -184c5 1 7 5 5 9" fill="none" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
        <path d="M372 -164c10 5 20 5 30 -1" fill="none" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="338" cy="-234" rx="13" ry="11" fill={C.sand} transform="rotate(38 338 -234)" />
        <circle cx="340" cy="-232" r="6.5" fill={C.ink} /><circle cx="342" cy="-234.500" r="2" fill={C.paper} />
        <path className="lid" d="M325 -240c6 -9 18 -8 25 3l-4 3c-6 -5 -13 -6 -20 -2z" fill={C.ink} />
        {/* bridle */}
        <path d="M304 -208C322 -216 342 -238 350 -257M367 -165C372 -182 382 -198 393 -208M352 -183L324 -222" fill="none" stroke={C.gold} strokeWidth="5" strokeLinecap="round" />
        <path d="M304 -207v14M298 -206l-3 13M311 -209l4 12" stroke={C.rust} strokeWidth="4.5" strokeLinecap="round" />
        <g className="ear">
          <path d="M290 -256C274 -292 272 -338 288 -372C308 -346 318 -300 312 -264Z" fill={tone} />
          <path d="M295 -270C285 -298 283 -330 290 -352C302 -330 308 -298 304 -270Z" fill={C.skinDark} />
        </g>
      </g>
      </g>
    </g>
  );
}

/** A 300 x 400 poster's printed grain. */
export const Grain = ({ light = false, o = 0.5, rot = 0 }: { light?: boolean; o?: number; rot?: number }) => (
  <image href={light ? cream : ink} x="-150" y="-100" width="600" height="600" opacity={o} transform={rot ? `rotate(${rot} 150 200)` : undefined} />
);

/** The donkey's face from the front, on a 300 x 400 poster: ears from y = 26, muzzle down to y = 340. */
export function DonkeyFront() {
  const id = useId();
  const face = 'M108 176C104 138 196 138 192 176C198 214 190 250 186 292C186 340 114 340 114 292C110 250 102 214 108 176Z';
  const ear = 'M120 172C84 128 72 72 92 26C122 58 142 110 142 158Z';
  return (
    <>
      <defs><clipPath id={`${id}f`}><path d={face} /></clipPath></defs>
      <g className="p-ear-l"><path d={ear} fill={C.bark} /><path d="M122 154C98 120 88 82 96 50C116 78 130 116 132 150Z" fill={C.skinDark} /></g>
      <g transform="translate(300 0) scale(-1 1)"><g className="p-ear-r"><path d={ear} fill={C.bark} /><path d="M122 154C98 120 88 82 96 50C116 78 130 116 132 150Z" fill={C.skinDark} /></g></g>
      <path d="M128 152L136 118L146 142L154 112L160 144L172 124L172 156Z" fill={C.ink} />
      <path d={face} fill={C.bark} /><Shade clip={`${id}f`} x={90} y={140} w={120} h={190} o={0.8} />
      <g clipPath={`url(#${id}f)`}><ellipse cx="150" cy="316" rx="52" ry="44" fill={C.cream} /></g>
      <path d="M130 296q-6 8 1 13M170 296q6 8 -1 13M130 322q20 12 40 0" fill="none" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
      {[124, 176].map((x) => <g key={x}><ellipse cx={x} cy="204" rx="13" ry="12" fill={C.cream} /><circle cx={x + 1} cy="206" r="7" fill={C.ink} /><path d={`M${x - 15} 200a15 12 0 0 1 30 0z`} fill={C.ink} /></g>)}
      <path d="M108 240C128 250 172 250 192 240M111 262C128 272 172 272 189 262" fill="none" stroke={C.gold} strokeWidth="5" /><Khatam x={150} y={172} r={13} fill={C.gold} /><Khatam x={150} y={172} r={6} fill={C.rust} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${130 + i * 10} 249v11`} stroke={i % 2 ? C.cream : C.rust} strokeWidth="4.500" strokeLinecap="round" />)}
    </>
  );
}

/** Head and turban in profile, facing left; neck at (0, 0). Shared by every Joha. */
export function JohaHead({ open = false }: { open?: boolean }) {
  const id = useId();
  const turban = 'M-62 -82C-70 -104 -50 -122 -10 -124C32 -126 58 -112 56 -90C54 -72 34 -64 -6 -64C-38 -64 -56 -68 -62 -82Z';
  const beard = 'M-41 -33C-30 -30 -18 -36 -8 -50C0 -60 4 -68 8 -74L24 -70C32 -34 14 8 -28 34C-34 36 -38 32 -37 26C-46 14 -58 -12 -41 -33Z';
  return (
    <g>
      <defs><clipPath id={`${id}t`}><path d={turban} /></clipPath><clipPath id={`${id}b`}><path d={beard} /></clipPath></defs>
      <path d="M-34 -80C-41 -74 -42 -66 -42 -60C-50 -52 -66 -46 -62 -37C-59 -32 -48 -32 -43 -31L-36 -6L20 2L24 -80Z" fill={C.skin} />
      <path d="M-42 -60C-50 -52 -66 -46 -62 -37C-59 -32 -48 -32 -43 -31C-40 -40 -36 -50 -34 -60Z" fill={C.skinDark} opacity=".38" />
      <path d="M14 -62c10 -5 17 3 13 12c-3 7 -9 9 -13 5z" fill={C.skinDark} />
      <path d={beard} fill={C.paper} />
      <Shade clip={`${id}b`} x={-60} y={-70} w={96} h={110} rot={-25} o={0.42} />
      <path d="M-30 18C-28 4 -20 -10 -8 -24M-18 12C-10 2 0 -14 6 -32" fill="none" stroke={C.ink} strokeWidth="1.600" strokeLinecap="round" opacity=".45" />
      <path d="M-50 -33C-40 -42 -24 -40 -14 -24C-26 -20 -40 -20 -56 -24C-60 -27 -56 -31 -50 -33Z" fill={C.paper} stroke={C.ink} strokeWidth="1.400" strokeOpacity=".35" />
      {open
        ? <g><ellipse cx="-29" cy="-57" rx="6" ry="5" fill={C.paper} /><circle cx="-31" cy="-57" r="3.200" fill={C.ink} /></g>
        : <path className="lid" d="M-38 -55c4 4 10 5 15 1" fill="none" stroke={C.ink} strokeWidth="3.200" strokeLinecap="round" />}
      <path d="M-46 -68C-38 -76 -24 -74 -14 -64C-24 -65 -34 -64 -44 -60Z" fill={C.paper} />
      {/* fez and turban */}
      <path d="M-34 -108C-34 -150 24 -152 28 -110Z" fill={C.wine} />
      <path d="M-2 -138C14 -146 36 -138 42 -118" fill="none" stroke={C.gold} strokeWidth="3" /><path d="M39 -120l8 0l1 17l-10 0z" fill={C.gold} />
      <path d="M40 -84C56 -70 60 -44 52 -18L34 -22C38 -42 34 -60 24 -70Z" fill={C.sand} />
      <path d={turban} fill={C.cream} />
      <Shade clip={`${id}t`} x={-72} y={-130} w={136} h={70} o={0.6} />
      <path d="M-62 -84C-34 -84 10 -96 40 -118M-58 -100C-34 -100 -8 -110 10 -124M-44 -68C-4 -70 34 -82 56 -98M-8 -64C20 -66 42 -72 54 -82" fill="none" stroke={C.ink} strokeWidth="2.200" strokeLinecap="round" opacity=".7" />
    </g>
  );
}

/** Joha seated astride, facing left; the seat is at (0, 0). With `book` he reads a pop-up book. */
export function JohaRider({ book = false, open = false }: { book?: boolean; open?: boolean }) {
  const id = useId();
  const robe = 'M-36 4C-46 -40 -42 -84 -18 -102C0 -110 24 -108 38 -94C56 -72 58 -30 52 12L20 34C6 40 -6 52 -10 88L-58 88C-62 52 -70 18 -36 4Z';
  return (
    <g>
      <defs><clipPath id={`${id}r`}><path d={robe} /></clipPath><clipPath id={`${id}s`}><path d="M-2 -94C24 -96 34 -68 16 -46C0 -28 -38 -26 -66 -34L-70 -66C-46 -62 -24 -70 -2 -94Z" /></clipPath></defs>
      {/* slipper */}
      <path d="M-18 84L-52 84C-66 88 -82 97 -92 86C-94 104 -80 110 -60 110L-16 108Z" fill={C.gold} /><path d="M-18 84L-42 84C-42 94 -32 98 -17 97Z" fill={C.skinDark} />
      <path d={robe} fill={C.olive} />
      <g clipPath={`url(#${id}r)`} fill="none" stroke={C.gold} strokeWidth="3" opacity=".85">
        <path d="M-26 -110C-34 -60 -34 -20 -38 10C-52 30 -44 60 -44 92M4 -108C0 -60 4 -20 0 20C-22 40 -26 66 -26 92M32 -104C40 -60 36 -20 30 34" />
      </g>
      <Shade clip={`${id}r`} x={-80} y={-100} w={150} h={196} rot={-35} o={0.75} />
      <path d="M-40 -14C-10 -4 26 -4 55 -14L55 2C24 12 -12 12 -38 2Z" fill={C.rust} /><path d="M-40 -8C-10 2 26 2 55 -8" fill="none" stroke={C.gold} strokeWidth="2.500" />
      <g transform="translate(4 -96)"><JohaHead open={open} /></g>
      {book && (
        <g className="popup-book" transform="translate(-104 -60)">
          {/* pop-ups standing on the open pages */}
          <path d="M-22 -10v-24a13 13 0 0 1 26 0v24z" fill={C.gold} /><path d="M-13 -10v-16a4.500 4.500 0 0 1 9 0v16z" fill={C.ink} />
          <path d="M16 -10C15 -24 17 -34 20 -42" stroke={C.bark} strokeWidth="3.500" fill="none" strokeLinecap="round" />
          <path d="M20 -42c-10 -8 -18 -4 -20 4c7 -4 13 -4 20 -4c8 -10 18 -8 22 0c-8 -3 -14 -2 -22 0c-3 -12 4 -18 12 -18c-4 5 -8 10 -12 18c3 5 10 8 12 16c-7 -3 -11 -8 -12 -16" fill={C.moss} />
          <path d="M-52 -12C-36 -18 -14 -14 0 -6C14 -14 34 -18 50 -12L46 2C32 -2 14 0 0 8C-14 0 -32 -2 -48 2Z" fill={C.paper} />
          <path d="M-54 -8L-49 4C-32 0 -14 3 0 12C14 3 32 0 47 4L52 -8L54 -2L50 10C32 6 14 10 0 19C-14 10 -32 6 -52 10L-56 -2Z" fill={C.ink} />
        </g>
      )}
      <path d="M-2 -94C24 -96 34 -68 16 -46C0 -28 -38 -26 -66 -34L-70 -66C-46 -62 -24 -70 -2 -94Z" fill="#6c6f3e" />
      <Shade clip={`${id}s`} x={-76} y={-100} w={112} h={76} rot={-12} o={0.5} />
      <path d="M-66 -34L-70 -66L-60 -65L-56 -32.500Z" fill={C.gold} />
      <path d="M-68 -60C-82 -64 -90 -58 -90 -50C-90 -42 -80 -38 -67 -41Z" fill={C.skin} />
      <path d="M-89 -52l14 1M-87 -45l12 0" stroke={C.skinDark} strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

/** Joha on foot, facing left, staff in hand; stands on y = 0, about 250 tall. */
export function JohaWalk() {
  const id = useId();
  const robe = 'M-30 -148C-10 -158 16 -156 30 -144C48 -110 50 -60 54 -16L-50 -16C-48 -64 -46 -112 -30 -148Z';
  return (
    <g>
      <defs><clipPath id={`${id}r`}><path d={robe} /></clipPath></defs>
      <path d="M-78 -150L-70 0" stroke={C.bark} strokeWidth="7" strokeLinecap="round" />
      <path d="M-8 -18L-30 -18C-40 -10 -54 -8 -60 -14C-62 -2 -50 0 -36 0L-6 0ZM44 -18L22 -18C12 -10 -2 -8 -8 -14C-10 -2 2 0 16 0L46 0Z" fill={C.gold} />
      <path d={robe} fill={C.olive} />
      <path clipPath={`url(#${id}r)`} d="M-18 -152C-26 -100 -26 -50 -26 -10M6 -152C4 -100 6 -50 8 -10M26 -146C32 -100 34 -50 36 -10" fill="none" stroke={C.gold} strokeWidth="3" />
      <Shade clip={`${id}r`} x={-70} y={-160} w={140} h={150} rot={-30} o={0.75} />
      <path d="M-46 -88C-14 -80 20 -80 48 -88L49 -74C20 -66 -14 -66 -47 -74Z" fill={C.rust} />
      <path d="M-6 -138C10 -134 14 -116 2 -104C-16 -92 -42 -90 -66 -98L-68 -122C-44 -118 -22 -124 -6 -138Z" fill="#6c6f3e" />
      <circle cx="-74" cy="-110" r="11" fill={C.skin} />
      <g transform="translate(0 -144) scale(.92)"><JohaHead open /></g>
    </g>
  );
}

function SonHead() {
  return (
    <g>
      <path d="M-20 -44C-28 -36 -34 -28 -30 -24C-28 -20 -24 -20 -22 -20C-20 -8 -10 -2 2 -2L18 -4L20 -44Z" fill={C.skin} />
      <path d="M-20 -14c5 3 9 2 12 -1" stroke={C.skinDark} strokeWidth="2.500" fill="none" strokeLinecap="round" />
      <ellipse cx="-14" cy="-32" rx="2.600" ry="3.400" fill={C.ink} /><path d="M-20 -40c4 -3 8 -3 11 0" stroke={C.ink} strokeWidth="2.500" fill="none" strokeLinecap="round" />
      <path d="M8 -34c7 -3 11 2 9 8c-2 5 -6 6 -9 3z" fill={C.skinDark} />
      <path d="M-22 -44L-16 -46C-2 -44 8 -40 10 -26L22 -14C28 -28 28 -44 22 -52Z" fill={C.ink} />
      <path d="M-24 -44C-26 -72 24 -78 28 -48C12 -54 -8 -52 -24 -44Z" fill={C.olive} /><path d="M-24 -44C-8 -52 12 -54 28 -48L27 -42C10 -47 -8 -46 -24 -38Z" fill={C.rust} />
    </g>
  );
}
/** The boy astride, facing left, seat at (0, 0). */
export function SonRider() {
  return (
    <g>
      <path d="M-22 48L-42 48C-52 52 -60 54 -66 48C-66 60 -56 64 -44 64L-20 63Z" fill={C.wine} />
      <path d="M-22 2C-30 -24 -26 -52 -12 -60L16 -60C32 -48 34 -16 30 8C10 16 -8 26 -14 52L-44 52C-50 24 -44 10 -22 2Z" fill={C.gold} />
      <path d="M-12 -60C-18 -30 -18 -10 -24 6C-34 18 -30 34 -30 52M6 -60C8 -34 8 -10 4 12" stroke={C.rust} strokeWidth="3" fill="none" />
      <path d="M-24 -10C-6 -4 14 -4 33 -10L32 0C14 6 -6 6 -22 0Z" fill={C.rust} />
      <path d="M2 -52C16 -46 14 -30 2 -24C-12 -18 -28 -18 -44 -24L-44 -38C-28 -34 -12 -40 2 -52Z" fill="#f0c67e" /><circle cx="-48" cy="-31" r="7.500" fill={C.skin} />
      <g transform="translate(2 -56)"><SonHead /></g>
    </g>
  );
}
/** The boy on foot, facing left; stands on y = 0. */
export function SonWalk() {
  return (
    <g>
      <path d="M-6 -12L-22 -12C-30 -8 -38 -6 -42 -10C-42 0 -34 0 -24 0L-4 0ZM28 -12L12 -12C4 -8 -4 -6 -8 -10C-8 0 0 0 10 0L30 0Z" fill={C.wine} />
      <path d="M-18 -98L18 -98C28 -72 30 -40 34 -10L-32 -10C-30 -40 -28 -72 -18 -98Z" fill={C.gold} />
      <path d="M-10 -98C-16 -70 -16 -40 -18 -10M8 -98C12 -70 14 -40 16 -10" stroke={C.rust} strokeWidth="3" fill="none" />
      <path d="M-28 -56C-8 -50 12 -50 29 -56L30 -46C12 -40 -8 -40 -30 -46Z" fill={C.rust} />
      <path d="M2 -90C14 -84 12 -68 0 -62C-14 -56 -28 -60 -42 -70L-36 -82C-24 -74 -12 -78 2 -90Z" fill="#f0c67e" /><circle cx="-43" cy="-80" r="7.500" fill={C.skin} />
      <g transform="translate(0 -94)"><SonHead /></g>
    </g>
  );
}

export type FaceId = 'Farmer' | 'Fig seller' | 'Water-seller' | 'Boys at the well' | 'Host' | 'Neighbour' | 'Merchant' | 'Joha';
const FACES: Record<FaceId, { bg: string; skin: string; robe: string; hat: ReactNode; hair?: ReactNode; mouth: string; brow?: string }> = {
  Farmer: { bg: C.gold, skin: C.skinDark, robe: C.moss, brow: C.ink, mouth: 'M42 66q8 -6 16 0',
    hat: <><ellipse cx="50" cy="34" rx="38" ry="8" fill={C.sand} /><path d="M32 33C32 12 68 12 68 33Z" fill={C.sand} /><path d="M32 33q18 5 36 0l0 -5q-18 5 -36 0z" fill={C.rust} /></>,
    hair: <path d="M31 54C32 82 68 82 69 54C66 64 60 60 50 60C40 60 34 64 31 54Z" fill={C.ink} /> },
  'Fig seller': { bg: C.rust, skin: C.skin, robe: C.gold, brow: C.ink, mouth: 'M43 66q7 -7 14 -1',
    hat: <path d="M50 14C22 14 20 46 24 84L34 88C28 66 28 40 50 34C72 40 72 66 66 88L76 84C80 46 78 14 50 14Z" fill={C.cream} /> },
  'Water-seller': { bg: C.olive, skin: C.skinDark, robe: C.rust, brow: C.ink, mouth: 'M42 65q8 5 16 -2',
    hat: <><path d="M24 34L50 8L76 34Z" fill={C.rust} /><ellipse cx="50" cy="34" rx="32" ry="6.500" fill={C.gold} />{[26, 38, 50, 62, 74].map((x) => <circle key={x} cx={x} cy="41" r="2.600" fill={C.cream} />)}</>,
    hair: <path d="M38 60q12 -7 24 0l-2 4q-10 -5 -20 0z" fill={C.ink} /> },
  'Boys at the well': { bg: C.sand, skin: C.skin, robe: C.cream, brow: C.ink, mouth: 'M41 60q9 12 18 0z', hat: <><path d="M30 36C30 14 70 14 70 36Z" fill={C.olive} /><path d="M30 36q20 6 40 0l0 -5q-20 5 -40 0z" fill={C.gold} /></> },
  Host: { bg: C.gold, skin: C.skin, robe: C.ink, brow: C.bark, mouth: 'M44 67q6 -4 12 0',
    hat: <><path d="M35 34L38 12L62 12L65 34Z" fill={C.rust} /><path d="M60 13q12 2 12 16" stroke={C.ink} strokeWidth="2.500" fill="none" /><path d="M69 28h6v9h-6z" fill={C.ink} /></>,
    hair: <path d="M34 59q8 -8 16 -1q8 -7 16 1q-7 6 -16 3q-9 3 -16 -3z" fill={C.bark} /> },
  Neighbour: { bg: C.olive, skin: C.skinDark, robe: C.sand, brow: C.ink, mouth: 'M43 66a7 6 0 1 0 14 0a7 6 0 1 0 -14 0z',
    hat: <><path d="M24 36C22 12 78 12 76 36C62 28 38 28 24 36Z" fill={C.cream} /><path d="M28 30C44 20 60 16 70 18M32 36C46 28 64 24 75 29" stroke={C.ink} strokeWidth="1.800" fill="none" opacity=".6" /></>,
    hair: <path d="M31 52C30 84 70 84 69 52C66 60 60 57 50 57C40 57 34 60 31 52Z" fill={C.bark} /> },
  Merchant: { bg: C.ink, skin: C.skin, robe: C.rust, brow: C.paper, mouth: 'M42 68q8 -8 16 0',
    hat: <><path d="M22 36C20 8 80 8 78 36C62 26 38 26 22 36Z" fill={C.gold} /><path d={khatam(6)} transform="translate(50 20)" fill={C.rust} /></>,
    hair: <path d="M31 54C30 80 46 88 50 94C54 88 70 80 69 54C66 62 60 59 50 59C40 59 34 62 31 54Z" fill={C.paper} /> },
  Joha: { bg: C.rust, skin: C.skin, robe: C.olive, brow: C.paper, mouth: 'M42 64q8 7 16 0',
    hat: <><path d="M38 20C38 4 62 4 62 20Z" fill={C.rust} /><path d="M20 34C16 12 84 12 80 34C64 26 36 26 20 34Z" fill={C.cream} /></>,
    hair: <path d="M31 52C28 82 44 92 50 98C56 92 72 82 69 52C66 61 60 58 50 58C40 58 34 61 31 52Z" fill={C.paper} /> },
};
/** A round portrait medallion, 100 x 100. */
export function Face({ who, size = 56 }: { who: FaceId; size?: number }) {
  const id = useId(), f = FACES[who];
  return (
    <svg className="face" viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      <defs><clipPath id={id}><circle cx="50" cy="50" r="50" /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <rect width="100" height="100" fill={f.bg} />
        <path d="M8 104C10 80 34 76 50 76C66 76 90 80 92 104Z" fill={f.robe} />
        <path d="M42 70h16v12q-8 7 -16 0z" fill={f.skin} />
        <path d="M31 36C30 60 38 76 50 76C62 76 70 60 69 36Z" fill={f.skin} />
        {f.hair}
        <path d="M50 44L46 57Q50 60 54 57Z" fill={C.ink} opacity=".22" />
        <circle cx="41" cy="46" r="2.800" fill={C.ink} /><circle cx="59" cy="46" r="2.800" fill={C.ink} />
        <path d="M34 41L45 42.500M66 41L55 42.500" stroke={f.brow} strokeWidth="3.400" strokeLinecap="round" />
        <path d={f.mouth} fill={f.mouth.endsWith('z') ? C.ink : 'none'} stroke={C.ink} strokeWidth="2.600" strokeLinecap="round" />
        {f.hat}
        <image href={ink} x="0" y="10" width="100" height="100" opacity=".35" />
      </g>
    </svg>
  );
}
