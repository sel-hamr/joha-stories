import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { createStage } from './stage/stage.js';
import { PaperSound } from './paper/paper-sound.js';
import { paintBackdrop, sceneryTone } from './stage/scenery.js';
import { Icon } from './ui/Icon';
import { useTalk } from './ui/useTalk';
import { BrandMark } from './ui/Brand';
import { TalesDrawer } from './ui/TalesDrawer';
import type { Book } from './books';
import { LANGS, langInfo, ui, type Lang } from './i18n';

type Stage = Awaited<ReturnType<typeof createStage>>;
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const HOLD = 3000, OPENING = 3400;   // ms the closed book rests on the table, then takes to open
const pad = (n: number) => String(n).padStart(2, '0');

type Props = { book: Book; start?: number; lang: Lang; onLang: (lang: Lang) => void };

export function App({ book, start = 0, lang, onLang }: Props) {
  const t = ui[lang];
  const chapters = book.tales[lang];        // the same tales (ids, order) in every language
  const LAST = chapters.length - 1;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const progressDragRef = useRef<number | null>(null);
  const stageRef = useRef<Stage | null>(null);
  const posRef = useRef(start);
  const travelRef = useRef(0);
  const soundRef = useRef<PaperSound | null>(null);
  const sceneryRef = useRef<HTMLDivElement>(null);
  const jumpRef = useRef<null | { slot: number; tale: number }>(null);   // turning one leaf straight to a far tale
  const duskRef = useRef<HTMLDivElement>(null);       // darkens the painted sky when night falls inside a tale
  const dragRef = useRef<null | { id: number; kind: 'page' | 'orbit'; x: number; lastX: number; lastY: number; start: number }>(null);

  const [loading, setLoading] = useState(0);
  const [ready, setReady] = useState(false);          // the book is built, lying closed
  const [opened, setOpened] = useState(false);        // it has opened: the reader can use it
  const openNowRef = useRef<() => void>(() => {});    // skips the rest on the closed cover
  const [index, setIndex] = useState(start);
  const [aim, setAim] = useState<number | null>(null);   // the line a finger on the progress bar is over, before it lets go
  const [titleShown, setTitleShown] = useState(false);
  const [inTurn, setInTurn] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [dialog, setDialog] = useState<null | 'read' | 'map'>(null);
  const [night, setNight] = useState(() => (sceneryTone(chapters[start].id) as { night?: boolean }).night === true);
  // the tale's conversation, played line by line on a paper card inside the book
  const talk = useTalk(() => stageRef.current, chapters[index], index, opened, lang);

  /** The tale at a place of the book: the same number, but for the leaf a jump turns to. */
  const taleAt = (k: number) => (jumpRef.current && k === jumpRef.current.slot ? jumpRef.current.tale : k);

  // the painted sheets behind the book, one per tale near the reader, crossfade with the reading position
  const sheetsRef = useRef(new Map<number, HTMLCanvasElement>());
  const paintScenery = (n: number) => {
    const sheets = sheetsRef.current;
    if (!chapters[n] || sheets.has(n) || !sceneryRef.current) return;
    const sheet = paintBackdrop(chapters[n].id, n + 1);
    sheet.className = 'sheet-paint'; sheet.style.opacity = '0';
    sheets.set(n, sheet); sceneryRef.current.appendChild(sheet);
  };
  const fadeScenery = (pos: number) => {
    const at = Math.floor(pos), p = pos - at, under = taleAt(at), over = p > 0 ? taleAt(at + 1) : -1;
    paintScenery(under); if (over >= 0) paintScenery(over);
    sheetsRef.current.forEach((sheet, n) => { sheet.style.opacity = String(n === under ? 1 - p : n === over ? p : 0); });
  };

  // every change of the reading position goes through here: stage, slider, HUD state
  const writePosition = useCallback((v: number) => {
    let pos = clamp(v, 0, LAST);
    const before = posRef.current, jump = jumpRef.current;
    if (jump && Math.abs(pos - jump.slot) < 1e-4) { pos = jump.tale; jumpRef.current = null; }   // the far leaf has landed
    posRef.current = pos;
    stageRef.current?.setPosition(pos, jumpRef.current);
    const now = taleAt(Math.round(pos));
    fadeScenery(pos);
    setNight((sceneryTone(chapters[now].id) as { night?: boolean }).night === true);
    const fractional = Math.abs(pos - Math.round(pos)) > 1e-4;
    setInTurn(fractional);
    if (!fractional) setIndex(Math.round(pos));
    // a soft flap as the leaf lifts off a page, and one as it lands
    const s = soundRef.current;
    const wasFlat = Math.abs(before - Math.round(before)) <= 1e-4;
    if (s && wasFlat !== !fractional) s.flap({ size: fractional ? 0.7 : 0.45, up: fractional, key: (fractional ? 'lift' : 'land') as any });
  }, []);

  const askedRef = useRef(0);            // the latest travel asked for: a newer one calls off a jump still being made ready
  const cancelTravel = () => {
    askedRef.current++;
    cancelAnimationFrame(travelRef.current); travelRef.current = 0;
    if (jumpRef.current) writePosition(jumpRef.current.slot);   // a half-turned jump has nowhere to rest: let it land
  };
  // reference timing: duration = clamp(|distance| x 1180 ms, 300, 2800), smoothstep easing
  const travel = useCallback((dest: number) => {
    cancelTravel();
    dest = clamp(dest, 0, LAST);
    const from = posRef.current, far = Math.abs(dest - from) > 1.01 && Number.isInteger(from);
    if (far) {     // one leaf carries the book straight to a far tale, once that tale is folded and ready
      const asked = askedRef.current, stage = stageRef.current;
      stage?.prepare(dest).then(() => {
        if (asked !== askedRef.current || stageRef.current !== stage) return;
        jumpRef.current = { slot: from + Math.sign(dest - from), tale: dest };
        turnTo(jumpRef.current.slot);
      });
      return;
    }
    turnTo(dest);
  }, [writePosition]);
  const turnTo = useCallback((dest: number) => {
    const from = posRef.current;
    if (Math.abs(dest - from) < 1e-4) { writePosition(dest); return; }
    const duration = clamp(Math.abs(dest - from) * 1180, 300, 2800), start = performance.now();
    const tick = (t: number) => {
      const p = clamp((t - start) / duration, 0, 1), e = p * p * (3 - 2 * p);
      writePosition(from + (dest - from) * e);
      if (p < 1) travelRef.current = requestAnimationFrame(tick); else travelRef.current = 0;
    };
    travelRef.current = requestAnimationFrame(tick);
  }, [writePosition]);

  const go = (delta: number) => travel(Math.round(posRef.current) + delta);
  // two pairs of controls, never mixed: these step through the tale lying open and stop at its ends; go() turns the page
  const stepNext = () => { if (!inTurn) talk.goTo(talk.shown + 1); };
  const stepBack = () => { if (!inTurn) talk.goTo(talk.shown - 1); };

  // frame the book in the space the HUD leaves free: below the header (or the chapter title, when it spans the
  // screen as on phones), above the narration and page controls. Measured on resize only, so the camera does not
  // shift when a chapter's text is a line longer or shorter.
  const frameBook = useCallback(() => {
    const stage = stageRef.current, main = canvasRef.current?.parentElement;
    if (!stage || !main) return;
    const box = (sel: string) => main.querySelector(sel)?.getBoundingClientRect();
    const head = box('.head'), chapter = box('.title-room');
    // side by side (wide screens) the tall talk card sits beside the book, so only the page controls limit it;
    // stacked (phones) the whole bottom block does
    const stacked = getComputedStyle(main.querySelector('.bottom') ?? main).flexDirection === 'column';
    const bottom = box(stacked ? '.bottom' : '.transport');
    const w = innerWidth, h = innerHeight, gap = Math.min(14, h * 0.015);
    const titleSpans = chapter && chapter.width > w * 0.6;
    const top = (titleSpans ? chapter!.bottom : head?.bottom ?? 0) + gap;
    const title = !titleSpans && chapter ? { titleRight: chapter.right + gap, titleBottom: chapter.bottom + gap } : { titleRight: 0, titleBottom: 0 };
    stage.setSafeArea({ top, bottom: bottom ? h - bottom.top + gap : 0, left: w * 0.02, right: w * 0.02, ...title });
  }, []);
  useEffect(() => {
    addEventListener('resize', frameBook);
    return () => removeEventListener('resize', frameBook);
  }, [frameBook]);

  // paint the scenery of the tale on the page at once, its neighbours a little later, and drop the far ones
  useEffect(() => {
    fadeScenery(posRef.current);
    const timers = [1, -1].map((d, i) => window.setTimeout(() => paintScenery(index + d), 500 + i * 500));
    sheetsRef.current.forEach((sheet, n) => { if (Math.abs(n - index) > 2) { sheet.remove(); sheetsRef.current.delete(n); } });
    return () => timers.forEach(clearTimeout);
  }, [index]);   // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => { sheetsRef.current.clear(); sceneryRef.current?.replaceChildren(); }, []);

  // build the stage, show the closed cover for a moment, then open the book (a tap or a key opens it at once)
  useEffect(() => {
    let cancelled = false, raf = 0, timer = 0;
    const canvas = canvasRef.current!;
    createStage(canvas, chapters, { start, plate: t.plate, title: book.title[lang], imprint: t.brand, table: { night }, onProgress: (k: number) => !cancelled && setLoading(k),
      onLight: (k: number) => { if (duskRef.current) duskRef.current.style.opacity = String(k * 0.62); },
      // the cast's feet and hops, far below the sound of a turning page
      onSound: (kind: string, pan: number, count = 0) => {
        const s = soundRef.current; if (!s) return;
        if (kind === 'step') { if (count % 2 === 0) s.step({ surface: 'path', foot: (count / 2) % 2, pan }); }
        else s.flap({ size: kind === 'land' ? 0.2 : 0.32, up: kind === 'rise', pan, key: `act-${kind}` as any });
      } }).then(async (stage) => {
      if (cancelled) { stage.dispose(); return; }
      stageRef.current = stage;
      frameBook();
      stage.setPosition(posRef.current);
      // draw a half-open frame, then the closed one, behind the loading sheet: the first draw of each surface is slow
      // (shaders, textures) and would otherwise stutter the opening
      const frame = () => new Promise((r) => requestAnimationFrame(r));
      for (const v of [0.66, 1, 0]) { stage.setOpening(v); await frame(); await frame(); }
      if (cancelled) return;
      setReady(true);
      stage.wake();
      const open = () => {
        clearTimeout(timer); openNowRef.current = () => {};
        let t0 = 0;
        const turn = (t: number) => {
          t0 ||= t;
          const k = Math.min(1, (t - t0) / OPENING);
          stage.setOpening(k);
          if (k < 1) raf = requestAnimationFrame(turn); else setOpened(true);
        };
        raf = requestAnimationFrame(turn);
      };
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { stage.setOpening(1); setOpened(true); }
      else { openNowRef.current = open; timer = window.setTimeout(open, HOLD); }
      (window as any).__joha = stage;
    });
    return () => { cancelled = true; clearTimeout(timer); cancelAnimationFrame(raf); stageRef.current?.dispose(); stageRef.current = null; };
  }, []);

  // a change of language reprints the captions on the pages (the talk card follows by itself, see useTalk)
  useEffect(() => { if (ready) stageRef.current?.setTales(chapters, t.plate); }, [lang, ready]);   // eslint-disable-line react-hooks/exhaustive-deps

  // keyboard: left and right step through the tale, Page Up and Page Down turn to another one
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (dialog) { if (dialog === 'read' && e.key === 'Escape') setDialog(null); return; }   // the drawer closes itself
      if (!opened) { if (['Enter', ' ', 'ArrowRight', 'ArrowLeft'].includes(e.key)) openNowRef.current(); return; }
      if (['INPUT', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) return;
      if (e.key === 'ArrowRight') stepNext();
      if (e.key === 'ArrowLeft') stepBack();
      if (e.key === 'PageDown') { e.preventDefault(); go(1); }
      if (e.key === 'PageUp') { e.preventDefault(); go(-1); }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  // pointer on the canvas: drag the paper to turn, drag the table (or shift-drag) to look around
  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const stage = stageRef.current; if (!stage) return;
    if (!opened) { openNowRef.current(); return; }
    soundRef.current?.unlock();
    cancelTravel();
    const hit = stage.pick(e.clientX, e.clientY);
    if (hit === 'talk' && !e.shiftKey) { stepNext(); return; }   // tap the talk card in the book: next line
    const kind = e.shiftKey || hit === 'table' ? 'orbit' : 'page';
    dragRef.current = { id: e.pointerId, kind, x: e.clientX, lastX: e.clientX, lastY: e.clientY, start: posRef.current };
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.style.cursor = 'grabbing';
  };
  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const stage = stageRef.current; if (!stage) return;
    const d = dragRef.current;
    if (!d) { if (e.pointerType === 'mouse') stage.attend(e.clientX, e.clientY); return; }
    if (d.id !== e.pointerId) return;
    if (d.kind === 'orbit') stage.orbit((d.lastX - e.clientX) * 0.006, (e.clientY - d.lastY) * 0.004);
    else {
      const span = clamp(innerWidth * 0.52, 170, 740);
      writePosition(d.start - (e.clientX - d.x) / span);
    }
    d.lastX = e.clientX; d.lastY = e.clientY;
  };
  const onPointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const d = dragRef.current; if (!d || d.id !== e.pointerId) return;
    dragRef.current = null;
    e.currentTarget.style.cursor = '';
    if (d.kind === 'page') {
      const moved = posRef.current - d.start;
      const dest = Math.abs(moved) < 0.12 ? Math.round(d.start) : moved > 0 ? Math.ceil(posRef.current - 1e-6) : Math.floor(posRef.current + 1e-6);
      travel(dest);
    }
  };

  // the title shows in the middle of the sky when a page lands, then fades away
  useEffect(() => {
    if (!opened) return;
    setTitleShown(true);
    const t = window.setTimeout(() => setTitleShown(false), 3200);
    return () => clearTimeout(t);
  }, [index, opened]);

  // progress bar down the right edge, one mark per line of the tale lying open: press or drag along it to go to a line
  const lineAt = (y: number) => {
    const r = progressRef.current?.querySelector('.ruler')?.getBoundingClientRect();
    return r ? 1 + Math.round(clamp((y - r.top) / r.height, 0, 1) * (talk.talk.length - 1)) : talk.shown;
  };
  const onProgressDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (inTurn) return;
    soundRef.current?.unlock();
    progressDragRef.current = e.pointerId;
    e.currentTarget.setPointerCapture(e.pointerId);
    setAim(lineAt(e.clientY));                           // only the mark moves; letting go plays the line
  };
  const onProgressMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (progressDragRef.current === e.pointerId) setAim(lineAt(e.clientY));
  };
  const onProgressUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (progressDragRef.current !== e.pointerId) return;
    progressDragRef.current = null;
    setAim(null);
    if (e.type === 'pointerup') talk.goTo(lineAt(e.clientY));
  };

  const toggleSound = () => {
    if (!soundRef.current) soundRef.current = new PaperSound({ volume: 0.8 });
    const s = soundRef.current;
    s.unlock();
    const next = !soundOn;
    s.setMuted(!next);
    if (next) s.flap({ size: 0.5, up: true, key: 'hello' as any });
    setSoundOn(next);
  };

  const showTales = (open: boolean) => {
    setDialog(open ? 'map' : null);
    soundRef.current?.flap({ size: 0.8, up: open, key: (open ? 'tales-open' : 'tales-close') as any });
  };

  const c = chapters[index], lines = talk.talk.length, at = aim ?? talk.shown;   // at: the line marked on the progress bar
  const room = book.tales.en[index];        // always English: the invisible title room must not move the camera per language

  return (
    <main className={`table${inTurn ? ' in-turn' : ''}${night ? ' night' : ''}${opened ? '' : ' shut'}`} aria-label={t.mainLabel(book.title[lang])}>
      <div ref={sceneryRef} className="scenery" aria-hidden="true" />
      <div ref={duskRef} className="dusk" aria-hidden="true" />
      <canvas
        ref={canvasRef}
        className="world"
        tabIndex={0}
        role="img"
        aria-label={t.canvasLabel(c.plate)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={() => !dragRef.current && stageRef.current?.attend(null, null)}
        onWheel={(e) => opened && stageRef.current?.zoomBy(e.deltaY > 0 ? 0.96 : 1.04)}
      />
      <div className="shade" aria-hidden="true" />

      <header className="head">
        <a className="crumb" href="#/" aria-label={t.home}>
          <BrandMark size={32} />
          <span className="crumb-text">
            <span className="crumb-home">{t.brand}</span>
            <i aria-hidden="true">/</i>
            <b>{book.title[lang]}</b>
          </span>
        </a>
        <nav className="toolbar" aria-label={t.tools}>
          <motion.button whileTap={{ scale: 0.96 }} onClick={() => stageRef.current?.resetView()} data-tip={t.resetTip}>
            <Icon name="layers" /><span>{t.resetView}</span>
          </motion.button>
          <motion.button whileTap={{ scale: 0.96 }} className="icon-only" aria-pressed={soundOn} aria-label={soundOn ? t.soundTurnOff : t.soundTurnOn} data-tip={soundOn ? t.soundOn : t.soundOff} onClick={toggleSound}>
            <Icon name={soundOn ? 'sound' : 'mute'} />
          </motion.button>
          <label className="lang" data-tip={t.language}>
            <Icon name="globe" /><span aria-hidden="true">{langInfo(lang).short}</span>
            <select aria-label={t.language} value={lang} onChange={(e) => onLang(e.target.value as Lang)}>
              {LANGS.map((l) => <option key={l.id} value={l.id} lang={l.id}>{l.name}</option>)}
            </select>
          </label>
          <i className="toolbar-rule" aria-hidden="true" />
          <motion.button whileTap={{ scale: 0.96 }} className="primary" aria-haspopup="dialog" onClick={() => showTales(true)}>
            <Icon name="map" /><span>{t.allTales}</span>
          </motion.button>
        </nav>
      </header>

      {/* invisible: keeps the room the old title block took, so the book is framed (and zoomed) exactly as before */}
      <div className="title-room" dir="ltr" aria-hidden="true">
        <div className="eyebrow"><span /><b>Tale {pad(index + 1)} / {pad(chapters.length)} · {room.time}</b></div>
        <h1>{room.name}</h1>
        <p className="region">{room.region} · {room.arabic}</p>
        <p className="hint">{room.hint}</p>
      </div>

      <section className={`chapter${titleShown ? ' shown' : ''}`} aria-label={t.currentChapter}>
        <h1>{c.name}</h1>
      </section>

      <div
        ref={progressRef} className="progress" role="slider" tabIndex={0} aria-orientation="vertical" aria-label={t.progress}
        aria-valuemin={1} aria-valuemax={lines} aria-valuenow={at} aria-valuetext={t.lineOf(at, lines)}
        onPointerDown={onProgressDown} onPointerMove={onProgressMove} onPointerUp={onProgressUp} onPointerCancel={onProgressUp}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') { e.preventDefault(); e.stopPropagation(); stepNext(); }
          if (e.key === 'ArrowUp') { e.preventDefault(); e.stopPropagation(); stepBack(); }
        }}
      >
        <div className="ruler" style={{ height: (lines - 1) * 24 }}>
          {talk.talk.map((_, i) => <i key={i} className="dash" data-read={i + 1 < at ? '' : undefined} data-on={i + 1 === at ? '' : undefined} style={{ top: `${(i / (lines - 1)) * 100}%` }} />)}
        </div>
      </div>

      <div className="bottom">
        <div className="narration">
          <button className="read" aria-haspopup="dialog" onClick={() => setDialog('read')} disabled={inTurn}>{t.readTale} <Icon name="book" size={13} /></button>
        </div>

        {/* the tale on top, the pages below: the last line lights the way to the next tale */}
        <div className={`transport${talk.last && !inTurn ? ' told' : ''}`}>
          <div className="story-row" role="group" aria-label={t.progress}>
            <motion.button id="previous" whileTap={{ scale: 0.95 }} aria-label={t.previousLine} onClick={stepBack} aria-disabled={talk.first}><Icon name="back" /><span>{t.back}</span></motion.button>
            <div className="story-at" aria-live="polite"><span>{talk.last ? t.theEnd : t.theStory}</span><b dir="ltr">{talk.shown} / {lines}</b></div>
            <motion.button id="next" whileTap={{ scale: 0.95 }} aria-label={t.nextLine} onClick={stepNext} aria-disabled={talk.last}><span>{t.next}</span><Icon name="arrow" /></motion.button>
          </div>
          <div className="page-row" role="group" aria-label={t.turnPages}>
            <button id="previous-tale" onClick={() => go(-1)} disabled={index === 0 && !inTurn}><Icon name="turnBack" size={14} /><span>{t.previousTale}</span></button>
            <b dir="ltr" aria-label={t.taleOf(index + 1, chapters.length)}>{pad(index + 1)} / {pad(chapters.length)}</b>
            <button id="next-tale" onClick={() => go(1)} disabled={index === LAST && !inTurn}><span>{t.nextTale}</span><Icon name="turnOn" size={14} /></button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {!ready && (
          <motion.div className="loading" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            <span>{t.loading}</span>
            <i style={{ transform: `scaleX(${loading})` }} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {dialog === 'read' && (
          <motion.div className="backdrop" onClick={() => setDialog(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <motion.div
              className="sheet" role="dialog" aria-modal="true" aria-labelledby="sheetTitle"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 24, rotate: -1.2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: 16, rotate: 0.8 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            >
              <button className="close" aria-label={t.close} onClick={() => setDialog(null)}><Icon name="close" /></button>
              <div className="smallcap">{t.tale} {pad(index + 1)} · {c.region}</div>
              <h2 id="sheetTitle">{c.name} {lang !== 'ar' && <span lang="ar" dir="rtl">{c.arabic}</span>}</h2>
              {c.story.map((para, i) => <p key={i}>{para}</p>)}
              <p className="moral">{c.moral}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <TalesDrawer
        open={dialog === 'map'} onOpenChange={showTales} chapters={chapters} index={index} lang={lang} night={night}
        onPick={(n) => { showTales(false); travel(n); }}
      />
    </main>
  );
}
