// The tales by the hour they happen in. The sun is the filter: it goes along its path by itself, and only the tales of
// the hour it stands at are up. Drag it, or press an hour, to choose; it waits while anyone is busy here.
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import type { Book } from '../books';
import { Icon } from '../ui/Icon';
import type { copy } from './copy';
import { Poster } from './art/scenes';

// morning, noon, afternoon, evening, night: the same order as `hours` in copy.ts. Every tale belongs to one of them.
const HOURS = [
  ['donkey', 'fish', 'neighbour', 'eggs', 'price'],
  ['king', 'coat', 'shadow', 'judge'],
  ['pot', 'sleeper', 'questions', 'door'],
  ['nail', 'wise', 'moonlight', 'dinner'],
  ['key', 'moon', 'thief', 'candle'],
];
const LAST = HOURS.length - 1;
const STAY = 5000, REST = 10000;                                    // ms at each hour; ms left alone after a choice
const stop = (n: number) => 0.1 + (n / LAST) * 0.8;                 // where an hour sits on the path, 0 to 1
const rise = (v: number) => `${(2 * v - 1) ** 2 * 100}%`;           // and how far below its top
/** The hour it is where the visitor is. */
const now = () => { const h = new Date().getHours(); return h < 5 ? 4 : h < 11 ? 0 : h < 14 ? 1 : h < 17 ? 2 : h < 20 ? 3 : 4; };

export function Tales({ t, tales, read }: { t: (typeof copy)['en']; tales: Book['tales']['en']; read: (n: number) => string }) {
  const [hour, setHour] = useState(now);
  const path = useRef<HTMLDivElement>(null), held = useRef(false), row = useRef<HTMLDivElement>(null);
  const seen = useInView(row, { once: true, margin: '0px 0px -20% 0px' });   // watched on the row: a folded poster has no height to see
  const aim = useMotionValue(stop(hour)), x = useSpring(aim, { stiffness: 260, damping: 26 });
  const left = useTransform(x, (v) => `${v * 100}%`), top = useTransform(x, rise), night = useTransform(x, [0.74, 0.88], [0, 1]), shown = useTransform(x, [0, 0.05, 0.95, 1], [0, 1, 1, 0]);
  const sky = useRef<HTMLDivElement>(null), near = useInView(sky, { amount: 0.5 }), still = useReducedMotion();
  const [busy, setBusy] = useState(false), [touched, setTouched] = useState(0);      // touched: when somebody last chose

  // by itself: from hour to hour, and at night down behind the edge to rise again in the morning
  useEffect(() => {
    if (!near || busy || still) { if (!held.current) aim.set(stop(hour)); return; }
    let live = true, move: ReturnType<typeof animate> | undefined;
    const go = (to: number, options: { duration: number; ease: 'easeIn' | 'easeInOut' }) => (move = animate(aim, to, options));
    const id = setTimeout(async () => {
      if (held.current) return;
      await go(hour < LAST ? stop(hour + 1) : 1, hour < LAST ? { duration: 1.5, ease: 'easeInOut' } : { duration: 0.7, ease: 'easeIn' });
      if (!live) return;                                            // somebody took the sun, or scrolled on
      if (hour === LAST) { aim.jump(0); x.jump(0); aim.set(stop(0)); }
      setTouched(0); setHour(hour < LAST ? hour + 1 : 0);
    }, touched ? REST : STAY);
    return () => { live = false; clearTimeout(id); move?.stop(); };
  }, [near, busy, still, hour, touched, aim, x]);

  const settle = (n: number) => { setTouched(Date.now()); setHour(n); aim.set(stop(n)); };
  const follow = (e: PointerEvent) => {
    const box = path.current!.getBoundingClientRect(), from = (e.clientX - box.left) / box.width;
    const v = Math.min(Math.max(getComputedStyle(path.current!).direction === 'rtl' ? 1 - from : from, 0.04), 0.96);
    const n = Math.min(Math.max(Math.round(((v - 0.1) / 0.8) * LAST), 0), LAST);
    aim.set(v); setHour(n);
    return n;
  };
  const drag = {
    onPointerDown: (e: PointerEvent<HTMLDivElement>) => { if (e.button) return; held.current = true; e.currentTarget.setPointerCapture(e.pointerId); follow(e); },
    onPointerMove: (e: PointerEvent) => { if (held.current) follow(e); },
    onPointerUp: (e: PointerEvent) => { if (held.current) { held.current = false; settle(follow(e)); } },
    onPointerCancel: () => { held.current = false; settle(hour); },
  };
  const keys = (e: KeyboardEvent) => {
    const on = getComputedStyle(path.current!).direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    const to = e.key === 'Home' ? 0 : e.key === 'End' ? LAST : e.key === 'ArrowUp' || e.key === on ? hour + 1 : e.key === 'ArrowDown' || e.key.startsWith('Arrow') ? hour - 1 : null;
    if (to !== null) { e.preventDefault(); settle(Math.min(Math.max(to, 0), LAST)); }
  };

  return (
    <div ref={sky} className="sky" onPointerEnter={(e) => e.pointerType === 'mouse' && setBusy(true)} onPointerLeave={(e) => e.pointerType === 'mouse' && setBusy(false)}
      onPointerDown={() => setTouched(Date.now())} onFocus={(e) => e.target.matches(':focus-visible') && setBusy(true)} onBlur={() => setBusy(false)}>
      <div ref={path} className="arc" {...drag}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100Q50 -100 100 100" vectorEffect="non-scaling-stroke" /></svg>
        {t.hours.map((name, n) => (
          <button key={n} className="hour" tabIndex={-1} aria-hidden="true" data-on={n === hour || undefined} style={{ insetInlineStart: `${stop(n) * 100}%`, top: rise(stop(n)) }} onClick={() => settle(n)}>{name}</button>
        ))}
        <motion.span className="orb" role="slider" tabIndex={0} aria-label={t.hourLabel} aria-valuemin={1} aria-valuemax={LAST + 1} aria-valuenow={hour + 1} aria-valuetext={t.hours[hour]} onKeyDown={keys} style={{ insetInlineStart: left, top, opacity: shown }}>
          <i className="disc"><motion.i style={{ opacity: night }} /></i>
        </motion.span>
      </div>
      <div ref={row}><ol key={hour} className="posters" aria-label={t.hours[hour]}>
        {HOURS[hour].map((id, i) => {
          const n = tales.findIndex((c) => c.id === id), c = tales[n];
          return (
            <li key={id}>
              <motion.a href={read(n)} initial={{ opacity: 0, rotateX: -80 }} animate={seen ? { opacity: 1, rotateX: 0 } : undefined} transition={{ type: 'spring', stiffness: 150, damping: 15, delay: i * 0.05 }}>
                <span className="poster"><Poster tale={id} /><span className="open-mark"><Icon name="arrow" size={20} /></span></span>
                <b>{c.name}</b><span className="moral">{c.moral}</span>
              </motion.a>
            </li>
          );
        })}
      </ol></div>
    </div>
  );
}
