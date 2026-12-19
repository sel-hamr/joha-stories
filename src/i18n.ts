// The languages the site speaks, and every word of its interface. The tales themselves are in story.ts (English),
// story.fr.ts and story.ar.ts. To add a language: add it to LANGS, ui and speakers here, then to books.ts.
import type { Speaker } from './story';

export type Lang = 'en' | 'fr' | 'ar';

export const LANGS: { id: Lang; name: string; short: string; dir: 'ltr' | 'rtl' }[] = [
  { id: 'en', name: 'English', short: 'EN', dir: 'ltr' },
  { id: 'fr', name: 'Français', short: 'FR', dir: 'ltr' },
  { id: 'ar', name: 'العربية', short: 'ع', dir: 'rtl' },
];
export const langInfo = (id: Lang) => LANGS.find((l) => l.id === id)!;

const KEY = 'paper-tales-lang';
const isLang = (x: unknown): x is Lang => LANGS.some((l) => l.id === x);

/** The reader's saved choice, else the first browser language we speak, else English. */
export function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(KEY);
    if (isLang(saved)) return saved;
  } catch { /* storage blocked: fall through to the browser's languages */ }
  return navigator.languages.map((l) => l.slice(0, 2).toLowerCase()).find(isLang) ?? 'en';
}
export function saveLang(lang: Lang) {
  try { localStorage.setItem(KEY, lang); } catch { /* storage blocked: the choice lasts for this visit */ }
}

const en = {
  brand: 'Paper Tales',
  home: 'Back to the home page',
  language: 'Language',
  mainLabel: (title: string) => `${title}, an interactive pop-up book`,
  canvasLabel: (plate: string) => `A pop-up book open on a table. ${plate}. Drag the paper to turn the page.`,
  tools: 'Book tools',
  resetView: 'Reset view',
  resetTip: 'Return to the reader’s seat',
  soundTurnOn: 'Turn paper sounds on',
  soundTurnOff: 'Turn paper sounds off',
  soundOn: 'Sound on',
  soundOff: 'Sound off',
  allTales: 'All tales',
  currentChapter: 'Current chapter',
  tales: 'Tales',
  tale: 'Tale',
  taleOf: (n: number, total: number) => `Tale ${n} of ${total}`,
  readTale: 'Read this tale',
  turnPages: 'Turn the pages',
  theStory: 'The story',
  theEnd: 'The end',
  next: 'Next',
  back: 'Back',
  progress: 'Progress in this tale',
  lineOf: (n: number, total: number) => `Line ${n} of ${total}`,
  previousTale: 'Previous tale',
  previousLine: 'Previous line',
  nextTale: 'Next tale',
  nextLine: 'Next line',
  loading: 'Unfolding the book…',
  close: 'Close',
  contents: 'The tales in this book',
  town: 'Joha’s town',
  plate: 'Plate',
};

const fr: typeof en = {
  brand: 'Contes de papier',
  home: 'Retour à l’accueil',
  language: 'Langue',
  mainLabel: (title) => `${title}, un livre animé interactif`,
  canvasLabel: (plate) => `Un livre animé ouvert sur une table. ${plate}. Fais glisser le papier pour tourner la page.`,
  tools: 'Outils du livre',
  resetView: 'Recentrer',
  resetTip: 'Revenir à la place du lecteur',
  soundTurnOn: 'Activer les sons du papier',
  soundTurnOff: 'Couper les sons du papier',
  soundOn: 'Son activé',
  soundOff: 'Son coupé',
  allTales: 'Tous les contes',
  currentChapter: 'Chapitre en cours',
  tales: 'Contes',
  tale: 'Conte',
  taleOf: (n, total) => `Conte ${n} sur ${total}`,
  readTale: 'Lire ce conte',
  turnPages: 'Tourner les pages',
  theStory: 'L’histoire',
  theEnd: 'Fin',
  next: 'Suite',
  back: 'Retour',
  progress: 'Progression dans ce conte',
  lineOf: (n, total) => `Réplique ${n} sur ${total}`,
  previousTale: 'Conte précédent',
  previousLine: 'Réplique précédente',
  nextTale: 'Conte suivant',
  nextLine: 'Réplique suivante',
  loading: 'Le livre se déplie…',
  close: 'Fermer',
  contents: 'Les contes de ce livre',
  town: 'La ville de Joha',
  plate: 'Planche',
};

const ar: typeof en = {
  brand: 'حكايات من ورق',
  home: 'العودة إلى الصفحة الرئيسية',
  language: 'اللغة',
  mainLabel: (title) => `${title}، كتاب مجسّم تفاعلي`,
  canvasLabel: (plate) => `كتاب مجسّم مفتوح على طاولة. ${plate}. اسحب الورقة لتقلب الصفحة.`,
  tools: 'أدوات الكتاب',
  resetView: 'إعادة العرض',
  resetTip: 'العودة إلى مقعد القارئ',
  soundTurnOn: 'تشغيل أصوات الورق',
  soundTurnOff: 'إيقاف أصوات الورق',
  soundOn: 'الصوت يعمل',
  soundOff: 'الصوت متوقف',
  allTales: 'كل الحكايات',
  currentChapter: 'الفصل الحالي',
  tales: 'الحكايات',
  tale: 'الحكاية',
  taleOf: (n, total) => `الحكاية ${n} من ${total}`,
  readTale: 'اقرأ هذه الحكاية',
  turnPages: 'قلب الصفحات',
  theStory: 'القصة',
  theEnd: 'النهاية',
  next: 'التالي',
  back: 'السابق',
  progress: 'التقدّم في هذه الحكاية',
  lineOf: (n, total) => `الجملة ${n} من ${total}`,
  previousTale: 'الحكاية السابقة',
  previousLine: 'الجملة السابقة',
  nextTale: 'الحكاية التالية',
  nextLine: 'الجملة التالية',
  loading: 'الكتاب ينفتح…',
  close: 'إغلاق',
  contents: 'حكايات هذا الكتاب',
  town: 'مدينة جحا',
  plate: 'لوحة',
};

export const ui: Record<Lang, typeof en> = { en, fr, ar };

/** The name printed on a speaker's bubble. The tales' `who` stays the same in every language: it finds the paper piece. */
export const speakers: Record<Lang, Record<Speaker, string>> = {
  en: {
    narrator: '', Joha: 'Joha', Farmer: 'Farmer', 'Fig seller': 'Fig seller', 'Water-seller': 'Water-seller',
    'Boys at the well': 'Boys at the well', Host: 'Host', Neighbour: 'Neighbour', Merchant: 'Merchant',
    'Passer-by': 'Passer-by', King: 'The king', Vizier: 'The vizier', 'Donkey owner': 'The owner', Fishmonger: 'Fishmonger', Wife: 'Joha’s wife',
    Cook: 'The cook', 'Poor man': 'The poor man', Thief: 'The thief', Friend: 'A friend', Donkey: 'The donkey', Traveller: 'The traveller',
    Innkeeper: 'The innkeeper', Judge: 'The judge', Buyer: 'A buyer', Crier: 'The crier', 'First scholar': 'First scholar',
    'Second scholar': 'Second scholar', 'Third scholar': 'Third scholar', Servant: 'The servant', Mother: 'Joha’s mother', 'Wise man': 'The wise man',
  },
  fr: {
    narrator: '', Joha: 'Joha', Farmer: 'Le paysan', 'Fig seller': 'La marchande de figues', 'Water-seller': 'Le porteur d’eau',
    'Boys at the well': 'Les garçons du puits', Host: 'L’hôte', Neighbour: 'Le voisin', Merchant: 'Le marchand',
    'Passer-by': 'Un passant', King: 'Le roi', Vizier: 'Le vizir', 'Donkey owner': 'Le propriétaire', Fishmonger: 'Le poissonnier', Wife: 'La femme de Joha',
    Cook: 'Le cuisinier', 'Poor man': 'Le pauvre homme', Thief: 'Le voleur', Friend: 'Un ami', Donkey: 'L’âne', Traveller: 'Le voyageur',
    Innkeeper: 'L’aubergiste', Judge: 'Le juge', Buyer: 'Un acheteur', Crier: 'Le crieur', 'First scholar': 'Premier savant',
    'Second scholar': 'Deuxième savant', 'Third scholar': 'Troisième savant', Servant: 'Le serviteur', Mother: 'La mère de Joha', 'Wise man': 'Le sage',
  },
  ar: {
    narrator: '', Joha: 'جحا', Farmer: 'الفلاح', 'Fig seller': 'بائعة التين', 'Water-seller': 'السقّاء',
    'Boys at the well': 'أولاد البئر', Host: 'صاحب البيت', Neighbour: 'الجار', Merchant: 'التاجر',
    'Passer-by': 'رجل في الطريق', King: 'الملك', Vizier: 'الوزير', 'Donkey owner': 'صاحب الحمار', Fishmonger: 'بائع السمك', Wife: 'زوجة جحا',
    Cook: 'الطبّاخ', 'Poor man': 'الرجل الفقير', Thief: 'اللصّ', Friend: 'صديق', Donkey: 'الحمار', Traveller: 'المسافر',
    Innkeeper: 'صاحب الخان', Judge: 'القاضي', Buyer: 'مشترٍ', Crier: 'الدلّال', 'First scholar': 'العالم الأول',
    'Second scholar': 'العالم الثاني', 'Third scholar': 'العالم الثالث', Servant: 'الخادم', Mother: 'أم جحا', 'Wise man': 'الحكيم',
  },
};
