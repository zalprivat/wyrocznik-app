import { MENU } from './menu';

export type DomainId = 'index' | 'spreads' | 'symbols' | 'numerology' | 'astrology' | 'knowledge';

export interface DomainLink {
  to: string;
  label: string;
  text: string;
}
export interface DomainGroup {
  title: string;
  links: DomainLink[];
}

const LINKS = new Map<string, DomainLink>(
  MENU.flatMap(({ sections }) => sections.map(({ to, label, text }) => [to, { to, label, text }]))
);
/** Dział z menu; opisy są w jednym miejscu. */
const pick = (...urls: string[]): DomainLink[] => urls.map((to) => LINKS.get(to)!);
const spreads = (...names: string[]) =>
  pick(...names.map((name) => `/rozklady?dzial=${encodeURIComponent(name)}`));
const tabs = (base: string, ...ids: string[]) => pick(...ids.map((id) => `${base}${id}`));

/** Działy każdej dziedziny ułożone w grupy na jej stronie początkowej. */
export const DOMAIN_GROUPS: Record<DomainId, DomainGroup[]> = {
  index: [
    {
      title: 'Na początek',
      links: [
        ...tabs('/spis?grupa=', 'major'),
        { to: '/spis?grupa=all', label: 'Cała talia', text: 'Wszystkie 78 kart obok siebie' },
      ],
    },
    { title: 'Małe Arkana', links: tabs('/spis?grupa=', 'wands', 'cups', 'swords', 'pentacles') },
    {
      title: 'Twoje',
      links: [
        { to: '/spis?grupa=ostatnie', label: 'Ostatnio oglądane', text: 'Wróć do przerwanego czytania' },
        { to: '/spis?grupa=notatki', label: 'Karty z notatkami', text: 'Twój dziennik kart' },
      ],
    },
  ],
  spreads: [
    { title: 'Na co dzień', links: spreads('Codzienny wgląd', 'Decyzja i odpowiedź', 'Oś czasu') },
    {
      title: 'W głąb',
      links: spreads('Diagnoza i rada', 'Relacje i harmonia', 'Duchowość i rozwój', 'Cykl i przestrzeń'),
    },
    {
      title: 'Twoje',
      links: [
        { to: '/rozklady?dzial=zapisane', label: 'Zapisane odczyty', text: 'Karty, notatki i to, co wraca' },
        { to: '/rozklady?dzial=Wszystkie', label: 'Wszystkie rozkłady', text: 'Wybór według liczby kart' },
      ],
    },
  ],
  symbols: [
    {
      title: 'Na obrazie',
      links: tabs('/symbole?kategoria=', 'postacie', 'zwierzeta', 'przyroda', 'przedmioty', 'budowle'),
    },
    { title: 'Znaki i barwy', links: tabs('/symbole?kategoria=', 'znaki', 'kolory') },
    {
      title: 'Powiązania',
      links: [
        ...tabs('/symbole?kategoria=', 'mapa'),
        {
          to: '/symbole?kategoria=odpowiedniki',
          label: 'Odpowiedniki',
          text: 'Liczby, żywioły, planety i znaki zodiaku',
        },
        { to: '/symbole?kategoria=wszystkie', label: 'Wszystkie symbole', text: 'Cały słownik na jednej stronie' },
      ],
    },
  ],
  numerology: [
    {
      title: 'Liczby',
      links: [
        ...pick(
          '/numerologia?dzial=liczby',
          '/numerologia?dzial=liczby&rozdzial=liczby-zlozone',
          '/numerologia?dzial=rodziny'
        ),
      ],
    },
    { title: 'W kartach', links: tabs('/numerologia?dzial=', 'siatka', 'rozklad') },
    { title: 'Nauka', links: tabs('/numerologia?dzial=', 'podstawy') },
  ],
  astrology: [
    { title: 'Niebo i czas', links: tabs('/astrologia?dzial=', 'niebo', 'ksiezyc', 'kolo') },
    {
      title: 'Elementy horoskopu',
      links: tabs('/astrologia?dzial=', 'znaki', 'planety', 'domy', 'aspekty'),
    },
    { title: 'Nauka', links: tabs('/astrologia?dzial=', 'podstawy', 'tarot') },
  ],
  knowledge: [
    { title: 'Nauka krok po kroku', links: tabs('/wiedza?dzial=', 'start', 'droga', 'cwiczenia') },
    { title: 'Czytanie', links: tabs('/wiedza?dzial=', 'czytanie', 'praktyka', 'intuicja', 'etyka') },
    { title: 'Tło', links: tabs('/wiedza?dzial=', 'drzewo', 'historia', 'slownik') },
  ],
};
