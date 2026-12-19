// The home page: the cover of the pop-up book. Flat printed posters up here, the real paper world behind every
// "open the book" link (#/read/<book>/<tale>).
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { motion, useInView, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';
import type { Book } from '../books';
import { LANGS, speakers, ui, type Lang } from '../i18n';
import { BrandMark } from '../ui/Brand';
import { Icon } from '../ui/Icon';
import { copy } from './copy';
import { C, Donkey, Face, JohaHead, khatam, Rosette, Shade, type FaceId } from './art/cast';
import { RideScene, TvSet } from './art/scenes';
import tvDonkey from './img/donkey.webp';
import tvCoat from './img/coat.webp';
import tvPot from './img/pot.webp';
import tvNail from './img/nail.webp';
import tvMoon from './img/moon.webp';
import bookCut from './img/book-cut.webp';
import './home.css';
import { Cover } from './Cover';
import { LivingPage } from './LivingPage';
import { Tales } from './Tales';

// what is on television during each of the five jobs: a tale, and its page photographed in the real book
const SHOWS = [['donkey', tvDonkey], ['coat', tvCoat], ['pot', tvPot], ['nail', tvNail], ['moon', tvMoon]] as const;
const SKILLS = [7, 7, 6, 5, 1, 0];
const SECTIONS = ['joha', 'ride', 'day', 'tales', 'words'] as const;
const EASE = [0.2, 0.8, 0.2, 1] as const;

const Star = ({ size = 18, className = '' }: { size?: number; className?: string }) => (
  <svg className={`star ${className}`} width={size} height={size} viewBox="-10 -10 20 20" aria-hidden="true"><path d={khatam(10)} /></svg>
);
const Arrow = () => <span className="go"><Icon name="arrow" size={16} /></span>;

/** Section content that rises a little the first time it is seen. */
function Rise({ children, delay = 0, className, style }: { children: ReactNode; delay?: number; className?: string; style?: CSSProperties }) {
  return (
    <motion.div className={className} style={style} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: 0.7, delay, ease: EASE }}>
      {children}
    </motion.div>
  );
}

function Title({ id, children, aside }: { id: string; children: ReactNode; aside?: ReactNode }) {
  return <div className="title"><h2 id={id}>{children}</h2><i className="title-rule" aria-hidden="true" /><Star size={16} />{aside}</div>;
}

type Props = { book: Book; lang: Lang; onLang: (lang: Lang) => void };

export function Home({ book, lang, onLang }: Props) {
  const t = copy[lang], tales = book.tales[lang], names = speakers[lang];
  const at = (id: string) => tales.findIndex((c) => c.id === id);
  const read = (n = 0) => `#/read/${book.id}/${n + 1}`;
  const active = useActiveSection();
  const [menu, setMenu] = useState(false);
  const [onCover, setOnCover] = useState(true);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (y) => setOnCover(y < 60));

  return (
    <div className="home">
      <a className="skip" href="#tales">{t.skip}</a>
      <header className={onCover && !menu ? 'bar on-cover' : 'bar'}>
        <a className="logo" href="#top" aria-label={ui[lang].brand}><BrandMark size={42} /><b>{ui[lang].brand}</b></a>
        <nav id="sections" className={menu ? 'links open' : 'links'} aria-label={t.navLabel}>
          {SECTIONS.map((s) => <a key={s} href={`#${s}`} aria-current={active === s ? 'true' : undefined} onClick={() => setMenu(false)}>{t.nav[s]}</a>)}
        </nav>
        <div className="langs" role="group" aria-label={ui[lang].language}>
          {LANGS.map((l) => <button key={l.id} lang={l.id} aria-label={l.name} aria-pressed={l.id === lang} onClick={() => onLang(l.id)}>{l.short}</button>)}
        </div>
        <a className="btn small" href={read()}><span>{t.open}</span><Arrow /></a>
        <button className="burger" aria-expanded={menu} aria-controls="sections" aria-label={t.menu} onClick={() => setMenu(!menu)}><i /><i /></button>
      </header>

      <main id="top">
        <Cover key={lang} t={t} lang={lang} href={read()} />

        <section id="joha" className="panel-olive" aria-labelledby="joha-t">
          <Portrait label={t.portraitLabel} />
          <div className="about">
            <h2 id="joha-t">{t.aboutTitle}</h2>
            <p>{t.about}</p>
            <a className="quiet on-dark" href="#day">{t.aboutLink}</a>
            <span className="signature" lang="ar" aria-hidden="true">جحا</span>
          </div>
          <dl className="facts">
            {t.facts.map((f, i) => (
              <div key={f.k}><span className="fact-icon"><Icon name={['map', 'feather', 'back'][i]} size={18} /></span><dt>{f.k}</dt><dd>{f.v}</dd></div>
            ))}
          </dl>
        </section>

        <LivingPage key={`book-${lang}`} t={t} tales={tales} names={names} read={read} lang={lang} />

        <Ride t={t} talk={tales[at('donkey')].talk} names={names} href={read(at('donkey'))} />
        <Day t={t} shows={SHOWS.map(([id, shot]) => ({ tale: tales[at(id)], shot, href: read(at(id)) }))} />
        <section id="tales" className="block" aria-labelledby="tales-t">
          <Title id="tales-t">{t.talesTitle}</Title>
          <p className="section-lead">{t.talesLead}</p>
          <Tales t={t} tales={tales} read={read} />
        </section>

        <section id="words" className="block" aria-labelledby="words-t">
          <Title id="words-t">{t.wordsTitle}</Title>
          <div className="words">
            {([['Host', 'coat', 4], ['Neighbour', 'pot', 7], ['Merchant', 'nail', 5]] as const).map(([who, id, line], i) => (
              <Rise key={who} delay={i * 0.08} className={`word w${i}`}>
                <figure>
                  <blockquote>{tales[at(id)].talk[line].say}</blockquote>
                  <figcaption><Face who={who} size={64} /><span><b>{names[who]}</b>{t.roles[who]}</span>
                    <a href={read(at(id))} aria-label={`${ui[lang].readTale}: ${tales[at(id)].name}`}><Arrow /></a></figcaption>
                </figure>
              </Rise>
            ))}
          </div>
        </section>

        <section className="cta" aria-labelledby="cta-t">
          <div className="cta-text">
            <h2 id="cta-t"><span>{t.ctaTitle[0]}</span> <span>{t.ctaTitle[1]}</span></h2>
            <p>{t.cta}</p>
            <a className="btn gold" href={read()}><span>{t.ctaButton}</span><Arrow /></a>
          </div>
          <svg className="cta-lines" viewBox="-110 -110 220 220" aria-hidden="true"><g className="turn"><Rosette r={108} color={C.cream} sw={0.5} /></g></svg>
          <motion.img src={bookCut} alt={t.bookLabel} width={1200} height={900} loading="lazy"
            initial={{ opacity: 0, y: 60, rotate: -3 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ type: 'spring', stiffness: 90, damping: 16 }} />
        </section>
      </main>

      <footer className="foot">
        <div className="foot-brand"><a className="logo" href="#top" aria-label={ui[lang].brand}><BrandMark size={58} /><b>{ui[lang].brand}</b></a><p>{t.footLine}</p></div>
        <nav aria-label={t.footPage}><h3>{t.footPage}</h3><ul>{SECTIONS.map((s) => <li key={s}><a href={`#${s}`}>{t.nav[s]}</a></li>)}</ul></nav>
        <div><h3>{t.footRead}</h3><ul>{LANGS.map((l) => <li key={l.id}><button lang={l.id} aria-pressed={l.id === lang} onClick={() => onLang(l.id)}>{l.name}</button></li>)}</ul></div>
        <svg className="foot-lines" viewBox="-110 -110 220 220" aria-hidden="true"><g className="turn"><Rosette r={108} color={C.rust} sw={0.8} /></g></svg>
      </footer>
    </div>
  );
}

/** Which section is under the reader's eyes, for the header. */
function useActiveSection() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const seen = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) setActive(e.target.id); else setActive((a) => (a === e.target.id ? '' : a));
    }), { rootMargin: '-45% 0px -50% 0px' });
    SECTIONS.forEach((s) => { const el = document.getElementById(s); if (el) seen.observe(el); });
    return () => seen.disconnect();
  }, []);
  return active;
}

function Portrait({ label }: { label: string }) {
  return (
    <div className="portrait" role="img" aria-label={label}>
      <svg viewBox="0 0 420 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><clipPath id="pf"><rect width="420" height="300" /></clipPath><clipPath id="pr"><path d="M40 300C44 226 96 196 150 196C206 196 252 226 258 300Z" /></clipPath></defs>
        <rect width="420" height="300" fill={C.gold} />
        <circle cx="158" cy="132" r="118" fill={C.rust} />
        <g transform="translate(350 70)" opacity=".7"><Rosette r={96} color={C.ink} sw={0.8} /></g>
        <Shade clip="pf" x={0} y={0} w={420} h={300} o={0.4} />
        <g transform="translate(60 505) scale(.92)"><Donkey blanket={false} /></g>
        <path d="M40 300C44 226 96 196 150 196C206 196 252 226 258 300Z" fill={C.olive} />
        <path d="M112 206C104 240 104 270 106 300M190 206C198 240 198 270 198 300" stroke={C.gold} strokeWidth="5" fill="none" />
        <Shade clip="pr" x={30} y={180} w={240} h={130} o={0.7} />
        <g transform="translate(150 214) scale(1.28)"><JohaHead open /></g>
      </svg>
      <svg className="planet" viewBox="-40 -40 80 80" aria-hidden="true"><circle r="20" fill={C.rust} /><path d="M-32 12C-40 22 -10 18 12 4S40 -20 30 -20" fill="none" stroke={C.gold} strokeWidth="2.500" /></svg>
    </div>
  );
}

type Copy = (typeof copy)['en'];
type Tale = Book['tales']['en'][number];

/** The first tale as a question with four answers, and a critic for each. */
function Ride({ t, talk, names, href }: { t: Copy; talk: Tale['talk']; names: Record<string, string>; href: string }) {
  const [way, setWay] = useState(0);
  return (
    <section id="ride" className="block" aria-labelledby="ride-t">
      <Title id="ride-t">{t.rideTitle}</Title>
      <p className="section-lead">{t.rideLead}</p>
      <div className="ways" role="group" aria-labelledby="ride-t">
        {t.ways.map((label, i) => {
          const complaint = talk[i * 2 + 1], on = i === way;
          return (
            <button key={i} className={on ? 'way on' : 'way'} aria-pressed={on} onClick={() => setWay(i)}>
              <span className="critic">
                <Face who={complaint.who as FaceId} size={62} />
                <span className="bubble" aria-hidden={!on}><b>{names[complaint.who]}</b>{complaint.say}</span>
              </span>
              <span className="way-art"><RideScene way={i} /></span>
              <span className="way-name"><span>{label}</span><i className="tick"><Star size={14} /></i></span>
            </button>
          );
        })}
      </div>
      <div className="verdict">
        <span className="seal" aria-hidden="true">
          <svg viewBox="-80 -80 160 160"><circle r="78" /><circle r="50" />
            {t.seal ? <g className="turn"><path id="seal-path" d="M0 58A58 58 0 1 1 .01 58" fill="none" stroke="none" /><text><textPath href="#seal-path" textLength="356">{t.seal}</textPath></text></g>
              : <g className="turn">{Array.from({ length: 12 }, (_, i) => <path key={i} className="seal-star" d={khatam(7)} transform={`rotate(${i * 30}) translate(0 -64)`} />)}</g>}
          </svg><b lang="ar">جحا</b>
        </span>
        <blockquote>{talk[8].say}</blockquote>
        <a className="quiet" href={href}>{t.readThis}</a>
      </div>
    </section>
  );
}

/** Joha's curriculum vitae: skills, one day of jobs, and a television tuned to the real pop-up book. */
function Day({ t, shows }: { t: Copy; shows: { tale: Tale; shot: string; href: string }[] }) {
  const [on, setOn] = useState(0), [auto, setAuto] = useState(true);
  const ref = useRef<HTMLElement>(null), seen = useInView(ref, { amount: 0.4 }), still = useReducedMotion();
  useEffect(() => {
    if (!auto || !seen || still) return;
    const id = setTimeout(() => setOn((n) => (n + 1) % shows.length), 4200);
    return () => clearTimeout(id);
  }, [auto, seen, still, on, shows.length]);
  const tune = (n: number) => { setAuto(false); setOn(n); };
  return (
    <section id="day" ref={ref} className="panel-ink" aria-label={t.dayTitle}>
      <div className="skills">
        <h2>{t.skillsTitle}</h2>
        <ul>{t.skills.map((s, i) => (
          <li key={i}><span>{s}</span><span className="dots" role="img" aria-label={t.outOf(SKILLS[i])}>{Array.from({ length: 7 }, (_, k) => <i key={k} className={k < SKILLS[i] ? 'full' : ''} style={{ '--k': k } as CSSProperties} />)}</span></li>
        ))}</ul>
      </div>
      <div className="jobs">
        <h2>{t.dayTitle}</h2>
        <ol>{t.jobs.map((j, i) => (
          <li key={i}><button aria-pressed={i === on} onClick={() => tune(i)}>
            <i className="pin" aria-hidden="true" /><time>{shows[i].tale.time}</time><b>{j.role}</b><span>{shows[i].tale.region}</span><em>{j.note}</em>
          </button></li>
        ))}</ol>
      </div>
      <a className="tv" href={shows[on].href} aria-label={`${t.readThis}: ${shows[on].tale.name}. ${t.tvLabel(shows[on].tale.plate)}`}>
        <span className="tv-screen">
          {shows.map(({ shot }, i) => <img key={i} src={shot} alt="" width={1200} height={900} loading="lazy" className={i === on ? 'on' : ''} />)}
          <span className="snow" key={on} /><span className="glass" />
          <span className="tv-caption"><span>{shows[on].tale.name}</span><Arrow /></span>
        </span>
        <span className="tv-set" style={{ '--turn': `${on * 50 - 100}deg` } as CSSProperties}><TvSet /></span>
      </a>
    </section>
  );
}
