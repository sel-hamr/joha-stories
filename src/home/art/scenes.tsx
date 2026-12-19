// The large drawings of the home page: the four ways to use a donkey, the first five tale posters,
// the television. The other posters are in posters.tsx, the cover is in Cover.tsx.
import { useId, type ReactNode } from 'react';
import { C, Donkey, DonkeyFront, Grain, JohaRider, JohaWalk, Khatam, Shade, SonRider, SonWalk, khatam } from './cast';
import { MORE } from './posters';

const FLIP = 'scale(-1 1)';

/** 0 Joha rides · 1 the boy rides · 2 both · 3 nobody. Everyone walks to the right. */
export function RideScene({ way }: { way: number }) {
  return (
    <svg viewBox="0 0 520 336" className="ride-svg" aria-hidden="true">
      <path d="M8 326H512" stroke={C.ink} strokeWidth="1.500" strokeDasharray="2 7" strokeLinecap="round" opacity=".6" />
      <g transform={`translate(${way === 3 ? 4 : 40} 326) scale(.72)`}>
        <Donkey blanket={way !== 3} />
        {way === 0 && <g transform={`translate(150 -196) ${FLIP}`}><JohaRider open /></g>}
        {way === 1 && <g transform={`translate(150 -196) ${FLIP}`}><SonRider /></g>}
        {way === 2 && <><g transform={`translate(112 -194) ${FLIP}`}><SonRider /></g><g transform={`translate(186 -194) ${FLIP}`}><JohaRider open /></g></>}
      </g>
      {way === 0 && <g transform="translate(420 326) scale(-.86 .86)"><SonWalk /></g>}
      {way === 1 && <g transform="translate(418 326) scale(-.8 .8)"><JohaWalk /></g>}
      {way === 3 && <><g transform="translate(362 326) scale(-.86 .86)"><SonWalk /></g><g transform="translate(446 326) scale(-.8 .8)"><JohaWalk /></g></>}
    </svg>
  );
}

function PosterDonkey() {
  return (
    <>
      <rect width="300" height="400" fill={C.gold} /><Grain o={0.35} />
      <circle cx="150" cy="210" r="118" fill={C.rust} />
      <g stroke={C.ink} strokeWidth="1.200" opacity=".55">{Array.from({ length: 40 }, (_, i) => { const a = (i / 40) * Math.PI * 2; return <path key={i} d={`M${150 + Math.cos(a) * 126} ${210 + Math.sin(a) * 126}L${150 + Math.cos(a) * (i % 2 ? 140 : 154)} ${210 + Math.sin(a) * (i % 2 ? 140 : 154)}`} />; })}</g>
      <path d="M84 400C88 330 110 300 150 300C190 300 212 330 216 400Z" fill={C.ink} />
      <DonkeyFront />
    </>
  );
}

function PosterCoat() {
  const id = useId();
  const sleeve = 'M300 34L300 236C256 236 214 252 186 292L112 250C134 176 196 72 300 34Z';
  return (
    <>
      <defs><clipPath id={`${id}s`}><path d={sleeve} /></clipPath><clipPath id={`${id}b`}><path d="M52 282H248C246 336 212 362 190 366H110C88 362 54 336 52 282Z" /></clipPath></defs>
      <rect width="300" height="400" fill={C.olive} /><Grain o={0.55} />
      {/* lanterns */}
      <path d="M-4 30C60 66 130 64 190 20" fill="none" stroke={C.gold} strokeWidth="2" />
      {[[34, 47, C.gold], [92, 58, C.rust], [146, 46, C.cream]].map(([x, y, c], i) => (
        <g key={i} transform={`translate(${x} ${y})`}><g className="sway" style={{ animationDelay: `${i * -0.9}s` }}><path d="M0 0v10" stroke={C.gold} strokeWidth="2" /><path d="M-7 10h14l5 10l-5 22h-14l-5 -22z" fill={c as string} /><path d="M-12 20h24M0 10v32" stroke={C.ink} strokeWidth="1.500" opacity=".6" /><path d="M0 42v8" stroke={C.gold} strokeWidth="3" strokeLinecap="round" /></g></g>
      ))}
      <rect y="352" width="300" height="48" fill={C.wine} /><path d="M0 352H300" stroke={C.gold} strokeWidth="3" />
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${i * 30 - 15} 376l15 -13l15 13l-15 13z`} fill={i % 2 ? C.gold : C.cream} opacity=".9" />)}
      <ellipse cx="150" cy="282" rx="98" ry="19" fill={C.ink} /><ellipse cx="150" cy="284" rx="88" ry="14" fill={C.gold} />
      <g className="dip">
        <path d={sleeve} fill={C.rust} />
        <g clipPath={`url(#${id}s)`} stroke={C.gold} strokeWidth="7" fill="none">{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${128 + i * 24} ${262 + i * 13}C${150 + i * 24} ${170 + i * 14} ${210 + i * 14} ${70 + i * 26} 310 ${20 + i * 42}`} />)}</g>
        <Shade clip={`${id}s`} x={90} y={30} w={240} h={270} rot={-30} o={0.75} />
        <path d="M110 252L187 294L178 308L102 266Z" fill={C.cream} /><path d="M114 262l62 34" stroke={C.ink} strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" />
        {[0, 1, 2].map((i) => <circle key={i} cx={204 + i * 34} cy={240 - i * 12} r="7.500" fill={C.paper} stroke={C.ink} strokeWidth="2" />)}
      </g>
      <path d="M62 285C80 298 112 301 150 301C188 301 220 298 238 285L247 284C246 336 212 362 190 366H110C88 362 54 336 53 284Z" fill={C.cream} />
      <Shade clip={`${id}b`} x={40} y={270} w={220} h={110} o={0.6} />
      {[0, 1, 2, 3, 4, 5].map((i) => <Khatam key={i} x={84 + i * 26.500} y={330 - Math.abs(i - 2.5)} r={8} fill={i % 2 ? C.rust : C.olive} />)}
      <path className="steam" d="M62 256C48 238 78 226 64 206C54 190 74 180 68 164M36 262C26 248 46 238 38 222" fill="none" stroke={C.cream} strokeWidth="4" strokeLinecap="round" />
    </>
  );
}

function PosterPot() {
  const id = useId();
  const big = 'M52 206C22 256 40 336 92 344H208C260 336 278 256 248 206Z';
  const pot = (k: string, main: string) => (
    <>
      <path d={big} fill={main} />
      <Shade clip={k} x={20} y={196} w={264} h={170} rot={-18} o={0.75} /><Shade clip={k} x={30} y={150} w={220} h={160} rot={170} light o={0.35} />
      <g clipPath={`url(#${k})`} fill="none" stroke={C.ink} strokeWidth="2.200" opacity=".55"><path d="M30 246C90 262 210 262 270 246M34 254C90 270 210 270 266 254" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${46 + i * 26} ${280 - Math.abs(i - 4)}l9 -12l9 12l-9 12z`} />)}</g>
      <path d="M46 190H254C262 190 262 208 254 208H46C38 208 38 190 46 190Z" fill={C.ink} /><path d="M52 196H248" stroke={C.gold} strokeWidth="2.500" opacity=".8" />
    </>
  );
  return (
    <>
      <defs><clipPath id={`${id}b`}><path d={big} /></clipPath></defs>
      <rect width="300" height="400" fill={C.rust} /><Grain o={0.5} />
      <path d="M40 400V150C40 20 260 20 260 150V400Z" fill={C.wine} /><path d="M54 400V152C54 40 246 40 246 152V400" fill="none" stroke={C.gold} strokeWidth="1.500" />
      <rect y="338" width="300" height="62" fill={C.ink} />
      {/* handles */}
      <path d="M48 222C2 214 4 286 40 280M252 222C298 214 296 286 260 280" fill="none" stroke={C.ink} strokeWidth="11" strokeLinecap="round" />
      {/* the baby pot rises out of the big one */}
      <g className="baby"><g transform="translate(84 46) scale(.44)">
        <path d="M48 222C2 214 4 286 40 280M252 222C298 214 296 286 260 280" fill="none" stroke={C.ink} strokeWidth="14" strokeLinecap="round" />
        <path d={big} fill={C.gold} /><Shade clip={`${id}b`} x={20} y={196} w={264} h={170} rot={-18} o={0.5} />
        <path d="M40 182H260C272 182 272 208 260 208H40C28 208 28 182 40 182Z" fill={C.ink} />
        <path d="M150 182V164" stroke={C.ink} strokeWidth="12" /><path d="M66 176C82 138 218 138 234 176Z" fill={C.cream} /><circle cx="150" cy="138" r="14" fill={C.ink} />
        <g stroke={C.ink} strokeWidth="9" strokeLinecap="round" fill="none"><path d="M100 258q14 14 28 0M172 258q14 14 28 0M132 292q18 14 36 0" /></g>
      </g></g>
      {pot(`${id}b`, '#cf7a3c')}
      <g fill={C.gold}><Khatam x={150} y={74} r={9} /><Khatam x={84} y={128} r={5} /><Khatam x={216} y={128} r={5} /></g>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} className="flame" style={{ animationDelay: `${i * -0.23}s` }} d={`M${72 + i * 24} 384C${60 + i * 24} 366 ${74 + i * 24} 360 ${74 + i * 24} 346C${88 + i * 24} 360 ${92 + i * 24} 372 ${80 + i * 24} 384Z`} fill={i % 2 ? C.gold : C.rust} />)}
    </>
  );
}

function PosterNail() {
  const id = useId();
  return (
    <>
      <defs><clipPath id={`${id}w`}><rect width="300" height="400" /></clipPath><clipPath id={`${id}f`}><path d="M150 208C186 226 190 288 152 322C112 288 114 226 150 208Z" /></clipPath></defs>
      <rect width="300" height="400" fill={C.cream} /><Grain o={0.22} rot={-40} />
      {/* bricks where the plaster has gone */}
      <g fill={C.rust} clipPath={`url(#${id}w)`}><path d="M-4 300H44V320H-4ZM50 300H74V320H50ZM-4 326H22V346H-4ZM28 326H88V346H28ZM-4 352H58V372H-4ZM64 352H108V372H64ZM-4 378H32V404H-4ZM38 378H96V404H38ZM102 378H126V404H102ZM262 -4H304V16H262ZM236 -4H256V16H236ZM284 22H304V42H284ZM254 22H278V42H254Z" /></g>
      {/* the long late shadow */}
      <path d="M152 118L300 210V226L146 132Z" fill={C.ink} opacity=".2" />
      <path d="M170 238C224 262 250 330 214 372C168 344 152 280 170 238Z" fill={C.ink} opacity=".14" />
      {/* the nail */}
      <path d="M96 78L156 122L147 135L84 96Z" fill={C.ink} /><path d="M100 84L152 122" stroke={C.sand} strokeWidth="2.500" opacity=".8" />
      <ellipse cx="90" cy="87" rx="13" ry="29" transform="rotate(-35 90 87)" fill={C.bark} /><ellipse cx="86" cy="85" rx="9" ry="22" transform="rotate(-35 86 85)" fill={C.rust} />
      {/* a very old fish */}
      <g className="sway fish">
        <path d="M122 106C136 140 146 160 150 182" fill="none" stroke={C.bark} strokeWidth="3.500" />
        <path d="M150 214C136 204 124 186 120 170C138 176 146 182 150 192C154 182 164 176 182 170C178 186 164 204 150 214Z" fill={C.olive} />
        <path d="M150 208C186 226 190 288 152 322C112 288 114 226 150 208Z" fill={C.olive} />
        <Shade clip={`${id}f`} x={100} y={200} w={100} h={130} rot={-50} o={0.8} />
        <path d="M150 220V286M150 232l-18 10M150 232l18 10M150 246l-22 10M150 246l22 10M150 260l-23 9M150 260l23 9M150 274l-20 8M150 274l20 8" stroke={C.cream} strokeWidth="3" strokeLinecap="round" />
        <path d="M134 296l9 9M143 296l-9 9" stroke={C.cream} strokeWidth="3" strokeLinecap="round" />
        <path d="M146 316q5 -8 12 -2" stroke={C.cream} strokeWidth="2.500" fill="none" strokeLinecap="round" />
      </g>
      <g className="smell" fill="none" stroke={C.ink} strokeWidth="2.500" strokeLinecap="round"><path d="M206 226q10 -8 0 -18t0 -18M228 244q10 -8 0 -18t0 -18M92 236q-10 -8 0 -18t0 -18" /></g>
      <circle cx="242" cy="92" r="26" fill={C.gold} /><circle cx="242" cy="92" r="33" fill="none" stroke={C.ink} strokeWidth="1.200" />
    </>
  );
}

function PosterMoon() {
  const id = useId();
  const stones = (r0: number, r1: number, n: number, off: number, fills: string[]) => Array.from({ length: n }, (_, i) => {
    const g = 0.035 * (100 / r1), a0 = ((i + off) / n) * Math.PI * 2 + g, a1 = ((i + 1 + off) / n) * Math.PI * 2 - g, p = (r: number, a: number) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
    return <path key={i} d={`M${p(r0, a0)}L${p(r1, a0)}A${r1} ${r1} 0 0 1 ${p(r1, a1)}L${p(r0, a1)}A${r0} ${r0} 0 0 0 ${p(r0, a0)}`} fill={fills[(i * 7) % fills.length]} />;
  });
  return (
    <>
      <defs><clipPath id={`${id}m`}><circle r="62" /></clipPath><clipPath id={`${id}s`}><circle r="148" /></clipPath></defs>
      <rect width="300" height="400" fill="#28283a" /><Grain o={0.6} />
      <g fill={C.gold}><Khatam x={34} y={38} r={7} /><Khatam x={262} y={28} r={4} /><Khatam x={226} y={54} r={2.500} /><Khatam x={88} y={24} r={3} /><Khatam x={30} y={372} r={4} /><Khatam x={270} y={366} r={7} /></g>
      <g transform="translate(150 208)">
        <circle r="150" fill={C.ink} />
        {stones(112, 146, 14, 0, [C.sand, '#c9b287', '#b59c72', C.cream])}
        <Shade clip={`${id}s`} x={-150} y={-150} w={300} h={300} rot={-35} o={0.8} />
        <circle r="108" fill="#12101a" />
        {stones(90, 104, 14, 0.5, ['#4a4238', '#3c352d', '#564c3f'])}
        <g fill="none" stroke={C.sand} strokeWidth="1.200" opacity=".5"><circle r="80" /><circle r="72" strokeDasharray="60 14" /></g>
        <g className="moon"><circle r="62" fill={C.gold} /><circle r="62" fill={C.cream} opacity=".55" /><Shade clip={`${id}m`} x={-64} y={-64} w={128} h={128} rot={-35} o={0.6} />
          <g fill={C.ink} opacity=".13"><circle cx="-22" cy="-22" r="12" /><circle cx="18" cy="14" r="17" /><circle cx="26" cy="-28" r="7" /><circle cx="-20" cy="24" r="8" /></g></g>
        {/* the hook on its rope */}
        <g className="rope"><path d="M96 -206L22 -22" stroke={C.ink} strokeWidth="8" /><path d="M96 -206L22 -22" stroke={C.gold} strokeWidth="5" strokeDasharray="9 3" /><path d="M22 -24C14 -6 8 6 -4 2C-14 -2 -12 -14 -4 -16" fill="none" stroke={C.ink} strokeWidth="7" strokeLinecap="round" /></g>
      </g>
    </>
  );
}

const POSTERS: Record<string, () => ReactNode> = { donkey: PosterDonkey, coat: PosterCoat, pot: PosterPot, nail: PosterNail, moon: PosterMoon, ...MORE };
/** The poster of one tale, by its id. */
export function Poster({ tale }: { tale: string }) {
  const Art = POSTERS[tale];
  return <svg className="poster-svg" viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><Art /></svg>;
}

/** The television set, with a hole where the screen goes (see .tv-screen in home.css). */
export function TvSet() {
  const id = useId();
  const shell = 'M44 64H476C498 64 506 76 506 96V384C506 404 496 414 476 414H44C24 414 14 404 14 384V96C14 76 22 64 44 64Z';
  return (
    <svg className="tv-svg" viewBox="0 -14 520 454" aria-hidden="true">
      <defs>
        <mask id={`${id}m`}><rect width="520" height="440" fill="#fff" /><path d="M66 84H454C474 84 480 92 481 110Q486 206 481 304C480 322 474 330 454 330H66C46 330 40 322 39 304Q34 206 39 110C40 92 46 84 66 84Z" fill="#000" /></mask>
        <clipPath id={`${id}s`}><path d={shell} /></clipPath>
      </defs>
      <path d="M262 62L176 6M262 62L366 -4" stroke={C.sand} strokeWidth="4" strokeLinecap="round" /><circle cx="176" cy="6" r="7" fill={C.rust} /><circle cx="366" cy="-2" r="7" fill={C.rust} /><path d="M222 66a40 24 0 0 1 80 0z" fill={C.moss} />
      <path d="M84 410L70 438H92L112 410ZM436 410L450 438H428L408 410Z" fill={C.wine} />
      <g mask={`url(#${id}m)`}>
        <path d={shell} fill={C.gold} /><Shade clip={`${id}s`} x={0} y={50} w={520} h={380} rot={0} o={0.75} /><Shade clip={`${id}s`} x={-20} y={20} w={560} h={300} rot={180} light o={0.4} />
        <path d="M62 76H458C482 76 488 88 489 108Q494 206 489 306C488 328 480 338 458 338H62C38 338 32 328 31 306Q26 206 31 108C32 88 38 76 62 76Z" fill={C.ink} />
      </g>
      <g stroke={C.ink} strokeWidth="3.500" strokeLinecap="round">{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${48 + i * 11} 356V396`} opacity=".85" />)}</g>
      <path d={khatam(8)} transform="translate(262 376)" fill={C.wine} />
      <g><circle cx="400" cy="376" r="21" fill={C.ink} /><circle cx="400" cy="376" r="14" fill={C.sand} /><path className="knob" d="M400 376V364" stroke={C.ink} strokeWidth="4" strokeLinecap="round" /><circle cx="456" cy="376" r="21" fill={C.ink} /><circle cx="456" cy="376" r="14" fill={C.rust} /><path d="M456 376L466 368" stroke={C.ink} strokeWidth="4" strokeLinecap="round" /></g>
    </svg>
  );
}
