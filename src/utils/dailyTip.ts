import { CARDS_BY_SLUG } from '../data';
import { HOUSE_LORE } from '../data/astrology/houseLore';
import { MOON_PHASES } from '../data/astrology/moon';
import { ASPECT_DAY, BOOKS, MOON_IN_HOUSES, NUMBER_DAYS, PASSAGES } from '../data/daily';
import { JOURNEY } from '../data/journey';
import { TAROK_VIEWS } from '../data/tarok';
import type { TarotCard } from '../types/tarot';
import { calculateHoroscope } from './birthHoroscope';
import { parseBirthDate } from './birthDate';
import type { BirthMemory } from './birthMemory';
import { pickOne } from './deviceMemory';
import { getArcanumByNumber, getRhythm } from './numerology';
import { getDayAspects, getPassage } from './personalSky';
import { pointInfo } from './pointInfo';
import { getPhaseIndex } from './sky';
import { capitalize } from './text';

export interface DailyTip {
  id: string;
  label: string;
  title: string;
  text: string;
  source: string;
  link: { to: string };
  /** Ilustracja obok tekstu. */
  card: TarotCard;
}

const HOROSCOPE_LINK = { to: '/horoskopy?rodzaj=dzien' };

/** Uwagi o samej książce lub innych taliach nic nie mówią bez jej lektury. */
const BOOK_ONLY = /system|Autor|Rider|Rozumienie/;
/** Karty o lęku i niedostatku nie nadają się na pierwsze zdanie dnia. */
const HARSH = ['piatka-kielichow', 'piatka-denarow', 'osemka-kielichow'];

/** Wszystkie podpowiedzi na dany dzień; treść pochodzi wyłącznie z opracowań książek. */
function collectTips(birth: BirthMemory, today: Date): DailyTip[] {
  const date = parseBirthDate(birth);
  if (!date) return [];
  // Południe daje jeden wynik przez cały dzień.
  const noon = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 12);
  const tips: DailyTip[] = [];

  const horoscope = calculateHoroscope(birth).result?.horoscope;
  if (horoscope?.cusps) {
    const moon = MOON_IN_HOUSES[getPassage('ksiezyc', noon, horoscope.cusps).house - 1];
    tips.push({
      id: 'ksiezyc',
      label: 'Horoskop na dziś',
      ...moon,
      card: CARDS_BY_SLUG['18-ksiezyc'],
      source: BOOKS.houses,
      link: HOROSCOPE_LINK,
    });
    const sun = HOUSE_LORE[getPassage('slonce', noon, horoscope.cusps).house - 1];
    tips.push({
      id: 'slonce',
      label: 'Horoskop na ten miesiąc',
      title: sun.theme,
      card: CARDS_BY_SLUG['19-slonce'],
      text: `Słońce ${PASSAGES.slonce.toLowerCase()} ${sun.arena}.`,
      source: BOOKS.houses,
      link: { to: '/horoskopy?rodzaj=okresy' },
    });
  }
  const aspect = horoscope && getDayAspects(noon, horoscope)[0];
  if (aspect) {
    const [a, b] = [pointInfo(aspect.a), pointInfo(aspect.b)];
    tips.push({
      id: 'aspekt',
      label: 'Horoskop na dziś',
      title: capitalize(b.domain),
      card: CARDS_BY_SLUG['17-gwiazda'],
      text: `${a.domain === b.domain ? '' : `W grze są też: ${a.domain}. `}${ASPECT_DAY[aspect.type]}`,
      source: BOOKS.houses,
      link: HOROSCOPE_LINK,
    });
  }

  const phase = MOON_PHASES[getPhaseIndex(noon)];
  tips.push({
    id: 'faza',
    label: 'Księżyc na dziś',
    title: phase.name,
    card: CARDS_BY_SLUG['18-ksiezyc'],
    text: phase.reading,
    source: BOOKS.houses,
    link: { to: '/astrologia?dzial=ksiezyc' },
  });

  const { day } = getRhythm(date, noon);
  tips.push({
    id: 'liczba',
    label: `Twoja liczba dnia: ${day}`,
    title: capitalize(NUMBER_DAYS[day].keywords),
    card: getArcanumByNumber(day),
    text: NUMBER_DAYS[day].text,
    source: BOOKS.intuitive,
    link: { to: '/horoskopy?rodzaj=liczby&widok=rytm' },
  });

  for (const [slug, text] of Object.entries(TAROK_VIEWS)) {
    const card = CARDS_BY_SLUG[slug];
    if (card.arcana === 'major' || BOOK_ONLY.test(text) || HARSH.includes(slug)) continue;
    tips.push({
      id: `karta-${slug}`,
      label: 'Karta na dziś',
      title: card.name,
      text,
      source: BOOKS.tarok,
      link: { to: `/karta/${slug}` },
      card,
    });
  }
  for (const { slug, message } of JOURNEY) {
    const card = CARDS_BY_SLUG[slug];
    tips.push({
      id: `wrozba-${slug}`,
      label: 'Wróżba na dziś',
      title: card.name,
      text: message,
      source: BOOKS.misterium,
      link: { to: `/karta/${slug}` },
      card,
    });
  }
  return tips;
}

const KEY = 'arkana_daily';
const kindOf = (tip: DailyTip) => tip.id.split('-')[0];

/** Najpierw rodzaj, potem treść; inaczej setka kart zasłoniłaby horoskop i liczbę dnia. */
function drawTip(tips: DailyTip[], previous?: DailyTip): DailyTip {
  const kinds = [...new Set(tips.map(kindOf))].filter((kind) => !previous || kind !== kindOf(previous));
  const kind = pickOne(kinds);
  return pickOne(tips.filter((tip) => kindOf(tip) === kind));
}

/** Podpowiedź wylosowana raz na dzień; `previous` prosi o inną. */
export function getDailyTip(birth: BirthMemory, today: Date, previous?: DailyTip): DailyTip | null {
  const tips = collectTips(birth, today);
  if (tips.length === 0) return null;
  const day = today.toDateString();
  if (!previous) {
    try {
      const kept = JSON.parse(localStorage.getItem(KEY) ?? 'null') as { day: string; id: string } | null;
      const tip = kept?.day === day && tips.find(({ id }) => id === kept.id);
      if (tip) return tip;
    } catch {
      // Uszkodzony zapis oznacza nowe losowanie.
    }
  }
  const tip = drawTip(tips, previous);
  try {
    localStorage.setItem(KEY, JSON.stringify({ day, id: tip.id }));
  } catch {
    // Bez pamięci przeglądarki każde wejście losuje od nowa.
  }
  return tip;
}
