import { ASPECT_INFO, ASPECT_NOTES, ASTRO_BASICS, ASTRO_TAROT } from '../data/astrology/articles';
import { HOUSE_ARTICLES } from '../data/astrology/houseLore';
import { HOUSES } from '../data/astrology/houses';
import { SIGN_NAMES } from '../data/astrology/basics';
import { MOON_CHAPTERS, MOON_PHASES } from '../data/astrology/moon';
import { GLOSSARY } from '../data/glossary';
import { JOURNEY } from '../data/journey';
import { KNOWLEDGE, type KnowledgeSection, type KnowledgeTabId } from '../data/knowledge';
import { ARCANA_FAMILIES, COMPOUND_NUMBERS, NUMBERS } from '../data/numerology';
import { NUMEROLOGY_BASICS, SPREAD_NUMBERS } from '../data/numerologyArticles';
import { SPREAD_GUIDES } from '../data/spreadGuides';
import { TAROT_SPREADS } from '../data/spreads';
import { TAROT_SYMBOLS } from '../data/symbols';
import { normalizePolish, stemPolish } from './search';

export interface KnowledgeHit {
  to: string;
  title: string;
  /** Dział, z którego pochodzi hasło. */
  place: string;
  excerpt: string;
  /** Szukane słowo jest w tytule, a nie tylko w treści. */
  inTitle: boolean;
}

interface Entry {
  to: string;
  title: string;
  place: string;
  text: string[];
}

const chapterText = (section: KnowledgeSection) =>
  [
    section.intro ?? '',
    ...(section.steps ?? []),
    ...(section.topics ?? []).map(({ term, text }) => `${term}. ${text.join(' ')}`),
    ...(section.table?.rows ?? []).map((row) => row.join(', ')),
  ].filter(Boolean);

const chapters = (base: string, place: string, sections: KnowledgeSection[]): Entry[] =>
  sections.map((section) => ({
    to: `${base}&rozdzial=${section.id}`,
    title: section.title,
    place,
    text: chapterText(section),
  }));

const TAB_LABELS: Array<[KnowledgeTabId, string]> = [
  ['cwiczenia', 'Ćwiczenia'],
  ['intuicja', 'Intuicja'],
  ['praktyka', 'Praktyka'],
  ['czytanie', 'Czytanie kart'],
  ['etyka', 'Etyka'],
  ['historia', 'Historia'],
];

const ENTRIES: Entry[] = [
  ...TAROT_SPREADS.map((spread) => ({
    to: `/rozklady?rozklad=${spread.id}`,
    title: spread.name,
    place: 'Rozkłady',
    text: [spread.purpose, SPREAD_GUIDES[spread.id].when],
  })),
  ...GLOSSARY.map((entry) => ({
    to: `/wiedza?dzial=slownik&rozdzial=pojecie-${entry.id}`,
    title: entry.term,
    place: 'Słownik',
    text: [entry.text],
  })),
  ...TAB_LABELS.flatMap(([tab, label]) =>
    chapters(`/wiedza?dzial=${tab}`, label, KNOWLEDGE[tab].sections)
  ),
  ...JOURNEY.map((station) => ({
    to: `/wiedza?dzial=droga&rozdzial=stacja-${station.slug}`,
    title: station.theme,
    place: 'Droga Głupca',
    text: [station.story, station.lesson, station.trap, station.question],
  })),
  ...NUMBERS.map((entry) => ({
    to: `/numerologia/${entry.value}`,
    title: `${entry.value}: ${entry.theme}`,
    place: 'Numerologia',
    text: [...entry.essence, entry.cycle, entry.suits ?? '', entry.life ?? ''],
  })),
  ...COMPOUND_NUMBERS.map((entry) => ({
    to: `/numerologia?dzial=liczby&rozdzial=liczba-${entry.value}`,
    title: `${entry.value}: ${entry.title}`,
    place: 'Numerologia',
    text: [entry.text],
  })),
  ...ARCANA_FAMILIES.map((family) => ({
    to: `/numerologia?dzial=rodziny&rozdzial=rodzina-${family.root}`,
    title: family.title,
    place: 'Rodziny arkanów',
    text: [...family.text, family.question],
  })),
  ...chapters('/numerologia?dzial=rozklad', 'Numerologia', SPREAD_NUMBERS),
  ...chapters('/numerologia?dzial=podstawy', 'Numerologia', NUMEROLOGY_BASICS),
  {
    to: '/horoskopy?rodzaj=liczby&widok=rytm',
    title: 'Rytm dni',
    place: 'Horoskopy',
    text: ['Liczba dnia, miesiąca i roku osobistego oraz kalendarz do szukania dobrego dnia.'],
  },
  {
    to: '/horoskopy',
    title: 'Kosmogram, czyli horoskop urodzeniowy',
    place: 'Horoskopy',
    text: ['Koło horoskopu z daty, godziny i miejsca urodzenia: planety, domy, aspekty, ascendent i tranzyty.'],
  },
  {
    to: '/horoskopy?rodzaj=liczby',
    title: 'Twoje karty i liczby',
    place: 'Horoskopy',
    text: ['Droga życia, karta osobowości, karta duszy i karta roku z daty urodzenia.'],
  },
  {
    to: '/horoskopy?rodzaj=liczby&widok=imie',
    title: 'Liczby imienia',
    place: 'Horoskopy',
    text: ['Liczba wyrazu, pragnienia i wrażenia z liter imienia i nazwiska.'],
  },
  {
    to: '/horoskopy?rodzaj=dzien',
    title: 'Horoskop na dziś',
    place: 'Horoskopy',
    text: ['Horoskop dnia z danych urodzenia: Księżyc w domach i aspekty szybkich planet.'],
  },
  {
    to: '/horoskopy?rodzaj=okresy',
    title: 'Okresy i przejścia planet przez domy',
    place: 'Horoskopy',
    text: ['Tranzyty przez domy: kiedy planeta weszła do domu i kiedy z niego wyjdzie.'],
  },
  {
    to: '/horoskopy?rodzaj=dwoje',
    title: 'Porównanie dwóch osób',
    place: 'Horoskopy',
    text: ['Porównanie horoskopów pary, przyjaciół lub rodziny: synastria, władcy związków, planety w domach, wspólna karta i liczba relacji.'],
  },
  {
    to: '/horoskopy?rodzaj=punkty',
    title: 'Vertex, Antyvertex, Punkt Szczęścia i węzeł północny',
    place: 'Horoskopy',
    text: ['Punkty osobiste horoskopu i półkule: nad horyzontem i pod nim, wschód i zachód.'],
  },
  ...SIGN_NAMES.map((sign) => ({
    to: `/astrologia/znak/${sign.id}`,
    title: sign.name,
    place: 'Znaki zodiaku',
    text: ['Opis znaku, jego żywiołu, jakości i karty.'],
  })),
  ...HOUSES.map((house) => ({
    to: `/astrologia/dom/${house.number}`,
    title: `Dom ${house.number}: ${house.title}`,
    place: 'Domy',
    text: [house.lead],
  })),
  ...Object.entries(ASPECT_INFO).map(([id, aspect]) => ({
    to: `/astrologia?dzial=aspekty&rozdzial=aspekt-${id}`,
    title: aspect.name,
    place: 'Aspekty',
    text: aspect.text,
  })),
  ...chapters('/astrologia?dzial=aspekty', 'Aspekty', [ASPECT_NOTES]),
  {
    to: '/astrologia?dzial=ksiezyc',
    title: 'Fazy Księżyca',
    place: 'Księżyc',
    text: MOON_PHASES.map((phase) => `${phase.name}. ${phase.reading} ${phase.practice}`),
  },
  ...chapters('/astrologia?dzial=ksiezyc', 'Księżyc', MOON_CHAPTERS),
  ...chapters('/astrologia?dzial=domy', 'Domy', HOUSE_ARTICLES),
  ...chapters('/astrologia?dzial=tarot', 'Astrologia', ASTRO_TAROT),
  ...chapters('/astrologia?dzial=podstawy', 'Astrologia', ASTRO_BASICS),
  ...TAROT_SYMBOLS.map((symbol) => ({
    to: `/symbole/${symbol.id}`,
    title: symbol.name,
    place: 'Symbole',
    text: [symbol.lead, symbol.meaning, symbol.roots, symbol.light, symbol.shadow],
  })),
];

/** Częste odmiany zapisu, których rdzeń różni się od hasła w słowniku. */
const VARIANTS: Array<[RegExp, string]> = [
  [/^ascendent/, 'ascendent'],
  [/^ascedent/, 'ascendent'],
  [/^medium$|^mc$/, 'medium'],
];
const wordsOf = (text: string) =>
  normalizePolish(text)
    .split(' ')
    .map((word) => VARIANTS.find(([pattern]) => pattern.test(word))?.[1] ?? word);
/** Słowa każdego hasła, policzone przy pierwszym szukaniu. */
let index: Array<{ entry: Entry; title: string[]; text: string[][] }> | null = null;

function getIndex() {
  index ??= ENTRIES.map((entry) => ({
    entry,
    title: wordsOf(entry.title),
    text: entry.text.map(wordsOf),
  }));
  return index;
}

const has = (words: string[], stem: string) =>
  words.some((word) => (stem.length < 3 ? word === stem : word.startsWith(stem)));

export const isKnowledgePlace = (to: string) => ENTRIES.some((entry) => entry.to === to);

/** Słowa tak częste, że niczego nie wskazują. */
const COMMON = new Set(
  ['karta', 'karty', 'kart', 'tarot', 'tarota', 'wyjasnij', 'znaczy', 'oznacza', 'strona', 'jeden', 'liczba']
    .map(stemPolish)
);

/** Całe rozdziały pasujące do pytania zadanego zwykłym zdaniem. */
export function findKnowledge(question: string, limit: number) {
  const stems = [...new Set(wordsOf(question).filter((word) => word.length > 3).map(stemPolish))]
    .filter((stem) => !COMMON.has(stem));
  return getIndex()
    .map(({ entry, title, text }) => ({
      entry,
      score: stems.reduce(
        (sum, stem) => sum + (has(title, stem) ? 4 : 0) + (text.some((words) => has(words, stem)) ? 1 : 0),
        0
      ),
    }))
    .filter(({ score }) => score >= 4)
    .sort((x, y) => y.score - x.score)
    .slice(0, limit)
    .map(({ entry }) => ({
      to: entry.to,
      title: entry.title,
      place: entry.place,
      text: entry.text.join('\n').slice(0, 1800),
    }));
}

const EXCERPT = 170;

function shorten(text: string): string {
  if (text.length <= EXCERPT) return text;
  return `${text.slice(0, text.lastIndexOf(' ', EXCERPT))}…`;
}

/** Najpierw hasła z szukanym słowem w tytule, potem te, które mają je w treści. */
export function searchKnowledge(query: string): KnowledgeHit[] {
  const stems = wordsOf(query)
    .filter((word) => word.length > 1 || /\d/.test(word))
    .map(stemPolish);
  if (stems.length === 0) return [];

  return getIndex()
    .flatMap(({ entry, title, text }) => {
      const inTitle = stems.filter((stem) => has(title, stem)).length;
      const all = text.flat();
      if (!stems.every((stem) => has(title, stem) || has(all, stem))) return [];
      const best = text.findIndex((words) => stems.some((stem) => has(words, stem)));
      return [
        {
          score: inTitle,
          hit: {
            to: entry.to,
            title: entry.title,
            place: entry.place,
            inTitle: inTitle === stems.length,
            excerpt: shorten(entry.text[Math.max(best, 0)] ?? ''),
          },
        },
      ];
    })
    .sort((x, y) => y.score - x.score)
    .map(({ hit }) => hit);
}
