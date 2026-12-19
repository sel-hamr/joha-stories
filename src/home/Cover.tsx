// The cover of the home page: Joha crosses the desert at sunset. The name stands in the sky in front of the sun, and the
// land goes by under the donkey for as long as you watch (cover.css, "the walk"). Every layer is its own plane, so scrolling
// and the pointer move them at different speeds (see DEPTH).
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react';
import type { Lang } from '../i18n';
import type { copy } from './copy';
import { C, Donkey, JohaRider, khatam } from './art/cast';
import { LETTERS as L } from './art/letters';
import './cover.css';

/** How far each plane travels: [px per full scroll of the cover, px per half screen of pointer]. */
const DEPTH = { sun: [230, 5], name: [300, 9], far: [130, 14], mid: [70, 20], rider: [0, 30] } as const;

function usePlane(scroll: MotionValue<number>, px: MotionValue<number>, plane: keyof typeof DEPTH) {
  const [down, side] = DEPTH[plane];
  return { y: useTransform(scroll, (v) => v * down), x: useTransform(px, (v) => -v * side) };
}

/** One letter: its shape, and the shape again behind it as a hard shadow. `i` is its turn to rise. */
const Glyph = ({ d, x = 0, i }: { d: string; x?: number; i: number }) => (
  <g transform={`translate(${x} 0)`}><g className="rise" style={{ '--i': i } as CSSProperties}><path d={d} className="cast" transform="translate(14 16)" /><path d={d} fill="url(#name-light)" /></g></g>
);

function Name({ lang }: { lang: Lang }) {
  if (lang === 'ar') {
    // the stroke between jeem and hah is stretched, as a calligrapher would, and the rider passes in front of it
    const word = (gap: number, cls: string) => (
      <svg className={cls} viewBox={`30 -577 ${1256 + gap} 790`}>
        <Glyph i={2} d={L.alef} />
        <Glyph i={1} x={244} d={`${L.hah}M550 -186H${580 + gap}V0H550Z`} />
        <Glyph i={0} x={804 + gap} d={L.jeem} />
      </svg>
    );
    return <>{word(912, 'name wide')}{word(0, 'name tall')}</>;
  }
  return (
    <>
      <svg className="name" viewBox="8 -577 2211 592"><Glyph i={0} d={L.J} /><Glyph i={1} x={362} d={L.O} /><Glyph i={2} x={1005} d={L.H} /><Glyph i={3} x={1624} d={L.A} /></svg>
    </>
  );
}

/** Joha astride, looking where the donkey is going. */
const Rider = () => <><Donkey /><g className="trunk"><g transform="translate(112 -196) scale(-1 1)"><JohaRider book open /></g></g></>;

const Palm = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-1.500 22C-1 8 0 0 2 -18L5 -18C3 0 3 8 3 22Z" /><path d="M3 -18C-6 -28 -16 -24 -20 -14C-12 -20 -4 -20 3 -18C-4 -32 4 -36 12 -34C6 -30 4 -24 3 -18C10 -28 22 -26 24 -14C18 -20 10 -20 3 -18C10 -16 14 -10 14 -4C8 -10 5 -14 3 -18C-2 -14 -6 -10 -8 -2C-10 -10 -4 -16 3 -18Z" /></g>
);

/** A far-off town, dark against the glow: domes, square minarets, palms, a few lit windows. */
const Town = ({ flip = false }: { flip?: boolean }) => (
  <svg className={flip ? 'town other' : 'town'} viewBox="0 0 420 130">
    <g fill="#541a14">
      <path d="M0 130V92H22V82H60V92H74V62H78V34H74V26H80V18H84V10L88 4L92 10V18H96V26H102V34H98V62H104V88H126V78C126 56 170 56 170 78V88H188V74H226V90H246V98H276V70H280V50H277V44H283L288 34L293 44H299V50H296V70H302V100H330V92H356V106H388V130Z" />
      <path d="M147.300 59V43H148.700V59Z" /><circle cx="148" cy="55" r="2.600" /><circle cx="148" cy="50.500" r="1.900" /><circle cx="148" cy="47" r="1.300" />
      <Palm x={34} y={78} s={1} /><Palm x={214} y={72} s={1.15} /><Palm x={342} y={92} s={0.9} /><Palm x={372} y={106} s={1.1} />
    </g>
    <g fill="#ffcf7d"><path d="M36 98v-6a3 3 0 0 1 6 0v6zM85 52v-6a3 3 0 0 1 6 0v6zM112 108v-6a3 3 0 0 1 6 0v6zM145 98v-7a3.500 3.500 0 0 1 7 0v7zM200 92v-6a3 3 0 0 1 6 0v6zM286 88v-6a3 3 0 0 1 6 0v6zM316 116v-5a3 3 0 0 1 6 0v5z" /></g>
  </svg>
);

/** A stretch of land that repeats without a seam, so it can go by for ever. */
const Strip = ({ name, children }: { name: string; children: ReactNode }) => (
  <div className={`strip ${name}`}>{[0, 1, 2].map((i) => <div key={i} className="stretch">{children}</div>)}</div>
);

type Props = { t: (typeof copy)['en']; lang: Lang; href: string };

export function Cover({ t, lang, href }: Props) {
  const ref = useRef<HTMLElement>(null), still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scroll = useTransform(scrollYProgress, (v) => (still ? 0 : v));
  const px = useSpring(0, { stiffness: 40, damping: 18 });
  useEffect(() => {
    if (still || !matchMedia('(hover: hover)').matches) return;
    const on = (e: PointerEvent) => px.set((e.clientX / innerWidth) * 2 - 1);
    addEventListener('pointermove', on, { passive: true });
    return () => removeEventListener('pointermove', on);
  }, [px, still]);
  const sun = usePlane(scroll, px, 'sun'), name = usePlane(scroll, px, 'name'), far = usePlane(scroll, px, 'far'), mid = usePlane(scroll, px, 'mid'), rider = usePlane(scroll, px, 'rider');

  return (
    <section ref={ref} className="cover">
      <h1>{lang === 'ar' ? 'جحا' : 'Joha'}</h1>
      <div className="shot" role="img" aria-label={t.artLabel}>
        <div className="dusk" />
        {/* shared paint: kept out of the name's own svgs, because one of those is always hidden */}
        <svg className="paint" width="0" height="0"><defs>
          <linearGradient id="name-light" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="-577" y2="20"><stop offset="0" stopColor="#fff6e3" /><stop offset=".55" stopColor="#f9e6c3" /><stop offset="1" stopColor="#f2b566" /></linearGradient>
        </defs></svg>
        <svg className="first-stars" viewBox="0 0 1440 300" preserveAspectRatio="xMidYMin slice">{[[60, 118, 5], [402, 168, 2.500], [1018, 104, 4], [1392, 96, 3], [24, 262, 3]].map(([x, y, r]) => <path key={x} d={khatam(r)} transform={`translate(${x} ${y})`} />)}</svg>

        <motion.div className="plane sun-plane" style={sun}>
          <div className="sunrise">
            <i className="glow" /><i className="glow late" />
            <svg className="sun-disc" viewBox="-300 -300 600 600">
              <defs>
                <radialGradient id="sun-heat" cx=".5" cy=".62" r=".66"><stop offset="0" stopColor="#fff3cf" /><stop offset=".34" stopColor="#ffd98a" /><stop offset=".72" stopColor="#f6a648" /><stop offset="1" stopColor="#e8752f" /></radialGradient>
                <clipPath id="sun-clip"><circle r="290" /></clipPath>
              </defs>
              <circle r="290" fill="url(#sun-heat)" />
              <g clipPath="url(#sun-clip)"><image href={new URL('./img/stipple-ink.png', import.meta.url).href} x="-320" y="-320" width="640" height="640" transform="rotate(180)" opacity=".07" /></g>
            </svg>
          </div>
        </motion.div>

        <motion.div className="plane name-plane" style={name}><Name lang={lang} /></motion.div>

        <motion.div className="plane far-plane" style={far}>
          <Strip name="far">
            <Town /><Town flip />
            <svg className="dune" viewBox="0 0 1440 200" preserveAspectRatio="none"><defs><linearGradient id="dune-far" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#b74b25" /><stop offset="1" stopColor="#7a2a18" /></linearGradient></defs><path d="M0 50C150 24 300 58 450 46C600 34 700 14 860 34C1040 56 1290 76 1440 50V200H0Z" fill="url(#dune-far)" /></svg>
          </Strip>
        </motion.div>
        <motion.div className="plane mid-plane" style={mid}>
          <Strip name="mid">
            <svg className="palms" viewBox="0 0 120 120"><g fill="#4a1713"><Palm x={38} y={74} s={1.900} /><Palm x={80} y={90} s={1.250} /></g></svg>
            <svg className="palms lone" viewBox="0 0 120 120"><g fill="#4a1713"><Palm x={60} y={82} s={1.500} /></g></svg>
            <svg className="dune" viewBox="0 0 1440 200" preserveAspectRatio="none">
              <defs><linearGradient id="dune-mid" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#d9783a" /><stop offset=".6" stopColor="#a8431f" /></linearGradient></defs>
              <path d="M0 50C180 84 360 70 560 40C700 20 820 30 980 56C1140 80 1330 22 1440 50V200H0Z" fill="url(#dune-mid)" />
              <path d="M0 50C180 84 360 70 560 40C520 80 420 110 250 124C150 130 60 110 0 50ZM980 56C1140 80 1330 22 1440 50C1340 110 1110 120 980 56Z" fill="#5f1f14" opacity=".4" />
            </svg>
          </Strip>
        </motion.div>

        <div className="ground">
          <Strip name="near">
            <svg className="dune" viewBox="0 0 1440 220" preserveAspectRatio="none">
              <defs><linearGradient id="dune-near" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f2bd70" /><stop offset=".42" stopColor="#f6dcb0" /><stop offset=".85" stopColor="#f8ecd6" /></linearGradient></defs>
              <path d="M0 40C200 14 420 16 640 34C880 54 1240 70 1440 40V220H0Z" fill="url(#dune-near)" />
              <path d="M0 40C200 14 420 16 640 34C880 54 1240 70 1440 40" fill="none" stroke="#ffe3a6" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            </svg>
            <i className="sand" />
            {/* stones and dry grass: what tells the eye the ground is moving */}
            {[[6, 40, 1], [23, 72, 0.8], [41, 34, 0.7], [58, 64, 1.1], [74, 44, 0.85], [91, 78, 0.9]].map(([x, y, k], i) => (
              <svg key={x} className="tuft" viewBox="-30 -30 60 34" style={{ left: `${x}%`, top: `${y}%`, '--k': k } as CSSProperties}>
                {i % 2 ? <><path d="M-20 0C-20 -12 -8 -16 2 -13C14 -12 20 -6 20 0Z" fill="#b98246" /><path d="M-20 0C-18 -5 4 -8 20 0Z" fill="#8a5a30" /></> : <path d="M0 0C-4 -10 -12 -16 -20 -17M0 0C-2 -12 -5 -20 -8 -26M0 0C1 -12 5 -20 9 -25M0 0C5 -9 13 -13 20 -14" fill="none" stroke="#8d6a35" strokeWidth="3.500" strokeLinecap="round" />}
              </svg>
            ))}
          </Strip>
        </div>

        <motion.div className="plane rider-plane" style={rider}>
          <div className="ride-in">
            <svg className="rider-shadow" viewBox="-30 -450 470 465"><Rider /></svg>
            <svg className="rider" viewBox="-30 -450 470 465"><Rider /></svg>
          </div>
        </motion.div>
        <div className="dust">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ '--i': i, left: `${(i * 37 + 8) % 100}%`, bottom: `${6 + ((i * 23) % 34)}%` } as CSSProperties} />)}</div>
        <i className="vignette" />
      </div>

      <a className="star-button" href={href}>
        <svg viewBox="-100 -100 200 200" aria-hidden="true"><path d={khatam(99)} fill={C.ink} /><path className="spin" d={khatam(87)} fill="none" stroke={C.gold} strokeWidth="1.500" /></svg>
        <span>{t.open}</span>
      </a>
    </section>
  );
}
