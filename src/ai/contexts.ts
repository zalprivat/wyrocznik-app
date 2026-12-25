import { CARDS_BY_SLUG } from '../data';
import { ASPECT_INFO } from '../data/astrology/articles';
import { PLANET_NAMES, ROMAN, SIGN_NAMES } from '../data/astrology/basics';
import { HOUSE_LORE } from '../data/astrology/houseLore';
import { getPlanetEntry } from '../data/astrology/planets';
import { getJourneyStation } from '../data/journey';
import { getNumberEntry } from '../data/numerology';
import { SPREAD_GUIDES } from '../data/spreadGuides';
import { getSpreadById, TAROT_SPREADS } from '../data/spreads';
import type { TarotSpread } from '../types/spreads';
import type { TarotCard } from '../types/tarot';
import {
  formatPosition,
  getDecan,
  getPositions,
  getTransits,
  signOf,
  type AstroPoint,
  type Horoscope,
} from '../utils/astrology';
import { getAccents } from '../utils/chartReading';
import type { BirthNumbers } from '../utils/numerology';
import type { SavedReading, TableState } from '../utils/readings';
import { cardsOf, getReadingStats } from '../utils/readingStats';
import type { SpreadAnalysisResult } from '../utils/spreadAnalysis';
import {
  getAreaReading,
  getSharedAstrology,
  getSharedSymbols,
  getTempo,
  READING_AREAS,
  summarizeGroups,
} from '../utils/spreadInsights';

/** Od tylu kart opisy pojedynczych kart są krótsze, bo liczy się całość. */
const LARGE_SPREAD = 12;

const position = (isReversed: boolean) => (isReversed ? 'odwrócona' : 'prosta');
const lines = (...parts: Array<string | false | null | undefined>) =>
  parts.filter(Boolean).join('\n');
const section = (title: string, items: string[]) =>
  items.length > 0 && `\n# ${title}\n${items.join('\n')}`;

export function spreadContext(
  spread: TarotSpread,
  analysis: SpreadAnalysisResult,
  table: TableState
): string {
  const readings = analysis.slotAnalyses;
  const cards = readings.map((item) => item.card);
  const isLarge = readings.length > LARGE_SPREAD;
  const variant = spread.variants?.find(({ id }) => id === table.variant) ?? spread.variants?.[0];
  const person = CARDS_BY_SLUG[table.significator];

  const places = readings.map((item) => {
    const { card, slot, isReversed } = item;
    const extra = table.placed[slot.position]?.clarifier;
    const clarifier = extra && CARDS_BY_SLUG[extra.slug];
    const area = getAreaReading(card, isReversed, table.area);
    return lines(
      `\nMiejsce ${slot.position}: ${slot.label}. ${slot.meaning}`,
      `Karta: ${card.name}, pozycja ${position(isReversed)}, ${card.suitLabel}`,
      `Słowa kluczowe: ${item.activeKeywords.join(', ')}`,
      `${item.focusLabel}: ${item.focusReading}`,
      area && area !== item.focusReading && `W obszarze pytania: ${area}`,
      !isLarge && `Ogólnie: ${item.generalSummary}`,
      !isLarge && `${item.nuanceLabel}: ${item.nuanceText}`,
      !isLarge &&
        `Symbole na karcie: ${item.keySymbols.map((s) => `${s.name} (${s.meaning})`).join('; ')}`,
      clarifier &&
        extra &&
        `Karta wyjaśniająca: ${clarifier.name}, pozycja ${position(extra.isReversed)}. ${
          clarifier.generalMeaning[extra.isReversed ? 'reversed' : 'upright'].summary
        }`
    );
  });

  const tempo = getTempo(cards);
  return lines(
    `# Rozkład: ${spread.name}${variant ? `, wariant „${variant.name}”` : ''}`,
    spread.purpose,
    spread.description,
    `Pytanie osoby: ${table.intention.trim() || 'nie podano; czytaj rozkład ogólnie'}`,
    `Obszar: ${READING_AREAS.find(({ id }) => id === table.area)!.label}`,
    person && `Karta osoby, poza miejscami rozkładu: ${person.name}`,
    !analysis.isComplete &&
      `Odkryto ${analysis.filledCount} z ${analysis.totalCount} miejsc. Pozostałe są puste lub zakryte; nie zgaduj, co w nich leży.`,
    '\n# Karty w miejscach',
    ...places,
    section('Całość', [
      `Wielkie Arkana: ${analysis.majorCount}, Małe Arkana: ${analysis.minorCount}, karty proste: ${analysis.uprightCount}, odwrócone: ${analysis.reversedCount}`,
      `Żywioły: ${analysis.elementTallies.map((t) => `${t.element} ${t.count}`).join(', ')}`,
      `Tempo: czynne ${tempo.active}, przyjmujące ${tempo.receptive}, równe ${tempo.balanced}`,
      ...(analysis.spreadSum
        ? [`Suma numerów kart prowadzi do karty ${analysis.spreadSum.card.name} (nie leży na stole przez samą sumę)`]
        : []),
    ]),
    section(
      'Pary, które łączy ten rozkład',
      analysis.pairAnalyses.map(
        (pair) =>
          `- ${pair.rule.title}: ${pair.cardA.name} (miejsce ${pair.rule.a}) i ${pair.cardB.name} (miejsce ${pair.rule.b}). ${pair.dignityTitle}: ${pair.dignityExplanation} ${pair.rule.meaning}`
      )
    ),
    section(
      'Części rozkładu',
      summarizeGroups(SPREAD_GUIDES[spread.id].groups ?? [], readings).map(
        ({ group, items, notes }) =>
          `- ${group.title} (${items.map((item) => item.card.name).join(', ')}): ${[group.text, ...notes].join(' ')}`
      )
    ),
    section('Liczby', [
      ...analysis.numerologyRepeats.map(
        (rep) => `- ${rep.label} (${rep.cards.join(', ')}): ${rep.meaning}`
      ),
      ...analysis.numberRuns.map((run) => `- Ciąg kolejnych liczb: ${run.join(', ')}`),
    ]),
    section(
      'Wspólne symbole',
      getSharedSymbols(cards)
        .slice(0, 8)
        .map(({ symbol, cards: on }) => `- ${symbol.name} (${on.map((c) => c.name).join(', ')}): ${symbol.lead}`)
    ),
    section(
      'Wspólne planety i znaki',
      getSharedAstrology(cards)
        .slice(0, 8)
        .map(({ symbol, cards: on }) => `- ${symbol.name}: ${on.map((c) => c.name).join(', ')}`)
    )
  );
}

const DAY = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
/** Starsze odczyty nie wnoszą już wiele, a wydłużają zapytanie. */
export const MAX_READINGS = 30;

export function historyContext(readings: SavedReading[]): string {
  const recent = readings.slice(0, MAX_READINGS);
  const { returning, shares, cardCount } = getReadingStats(recent);
  return lines(
    '# Zapisane odczyty tej osoby, od najnowszego',
    ...recent.map((reading) => {
      const spread = getSpreadById(reading.spreadId);
      const cards = Object.values(reading.placed).flatMap((entry) =>
        entry && !entry.hidden
          ? [`${CARDS_BY_SLUG[entry.slug].name}${entry.isReversed ? ' (odwrócona)' : ''}`]
          : []
      );
      return `- ${DAY.format(new Date(reading.savedAt))}, ${spread?.name ?? 'rozkład'}. Pytanie: ${
        reading.intention.trim() || 'nie zapisano'
      }. Karty: ${cards.join(', ') || 'brak'}`;
    }),
    section(
      'Karty, które wracają',
      returning.map(
        ({ card, count }) =>
          `- ${card.name}, liczba odczytów: ${count}. ${card.keywords.coreEssence}`
      )
    ),
    section(
      `Udziały wśród ${cardCount} kart, obok udziału w całej talii`,
      shares.map(({ label, share, inDeck }) => `- ${label}: ${share}% (talia ${inDeck}%)`)
    ),
    `\nOdczytów jest ${recent.length}, a kart w nich ${new Set(recent.flatMap(cardsOf)).size} różnych. Małe odchylenia od udziału w talii to zwykły przypadek.`
  );
}

export const CATALOG_CONTEXT = lines(
  '# Rozkłady dostępne w aplikacji',
  ...TAROT_SPREADS.map(
    (spread) =>
      `- ${spread.name} (kart: ${spread.slots.length}, ${spread.category}): ${spread.purpose} ${SPREAD_GUIDES[spread.id].when}`
  )
);

export function cardContext(card: TarotCard, isReversed: boolean): string {
  const { upright, reversed } = card.generalMeaning;
  const context = card.contextualInterpretations;
  const { astrology, elementDetail, kabbalah, numerology } = card.esotericCorrespondences;
  return lines(
    `# Karta: ${card.name} (${card.suitLabel})`,
    `Osoba ogląda teraz pozycję: ${position(isReversed)}`,
    card.keywords.coreEssence,
    `Scena: ${card.visualSymbolism.sceneOverview}`,
    `Symbole: ${card.visualSymbolism.elements.map((s) => `${s.name} (${s.meaning})`).join('; ')}`,
    `Prosta: ${upright.summary} ${upright.lifeSituation} Cień: ${upright.shadowOrWarning}`,
    `Odwrócona: ${reversed.summary} Droga do równowagi: ${reversed.pathToBalance}`,
    `Relacje: ${context.loveAndRelationships.inRelationship} ${context.loveAndRelationships.single}`,
    `Praca: ${context.workAndCareer.currentPath}`,
    `Finanse: ${context.finances.upright}`,
    `Rozwój: ${context.spiritualDevelopment.upright}`,
    `Osoba: ${context.personAndPlaces.personProfile}`,
    `Żywioł: ${elementDetail.name}. Astrologia: ${astrology.correspondence}. Numerologia: ${numerology.numberLabel}. Kabała: ${kabbalah.pathOrSephira}`
  );
}

const pointName = (id: AstroPoint['id']) =>
  id === 'ascendent'
    ? 'Ascendent'
    : id === 'medium-coeli'
      ? 'Medium Coeli'
      : PLANET_NAMES[id].name;

export function horoscopeContext(horoscope: Horoscope, uncertain: string[]): string {
  const { planets, angles, cusps, aspects, elements, modalities, northNode } = horoscope;
  const points: AstroPoint[] = [
    ...planets.map(({ id, longitude }) => ({ id, longitude })),
    ...(angles
      ? [
          { id: 'ascendent' as const, longitude: angles.ascendant },
          { id: 'medium-coeli' as const, longitude: angles.midheaven },
        ]
      : []),
  ];
  const count = (record: Record<string, number>) =>
    Object.entries(record)
      .map(([name, n]) => `${name} ${n}`)
      .join(', ');
  return lines(
    '# Horoskop urodzeniowy',
    !angles &&
      'Godzina urodzenia jest nieznana: nie ma ascendentu ani domów, a położenia podano dla południa.',
    uncertain.length > 0 &&
      `Tego dnia zmieniają znak i są niepewne: ${uncertain.map((id) => pointName(id as AstroPoint['id'])).join(', ')}`,
    ...planets.map(
      (planet) =>
        `- ${PLANET_NAMES[planet.id].name} (${getPlanetEntry(planet.id)!.domain}): ${formatPosition(planet.longitude)}${
          planet.house ? `, dom ${ROMAN[planet.house - 1]} (${HOUSE_LORE[planet.house - 1].theme})` : ''
        }${planet.retrograde ? ', ruch wsteczny' : ''}`
    ),
    angles &&
      `- Ascendent: ${formatPosition(angles.ascendant)}\n- Medium Coeli: ${formatPosition(angles.midheaven)}`,
    `- Węzeł północny: ${formatPosition(northNode)}`,
    cusps && `Domy zaczynają się w znakach: ${cusps.map((c, i) => `${ROMAN[i]} ${SIGN_NAMES[signOf(c)].name}`).join(', ')}`,
    `Żywioły: ${count(elements)}. Jakości: ${count(modalities)}`,
    `Karta dekady Słońca: ${getDecan(planets[0].longitude).card.name}`,
    section(
      'Akcenty',
      getAccents(horoscope).map(({ term, text }) => `- ${term}: ${text}`)
    ),
    section(
      'Aspekty, od najdokładniejszego',
      aspects
        .slice(0, 18)
        .map((a) => `- ${pointName(a.a)}, ${ASPECT_INFO[a.type].name.toLowerCase()}, ${pointName(a.b)}, odchylenie ${a.orb.toFixed(1)}°`)
    ),
    section(
      `Tranzyty na dziś, ${DAY.format(new Date())}`,
      getTransits(getPositions(new Date(new Date().setHours(12, 0, 0, 0))), points)
        .slice(0, 8)
        .map((a) => `- ${pointName(a.a)} na niebie, ${ASPECT_INFO[a.type].name.toLowerCase()}, ${pointName(a.b)} w horoskopie`)
    )
  );
}

export function numbersContext(
  numbers: BirthNumbers,
  year: number,
  yearNumbers: { card: TarotCard; root: number }
): string {
  const cards: Array<[string, TarotCard]> = [
    ['Karta osobowości', numbers.personality],
    ...(numbers.bridge ? [['Karta przejścia', numbers.bridge] as [string, TarotCard]] : []),
    ['Karta duszy', numbers.soul],
    [`Karta roku ${year}`, yearNumbers.card],
  ];
  const root = getNumberEntry(numbers.root)!;
  return lines(
    '# Liczby i karty urodzenia',
    `Droga życia: ${numbers.root}. ${root.theme}. ${root.life}`,
    ...cards.map(([label, card]) => {
      const station = getJourneyStation(card.slug)!;
      return `${label}: ${card.name}. ${card.keywords.coreEssence} Lekcja: ${station.lesson}`;
    }),
    `Rok osobisty w ${year}: ${yearNumbers.root}. ${getNumberEntry(yearNumbers.root)!.year}`
  );
}
