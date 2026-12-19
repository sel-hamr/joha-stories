// The book, alive on the home page: reach it and it opens, its town folds up, the cast plays a tale, the leaf turns to
// the next tale and back again. It is the reader itself, filmed (.reanimate/land/film.mjs, which also writes when and
// where each line is said); the bubbles are real text, in the visitor's language.
import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import type { Book } from '../books';
import type { Lang } from '../i18n';
import { Icon } from '../ui/Icon';
import type { copy } from './copy';
import filmEn from './img/book-en.mp4';
import filmFr from './img/book-fr.mp4';
import filmAr from './img/book-ar.mp4';
import shutEn from './img/book-en.webp';
import shutFr from './img/book-fr.webp';
import shutAr from './img/book-ar.webp';
import cutEn from './img/book-en.json';
import cutFr from './img/book-fr.json';
import cutAr from './img/book-ar.json';
import nightPage from './img/night-page.webp';

/** lines: [from, to (s), 0 or 1 for FILMED or the tale after it, its line, x, y (shares of the film)] */
type Cut = { start: number; end: number; lines: number[][] };
const FILMS: Record<Lang, { film: string; shut: string; cut: Cut }> = {
  en: { film: filmEn, shut: shutEn, cut: cutEn }, fr: { film: filmFr, shut: shutFr, cut: cutFr }, ar: { film: filmAr, shut: shutAr, cut: cutAr },
};
export const FILMED = 'moon';

type Props = { t: (typeof copy)['en']; tales: Book['tales']['en']; names: Record<string, string>; read: (n: number) => string; lang: Lang };

export function LivingPage({ t, tales, names, read, lang }: Props) {
  const box = useRef<HTMLElement>(null), video = useRef<HTMLVideoElement>(null);
  const near = useInView(box, { margin: '800px 0px', once: true }), seen = useInView(box, { amount: 0.45 }), still = useReducedMotion();
  const [held, setHeld] = useState(false), [on, setOn] = useState(-1);      // on: the line being said
  const { film, shut, cut } = FILMS[lang], at = tales.findIndex((c) => c.id === FILMED);
  const playing = seen && !held && !still;

  useEffect(() => {
    const v = video.current; if (!v || !playing) return;
    let frame = 0;
    const again = () => { v.currentTime = cut.start; v.play().catch(() => {}); };   // the last frame is the one at `start`
    const look = () => {
      const s = v.currentTime;
      if (s >= cut.end - 0.04) again();
      setOn(cut.lines.findIndex(([from, to]) => s >= from && s < to - 0.15));
      frame = requestAnimationFrame(look);
    };
    v.play().catch(() => {}); v.addEventListener('ended', again); frame = requestAnimationFrame(look);
    return () => { v.pause(); v.removeEventListener('ended', again); cancelAnimationFrame(frame); };
  }, [playing, cut]);

  const spot = cut.lines[on], line = spot && tales[at + spot[2]].talk[spot[3]];
  return (
    <section ref={box} className="living" aria-labelledby="living-t">
      <h2 id="living-t" className="unseen">{t.bookTitle}</h2>
      {still ? <img src={nightPage} alt={t.pageLabel} width={1600} height={800} />
        : <video ref={video} src={near ? film : undefined} poster={shut} preload="auto" muted playsInline disablePictureInPicture aria-label={t.pageLabel} />}
      {line && !still && (
        <p key={on} className={line.who === 'narrator' ? 'say told' : line.who === 'Joha' ? 'say joha' : 'say'} style={{ left: `${spot[4] * 100}%`, top: `${spot[5] * 100}%` }}>
          {line.who !== 'narrator' && <b>{names[line.who]}</b>}{line.say}
        </p>
      )}
      <a className="btn" href={read(at)}><span>{t.bookOpen(tales.length)}</span><span className="go"><Icon name="arrow" size={16} /></span></a>
      {!still && <button className="hold" aria-label={held ? t.bookPlay : t.bookPause} onClick={() => setHeld(!held)}><Icon name={held ? 'play' : 'pause'} size={18} /></button>}
    </section>
  );
}
