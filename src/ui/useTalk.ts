import { useEffect, useState } from 'react';
import type { Chapter, Line } from '../story';
import { speakers, type Lang } from '../i18n';

type TalkStage = { say(line: Line & { name: string }, n: number, i: number): void; quiet(): void };

/**
 * Steps a tale's talk inside the book, one line per press (no timer). The lines live in the 3D scene (stage.say),
 * where the cast acts each one out; this only keeps which line is showing. A tale always opens on its first line, and
 * turning to another tale is never done from here.
 */
export function useTalk(getStage: () => TalkStage | null, chapter: Chapter, index: number, ready: boolean, lang: Lang) {
  const talk = chapter.talk;
  const [pos, setPos] = useState({ ch: index, shown: 1 });
  const shown = pos.ch === index ? pos.shown : 1;

  useEffect(() => { setPos({ ch: index, shown: 1 }); }, [index]);

  // put the current line into the book (again when the language changes)
  useEffect(() => {
    const s = getStage(); if (!s) return;
    const line = talk[shown - 1];
    s.say({ ...line, name: speakers[lang][line.who] }, index, shown - 1);
  }, [index, shown, ready, lang]);   // eslint-disable-line react-hooks/exhaustive-deps

  return {
    talk, shown, first: shown <= 1, last: shown >= talk.length,
    /** Line n (1-based), kept inside this tale. */
    goTo(n: number) { setPos({ ch: index, shown: Math.max(1, Math.min(talk.length, n)) }); },
  };
}
