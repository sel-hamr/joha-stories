// The pop-up books the reader can open. Each book is a set of tales (story.ts) with its own hand-built paper
// scenes (stage/sets.js). To add a book, add its tales and sets, then list it here.
import { chapters, type Chapter } from './story';
import { chaptersFr } from './story.fr';
import { chaptersAr } from './story.ar';
import type { Lang } from './i18n';

export type Book = {
  id: string;
  title: Record<Lang, string>;
  tales: Record<Lang, Chapter[]>;
};

export const books: Book[] = [
  {
    id: 'joha',
    title: { en: 'Tales of Joha', fr: 'Contes de Joha', ar: 'حكايات جحا' },
    tales: { en: chapters, fr: chaptersFr, ar: chaptersAr },
  },
];

export const bookById = (id: string) => books.find((b) => b.id === id);
