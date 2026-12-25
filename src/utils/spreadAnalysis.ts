import { getNumberEntry, NUMBER_GENITIVE } from '../data/numerology';
import { numberedCardName } from './cardLabels';
import { getArcanumByNumber, reduceToArcanum } from './numerology';
import type { TarotCard } from '../types/tarot';
import type {
  PlacedCardsMap,
  SpreadPairRule,
  SpreadSlot,
  TarotSpread,
} from '../types/spreads';
import { CARDS_BY_SLUG } from '../data';

export interface FilledSlotAnalysis {
  slot: SpreadSlot;
  card: TarotCard;
  isReversed: boolean;
  /** Tailored primary reading matching the slot's focus & card orientation */
  focusLabel: string;
  focusReading: string;
  /** General upright/reversed summary */
  generalSummary: string;
  /** Shadow/warning or path to balance */
  nuanceLabel: string;
  nuanceText: string;
  /** Practical guidance tailored to orientation */
  adviceText: string;
  /** Active keywords matching orientation */
  activeKeywords: string[];
  /** Key RWS symbols (top 3) */
  keySymbols: Array<{ name: string; meaning: string }>;
  /** Key archetype & myth */
  archetypeHeadline: string;
  archetypeNote: string;
  mythNote: string;
}

export interface PairAnalysis {
  rule: SpreadPairRule;
  cardA: TarotCard;
  revA: boolean;
  cardB: TarotCard;
  revB: boolean;
  dignityTitle: string;
  dignityTone: 'harmony' | 'tension' | 'amplified' | 'balanced';
  dignityExplanation: string;
  synthesis: string;
}

export interface NumerologyRepeat {
  id: string;
  label: string;
  cards: string[];
  meaning: string;
}

export interface SpreadSum {
  steps: number[];
  card: TarotCard;
}

export interface ElementTally {
  element: 'Ogień' | 'Woda' | 'Powietrze' | 'Ziemia';
  glyphKey: 'fire' | 'water' | 'air' | 'earth';
  suitLabel: string;
  count: number;
  note: string;
}

export interface SpreadAnalysisResult {
  filledCount: number;
  totalCount: number;
  isComplete: boolean;
  majorCount: number;
  minorCount: number;
  uprightCount: number;
  reversedCount: number;
  courtCards: Array<{ card: TarotCard; isReversed: boolean; position: number; slotLabel: string }>;
  arcanaNarrative: string;
  orientationNarrative: string;
  elementTallies: ElementTally[];
  dominantElements: string[];
  missingElements: string[];
  elementNarrative: string;
  suitCounts: Array<{ label: string; count: number }>;
  numerologyRepeats: NumerologyRepeat[];
  /** Ciąg co najmniej trzech kolejnych liczb od 1 do 10, np. [3, 4, 5]. */
  numberRuns: number[][];
  /** Suma numerów wszystkich kart sprowadzona do Wielkiego Arkanu. */
  spreadSum: SpreadSum | null;
  pairAnalyses: PairAnalysis[];
  slotAnalyses: FilledSlotAnalysis[];
  synthesisQuestions: string[];
  affirmations: Array<{ cardName: string; text: string }>;
  closingMessage: string;
}

export const NUMEROLOGY_REPEAT_MEANINGS: Record<number, { label: string; meaning: string }> = {
  0: { label: 'Zero', meaning: 'Potężny impuls zaufania, czystego początku i gotowości na skok w nieznane.' },
  1: { label: 'Asy / Jedynki', meaning: 'Nowe początki, ziarna przełomu i nagłe otwarcia możliwości w kilku sferach naraz.' },
  2: { label: 'Dwójki', meaning: 'Czas decyzji, dialogu, równoważenia biegunów oraz relacji wymagających wyboru.' },
  3: { label: 'Trójki', meaning: 'Kreatywny wzrost, współpraca, rozkwit pierwszych owoców i potrzeba wyrażenia siebie.' },
  4: { label: 'Czwórki', meaning: 'Budowanie fundamentów, stabilizacja, odpoczynek albo konieczność wyjścia ze skostniałej struktury.' },
  5: { label: 'Piątki', meaning: 'Punkt przesilenia, tarcie, zmiana i próba charakteru — zaproszenie do elastyczności.' },
  6: { label: 'Szóstki', meaning: 'Poszukiwanie harmonii, uzdrowienia, wymiany i pojednania między sercem a rozumem.' },
  7: { label: 'Siódemki', meaning: 'Głęboka refleksja, sprawdzian wiary i intuicji, poszukiwanie ukrytej prawdy poza pozorem.' },
  8: { label: 'Ósemki', meaning: 'Przyspieszenie, sprawczość, dyscyplina albo moment wyzwolenia z psychicznego nawyku.' },
  9: { label: 'Dziewiątki', meaning: 'Dojrzewanie przed finałem, zbiory doświadczeń, samowystarczalność i wewnętrzne podsumowanie.' },
  10: { label: 'Dziesiątki', meaning: 'Kulminacja i domykanie ważnego rozdziału — uwolnienie miejsca na zupełnie nowy cykl.' },
  11: { label: 'Paziowie (11)', meaning: 'Ciekawość ucznia, świeże wieści, pierwsze kroki i otwarcie na naukę.' },
  12: { label: 'Rycerze (12)', meaning: 'Ruch, zmiany, pośpiech lub potrzeba ukierunkowania gwałtownej energii ku celowi.' },
  13: { label: 'Królowe (13)', meaning: 'Dojrzała energia wewnętrzna, intuicja, troska oraz magnetyczna głębia.' },
  14: { label: 'Królowie (14)', meaning: 'Mistrzostwo, odpowiedzialność, decyzyjność i kształtowanie rzeczywistości.' },
};

/** Powtórzenia, rodziny, ciągi i suma liczb wśród wyłożonych kart. */
function analyseNumbers(cards: TarotCard[]) {
  const byRank = groupCards(cards, (card) =>
    card.cardGroup === 'court' || card.number <= 10 ? card.number : null
  );
  // Śmierć ma numer 13, ale nie jest Królową, dlatego Wielkie Arkana powyżej 10 pomijamy.
  const byRoot = groupCards(cards, (card) => card.numerologyBase);

  const repeats = [...byRank].filter(([, group]) => group.length >= 2);
  const families = [...byRoot].filter(
    ([, group]) => new Set(group.map((card) => card.number)).size >= 2
  );
  const numerologyRepeats: NumerologyRepeat[] = [
    ...repeats.map(([number, group]) => ({
      id: `liczba-${number}`,
      label: NUMEROLOGY_REPEAT_MEANINGS[number].label,
      cards: group.map(numberedCardName),
      meaning: NUMEROLOGY_REPEAT_MEANINGS[number].meaning,
    })),
    ...families.map(([root, group]) => ({
      id: `rodzina-${root}`,
      label: `Rodzina ${NUMBER_GENITIVE[root]}`,
      cards: group.map(numberedCardName),
      meaning: `Numery tych kart po redukcji dają ${root}, więc różne sceny opowiadają o jednym zadaniu. ${getNumberEntry(root)!.family}`,
    })),
  ].sort((a, b) => b.cards.length - a.cards.length);

  const numbers = [
    ...new Set(
      cards
        .filter((card) => card.cardGroup !== 'court' && card.number >= 1 && card.number <= 10)
        .map((card) => card.number)
    ),
  ].sort((a, b) => a - b);
  const numberRuns: number[][] = [];
  let run: number[] = [];
  for (const n of numbers) {
    if (run.length > 0 && n === run[run.length - 1] + 1) run.push(n);
    else run = [n];
    if (run.length === 3) numberRuns.push(run);
  }

  let spreadSum: SpreadSum | null = null;
  if (cards.length >= 2) {
    const steps = reduceToArcanum(cards.reduce((sum, card) => sum + card.number, 0));
    spreadSum = { steps, card: getArcanumByNumber(steps[steps.length - 1]) };
  }
  return { numerologyRepeats, numberRuns, spreadSum };
}

function groupCards(cards: TarotCard[], key: (card: TarotCard) => number | null) {
  const groups = new Map<number, TarotCard[]>();
  for (const card of cards) {
    const k = key(card);
    if (k === null) continue;
    groups.set(k, [...(groups.get(k) ?? []), card]);
  }
  return groups;
}

export function resolvePrimaryElement(card: TarotCard): 'Ogień' | 'Woda' | 'Powietrze' | 'Ziemia' | null {
  const raw = card.esotericCorrespondences.primaryElement;
  if (raw === 'Ogień' || raw === 'Woda' || raw === 'Powietrze' || raw === 'Ziemia') {
    return raw;
  }
  const detail = card.esotericCorrespondences.elementDetail.name.toLowerCase();
  if (detail.includes('ogień') || detail.includes('ognia')) return 'Ogień';
  if (detail.includes('woda') || detail.includes('wody')) return 'Woda';
  if (detail.includes('powietrz')) return 'Powietrze';
  if (detail.includes('ziemi')) return 'Ziemia';
  return null;
}

export function evaluateElementalDignity(
  cardA: TarotCard,
  cardB: TarotCard
): { title: string; tone: PairAnalysis['dignityTone']; explanation: string } {
  const elA = resolvePrimaryElement(cardA);
  const elB = resolvePrimaryElement(cardB);

  if (!elA || !elB) {
    return {
      title: 'Arkanum Ducha (Przekroczenie żywiołów)',
      tone: 'amplified',
      explanation:
        'Przynajmniej jedna z kart niesie ponadżywiołową energię Ducha, dzięki czemu działa jak nadrzędny klucz barwiący i pogłębiający znaczenie partnerującej karty.',
    };
  }
  if (elA === elB) {
    return {
      title: `Wzmocnienie żywiołu (${elA} + ${elB})`,
      tone: 'amplified',
      explanation: `Obie karty płyną z tego samego żywiołu (${elA}), więc ich cechy silnie się potęgują — zyskujesz wyrazisty kierunek, ale uważaj na nadmiar tej jednej jakości.`,
    };
  }
  const pair = [elA, elB].sort().join('+');
  if (pair === 'Ogień+Powietrze') {
    return {
      title: 'Twórcze podsycanie (Ogień + Powietrze)',
      tone: 'harmony',
      explanation:
        'Powietrze roznieca Ogień — pomysły i rozmowy błyskawicznie przekładają się na odważne działanie, dynamikę i przełom.',
    };
  }
  if (pair === 'Woda+Ziemia') {
    return {
      title: 'Żyzna harmonia (Woda + Ziemia)',
      tone: 'harmony',
      explanation:
        'Woda użyźnia Ziemię — emocje, intuicja i troska znajdują trwałą, bezpieczną formę w codziennym świecie i relacjach.',
    };
  }
  if (pair === 'Ogień+Woda') {
    return {
      title: 'Alchemiczne napięcie (Ogień + Woda)',
      tone: 'tension',
      explanation:
        'Ogień i Woda ścierają się niczym impuls i wrażliwość. To spotkanie rodzi parę przemiany — wymaga uważności, by pasja nie raniła uczuć ani ostrożność nie gasiła odwagi.',
    };
  }
  if (pair === 'Powietrze+Ziemia') {
    return {
      title: 'Tarcie idea ↔ materia (Powietrze + Ziemia)',
      tone: 'tension',
      explanation:
        'Umysł chce biec naprzód, podczas gdy materia wymaga cierpliwości i konkretu. Równowagę daje przekładanie analiz na małe, namacalne kroki.',
    };
  }
  return {
    title: `Komplementarne równoważenie (${elA} + ${elB})`,
    tone: 'balanced',
    explanation:
      'Dwa neutralne wobec siebie żywioły uczą elastyczności: nie znoszą się wzajemnie, lecz uzupełniają różnymi perspektywami.',
  };
}

function extractSlotFocus(
  card: TarotCard,
  slot: SpreadSlot,
  isReversed: boolean
): { label: string; text: string } {
  const ctx = card.contextualInterpretations;
  const gen = card.generalMeaning;
  switch (slot.focus) {
    case 'love':
      return {
        label: 'Wymiar relacji i uczuć',
        text: isReversed
          ? ctx.loveAndRelationships.reversed
          : `${ctx.loveAndRelationships.inRelationship} ${ctx.loveAndRelationships.feelingsAndIntentions}`,
      };
    case 'work':
      return {
        label: 'Wymiar pracy, twórczości i drogi',
        text: isReversed ? ctx.workAndCareer.reversed : ctx.workAndCareer.currentPath,
      };
    case 'finances':
      return {
        label: 'Wymiar materii i zasobów',
        text: isReversed ? ctx.finances.reversed : ctx.finances.upright,
      };
    case 'spiritual':
      return {
        label: 'Wymiar duchowy i wewnętrzny',
        text: isReversed ? ctx.spiritualDevelopment.reversed : ctx.spiritualDevelopment.upright,
      };
    case 'health':
      return {
        label: 'Wymiar energii i dobrostanu',
        text: ctx.healthAndVitality.vitalityAndSomatics,
      };
    case 'person':
      return {
        label: 'Obraz osoby, postawy lub otoczenia',
        text: `${ctx.personAndPlaces.personProfile} ${ctx.personAndPlaces.placesAndSituations}`,
      };
    case 'advice':
      return {
        label: 'Wskazówka i kierunek działania',
        text: isReversed
          ? gen.adviceAndCardOfTheDay.reversedAdvice
          : gen.adviceAndCardOfTheDay.uprightAdvice,
      };
    case 'warning':
      return {
        label: 'Cień, opór lub ostrzeżenie',
        text: isReversed ? gen.reversed.blockagesAndDelays : gen.upright.shadowOrWarning,
      };
    case 'past':
      return {
        label: 'Echo przeszłości i fundament',
        text: isReversed ? gen.reversed.internalVsExternal : gen.upright.lifeSituation,
      };
    case 'present':
      return {
        label: 'Teraźniejszość i puls chwili',
        text: isReversed ? gen.reversed.summary : gen.upright.attitudesAndEnergy,
      };
    case 'future':
      return {
        label: 'Tendencja i owoc przyszłości',
        text: isReversed ? gen.reversed.pathToBalance : gen.upright.lifeSituation,
      };
    default:
      return {
        label: 'Przesłanie dla tego miejsca',
        text: isReversed ? gen.reversed.summary : gen.upright.summary,
      };
  }
}

export function analyzeSpread(
  spread: TarotSpread,
  placed: PlacedCardsMap
): SpreadAnalysisResult {
  const orderedSlots = [...spread.slots].sort((a, b) => a.position - b.position);
  const slotAnalyses: FilledSlotAnalysis[] = [];
  const placedCards: Array<{ slot: SpreadSlot; card: TarotCard; isReversed: boolean }> = [];

  for (const slot of orderedSlots) {
    const entry = placed[slot.position];
    if (!entry || entry.hidden) continue;
    const card = CARDS_BY_SLUG[entry.slug];
    if (!card) continue;

    placedCards.push({ slot, card, isReversed: entry.isReversed });
    const focus = extractSlotFocus(card, slot, entry.isReversed);
    const arch = card.archetypesAndMythology.jungianArchetypes[0];
    const myth = card.archetypesAndMythology.mythologicalParallels[0];

    slotAnalyses.push({
      slot,
      card,
      isReversed: entry.isReversed,
      focusLabel: focus.label,
      focusReading: focus.text,
      generalSummary: entry.isReversed
        ? card.generalMeaning.reversed.summary
        : card.generalMeaning.upright.summary,
      nuanceLabel: entry.isReversed ? 'Droga do równowagi' : 'Cień i przestroga',
      nuanceText: entry.isReversed
        ? card.generalMeaning.reversed.pathToBalance
        : card.generalMeaning.upright.shadowOrWarning,
      adviceText: entry.isReversed
        ? card.generalMeaning.adviceAndCardOfTheDay.reversedAdvice
        : card.generalMeaning.adviceAndCardOfTheDay.uprightAdvice,
      activeKeywords: entry.isReversed ? card.keywords.reversed : card.keywords.upright,
      keySymbols: card.visualSymbolism.elements
        .slice(0, 3)
        .map((e) => ({ name: e.name, meaning: e.meaning })),
      archetypeHeadline: arch ? arch.name : 'Archetyp drogi',
      archetypeNote: arch ? arch.description : card.archetypesAndMythology.culturalAndPsychologicalContext,
      mythNote: myth ? `${myth.figureOrMyth} (${myth.tradition}): ${myth.connection}` : '',
    });
  }

  const filledCount = placedCards.length;
  const totalCount = spread.slots.length;
  const isComplete = filledCount === totalCount;

  const majorCount = placedCards.filter((p) => p.card.arcana === 'major').length;
  const minorCount = filledCount - majorCount;
  const uprightCount = placedCards.filter((p) => !p.isReversed).length;
  const reversedCount = filledCount - uprightCount;

  const courtCards = placedCards
    .filter((p) => p.card.cardGroup === 'court')
    .map((p) => ({
      card: p.card,
      isReversed: p.isReversed,
      position: p.slot.position,
      slotLabel: p.slot.label,
    }));

  // Arcana narrative
  let arcanaNarrative = '';
  if (filledCount === 0) {
    arcanaNarrative = '';
  } else if (majorCount === filledCount && filledCount >= 2) {
    arcanaNarrative =
      'Wszystkie wybrane karty należą do Wielkich Arkanów — to moment o wyjątkowym ciężarze życiowym, przełomu karmicznego i ważnych lekcji duszy, których nie da się rozwiązać wyłącznie powierzchownym działaniem.';
  } else if (majorCount > minorCount) {
    arcanaNarrative =
      'Przeważają Wielkie Arkana — sytuacja dotyka głębszych procesów rozwojowych i ważnych życiowych zwrotów. Warto patrzeć szerzej niż tylko na doraźne detale.';
  } else if (majorCount === 0 && filledCount >= 2) {
    arcanaNarrative =
      'W rozkładzie pojawiają się wyłącznie Małe Arkana — klucz do sprawy leży w codziennych decyzjach, nawykach, komunikacji i Twojej bezpośredniej sprawczości.';
  } else if (majorCount === minorCount && filledCount >= 2) {
    arcanaNarrative =
      'Równowaga między Wielkimi a Małymi Arkanami łączy głęboką lekcję duchową z konkretnymi wyzwaniami dnia codziennego.';
  } else {
    arcanaNarrative =
      'Przeważają Małe Arkana wsparte pojedynczymi Wielkimi Arkanami — główny ciężar sytuacji rozgrywa się w codzienności, ale jedna kluczowa sfera niesie głębsze przesłanie losu.';
  }

  // Orientation narrative
  let orientationNarrative = '';
  if (reversedCount === 0) {
    orientationNarrative =
      'Wszystkie karty stoją w pozycji prostej — energia płynie otwarcie, czytelnie i bezpośrednio.';
  } else if (reversedCount === filledCount && filledCount >= 2) {
    orientationNarrative =
      'Wszystkie karty są odwrócone — proces toczy się głęboko wewnątrz, wymaga cierpliwości, przewartościowania przekonań lub domknięcia starych blokad.';
  } else if (reversedCount > uprightCount) {
    orientationNarrative =
      'Większość kart jest odwrócona — sytuacja prosi o zwolnienie tempa, wgląd do środka i uważne rozpoznanie oporów, zanim ruszysz dalej.';
  } else {
    orientationNarrative =
      'Mieszanka pozycji prostych i odwróconych wskazuje, gdzie energia już płynie swobodnie, a gdzie wymaga korekty lub introspekcji.';
  }

  // Element tallies
  const elCounts: Record<'Ogień' | 'Woda' | 'Powietrze' | 'Ziemia', number> = {
    Ogień: 0,
    Woda: 0,
    Powietrze: 0,
    Ziemia: 0,
  };
  for (const p of placedCards) {
    const el = resolvePrimaryElement(p.card);
    if (el) elCounts[el] += 1;
  }
  const elementTallies: ElementTally[] = [
    {
      element: 'Ogień',
      glyphKey: 'fire',
      suitLabel: 'Dwór Buław',
      count: elCounts.Ogień,
      note: 'pasja, inicjatywa, wola i twórczy impuls',
    },
    {
      element: 'Woda',
      glyphKey: 'water',
      suitLabel: 'Dwór Kielichów',
      count: elCounts.Woda,
      note: 'uczucia, intuicja, empatia i więzi',
    },
    {
      element: 'Powietrze',
      glyphKey: 'air',
      suitLabel: 'Dwór Mieczy',
      count: elCounts.Powietrze,
      note: 'umysł, komunikacja, jasność i decyzje',
    },
    {
      element: 'Ziemia',
      glyphKey: 'earth',
      suitLabel: 'Dwór Denarów',
      count: elCounts.Ziemia,
      note: 'materia, finanse, ciało i trwałość',
    },
  ];
  const maxEl = Math.max(...elementTallies.map((t) => t.count));
  const dominantElements =
    maxEl > 0 ? elementTallies.filter((t) => t.count === maxEl).map((t) => t.element) : [];
  const missingElements =
    filledCount >= 3
      ? elementTallies.filter((t) => t.count === 0).map((t) => t.element)
      : [];

  let elementNarrative = '';
  if (dominantElements.length === 1) {
    const dom = elementTallies.find((t) => t.element === dominantElements[0])!;
    elementNarrative = `Rozkład wyraźnie zabarwia żywioł ${dom.element} (${dom.note}).`;
  } else if (dominantElements.length > 1) {
    elementNarrative = `Najmocniej zaznaczają się żywioły: ${dominantElements.join(' i ')}.`;
  }
  if (missingElements.length > 0) {
    elementNarrative += ` Brakuje żywiołu: ${missingElements.join(', ')} — warto świadomie uzupełnić tę perspektywę.`;
  }

  // Suit counts using the exact short section labels
  const suitOrder: Array<{ suit: TarotCard['suit']; label: string }> = [
    { suit: 'major', label: 'Wielkie Arkana' },
    { suit: 'wands', label: 'Dwór Buław' },
    { suit: 'cups', label: 'Dwór Kielichów' },
    { suit: 'swords', label: 'Dwór Mieczy' },
    { suit: 'pentacles', label: 'Dwór Denarów' },
  ];
  const suitCounts = suitOrder
    .map((s) => ({
      label: s.label,
      count: placedCards.filter((p) => p.card.suit === s.suit).length,
    }))
    .filter((s) => s.count > 0);

  const { numerologyRepeats, numberRuns, spreadSum } = analyseNumbers(
    placedCards.map((p) => p.card)
  );

  // Cross-card pair analyses
  const pairAnalyses: PairAnalysis[] = [];
  for (const rule of spread.pairs) {
    const aEntry = placed[rule.a];
    const bEntry = placed[rule.b];
    if (!aEntry || !bEntry || aEntry.hidden || bEntry.hidden) continue;
    const cardA = CARDS_BY_SLUG[aEntry.slug];
    const cardB = CARDS_BY_SLUG[bEntry.slug];
    if (!cardA || !cardB) continue;

    const dignity = evaluateElementalDignity(cardA, cardB);
    const kwA = (aEntry.isReversed ? cardA.keywords.reversed : cardA.keywords.upright)[0] || cardA.name;
    const kwB = (bEntry.isReversed ? cardB.keywords.reversed : cardB.keywords.upright)[0] || cardB.name;

    pairAnalyses.push({
      rule,
      cardA,
      revA: aEntry.isReversed,
      cardB,
      revB: bEntry.isReversed,
      dignityTitle: dignity.title,
      dignityTone: dignity.tone,
      dignityExplanation: dignity.explanation,
      synthesis: `Dialog kart „${cardA.name}”${aEntry.isReversed ? ' (odwr.)' : ''} (${kwA.toLowerCase()}) oraz „${cardB.name}”${bEntry.isReversed ? ' (odwr.)' : ''} (${kwB.toLowerCase()}) łączy motyw: ${rule.meaning}`,
    });
  }

  // Synthesize reflection questions & affirmations
  const synthesisQuestions: string[] = [];
  for (const item of slotAnalyses) {
    const q = item.card.practicalGuidance.reflectionQuestions[0];
    if (q && !synthesisQuestions.includes(q)) synthesisQuestions.push(q);
    if (synthesisQuestions.length >= Math.min(6, Math.max(3, filledCount))) break;
  }

  const affirmations = slotAnalyses.slice(0, 4).map((item) => ({
    cardName: item.card.name,
    text: item.card.practicalGuidance.affirmation,
  }));

  // Closing holistic narrative
  const anchorSlot =
    slotAnalyses.find((s) => s.slot.focus === 'future' || s.slot.focus === 'advice') ||
    slotAnalyses[slotAnalyses.length - 1];
  const closingMessage = anchorSlot
    ? `Kluczem spinającym ten rozkład jest energia karty ${anchorSlot.card.name}${
        anchorSlot.isReversed ? ' (w pozycji odwróconej)' : ''
      } na pozycji „${anchorSlot.slot.label}”: ${anchorSlot.card.keywords.coreEssence}`
    : '';

  return {
    filledCount,
    totalCount,
    isComplete,
    majorCount,
    minorCount,
    uprightCount,
    reversedCount,
    courtCards,
    arcanaNarrative,
    orientationNarrative,
    elementTallies,
    dominantElements,
    missingElements,
    elementNarrative,
    suitCounts,
    numerologyRepeats,
    numberRuns,
    spreadSum,
    pairAnalyses,
    slotAnalyses,
    synthesisQuestions,
    affirmations,
    closingMessage,
  };
}
