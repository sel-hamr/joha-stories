// The table of contents, in the same frosted cream panel as the page controls, hinged on the reader's side of the
// window. It swings open, its cards unfold one after the other, and on each card a toy from that tale stands up.
// Drag it back to its edge to put it away.
import { useEffect, useRef, type CSSProperties } from 'react';
import type { Chapter } from '../story';
import { langInfo, ui, type Lang } from '../i18n';
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerTitle } from './drawer';
import { Icon } from './Icon';
import './tales-drawer.css';

// the book's own paper pieces (src/stage), photographed on a clear ground: one file per tale, named by its id
const TOYS = import.meta.glob<string>('./toys/*.webp', { eager: true, import: 'default' });
const toy = (id: string) => TOYS[`./toys/${id}.webp`];
const pad = (n: number) => String(n).padStart(2, '0');

/** Scroll the list so this card sits in the middle of it. */
function centre(card: HTMLElement | null) {
  const list = card?.closest('ol'), row = card?.closest('li');
  if (list && row) list.scrollTop = row.offsetTop - list.offsetTop - (list.clientHeight - row.offsetHeight) / 2;
}

type Props = { open: boolean; onOpenChange: (open: boolean) => void; chapters: Chapter[]; index: number; lang: Lang; night: boolean; onPick: (n: number) => void };

export function TalesDrawer({ open, onOpenChange, chapters, index, lang, night, onPick }: Props) {
  const t = ui[lang];
  const currentRef = useRef<HTMLButtonElement>(null);
  const first = Math.max(Math.min(index - 2, chapters.length - 6), 0);   // about the first card in view when it opens
  const openerRef = useRef<Element | null>(null);   // gets the keyboard focus back when the drawer closes
  // the toys must be there when their cards unfold, so fetch them before the drawer is first opened
  useEffect(() => { for (const src of Object.values(TOYS)) new Image().src = src; }, []);

  return (
    <Drawer open={open} onOpenChange={onOpenChange} direction={langInfo(lang).dir === 'rtl' ? 'left' : 'right'} autoFocus noBodyStyles>
      <DrawerContent
        className={`tales-drawer${night ? ' night' : ''}`} overlayClassName="tales-overlay"
        onOpenAutoFocus={(e) => { e.preventDefault(); openerRef.current = document.activeElement; currentRef.current?.focus({ preventScroll: true }); centre(currentRef.current); }}
        onCloseAutoFocus={(e) => { e.preventDefault(); (openerRef.current as HTMLElement | null)?.focus({ preventScroll: true }); }}
      >
        <div className="leaf">
          <header className="leaf-head">
            <DrawerDescription className="leaf-label">{t.contents}</DrawerDescription>
            <b className="leaf-count" dir="ltr">{pad(index + 1)} / {pad(chapters.length)}</b>
            <DrawerTitle className="leaf-title">{t.town}</DrawerTitle>
            <DrawerClose className="leaf-close" aria-label={t.close}><Icon name="close" /></DrawerClose>
          </header>
          <ol className="tale-cards">
            {chapters.map((ch, i) => (
              <li key={ch.id} style={{ '--i': Math.min(Math.max(i - first, 0), 7) } as CSSProperties}>
                <button ref={i === index ? currentRef : undefined} className="tale-card" aria-current={i === index ? 'true' : undefined} onClick={() => onPick(i)}>
                  <span className="tale-no">{pad(i + 1)}</span>
                  <span className="tale-words"><b>{ch.name}</b><small>{ch.region}</small></span>
                  <span className="toy" aria-hidden="true">
                    <img className="toy-shadow" src={toy(ch.id)} alt="" draggable={false} />
                    <img className="toy-piece" src={toy(ch.id)} alt="" draggable={false} />
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
