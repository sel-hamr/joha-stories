// The posters of the other sixteen tales, 300 x 400: one big idea each, in the same flat inks and stippled shade as
// the first five in scenes.tsx. Parts with a hover class (sway, baby, dip, moon, p-ear-l…) move from home.css.
import { useId, type ReactNode } from 'react';
import { C, Donkey, DonkeyFront, Grain, JohaHead, JohaWalk, Khatam, Shade } from './cast';

const NIGHT = '#28283a';
const WOOD = '#8d5a34';
const K = 'round' as const;
type Box = [x: number, y: number, w: number, h: number];

/** One cut shape: its ink, whatever is printed on it, then the stipple over both, spread on `box`. */
function Cut({ d, fill, box: [x, y, w, h], rot = 0, o = 0.7, light = false, children }: { d: string; fill: string; box: Box; rot?: number; o?: number; light?: boolean; children?: ReactNode }) {
  const id = useId();
  return (
    <>
      <defs><clipPath id={id}><path d={d} /></clipPath></defs>
      <path d={d} fill={fill} />{children && <g clipPath={`url(#${id})`}>{children}</g>}
      <Shade clip={id} x={x} y={y} w={w} h={h} rot={rot} o={o} light={light} />
    </>
  );
}
const Back = ({ fill, o = 0.5, rot = 0 }: { fill: string; o?: number; rot?: number }) => <><rect width="300" height="400" fill={fill} /><Grain o={o} rot={rot} /></>;
const Stars = ({ at, fill = C.gold }: { at: [x: number, y: number, r: number][]; fill?: string }) => <g fill={fill}>{at.map(([x, y, r], i) => <Khatam key={i} x={x} y={y} r={r} />)}</g>;
const Rays = ({ x, y, r0, r1, n = 24, from = 0, to = 360, color = C.ink, sw = 1.6 }: { x: number; y: number; r0: number; r1: number; n?: number; from?: number; to?: number; color?: string; sw?: number }) => (
  <g stroke={color} strokeWidth={sw} strokeLinecap={K}>{Array.from({ length: n }, (_, i) => {
    const a = ((from + (i / n) * (to - from)) * Math.PI) / 180, q = i % 2 ? r1 : (r0 + r1 * 2) / 3, c = Math.cos(a), s = Math.sin(a);
    return <path key={i} d={`M${x + c * r0} ${y + s * r0}L${x + c * q} ${y + s * q}`} />;
  })}</g>
);
const Coin = ({ x, y, r = 14 }: { x: number; y: number; r?: number }) => <g transform={`translate(${x} ${y})`}><circle r={r} fill={C.gold} stroke={C.ink} strokeWidth="2.2" /><Khatam r={r * 0.5} fill={C.ink} /></g>;

/** A hand held up out of its sleeve; the wrist is at (0, 34). fingers: the four tips. */
const Hand = ({ fingers, thumb, sleeve }: { fingers: [number, number][]; thumb: [number, number]; sleeve: string }) => (
  <>
    <path d="M-27 34H27L40 150H-40Z" fill={sleeve} /><path d="M-29 34H29L30 48H-30Z" fill={C.gold} />
    <g stroke={C.skin} strokeLinecap={K} fill="none">
      <path d="M0 32V6" strokeWidth="34" strokeLinecap="butt" /><path d="M0 12V4" strokeWidth="34" />
      {fingers.map(([x, y], i) => <path key={i} d={`M${(i - 1.5) * 9} 0L${x} ${y}`} strokeWidth="10.5" />)}
      <path d={`M${thumb[0] > 0 ? 10 : -10} 18L${thumb[0]} ${thumb[1]}`} strokeWidth="11" />
    </g>
  </>
);

/** He looks for it under the lamp; it lies in the dark. */
function PosterKey() {
  return (
    <>
      <Back fill={NIGHT} o={0.6} />
      <Stars at={[[40, 44, 6], [96, 78, 3], [264, 40, 4], [46, 132, 3]]} />
      <path d="M0 352C80 340 220 340 300 352V400H0Z" fill={C.ink} />
      <Cut d="M196 104L104 356C140 372 272 372 300 350V126Z" fill={C.gold} box={[90, 60, 240, 320]} rot={180} o={0.55} />
      <ellipse cx="205" cy="356" rx="104" ry="19" fill={C.cream} />
      <path d="M258 356V96" stroke={C.ink} strokeWidth="9" /><path d="M242 358h32M250 320h16M250 180h16" stroke={C.ink} strokeWidth="8" strokeLinecap={K} /><path d="M258 92C258 46 196 40 196 74" fill="none" stroke={C.ink} strokeWidth="7" />
      <g className="sway"><path d="M176 82L184 70H208L216 82L208 120H184Z" fill={C.ink} /><path d="M183 86H209L203 114H189Z" fill={C.paper} /><path d="M190 70L196 58L202 70Z" fill={C.ink} /></g>
      <g transform="translate(204 362) rotate(-7) scale(.74)"><JohaWalk /></g>
      <g className="baby"><g transform="translate(62 296) rotate(38)"><circle cy="-34" r="19" fill="none" stroke={C.gold} strokeWidth="11" /><path d="M0 -16V54M0 50h20M0 32h15" fill="none" stroke={C.gold} strokeWidth="11" /></g></g>
      <path d="M22 236q-10 10 -4 22M102 238q12 8 8 22" fill="none" stroke={C.gold} strokeWidth="2.5" strokeLinecap={K} strokeDasharray="2 7" />
    </>
  );
}

/** One king on this side, one belt on that. */
function PosterKing() {
  const pan = (x: number, load: ReactNode) => (
    <g transform={`translate(${x} 116)`}><g className="sway"><path d="M0 0L-50 104M0 0L50 104" stroke={C.gold} strokeWidth="2.5" /><g transform="translate(0 102)">{load}</g>
      <Cut d="M-58 102H58C54 130 28 142 0 142C-28 142 -54 130 -58 102Z" fill={C.gold} box={[-64, 96, 128, 52]} o={0.8} /><path d="M-62 102H62" stroke={C.ink} strokeWidth="5" strokeLinecap={K} /></g></g>
  );
  const belt = 'M-34 -12C-34 -44 34 -44 34 -14C34 6 -26 4 -26 -14C-26 -32 22 -32 22 -14';
  return (
    <>
      <Back fill={C.wine} o={0.6} />
      <circle cx="150" cy="168" r="122" fill={C.rust} /><Rays x={150} y={168} r0={130} r1={150} n={44} color={C.gold} sw={1.2} />
      <rect y="352" width="300" height="48" fill={C.ink} />
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${i * 30 - 15} 378l15 -12l15 12l-15 12z`} fill={i % 2 ? C.gold : C.cream} opacity=".9" />)}
      <path d="M144 96H156L162 330H138Z" fill={C.ink} /><path d="M96 354C100 330 126 326 150 326C174 326 200 330 204 354Z" fill={C.ink} />
      <path d="M66 112C100 92 130 98 150 100C170 98 200 92 234 112" fill="none" stroke={C.ink} strokeWidth="11" strokeLinecap={K} /><Khatam x={150} y={84} r={20} fill={C.gold} /><Khatam x={150} y={84} r={9} fill={C.wine} />
      {pan(66, <>
        <Cut d="M-40 -2L-48 -58L-25 -34L0 -76L25 -34L48 -58L40 -2Z" fill={C.gold} box={[-50, -80, 100, 80]} o={0.55}><path d="M-44 -18H44V-8H-44Z" fill={C.wine} /></Cut>
        {[-48, 0, 48].map((x) => <circle key={x} cx={x} cy={x ? -62 : -80} r="6.5" fill={C.cream} />)}{[-22, 0, 22].map((x) => <circle key={x} cx={x} cy="-13" r="3" fill={C.cream} />)}
      </>)}
      {pan(234, <><path d={belt} fill="none" stroke={C.ink} strokeWidth="15" strokeLinecap={K} /><path d={belt} fill="none" stroke={C.cream} strokeWidth="1.8" strokeDasharray="4 6" /><rect x="24" y="-28" width="22" height="26" rx="4" fill="none" stroke={C.gold} strokeWidth="6" /></>)}
    </>
  );
}

/** The sun, the donkey, and the only shade for miles. */
function PosterShadow() {
  const shade = 'M58 -190C30 -184 20 -156 24 -124C28 -98 30 -60 42 0H64L84 -84L92 0H112L128 -92H204L214 0H234L240 -60V0H262L288 -126L304 -206C340 -186 360 -160 392 -154C410 -156 416 -174 406 -190C388 -216 364 -246 340 -266C346 -300 372 -322 366 -356C342 -340 326 -312 318 -290C316 -320 304 -352 288 -372C272 -338 274 -292 288 -258C274 -218 260 -196 234 -190C190 -182 112 -200 58 -190Z';
  return (
    <>
      <Back fill={C.sand} o={0.28} rot={180} />
      <circle cx="82" cy="84" r="46" fill={C.rust} /><Rays x={82} y={84} r0={56} r1={82} n={28} sw={2.4} color={C.rust} />
      <Cut d="M0 236C70 224 200 226 300 238V400H0Z" fill={C.gold} box={[-10, 226, 320, 190]} o={0.4} />
      <g transform="translate(62 262) skewX(-24) scale(.54 -.36)"><path d={shade} fill={C.ink} opacity=".88" /></g>
      <g transform="translate(62 264) scale(.54)"><Donkey /></g>
      <g transform="translate(112 350)">
        <path d="M-6 -10C-30 -14 -66 -6 -88 8C-92 14 -88 20 -80 20H10C22 14 16 -6 -6 -10Z" fill={C.olive} /><path d="M-84 6C-94 0 -102 2 -106 10C-102 18 -92 20 -84 20Z" fill={C.cream} /><path d="M-60 -2C-40 -2 -20 2 -6 14" fill="none" stroke={C.gold} strokeWidth="2.5" />
        <g transform="translate(6 2) rotate(22) scale(.56)"><JohaHead /></g>
      </g>
    </>
  );
}

/** "I caught it": the fishmonger threw it. */
function PosterFish() {
  return (
    <>
      <Back fill={C.moss} o={0.55} />
      <circle cx="150" cy="166" r="112" fill={C.gold} />
      <path d="M44 30C70 22 92 30 110 46M22 62C44 52 62 56 80 70M256 262C244 240 240 226 240 210M276 240C266 222 262 210 262 196" stroke={C.cream} strokeWidth="3" strokeLinecap={K} fill="none" strokeDasharray="14 9" />
      <g className="baby"><g transform="translate(150 168) rotate(-32)">
        <path d="M86 0C112 -14 128 -40 152 -48C146 -20 146 20 152 48C128 40 112 14 86 0Z" fill={C.wine} /><path d="M-10 -46C4 -84 40 -84 62 -70C54 -56 50 -42 48 -30Z" fill={C.wine} /><path d="M-6 44C2 70 24 74 38 68C34 56 32 48 32 38Z" fill={C.wine} />
        <Cut d="M-122 4C-104 -44 -38 -58 14 -50C56 -44 84 -18 98 0C84 20 54 42 12 48C-40 56 -104 46 -122 4Z" fill={C.rust} box={[-130, -62, 236, 118]} o={0.8}>
          <g fill="none" stroke={C.cream} strokeWidth="2.600" opacity=".85">{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-42 + Math.floor(i / 4) * 26 + (i % 2) * 12} ${-34 + (i % 4) * 22}a11 11 0 0 1 0 22`} />)}</g>
          <path d="M-130 60V-60H-64C-52 -30 -52 30 -64 60Z" fill={C.cream} />
        </Cut>
        <circle cx="-88" cy="-10" r="11" fill={C.paper} stroke={C.ink} strokeWidth="3" /><circle cx="-86" cy="-11" r="5" fill={C.ink} /><path d="M-118 14C-108 22 -98 22 -90 18" fill="none" stroke={C.ink} strokeWidth="3.500" strokeLinecap={K} />
      </g></g>
      <g transform="translate(82 310) rotate(10)"><Hand sleeve={C.olive} fingers={[[-30, -34], [-13, -46], [5, -46], [22, -36]]} thumb={[38, -4]} /></g>
      <g transform="translate(216 310) rotate(-10)"><Hand sleeve={C.olive} fingers={[[-22, -36], [-5, -46], [13, -46], [30, -34]]} thumb={[-38, -4]} /></g>
      <path d="M0 384q18.750 -16 37.500 0t37.500 0t37.500 0t37.500 0t37.500 0t37.500 0t37.500 0t37.500 0V400H0Z" fill={C.ink} />
    </>
  );
}

/** The price of a smell is the sound of a coin. */
function PosterJudge() {
  return (
    <>
      <Back fill={C.cream} o={0.22} />
      <g fill="none" stroke={C.rust} strokeWidth="3" strokeLinecap={K}>{[46, 62, 78].map((r) => [-1, 1].map((s) => <path key={r * s} d={`M${150 + s * (r * 0.86 + 14)} ${116 - r * 0.5}A${r} ${r} 0 0 ${s < 0 ? 0 : 1} ${150 + s * (r * 0.86 + 14)} ${116 + r * 0.5}`} />))}</g>
      <g className="sway">
        <path d="M150 -6V58" stroke={C.ink} strokeWidth="3" /><path d="M122 46C132 34 168 34 178 46L166 74H134Z" fill={C.wine} />
        <Cut d="M134 72H166C204 92 210 158 182 170C164 177 136 177 118 170C90 158 96 92 134 72Z" fill={C.rust} box={[86, 64, 128, 118]} o={0.75} /><path d="M130 72H170" stroke={C.gold} strokeWidth="8" strokeLinecap={K} /><Khatam x={150} y={126} r={22} fill={C.gold} /><Khatam x={150} y={126} r={10} fill={C.wine} />
      </g>
      <path className="steam" d="M104 258C88 240 120 230 106 210M150 252C132 232 168 220 150 196M196 258C180 240 212 230 198 210" fill="none" stroke={C.bark} strokeWidth="5" strokeLinecap={K} />
      <path d="M44 296C14 290 14 330 46 326M256 296C286 290 286 330 254 326" fill="none" stroke={C.ink} strokeWidth="9" strokeLinecap={K} />
      <Cut d="M46 276H254C268 336 232 378 196 382H104C68 378 32 336 46 276Z" fill={C.ink} box={[26, 214, 244, 170]} rot={180} light o={0.45}>{Array.from({ length: 7 }, (_, i) => <Khatam key={i} x={60 + i * 30} y={320 + Math.sin((i / 6) * Math.PI) * 5} r={8} fill={C.gold} />)}</Cut>
      <ellipse cx="150" cy="276" rx="108" ry="17" fill={C.bark} /><ellipse cx="150" cy="278" rx="96" ry="12" fill={C.gold} />{[[112, 276], [148, 282], [190, 275]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill={C.rust} />)}
      <path d="M0 382H300V400H0Z" fill={C.rust} />
    </>
  );
}

/** He moves the whole house; the owner brings the bed. */
function PosterThief() {
  return (
    <>
      <Back fill={C.rust} o={0.55} />
      <circle cx="150" cy="128" r="106" fill={C.gold} /><Stars at={[[30, 40, 6], [268, 48, 8], [276, 130, 4], [22, 150, 4]]} fill={C.cream} />
      <path d="M52 400C54 250 92 196 150 196C208 196 246 250 248 400Z" fill={C.ink} />
      <Cut d="M92 138C84 60 116 34 150 34C184 34 216 60 208 138C204 190 180 214 150 214C120 214 96 190 92 138Z" fill={C.ink} box={[80, 30, 140, 186]} rot={150} light o={0.4} />
      <path d="M94 118C120 104 180 104 206 118C206 140 196 152 178 150C166 149 158 140 150 140C142 140 134 149 122 150C104 152 94 140 94 118Z" fill={C.cream} />
      {[122, 178].map((x) => <g key={x}><circle cx={x + 3} cy="130" r="9" fill={C.ink} /><circle cx={x + 6} cy="127" r="3" fill={C.paper} /></g>)}<path d="M98 112L134 120M202 112L166 120" stroke={C.ink} strokeWidth="6" strokeLinecap={K} />
      {/* the sack, and what will not fit in it */}
      <path d="M96 250L74 178" stroke={C.bark} strokeWidth="9" strokeLinecap={K} /><path d="M58 168C60 144 82 140 92 162C92 184 64 190 58 168Z" fill={C.sand} />
      <path d="M204 252C236 248 246 210 230 190" fill="none" stroke={C.cream} strokeWidth="9" strokeLinecap={K} />
      <Cut d="M104 244C120 236 180 236 196 244L190 262C256 284 268 372 238 400H62C32 372 44 284 110 262Z" fill={C.sand} box={[36, 240, 230, 170]} rot={-20} o={0.75} />
      <path d="M104 258C130 266 170 266 196 258" fill="none" stroke={C.wine} strokeWidth="9" strokeLinecap={K} />
      <path d="M170 312L214 304L220 346L178 354Z" fill={C.olive} /><path d="M174 317L210 310L215 341L181 348Z" fill="none" stroke={C.cream} strokeWidth="2.500" strokeDasharray="5 5" />
      {[[70, 296, -30], [232, 292, 30]].map(([x, y, a]) => <g key={x} transform={`translate(${x} ${y}) rotate(${a})`} stroke={C.skin} strokeWidth="11" strokeLinecap={K}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M-14 ${i * 11 - 16}h28`} />)}</g>)}
    </>
  );
}

/** One circle, two answers. */
function PosterMoonlight() {
  const id = useId();
  return (
    <>
      <defs><clipPath id={`${id}l`}><rect width="150" height="400" /></clipPath><clipPath id={`${id}r`}><rect x="150" width="150" height="400" /></clipPath><clipPath id={`${id}c`}><circle cx="150" cy="168" r="84" /></clipPath></defs>
      <rect width="150" height="400" fill={C.rust} /><rect x="150" width="150" height="400" fill={NIGHT} /><Grain o={0.45} />
      <g clipPath={`url(#${id}l)`}><Rays x={150} y={168} r0={98} r1={142} n={30} color={C.gold} sw={6} /></g>
      <Stars at={[[196, 46, 6], [262, 72, 9], [270, 180, 5], [240, 274, 6], [186, 284, 3], [284, 24, 3], [284, 250, 3]]} />
      <g className="moon">
        <g clipPath={`url(#${id}l)`}><circle cx="150" cy="168" r="84" fill={C.gold} /><path d="M98 158q11 -13 22 0M122 208q14 14 28 14" fill="none" stroke={C.wine} strokeWidth="5" strokeLinecap={K} /><circle cx="98" cy="188" r="10" fill={C.rust} opacity=".5" /></g>
        <g clipPath={`url(#${id}r)`}><circle cx="150" cy="168" r="84" fill={C.cream} /><g fill={C.ink} opacity=".12"><circle cx="206" cy="122" r="11" /><circle cx="216" cy="196" r="9" /><circle cx="176" cy="106" r="6" /></g><path d="M180 162q11 9 22 0M150 222q14 0 28 -14" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap={K} /></g>
        <Shade clip={`${id}c`} x={64} y={82} w={172} h={172} rot={-30} o={0.6} />
      </g>
      <path d="M0 400V330H34V312H66V330H84C84 292 136 292 136 330H150V296H164V330H186C186 280 246 280 246 330H262V306H282V330H300V400Z" fill={C.ink} /><g fill={C.gold}>{[[46, 350], [104, 346], [212, 342], [272, 350], [158, 360]].map(([x, y]) => <path key={x} d={`M${x - 6} ${y + 18}v-14a6 6 0 0 1 12 0v14z`} />)}</g>
      <path d="M110 301v-16M216 292v-18" stroke={C.gold} strokeWidth="2.500" /><circle cx="110" cy="283" r="4" fill={C.gold} /><circle cx="216" cy="272" r="4" fill={C.gold} />
    </>
  );
}

/** "He is not here", over the half door. */
function PosterNeighbour() {
  return (
    <>
      <Back fill={C.olive} o={0.55} />
      <path d="M34 400V96H266V400Z" fill={C.bark} /><path d="M54 400V116H246V400Z" fill={C.wine} />
      <g transform="translate(0 46)"><DonkeyFront /></g>
      <Cut d="M150 -18L312 70L298 98L150 20L2 98L-12 70Z" fill={C.gold} box={[-14, -24, 328, 128]} o={0.65} />
      <Cut d="M44 276H256V400H44Z" fill={WOOD} box={[40, 270, 222, 140]} o={0.7}><path d="M86 270V400M129 270V400M172 270V400M215 270V400" stroke={C.ink} strokeWidth="3" /></Cut>
      <path d="M58 388L242 300" stroke={C.bark} strokeWidth="15" /><path d="M36 278H264" stroke={C.gold} strokeWidth="13" strokeLinecap={K} /><g fill={C.ink}>{[[60, 278], [240, 278], [70, 382], [230, 306]].map(([x, y]) => <circle key={`${x} ${y}`} cx={x} cy={y} r="3.500" />)}</g>
      <path d="M84 196q-14 12 0 26M70 184q-24 24 0 50M216 196q14 12 0 26M230 184q24 24 0 50" stroke={C.cream} strokeWidth="4" strokeLinecap={K} fill="none" />
    </>
  );
}

/** Three eggs, a chick, and the rest of the hens on the bill. */
function PosterEggs() {
  const egg = (x: number, y: number, a: number, fill: string) => <g transform={`translate(${x} ${y}) rotate(${a})`}><Cut d="M0 -62C34 -62 50 -14 48 14C46 42 26 54 0 54C-26 54 -46 42 -48 14C-50 -14 -34 -62 0 -62Z" fill={fill} box={[-52, -64, 104, 122]} rot={-30} o={0.55} /></g>;
  return (
    <>
      <Back fill={C.gold} o={0.4} />
      <circle cx="150" cy="172" r="120" fill={C.rust} /><Rays x={150} y={172} r0={128} r1={146} n={40} from={180} to={360} sw={1.4} />
      {[[150, 42], [84, 66], [216, 66], [42, 122], [258, 122]].map(([x, y]) => <Coin key={x} x={x} y={y} r={17} />)}
      <g className="baby"><g transform="translate(150 178)">
        <path d="M-6 -66q-4 -16 8 -18M4 -66q4 -14 14 -10" fill="none" stroke={C.ink} strokeWidth="4" strokeLinecap={K} />
        <Cut d="M0 -68C32 -68 48 -44 48 -12V40H-48V-12C-48 -44 -32 -68 0 -68Z" fill={C.gold} box={[-52, -70, 104, 112]} o={0.55} />
        {[-1, 1].map((s) => <g key={s}><circle cx={s * 17} cy="-28" r="6" fill={C.ink} /><circle cx={s * 31} cy="-13" r="7" fill={C.rust} opacity=".55" /></g>)}<path d="M-11 -16L0 -22L11 -16L0 -4Z" fill={C.wine} />
      </g></g>
      {egg(78, 250, -14, C.cream)}{egg(222, 250, 14, C.sand)}
      <Cut d="M98 216L114 200L128 218L142 198L156 218L172 200L186 218L202 206C206 260 190 300 150 300C110 300 94 260 98 216Z" fill={C.paper} box={[94, 196, 112, 108]} o={0.55} />
      <Cut d="M26 274H274L248 382H52Z" fill={WOOD} box={[20, 270, 260, 120]} o={0.7}><g stroke={C.ink} strokeWidth="3" opacity=".7">{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${18 + i * 24} 270L${34 + i * 21} 390`} />)}</g><g stroke={C.sand} strokeWidth="9">{[304, 332, 360].map((y, r) => <path key={y} d={`M10 ${y}H290`} strokeDasharray="22 20" strokeDashoffset={r * 21} />)}</g></Cut>
      <path d="M22 276H278" stroke={C.wine} strokeWidth="15" strokeLinecap={K} /><path d="M22 276H278" stroke={C.gold} strokeWidth="3" strokeDasharray="10 10" strokeLinecap={K} />
    </>
  );
}

/** Asleep, with one eye on the sweets. */
function PosterSleeper() {
  return (
    <>
      <Back fill={C.wine} o={0.6} />
      <path d="M96 176V88A54 54 0 0 1 204 88V176Z" fill={C.gold} /><path d="M106 168V88A44 44 0 0 1 194 88V168Z" fill={NIGHT} /><path d="M166 66A28 28 0 1 0 172 116A34 34 0 0 1 166 66Z" fill={C.cream} /><Stars at={[[172, 88, 5], [122, 142, 4], [176, 146, 3]]} /><path d="M88 180H212" stroke={C.ink} strokeWidth="9" strokeLinecap={K} />
      <g className="baby" fill="none" stroke={C.gold}><path d="M34 190h26l-26 32h26" strokeWidth="8" /><path d="M22 136h20l-20 25h20" strokeWidth="6.500" opacity=".85" /><path d="M42 94h14l-14 18h14" strokeWidth="5" opacity=".7" /></g>
      <path d="M20 400V262H36V400ZM264 400V214H282V400Z" fill={C.ink} /><circle cx="28" cy="258" r="11" fill={C.gold} /><circle cx="273" cy="210" r="12" fill={C.gold} />
      <Cut d="M158 300C150 270 176 258 214 258C256 258 274 274 270 304C268 326 170 328 158 300Z" fill={C.cream} box={[150, 254, 126, 74]} o={0.6} />
      <g transform="translate(152 306) rotate(84) scale(.98)"><JohaHead open /></g>
      <Cut d="M30 400V318C30 280 66 262 104 268C132 272 168 262 178 286C186 308 178 330 184 344H268V400Z" fill={C.rust} box={[20, 256, 250, 150]} o={0.7}>
        <path d="M176 268C188 300 176 330 190 350L168 352C160 326 168 300 156 268Z" fill={C.cream} />{[[62, 312], [104, 300], [140, 324], [84, 350], [124, 366], [50, 376], [166, 376], [210, 372], [250, 372]].map(([x, y], i) => <Khatam key={i} x={x} y={y} r={i % 2 ? 8 : 11} fill={i % 2 ? C.cream : C.gold} />)}
      </Cut>
    </>
  );
}

/** After that speech, even Joha will not sell him. */
function PosterPrice() {
  return (
    <>
      <Back fill={C.olive} o={0.55} />
      <path d="M150 62C150 20 200 10 214 -10" fill="none" stroke={C.gold} strokeWidth="5" />
      <g className="sway">
        <Cut d="M106 34H194L268 112V366Q268 380 254 380H46Q32 380 32 366V112Z" fill={C.cream} box={[24, 28, 252, 360]} o={0.45} />
        <path d="M110 46H190L256 116V360Q256 368 248 368H52Q44 368 44 360V116Z" fill="none" stroke={C.rust} strokeWidth="2.500" /><circle cx="150" cy="62" r="11" fill={C.moss} stroke={C.rust} strokeWidth="5" />
        <g transform="translate(37 76) scale(.755)"><DonkeyFront /></g>
        {/* dressed up for the sale */}
        {[[98, 190], [112, 177], [188, 177], [202, 190]].map(([x, y], i) => <g key={x}><Khatam x={x} y={y} r={12} fill={i % 2 ? C.gold : C.rust} /><circle cx={x} cy={y} r="4" fill={C.paper} /></g>)}
        {[94, 122, 150, 178, 206].map((x) => <Coin key={x} x={x} y={350} r={11} />)}
      </g>
    </>
  );
}

/** The middle of the earth is under this hoof. Measure it. */
function PosterQuestions() {
  return (
    <>
      <Back fill={C.cream} o={0.22} rot={180} />
      <Rays x={150} y={312} r0={138} r1={158} n={50} from={180} to={360} sw={1.4} />
      <Stars at={[[34, 46, 9], [266, 40, 6], [276, 104, 10], [26, 120, 5], [214, 22, 4]]} fill={C.rust} />
      <Cut d="M22 312A128 128 0 0 1 278 312A128 128 0 0 1 22 312Z" fill={C.olive} box={[18, 180, 264, 264]} rot={-30} o={0.8}>
        <path d="M52 244C80 214 122 220 120 250C118 276 92 270 90 296C88 318 60 316 44 300ZM186 214C226 212 262 252 270 292C246 300 236 276 212 276C186 276 166 240 186 214ZM176 330C204 322 226 344 214 372C200 396 168 372 176 330Z" fill={C.gold} />
        <g fill="none" stroke={C.cream} strokeWidth="2" opacity=".75"><ellipse cx="150" cy="312" rx="52" ry="128" /><ellipse cx="150" cy="312" rx="98" ry="128" /><path d="M20 312H280M36 258H264M36 366H264" /></g>
      </Cut>
      <path d="M150 190V296" stroke={C.ink} strokeWidth="3.500" strokeDasharray="2 9" strokeLinecap={K} />
      <g className="moon"><Khatam x={150} y={312} r={24} fill={C.rust} /><Khatam x={150} y={312} r={11} fill={C.cream} /></g>
      <g transform="translate(62 188) scale(.43)"><Donkey /></g>
    </>
  );
}

/** A pot up here, a candle down there. Dinner is nearly ready. */
function PosterCandle() {
  return (
    <>
      <Back fill={NIGHT} o={0.6} />
      <Stars at={[[36, 52, 6], [262, 36, 5], [44, 176, 4], [274, 150, 7], [232, 222, 4], [70, 236, 5], [246, 92, 3], [96, 30, 3]]} fill={C.cream} />
      <path d="M0 330L58 226L92 280L128 244L190 330L236 262L300 340V400H0Z" fill="#3b3b54" /><path d="M58 226L80 262L66 258L54 270L40 260ZM236 262L258 292L242 286L230 296L218 290Z" fill={C.cream} />
      <Cut d="M0 352C60 330 110 344 150 348C200 352 250 332 300 350V400H0Z" fill={C.cream} box={[-10, 330, 320, 90]} o={0.45} />
      <g className="sway">
        <path d="M150 -10V44M150 40L92 92M150 40L208 92" fill="none" stroke={C.gold} strokeWidth="4" /><circle cx="150" cy="40" r="7" fill={C.gold} />
        <Cut d="M72 92H228C240 140 212 172 182 176H118C88 172 60 140 72 92Z" fill={C.rust} box={[58, 88, 184, 94]} o={0.8}>{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${76 + i * 26} 132l9 -12l9 12l-9 12z`} fill={C.gold} />)}</Cut>
        <path d="M64 90H236" stroke={C.ink} strokeWidth="13" strokeLinecap={K} /><path d="M72 88H228" stroke={C.gold} strokeWidth="2.500" />
      </g>
      <path d="M150 190V286" stroke={C.cream} strokeWidth="3" strokeDasharray="2 10" strokeLinecap={K} />
      <circle cx="150" cy="314" r="30" fill={C.gold} opacity=".28" /><circle cx="150" cy="314" r="17" fill={C.gold} opacity=".5" />
      <path className="flame" d="M150 326C136 318 144 308 150 296C156 308 164 318 150 326Z" fill={C.gold} /><path d="M142 328H158V366H142Z" fill={C.paper} /><path d="M142 334c5 8 8 0 16 6v-12h-16z" fill={C.sand} /><path d="M126 366H174L166 378H134Z" fill={C.wine} />
    </>
  );
}

/** The guest of honour is in the kitchen, carrying the tea. */
function PosterDinner() {
  return (
    <>
      <Back fill={C.rust} o={0.5} />
      <path d="M30 400V166A120 120 0 0 1 270 166V400Z" fill={C.wine} /><path d="M44 400V168A106 106 0 0 1 256 168V400" fill="none" stroke={C.gold} strokeWidth="1.800" />
      <g transform="translate(150 290) scale(1.2)"><Hand sleeve={C.olive} fingers={[[-38, -24], [-14, -34], [14, -34], [38, -24]]} thumb={[-44, 0]} /><path d="M-14 48L-18 150M16 48L22 150" stroke={C.gold} strokeWidth="3.500" /></g>
      <g className="dip">
        <path className="steam" d="M196 92C182 76 210 64 196 46M216 100C204 86 228 76 216 60" fill="none" stroke={C.cream} strokeWidth="4" strokeLinecap={K} />
        <path d="M104 178C76 168 74 142 54 134" fill="none" stroke={C.ink} strokeWidth="13" strokeLinecap={K} /><path d="M166 140C204 130 204 196 162 188" fill="none" stroke={C.ink} strokeWidth="9" />
        <Cut d="M102 222C82 176 98 138 134 134C170 138 186 176 166 222Z" fill={C.cream} box={[84, 130, 100, 96]} rot={-20} o={0.7}><path d="M80 172C110 182 158 182 190 172V184C158 194 110 194 80 184Z" fill={C.olive} /></Cut>
        <path d="M108 138C112 112 156 112 160 138Z" fill={C.rust} /><circle cx="134" cy="109" r="8" fill={C.ink} />
        <Cut d="M178 222C172 186 252 184 248 222Z" fill="#cf7a3c" box={[172, 188, 80, 38]} o={0.6} /><path d="M196 208l8 -12M212 206l8 -13M228 208l7 -11" stroke={C.wine} strokeWidth="3.500" strokeLinecap={K} />
        <path d="M50 184H82L78 222H54Z" fill={C.paper} /><path d="M52 198H80L78 222H54Z" fill={C.olive} />
        <ellipse cx="150" cy="226" rx="122" ry="19" fill={C.ink} /><ellipse cx="150" cy="222" rx="116" ry="13" fill="none" stroke={C.gold} strokeWidth="2.500" />
      </g>
      <Stars at={[[28, 34, 8], [272, 34, 8], [18, 110, 4], [282, 110, 4]]} fill={C.cream} />
    </>
  );
}

/** He promised not to leave the door. */
function PosterDoor() {
  const flags = Array.from({ length: 9 }, (_, i) => { const t = (i + 0.5) / 9; return [-4 + 308 * t, 26 + 132 * t * (1 - t)]; });
  return (
    <>
      <Back fill={C.gold} o={0.35} />
      <path d="M-4 26C70 70 230 70 304 26" fill="none" stroke={C.ink} strokeWidth="2.500" />{flags.map(([x, y], i) => <path key={i} d={`M${x - 14} ${y - 2}H${x + 14}L${x} ${y + 28}Z`} fill={[C.rust, C.olive, C.cream][i % 3]} />)}
      <path d="M0 352C80 344 220 344 300 352V400H0Z" fill={C.olive} />
      {([[34, 120, C.rust], [58, 196, C.olive], [26, 258, C.cream], [276, 130, C.cream], [282, 232, C.rust], [272, 316, C.wine]] as const).map(([x, y, c], i) => <path key={i} d="M-6 -4h12v8h-12z" transform={`translate(${x} ${y}) rotate(${i * 47})`} fill={c} />)}
      <g transform="translate(172 356) rotate(9)">
        <path d="M-66 0V-196A66 66 0 0 1 66 -196V0Z" fill={C.ink} />
        <Cut d="M-56 -6V-196A56 56 0 0 1 56 -196V-6Z" fill={C.rust} box={[-60, -258, 120, 256]} o={0.7}><path d="M-28 -260V0M0 -260V0M28 -260V0" stroke={C.wine} strokeWidth="3.500" /><path d="M-60 -178H60M-60 -52H60" stroke={C.gold} strokeWidth="10" /></Cut>
        {[-44, -22, 0, 22, 44].map((x) => <g key={x} fill={C.ink}><circle cx={x} cy="-178" r="3.200" /><circle cx={x} cy="-52" r="3.200" /></g>)}<circle cx="38" cy="-116" r="10" fill="none" stroke={C.gold} strokeWidth="5" /><Khatam y={-216} r={17} fill={C.gold} />
      </g>
      <g className="breathe"><g transform="translate(136 366) rotate(-6) scale(.96)"><JohaWalk /><path d="M-30 -138C0 -116 26 -96 48 -92M-34 -70C0 -76 30 -92 44 -112" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap={K} /></g></g>
    </>
  );
}

/** Two wise men, one circle, two different conversations. */
function PosterWise() {
  const slice = (q: number, off = 0) => {
    const a = (q * Math.PI) / 2 + 0.05, b = ((q + 1) * Math.PI) / 2 - 0.05, m = (a + b) / 2, r = 86;
    return (
      <g key={q} transform={`translate(${150 + off} ${200 + off})`}>
        <Cut d={`M${Math.cos(m) * 6} ${Math.sin(m) * 6}L${Math.cos(a) * r} ${Math.sin(a) * r}A${r} ${r} 0 0 1 ${Math.cos(b) * r} ${Math.sin(b) * r}Z`} fill={C.gold} box={[-90, -90, 180, 180]} o={0.5} />
        {[[0.35, 34], [0.8, 60], [1.2, 34], [0.35, 66], [1.25, 68]].map(([t, d], i) => <path key={i} d="M0 -5L5 0L0 5L-5 0Z" transform={`translate(${Math.cos(a + t) * d} ${Math.sin(a + t) * d})`} fill={C.wine} />)}
      </g>
    );
  };
  return (
    <>
      <Back fill={C.wine} o={0.6} />
      <circle cx="150" cy="200" r="118" fill={C.sand} /><circle cx="150" cy="200" r="104" fill="none" stroke={C.bark} strokeWidth="2.500" strokeDasharray="3 9" strokeLinecap={K} />
      {slice(1)}{slice(2)}{slice(3)}{slice(0, 14)}
      {/* from above: the rain, or the nuts */}
      <g transform="translate(224 92) rotate(204)"><Hand sleeve={C.olive} fingers={[[-26, -32], [-10, -42], [8, -42], [24, -32]]} thumb={[36, 2]} /></g>
      <g fill={C.cream}>{[[176, 148], [196, 168], [160, 172], [214, 146], [186, 190]].map(([x, y]) => <path key={x} d="M0 -7C5 0 5 5 0 6C-5 5 -5 0 0 -7Z" transform={`translate(${x} ${y})`} />)}</g>
      {/* from below: the plants, or the fire */}
      <g className="baby"><g transform="translate(80 316) rotate(16)"><Hand sleeve={C.cream} fingers={[[-28, -40], [-10, -54], [10, -54], [28, -40]]} thumb={[38, 0]} /></g></g>
      <Stars at={[[34, 40, 9], [84, 24, 4], [268, 372, 9], [222, 382, 4], [24, 108, 4], [278, 300, 4]]} />
    </>
  );
}

export const MORE: Record<string, () => ReactNode> = {
  key: PosterKey, king: PosterKing, shadow: PosterShadow, fish: PosterFish, judge: PosterJudge, thief: PosterThief, moonlight: PosterMoonlight, neighbour: PosterNeighbour,
  eggs: PosterEggs, sleeper: PosterSleeper, price: PosterPrice, questions: PosterQuestions, candle: PosterCandle, dinner: PosterDinner, door: PosterDoor, wise: PosterWise,
};
