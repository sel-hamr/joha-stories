import { lazy, Suspense, useEffect, useLayoutEffect, useState } from 'react';
import { books, bookById } from './books';
import { Home } from './home/Home';
import { copy } from './home/copy';
import { initialLang, langInfo, saveLang, ui, type Lang } from './i18n';

// The paper world (three.js) is only fetched when someone opens the book.
const App = lazy(() => import('./App').then((m) => ({ default: m.App })));

// Hash routes: #/read/<book>[/<tale number>] opens the pop-up reader; anything else is the home page, where plain
// hashes (#tales) are its sections.
type Route = { view: 'home' } | { view: 'read'; book: string; tale: number };

function parse(hash: string): Route {
  const m = hash.match(/^#\/read(?:\/([\w-]+))?(?:\/(\d+))?/);
  if (!m) return { view: 'home' };
  const book = bookById(m[1]) ? m[1] : books[0].id;
  const tales = bookById(book)!.tales.en.length;
  return { view: 'read', book, tale: Math.min(Math.max(Number(m[2] ?? 1) - 1, 0), tales - 1) };
}

export function Root() {
  const [route, setRoute] = useState(() => parse(location.hash));
  const [lang, setLang] = useState<Lang>(initialLang);
  useEffect(() => {
    const on = () => setRoute((old) => { const next = parse(location.hash); return old.view === 'home' && next.view === 'home' ? old : next; });
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  const reading = route.view === 'read' ? bookById(route.book)! : null;
  useLayoutEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = langInfo(lang).dir;
    document.title = `${reading ? reading.title[lang] : copy[lang].title} · ${ui[lang].brand}`;
  }, [reading, lang]);
  // the reader is one fixed screen, the home page scrolls: styles.css and home.css key off this
  useLayoutEffect(() => {
    document.documentElement.dataset.view = route.view;
    const section = route.view === 'home' && /^#[\w-]+$/.test(location.hash) ? document.getElementById(location.hash.slice(1)) : null;
    if (section) section.scrollIntoView({ behavior: 'instant' }); else scrollTo({ top: 0, behavior: 'instant' });
  }, [route.view]);
  const chooseLang = (next: Lang) => { saveLang(next); setLang(next); };

  if (route.view === 'home' || !reading) return <Home book={books[0]} lang={lang} onLang={chooseLang} />;
  return (
    <Suspense fallback={<div className="loading"><span>{ui[lang].loading}</span></div>}>
      <App key={route.book} start={route.tale} book={reading} lang={lang} onLang={chooseLang} />
    </Suspense>
  );
}
