import { tarotUrl } from '../utils/tarotUrl';
import { MENU } from './menu';

export type DomainId = 'tarot' | 'numerology' | 'astrology' | 'knowledge';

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
const tabs = (base: string, ...ids: string[]) => pick(...ids.map((id) => `${base}${id}`));

/** Działy każdej dziedziny ułożone w grupy na jej stronie początkowej. */
export const DOMAIN_GROUPS: Record<DomainId, DomainGroup[]> = {
  tarot: [
    {
      title: 'Zapytaj karty',
      links: [
        ...pick(tarotUrl('rozklady')),
        {
          to: tarotUrl('rozklady', { rodzaj: 'Codzienny wgląd' }),
          label: 'Codzienny wgląd',
          text: 'Krótkie pytanie na dziś',
        },
        ...pick(tarotUrl('dziennik')),
      ],
    },
    {
      title: 'Poznaj karty',
      links: [
        ...pick(tarotUrl('karty')),
        {
          to: tarotUrl('karty', { grupa: 'major' }),
          label: 'Wielkie Arkana',
          text: 'Wielkie tematy i punkty zwrotne',
        },
        ...tabs('/wiedza?dzial=', 'droga'),
      ],
    },
    {
      title: 'Zrozum obraz',
      links: [
        ...pick(tarotUrl('symbole')),
        {
          to: tarotUrl('symbole', { kategoria: 'mapa' }),
          label: 'Mapa powiązań',
          text: 'Karta i jej symbole na jednym rysunku',
        },
        ...tabs('/wiedza?dzial=', 'drzewo'),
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
