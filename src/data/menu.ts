import { ASPECT_INFO, ASPECT_NOTES, ASTRO_BASICS, ASTRO_TAROT } from './astrology/articles';
import { PLANET_NAMES, ROMAN, SIGN_NAMES } from './astrology/basics';
import { HOUSE_ARTICLES } from './astrology/houseLore';
import { HOUSES } from './astrology/houses';
import { MOON_CHAPTERS } from './astrology/moon';
import { PLANETS } from './astrology/planets';
import { GLOSSARY } from './glossary';
import { JOURNEY, JOURNEY_CIRCLES } from './journey';
import { KNOWLEDGE, type KnowledgeSection } from './knowledge';
import { ARCANA_FAMILIES, COMPOUND_NUMBERS, NUMBER_GENITIVE, NUMBERS } from './numerology';
import { NUMEROLOGY_BASICS, SPREAD_NUMBERS } from './numerologyArticles';
import { TAROT_SPREADS } from './spreads';
import { SYMBOL_CATEGORIES, TAROT_SYMBOLS } from './symbols';
import { SEFIROT } from './treeOfLife';
import type { SpreadCategory } from '../types/spreads';
import type { SuitType } from '../types/tarot';
import { SUIT_TABS } from '../utils/cardLabels';
import { tarotUrl } from '../utils/tarotUrl';

export interface MenuItem {
  to: string;
  label: string;
  /** Numer przed nazwą. */
  mark?: string;
  /** Koniec nazwy, który na ekranie wynika z nagłówka grupy. */
  suffix?: string;
  /** Dopisek po nazwie. */
  note?: string;
}

export interface MenuSection {
  to: string;
  label: string;
  text: string;
  /** Karta, której ilustracja otwiera pozycję. */
  card: string;
  items?: MenuItem[];
}

export interface MenuTab {
  id: string;
  to: string;
  /** Podstrony, które należą do zakładki, choć mają własny adres. */
  paths?: string[];
  label: string;
  /** Nazwa odnośnika do całej zakładki. */
  all: string;
  itemsTitle: string;
  sections: MenuSection[];
  feature: { to: string; title: string; text: string; art: string };
}

const chapters = (base: string, sections: KnowledgeSection[]): MenuItem[] =>
  sections.map((section) => ({ to: `${base}&rozdzial=${section.id}`, label: section.title }));

const SUITS: Record<SuitType, string> = {
  major: 'Wielkie tematy i punkty zwrotne',
  wands: 'Ogień: działanie i zapał',
  cups: 'Woda: uczucia i więzi',
  swords: 'Powietrze: myśli i słowa',
  pentacles: 'Ziemia: praca i codzienność',
};

const SPREADS: Array<{ id: SpreadCategory; text: string }> = [
  { id: 'Codzienny wgląd', text: 'Krótkie pytanie na dziś' },
  { id: 'Decyzja i odpowiedź', text: 'Gdy trzeba wybrać' },
  { id: 'Oś czasu', text: 'Skąd i dokąd zmierza sprawa' },
  { id: 'Diagnoza i rada', text: 'Co się dzieje i co z tym zrobić' },
  { id: 'Relacje i harmonia', text: 'Co dzieje się między ludźmi' },
  { id: 'Duchowość i rozwój', text: 'Praca nad sobą' },
  { id: 'Cykl i przestrzeń', text: 'Rok, dom i przełomy' },
];

/** Stół z trzema kartami, czyli skrót „Postaw tarota”. */
export const TAROT_URL = '/rozklady?rozklad=co-bylo-co-jest-co-bedzie';

export const MENU: MenuTab[] = [
  {
    id: 'tarot',
    to: '/tarot',
    paths: ['/karta', '/rozklady', '/symbole'],
    label: 'Tarot',
    all: 'Przegląd tarota',
    itemsTitle: 'Działy tarota',
    sections: [
      {
        to: tarotUrl('rozklady'),
        label: 'Rozkłady',
        text: `${TAROT_SPREADS.length} układy na różne pytania`,
        card: '10-kolo-fortuny',
        items: SPREADS.map(({ id, text }) => ({
          to: tarotUrl('rozklady', { rodzaj: id }),
          label: id,
          note: text,
        })),
      },
      {
        to: tarotUrl('karty'),
        label: 'Karty',
        text: 'Cała talia, 78 kart',
        card: '0-glupiec',
        items: SUIT_TABS.map(({ id, label }) => ({
          to: tarotUrl('karty', { grupa: id }),
          label,
          note: SUITS[id],
        })),
      },
      {
        to: tarotUrl('symbole'),
        label: 'Symbole',
        text: `Słownik ${TAROT_SYMBOLS.length} haseł`,
        card: '18-ksiezyc',
        items: [
          { to: tarotUrl('symbole', { kategoria: 'mapa' }), label: 'Mapa powiązań' },
          ...SYMBOL_CATEGORIES.map(({ id, label, isMatch }) => ({
            to: isMatch
              ? tarotUrl('symbole', { kategoria: 'odpowiedniki', rozdzial: `heading-${id}` })
              : tarotUrl('symbole', { kategoria: id }),
            label,
          })),
        ],
      },
      {
        to: tarotUrl('dziennik'),
        label: 'Dziennik',
        text: 'Twoje odczyty i notatki',
        card: '9-pustelnik',
        items: [
          { to: tarotUrl('dziennik'), label: 'Zapisane odczyty', note: 'Karty i to, co wraca' },
          {
            to: tarotUrl('dziennik', { widok: 'notatki' }),
            label: 'Karty z notatkami',
            note: 'Twoje własne znaczenia',
          },
          {
            to: tarotUrl('dziennik', { widok: 'ostatnie' }),
            label: 'Ostatnio oglądane',
            note: 'Wróć do przerwanego czytania',
          },
        ],
      },
    ],
    feature: {
      to: '/wiedza?dzial=droga',
      title: 'Droga Głupca',
      text: 'Wielkie Arkana jako jedna opowieść, od pierwszego kroku do Świata.',
      art: 'slonce-senne',
    },
  },
  {
    id: 'horoscopes',
    to: '/horoskopy',
    label: 'Horoskopy',
    all: 'Pracownia horoskopów',
    itemsTitle: 'Szczegóły',
    sections: [
      { to: '/horoskopy', label: 'Kosmogram', text: 'Koło urodzenia i jego opis', card: '21-swiat' },
      {
        to: '/horoskopy?rodzaj=dzien',
        label: 'Dzień',
        text: 'Niebo dnia na tle horoskopu',
        card: '19-slonce',
      },
      {
        to: '/horoskopy?rodzaj=okresy',
        label: 'Okresy',
        text: 'Droga planet przez twoje domy',
        card: '10-kolo-fortuny',
      },
      {
        to: '/horoskopy?rodzaj=dwoje',
        label: 'Dwie osoby',
        text: 'Dwa horoskopy i wspólna karta',
        card: 'dwojka-kielichow',
      },
      {
        to: '/horoskopy?rodzaj=punkty',
        label: 'Punkty',
        text: 'Vertex, Punkt Szczęścia i węzeł',
        card: '17-gwiazda',
      },
      {
        to: '/horoskopy?rodzaj=liczby',
        label: 'Liczby i imię',
        text: 'Karty i liczby z daty urodzenia',
        card: '1-mag',
        items: [
          { to: '/horoskopy?rodzaj=liczby', label: 'Karty osobowości, duszy i roku' },
          { to: '/horoskopy?rodzaj=liczby&widok=rytm', label: 'Rytm dni' },
          { to: '/horoskopy?rodzaj=liczby&widok=imie', label: 'Liczby imienia' },
        ],
      },
    ],
    feature: {
      to: '/astrologia?dzial=podstawy',
      title: 'Jak czytać horoskop',
      text: 'Z czego się składa, jak jest liczony i jakie ma granice.',
      art: 'ksiezyc-kula',
    },
  },
  {
    id: 'numerology',
    to: '/numerologia',
    label: 'Numerologia',
    all: 'Cała numerologia',
    itemsTitle: 'Liczby i rozdziały',
    sections: [
      {
        to: '/numerologia?dzial=liczby',
        label: 'Liczby od 0 do 10',
        text: 'Cykl od zera do dziesięciu',
        card: '1-mag',
        items: NUMBERS.map((entry) => ({
          to: `/numerologia/${entry.value}`,
          label: entry.theme,
          mark: String(entry.value),
        })),
      },
      {
        to: '/numerologia?dzial=liczby&rozdzial=liczby-zlozone',
        label: 'Liczby od 11 do 22',
        text: 'Dwie cyfry, jedno zadanie',
        card: '11-sprawiedliwosc',
        items: COMPOUND_NUMBERS.map((entry) => ({
          to: `/numerologia?dzial=liczby&rozdzial=liczba-${entry.value}`,
          label: entry.title,
          mark: String(entry.value),
        })),
      },
      {
        to: '/numerologia?dzial=siatka',
        label: 'Siatka kart',
        text: 'Czterdzieści kart liczbowych naraz',
        card: 'szostka-denarow',
      },
      {
        to: '/numerologia?dzial=rodziny',
        label: 'Rodziny arkanów',
        text: 'Karty o wspólnej cyfrze',
        card: '6-kochankowie',
        items: ARCANA_FAMILIES.map((family) => ({
          to: `/numerologia?dzial=rodziny&rozdzial=rodzina-${family.root}`,
          label: family.title,
          note: `rodzina ${NUMBER_GENITIVE[family.root]}`,
        })),
      },
      {
        to: '/numerologia?dzial=rozklad',
        label: 'W rozkładzie',
        text: 'Powtórzenia, ciągi, braki i suma',
        card: 'trojka-kielichow',
        items: chapters('/numerologia?dzial=rozklad', SPREAD_NUMBERS),
      },
      {
        to: '/numerologia?dzial=podstawy',
        label: 'Podstawy',
        text: 'Zasady, historia i granice',
        card: '2-kaplanka',
        items: chapters('/numerologia?dzial=podstawy', NUMEROLOGY_BASICS),
      },
    ],
    feature: {
      to: '/horoskopy?rodzaj=liczby',
      title: 'Twoje liczby',
      text: 'Karty osobowości, duszy i roku, rytm dni oraz liczby imienia.',
      art: 'tarcza',
    },
  },
  {
    id: 'astrology',
    to: '/astrologia',
    label: 'Astrologia',
    all: 'Cała astrologia',
    itemsTitle: 'Hasła i rozdziały',
    sections: [
      {
        to: '/astrologia?dzial=niebo',
        label: 'Niebo dziś',
        text: 'Planety i ich rozmowy',
        card: '17-gwiazda',
      },
      {
        to: '/astrologia?dzial=ksiezyc',
        label: 'Księżyc',
        text: 'Faza na każdy dzień i jej znaczenie',
        card: '18-ksiezyc',
        items: [
          { to: '/astrologia/planeta/ksiezyc', label: 'Księżyc w znakach i domach' },
          ...chapters('/astrologia?dzial=ksiezyc', MOON_CHAPTERS),
        ],
      },
      {
        to: '/astrologia?dzial=kolo',
        label: 'Koło roku',
        text: 'Trzydzieści sześć dekad i ich karty',
        card: '10-kolo-fortuny',
      },
      {
        to: '/astrologia?dzial=znaki',
        label: 'Znaki',
        text: 'Jak planeta się wyraża',
        card: '4-cesarz',
        items: SIGN_NAMES.map((sign) => ({ to: `/astrologia/znak/${sign.id}`, label: sign.name })),
      },
      {
        to: '/astrologia?dzial=planety',
        label: 'Planety',
        text: 'Co w tobie działa',
        card: '19-slonce',
        items: PLANETS.map((planet) => ({
          to: `/astrologia/planeta/${planet.id}`,
          label: PLANET_NAMES[planet.id].name,
        })),
      },
      {
        to: '/astrologia?dzial=domy',
        label: 'Domy',
        text: 'Gdzie coś się rozgrywa',
        card: '16-wieza',
        items: [
          ...HOUSES.map((house) => ({
            to: `/astrologia/dom/${house.number}`,
            label: house.title,
            mark: ROMAN[house.number - 1],
          })),
          ...chapters('/astrologia?dzial=domy', HOUSE_ARTICLES),
        ],
      },
      {
        to: '/astrologia?dzial=aspekty',
        label: 'Aspekty',
        text: 'Kąty między planetami',
        card: '6-kochankowie',
        items: [
          { to: '/astrologia?dzial=aspekty&rozdzial=dwa-znaki', label: 'Porównaj dwa znaki' },
          ...Object.entries(ASPECT_INFO).map(([id, aspect]) => ({
            to: `/astrologia?dzial=aspekty&rozdzial=aspekt-${id}`,
            label: aspect.name,
            note: aspect.angle.split(',')[0],
          })),
          ...chapters('/astrologia?dzial=aspekty', [ASPECT_NOTES]),
        ],
      },
      {
        to: '/astrologia?dzial=tarot',
        label: 'Astrologia i tarot',
        text: 'Znaki, planety i karty',
        card: '17-gwiazda',
        items: [
          ...chapters('/astrologia?dzial=tarot', ASTRO_TAROT),
          {
            to: '/astrologia?dzial=tarot&rozdzial=dekady',
            label: 'Karty trzydziestu sześciu dekad',
          },
        ],
      },
      {
        to: '/astrologia?dzial=podstawy',
        label: 'Podstawy',
        text: 'Z czego składa się horoskop',
        card: '9-pustelnik',
        items: chapters('/astrologia?dzial=podstawy', ASTRO_BASICS),
      },
    ],
    feature: {
      to: '/rozklady?rozklad=kosmogram',
      title: 'Rozkład Kosmogram',
      text: 'Dwanaście domów horoskopu ułożonych z kart.',
      art: 'saturn',
    },
  },
  {
    id: 'knowledge',
    to: '/wiedza',
    label: 'Wiedza',
    all: 'Cała wiedza',
    itemsTitle: 'Rozdziały',
    sections: [
      {
        to: '/wiedza?dzial=start',
        label: 'Od czego zacząć',
        text: 'Szukanie i ścieżki nauki',
        card: '1-mag',
        items: chapters('/wiedza?dzial=start', KNOWLEDGE.start.sections),
      },
      {
        to: '/wiedza?dzial=cwiczenia',
        label: 'Ćwiczenia',
        text: 'Fiszki, pary i odczyt na próbę',
        card: 'osemka-denarow',
        items: chapters('/wiedza?dzial=cwiczenia', KNOWLEDGE.cwiczenia.sections),
      },
      {
        to: '/wiedza?dzial=droga',
        label: 'Droga Głupca',
        text: 'Wielkie Arkana jako jedna opowieść',
        card: '0-glupiec',
        items: JOURNEY_CIRCLES.flatMap((circle) =>
          JOURNEY.filter((station) => station.circle === circle.id).map((station) => ({
            to: `/wiedza?dzial=droga&rozdzial=stacja-${station.slug}`,
            label: station.theme,
          }))
        ),
      },
      {
        to: '/wiedza?dzial=drzewo',
        label: 'Drzewo Życia',
        text: 'Sefiry, ścieżki i karty',
        card: '12-wisielec',
        items: SEFIROT.map((sefira) => ({
          to: `/wiedza?dzial=drzewo&miejsce=${sefira.id}`,
          label: sefira.name,
          mark: String(sefira.number),
          note: sefira.meaning.toLowerCase(),
        })),
      },
      {
        to: '/wiedza?dzial=intuicja',
        label: 'Intuicja',
        text: 'Ćwiczenia i plan na miesiąc',
        card: '18-ksiezyc',
        items: chapters('/wiedza?dzial=intuicja', KNOWLEDGE.intuicja.sections),
      },
      {
        to: '/wiedza?dzial=praktyka',
        label: 'Praktyka',
        text: 'Pierwsze kroki z talią',
        card: 'paz-denarow',
        items: chapters('/wiedza?dzial=praktyka', KNOWLEDGE.praktyka.sections),
      },
      {
        to: '/wiedza?dzial=czytanie',
        label: 'Czytanie kart',
        text: 'Od tasowania do interpretacji',
        card: '2-kaplanka',
        items: chapters('/wiedza?dzial=czytanie', KNOWLEDGE.czytanie.sections),
      },
      {
        to: '/wiedza?dzial=etyka',
        label: 'Etyka',
        text: 'Postawa i granice odczytu',
        card: '11-sprawiedliwosc',
        items: chapters('/wiedza?dzial=etyka', KNOWLEDGE.etyka.sections),
      },
      {
        to: '/wiedza?dzial=historia',
        label: 'Historia',
        text: 'Skąd wzięły się karty',
        card: '5-kaplan',
        items: chapters('/wiedza?dzial=historia', KNOWLEDGE.historia.sections),
      },
      {
        to: '/wiedza?dzial=slownik',
        label: 'Słownik',
        text: 'Pojęcia w jednym miejscu',
        card: '20-sad-ostateczny',
        items: GLOSSARY.map((entry) => ({
          to: `/wiedza?dzial=slownik&rozdzial=pojecie-${entry.id}`,
          label: entry.term,
        })),
      },
    ],
    feature: {
      to: '/rozklady?rozklad=wrozba-z-jednej-karty',
      title: 'Wróżba z jednej karty',
      text: 'Wypróbuj wiedzę w praktyce: jedno pytanie i jedna karta.',
      art: 'swieca',
    },
  },
];

/** Czy strona o tym adresie należy do zakładki menu. */
export const isInTab = ({ to, paths = [] }: MenuTab, pathname: string): boolean =>
  [to, ...paths].some((path) => pathname === path || pathname.startsWith(`${path}/`));
