import type { ElementType, TarotCard } from '../types/tarot';

export type SuitFilter = 'all' | 'major' | 'wands' | 'cups' | 'swords' | 'pentacles';
export type ElementFilter = 'all' | ElementType;
export type GroupFilter = 'all' | 'major' | 'ace' | 'pip' | 'court';
export type SortOption = 'deck' | 'alpha' | 'numerology';
export type OrientationFilter = 'both' | 'upright' | 'reversed';
export type SearchScope =
  | 'all'
  | 'names'
  | 'keywords'
  | 'symbols'
  | 'love'
  | 'work_finances'
  | 'spiritual'
  | 'esoteric_archetypes';

export interface SearchResult {
  card: TarotCard;
  score: number;
  matchTier: 'direct' | 'content';
  matchedSectionLabel?: string;
  excerpt?: string;
  matchedOrientation?: 'upright' | 'reversed' | 'neutral';
  highlightTerms: string[];
  isFuzzy?: boolean;
}

export interface SearchFilters {
  suit: SuitFilter;
  scope: SearchScope;
  orientation: OrientationFilter;
  element: ElementFilter;
  group: GroupFilter;
  astrology: string;
  numerology: string;
  sortBy: SortOption;
}

/**
 * Explicit Polish inflected forms for whole-word matching exclusively inside
 * esotericCorrespondences.astrology.correspondence (prevents "Lew" matching "lewej" or "Rak" matching "brak").
 */
export const ASTROLOGY_FORMS: Record<string, string[]> = {
  Baran: ['baran', 'barana', 'baranie'],
  Byk: ['byk', 'byka', 'byku'],
  Bliźnięta: ['bliznieta', 'blizniat', 'bliznietach'],
  Rak: ['rak', 'raka', 'raku'],
  Lew: ['lew', 'lwa', 'lwie'],
  Panna: ['panna', 'panny', 'pannie'],
  Waga: ['waga', 'wagi', 'wadze'],
  Skorpion: ['skorpion', 'skorpiona', 'skorpionie'],
  Strzelec: ['strzelec', 'strzelca', 'strzelcu'],
  Koziorożec: ['koziorozec', 'koziorozca', 'koziorozcu'],
  Wodnik: ['wodnik', 'wodnika', 'wodniku'],
  Ryby: ['ryby', 'ryb', 'rybach'],
  Słońce: ['slonce', 'slonca', 'sloncu'],
  Księżyc: ['ksiezyc', 'ksiezyca', 'ksiezycu'],
  Merkury: ['merkury', 'merkurego'],
  Wenus: ['wenus'],
  Mars: ['mars', 'marsa'],
  Jowisz: ['jowisz', 'jowisza'],
  Saturn: ['saturn', 'saturna'],
  Uran: ['uran', 'urana'],
  Neptun: ['neptun', 'neptuna'],
  Pluton: ['pluton', 'plutona'],
};

/**
 * Normalizes Polish text for accent-insensitive search.
 * Explicitly replaces ł/Ł because Unicode NFD decomposition does NOT decompose Polish stroke-L.
 */
export function normalizePolish(input: string): string {
  return input
    .replace(/ł/g, 'l')
    .replace(/Ł/g, 'L')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[–—\-_/.,;:!?()„”"'`´*·•°]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const POLISH_SUFFIXES = [
  'osci',
  'anie',
  'enie',
  'ami',
  'ach',
  'owi',
  'ego',
  'ych',
  'osc',
  'cie',
  'cia',
  'om',
  'em',
  'ie',
  'ow',
  'ej',
  'ym',
  'y',
  'i',
  'a',
  'e',
  'u',
  'o',
];

/**
 * Lightweight Polish inflection stemmer for keywords, symbols, and full text.
 */
export function stemPolish(normWord: string): string {
  if (normWord.length < 5) return normWord;
  // Handle common palatalizations for nouns like ciaza/ciazy, podroz/podroze
  for (const suffix of POLISH_SUFFIXES) {
    if (normWord.endsWith(suffix) && normWord.length - suffix.length >= 4) {
      return normWord.slice(0, normWord.length - suffix.length);
    }
  }
  return normWord;
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  if (Math.abs(m - n) > 2) return 99;

  const prev = new Array<number>(n + 1);
  const curr = new Array<number>(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;

  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    const ca = a.charCodeAt(i - 1);
    let minInRow = curr[0];
    for (let j = 1; j <= n; j++) {
      const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      if (curr[j] < minInRow) minInRow = curr[j];
    }
    if (minInRow > 2) return 99;
    for (let j = 0; j <= n; j++) prev[j] = curr[j];
  }
  return prev[n];
}

function getFuzzyLimit(token: string): number {
  if (token.length >= 8) return 2;
  if (token.length >= 5) return 1;
  return 0;
}

/**
 * Number/rank synonym groups ONLY for card identity & numerology matching.
 * Deliberately excludes single-letter 'i' so "1"/"as" NEVER expand to Polish conjunction 'i'!
 */
const IDENTITY_NUMBER_GROUPS: string[][] = [
  ['0', 'zero'],
  ['1', 'as', 'jedynka', 'jeden', 'ace'],
  ['2', 'dwojka', 'dwa', 'ii', 'two'],
  ['3', 'trojka', 'trzy', 'iii', 'three'],
  ['4', 'czworka', 'cztery', 'iv', 'four'],
  ['5', 'piatka', 'piec', 'v', 'five'],
  ['6', 'szostka', 'szesc', 'vi', 'six'],
  ['7', 'siodemka', 'siedem', 'vii', 'seven'],
  ['8', 'osemka', 'osiem', 'viii', 'eight'],
  ['9', 'dziewiatka', 'dziewiec', 'ix', 'nine'],
  ['10', 'dziesiatka', 'dziesiec', 'x', 'ten'],
  ['11', 'xi', 'jedenascie'],
  ['12', 'xii', 'dwanascie'],
  ['13', 'xiii', 'trzynascie'],
  ['14', 'xiv', 'czternascie'],
  ['15', 'xv', 'pietnascie'],
  ['16', 'xvi', 'szesnascie'],
  ['17', 'xvii', 'siedemnascie'],
  ['18', 'xviii', 'osiemnascie'],
  ['19', 'xix', 'dziewietnascie'],
  ['20', 'xx', 'dwadziescia'],
  ['21', 'xxi'],
];

const IDENTITY_SUIT_GROUPS: string[][] = [
  ['bulaw', 'bulawy', 'bulawa', 'kijow', 'kije', 'kij', 'palek', 'palki', 'palka', 'rozdzek', 'rozdzki', 'rozdzka', 'wands', 'wand'],
  ['kielichow', 'kielichy', 'kielich', 'pucharow', 'puchary', 'puchar', 'cups', 'cup'],
  ['mieczy', 'miecze', 'miecz', 'swords', 'sword'],
  ['denarow', 'denary', 'denar', 'monet', 'monety', 'moneta', 'pentakli', 'pentakle', 'pentakl', 'dyskow', 'dyski', 'dysk', 'pentacles', 'pentacle', 'coins'],
  ['paz', 'pazia', 'giermek', 'giermka', 'walet', 'waleta', 'page'],
  ['rycerz', 'rycerza', 'knight'],
  ['krolowa', 'krolowej', 'dama', 'damy', 'queen'],
  ['krol', 'krola', 'king'],
];

const IDENTITY_NAME_GROUPS: string[][] = [
  ['kaplan', 'arcykaplan', 'hierofant', 'papiez', 'hierophant'],
  ['kaplanka', 'arcykaplanka', 'papiezyca', 'high priestess'],
  ['pustelnik', 'eremita', 'hermit'],
  ['moc', 'sila', 'strength'],
  ['sprawiedliwosc', 'justice'],
  ['glupiec', 'wedrowiec', 'blazen', 'fool'],
  ['mag', 'magik', 'kuglarz', 'magician'],
  ['umiarkowanie', 'umiarkowanosc', 'sztuka', 'temperance'],
  ['sad', 'zmartwychwstanie', 'eon', 'judgement'],
  ['swiat', 'wszechswiat', 'world'],
];

function buildSynMap(groups: string[][]): Map<string, string[]> {
  const map = new Map<string, Set<string>>();
  for (const group of groups) {
    const normGroup = group.map(normalizePolish);
    for (const term of normGroup) {
      if (!map.has(term)) map.set(term, new Set());
      const set = map.get(term)!;
      for (const alias of normGroup) set.add(alias);
    }
  }
  const out = new Map<string, string[]>();
  for (const [k, v] of map) out.set(k, Array.from(v));
  return out;
}

const NUMBER_SYN_MAP = buildSynMap(IDENTITY_NUMBER_GROUPS);
const SUIT_SYN_MAP = buildSynMap(IDENTITY_SUIT_GROUPS);
const NAME_SYN_MAP = buildSynMap(IDENTITY_NAME_GROUPS);

function expandIdentityToken(token: string): string[] {
  const result = new Set<string>([token]);
  const numSyns = NUMBER_SYN_MAP.get(token);
  if (numSyns) numSyns.forEach((s) => result.add(s));
  const suitSyns = SUIT_SYN_MAP.get(token);
  if (suitSyns) suitSyns.forEach((s) => result.add(s));
  const nameSyns = NAME_SYN_MAP.get(token);
  if (nameSyns) nameSyns.forEach((s) => result.add(s));
  return Array.from(result);
}

function isPureNumberToken(token: string): boolean {
  return NUMBER_SYN_MAP.has(token) || token === 'i';
}

function isPureSuitOrCourtToken(token: string): boolean {
  return SUIT_SYN_MAP.has(token);
}

function isKnownIdentityToken(token: string): boolean {
  return isPureNumberToken(token) || isPureSuitOrCourtToken(token) || NAME_SYN_MAP.has(token);
}

type PassageOrientation = 'upright' | 'reversed' | 'neutral';

interface IndexedPassage {
  scope: Exclude<SearchScope, 'all'>;
  orientation: PassageOrientation;
  sectionLabel: string;
  rawText: string;
  normText: string;
  words: string[];
  stems: string[];
  weight: number;
  isShortField?: boolean;
}

interface IndexedCard {
  card: TarotCard;
  primaryNorms: string[];
  primaryWords: string[];
  aliasNorms: string[];
  aliasWords: string[];
  identityWords: Set<string>;
  identityList: string[];
  astrologyWords: string[];
  keywordDict: Array<{ orig: string; norm: string }>;
  passages: IndexedPassage[];
}

function makePassage(
  scope: Exclude<SearchScope, 'all'>,
  orientation: PassageOrientation,
  sectionLabel: string,
  rawText: string,
  weight: number,
  isShortField = false
): IndexedPassage {
  const normText = normalizePolish(rawText);
  const words = normText.split(' ').filter(Boolean);
  const stems = words.map(stemPolish);
  return {
    scope,
    orientation,
    sectionLabel,
    rawText,
    normText,
    words,
    stems,
    weight,
    isShortField,
  };
}

function buildIndexedCard(card: TarotCard): IndexedCard {
  const primaryNorms = [
    card.name,
    card.englishName,
    card.romanNumeral,
    String(card.number),
  ].map(normalizePolish);

  // Include canonical suit/court combos in identity words without polluting full text
  const aliasRaw = [...card.alternateNames];
  const aliasNorms = [...aliasRaw, ...card.searchAliases].map(normalizePolish);

  const primaryWords = normalizePolish(`${card.number} ${card.romanNumeral} ${card.name} ${card.englishName}`)
    .split(' ')
    .filter(Boolean);
  const aliasWords = normalizePolish(aliasRaw.join(' '))
    .split(' ')
    .filter(Boolean);

  // Strict identity tokens (for suit/number/name direct hits — excludes essay searchAliases)
  const identityWords = new Set<string>([...primaryWords, ...aliasWords]);

  // Also add expanded synonyms of the card's own primary title + alternate names for crisp identity checks
  const coreCardTerms = [...primaryWords, ...aliasWords];
  for (const w of coreCardTerms) {
    if (w === 'i' && card.romanNumeral !== 'I') continue;
    const expanded = expandIdentityToken(w);
    for (const e of expanded) identityWords.add(e);
  }
  // Ensure card.romanNumeral exact match (so 'I' matches Mag and As cards properly)
  identityWords.add(normalizePolish(card.romanNumeral));

  const identityList = Array.from(
    new Set(
      [...primaryWords, ...aliasWords, ...aliasNorms.flatMap((a) => a.split(' '))].filter(
        (w) => w.length >= 4
      )
    )
  );

  const astrologyWords = normalizePolish(card.esotericCorrespondences.astrology.correspondence)
    .split(' ')
    .filter(Boolean);

  const keywordDict = [
    ...card.keywords.upright.map((orig) => ({ orig, norm: normalizePolish(orig) })),
    ...card.keywords.reversed.map((orig) => ({ orig, norm: normalizePolish(orig) })),
  ];

  const passages: IndexedPassage[] = [
    // Names & identity
    makePassage('names', 'neutral', 'Nazwa karty', card.name, 220, true),
    makePassage('names', 'neutral', 'Nazwa angielska', card.englishName, 175, true),
    ...card.alternateNames.map((alt) =>
      makePassage('names', 'neutral', 'Synonim nazwy', alt, 195, true)
    ),
    ...card.searchAliases.map((al) =>
      makePassage('names', 'neutral', 'Alias wyszukiwania', al, 120, true)
    ),

    // Keywords & core essence
    ...card.keywords.upright.map((kw) =>
      makePassage('keywords', 'upright', 'Słowo kluczowe (prosta)', kw, 95, true)
    ),
    ...card.keywords.reversed.map((kw) =>
      makePassage('keywords', 'reversed', 'Słowo kluczowe (odwrócona)', kw, 90, true)
    ),
    makePassage('keywords', 'neutral', 'Esencja karty', card.keywords.coreEssence, 72),
    makePassage('keywords', 'neutral', 'Motto karty', card.motto, 68),

    // Visual symbolism (RWS 1909)
    makePassage('symbols', 'neutral', 'Symbolika obrazu RWS — Scena', card.visualSymbolism.sceneOverview, 58),
    makePassage('symbols', 'neutral', 'Symbolika obrazu RWS — Kolory', card.visualSymbolism.colorPaletteMeaning, 52),
    ...card.visualSymbolism.elements.map((el) =>
      makePassage(
        'symbols',
        'neutral',
        `Symbol RWS — ${el.name}`,
        `${el.name} — ${el.meaning}`,
        78
      )
    ),

    // General meaning & advice
    makePassage('spiritual', 'upright', 'Znaczenie ogólne (prosta)', card.generalMeaning.upright.summary, 42),
    makePassage('spiritual', 'upright', 'Sytuacja życiowa (prosta)', card.generalMeaning.upright.lifeSituation, 36),
    makePassage('spiritual', 'upright', 'Postawy i energia (prosta)', card.generalMeaning.upright.attitudesAndEnergy, 34),
    makePassage('spiritual', 'upright', 'Cień i przestroga (prosta)', card.generalMeaning.upright.shadowOrWarning, 34),
    makePassage('spiritual', 'reversed', 'Znaczenie ogólne (odwrócona)', card.generalMeaning.reversed.summary, 42),
    makePassage('spiritual', 'reversed', 'Blokady i opóźnienia (odwrócona)', card.generalMeaning.reversed.blockagesAndDelays, 38),
    makePassage('spiritual', 'reversed', 'Wymiar wewnętrzny (odwrócona)', card.generalMeaning.reversed.internalVsExternal, 34),
    makePassage('spiritual', 'reversed', 'Droga do równowagi (odwrócona)', card.generalMeaning.reversed.pathToBalance, 34),
    makePassage('spiritual', 'upright', 'Rada i karta dnia (prosta)', card.generalMeaning.adviceAndCardOfTheDay.uprightAdvice, 40),
    makePassage('spiritual', 'reversed', 'Rada i przestroga dnia (odwrócona)', card.generalMeaning.adviceAndCardOfTheDay.reversedAdvice, 40),

    // Love & relationships
    makePassage('love', 'upright', 'Miłość i relacje — W związku', card.contextualInterpretations.loveAndRelationships.inRelationship, 54),
    makePassage('love', 'upright', 'Miłość i relacje — Dla singli', card.contextualInterpretations.loveAndRelationships.single, 54),
    makePassage('love', 'upright', 'Miłość i relacje — Uczucia i intencje', card.contextualInterpretations.loveAndRelationships.feelingsAndIntentions, 52),
    makePassage('love', 'reversed', 'Miłość i relacje (odwrócona)', card.contextualInterpretations.loveAndRelationships.reversed, 52),

    // Work, career & finances
    makePassage('work_finances', 'upright', 'Praca i kariera — Ścieżka', card.contextualInterpretations.workAndCareer.currentPath, 54),
    makePassage('work_finances', 'upright', 'Praca i kariera — Zawody i role', card.contextualInterpretations.workAndCareer.professionsAndRoles, 50),
    makePassage('work_finances', 'reversed', 'Praca i kariera (odwrócona)', card.contextualInterpretations.workAndCareer.reversed, 52),
    makePassage('work_finances', 'upright', 'Finanse (prosta)', card.contextualInterpretations.finances.upright, 54),
    makePassage('work_finances', 'reversed', 'Finanse (odwrócona)', card.contextualInterpretations.finances.reversed, 52),

    // Spirituality, health, person & places, practical guidance
    makePassage('spiritual', 'upright', 'Rozwój duchowy (prosta)', card.contextualInterpretations.spiritualDevelopment.upright, 50),
    makePassage('spiritual', 'reversed', 'Rozwój duchowy (odwrócona)', card.contextualInterpretations.spiritualDevelopment.reversed, 50),
    makePassage('spiritual', 'neutral', 'Energia i dobrostan', card.contextualInterpretations.healthAndVitality.vitalityAndSomatics, 48),
    makePassage('spiritual', 'neutral', 'Charakterystyka osoby', card.contextualInterpretations.personAndPlaces.personProfile, 44),
    makePassage('spiritual', 'neutral', 'Miejsca i sytuacje', card.contextualInterpretations.personAndPlaces.placesAndSituations, 42),
    makePassage('spiritual', 'neutral', 'Praktyka codzienna', card.practicalGuidance.dailyEnergyWork.join(' '), 38),
    makePassage('spiritual', 'neutral', 'Wskazówka do rozkładu', card.practicalGuidance.readingInSpreadTip, 40),
    makePassage('spiritual', 'neutral', 'Pytania do refleksji', card.practicalGuidance.reflectionQuestions.join(' '), 36),
    makePassage('spiritual', 'neutral', 'Afirmacja karty', card.practicalGuidance.affirmation, 40),

    // Esoteric correspondences & archetypes/mythology
    makePassage('esoteric_archetypes', 'neutral', 'Żywioł', `${card.esotericCorrespondences.elementDetail.name} — ${card.esotericCorrespondences.elementDetail.explanation}`, 68),
    makePassage('esoteric_archetypes', 'neutral', 'Astrologia', `${card.esotericCorrespondences.astrology.correspondence} (${card.esotericCorrespondences.astrology.modalityOrSeason}) — ${card.esotericCorrespondences.astrology.explanation}`, 76),
    makePassage('esoteric_archetypes', 'neutral', 'Numerologia', `${card.esotericCorrespondences.numerology.numberLabel} — ${card.esotericCorrespondences.numerology.explanation}`, 66),
    makePassage('esoteric_archetypes', 'neutral', 'Kabała — Drzewo Życia', `${card.esotericCorrespondences.kabbalah.pathOrSephira} — ${card.esotericCorrespondences.kabbalah.hebrewLetterOrWorld} — ${card.esotericCorrespondences.kabbalah.explanation}`, 74),
    makePassage('esoteric_archetypes', 'neutral', 'Czas i polaryzacja', `${card.esotericCorrespondences.polarityAndTiming.polarity} — ${card.esotericCorrespondences.polarityAndTiming.divinatoryTiming}`, 44),
    ...card.archetypesAndMythology.jungianArchetypes.map((a) =>
      makePassage('esoteric_archetypes', 'neutral', `Archetyp Junga — ${a.name}`, `${a.name} — ${a.description}`, 64)
    ),
    ...card.archetypesAndMythology.mythologicalParallels.map((m) =>
      makePassage(
        'esoteric_archetypes',
        'neutral',
        `Mitologia — ${m.figureOrMyth} (${m.tradition})`,
        `${m.figureOrMyth} (${m.tradition}) — ${m.connection}`,
        60
      )
    ),
    makePassage('esoteric_archetypes', 'neutral', 'Kontekst kulturowy', card.archetypesAndMythology.culturalAndPsychologicalContext, 38),
  ];

  return {
    card,
    primaryNorms,
    primaryWords,
    aliasNorms,
    aliasWords,
    identityWords,
    identityList,
    astrologyWords,
    keywordDict,
    passages,
  };
}

const INDEX_CACHE = new WeakMap<TarotCard[], IndexedCard[]>();

function getIndexedCards(cards: TarotCard[]): IndexedCard[] {
  let cached = INDEX_CACHE.get(cards);
  if (!cached) {
    cached = cards.map(buildIndexedCard);
    INDEX_CACHE.set(cards, cached);
  }
  return cached;
}

function matchesAstrologyFilter(indexed: IndexedCard, astrologyFilter: string): boolean {
  if (!astrologyFilter || astrologyFilter === 'all') return true;
  const forms = ASTROLOGY_FORMS[astrologyFilter];
  if (!forms) {
    return indexed.astrologyWords.includes(normalizePolish(astrologyFilter));
  }
  return forms.some((form) => indexed.astrologyWords.includes(form));
}

function matchesFacet(
  indexed: IndexedCard,
  filters?: Partial<SearchFilters>,
  skipSuit = false
): boolean {
  if (!filters) return true;
  const card = indexed.card;
  if (!skipSuit && filters.suit && filters.suit !== 'all' && card.suit !== filters.suit) {
    return false;
  }
  if (
    filters.element &&
    filters.element !== 'all' &&
    card.esotericCorrespondences.primaryElement !== filters.element
  ) {
    return false;
  }
  if (filters.group && filters.group !== 'all' && card.cardGroup !== filters.group) {
    return false;
  }
  if (filters.astrology && filters.astrology !== 'all' && !matchesAstrologyFilter(indexed, filters.astrology)) {
    return false;
  }
  if (
    filters.numerology &&
    filters.numerology !== 'all' &&
    String(card.numerologyBase) !== String(filters.numerology)
  ) {
    return false;
  }
  return true;
}

function sortResults(results: SearchResult[], sortBy: SortOption, hasQuery: boolean): SearchResult[] {
  return results.sort((a, b) => {
    if (hasQuery) {
      if (a.matchTier !== b.matchTier) {
        return a.matchTier === 'direct' ? -1 : 1;
      }
      if (b.score !== a.score) {
        return b.score - a.score;
      }
    }
    if (sortBy === 'alpha') {
      return a.card.name.localeCompare(b.card.name, 'pl');
    }
    if (sortBy === 'numerology') {
      if (a.card.numerologyBase !== b.card.numerologyBase) {
        return a.card.numerologyBase - b.card.numerologyBase;
      }
      return a.card.deckOrder - b.card.deckOrder;
    }
    return a.card.deckOrder - b.card.deckOrder;
  });
}

function tokenMatchesPassage(
  passage: IndexedPassage,
  token: string,
  tokenStem: string,
  allowFuzzy: boolean
): { matched: boolean; exact: boolean; fuzzy: boolean } {
  if (passage.words.includes(token)) {
    return { matched: true, exact: true, fuzzy: false };
  }
  if (token.length >= 4 && passage.stems.includes(tokenStem)) {
    return { matched: true, exact: false, fuzzy: false };
  }
  if (token.length >= 4) {
    if (passage.words.some((w) => w.startsWith(token) || (tokenStem.length >= 4 && w.startsWith(tokenStem)))) {
      return { matched: true, exact: false, fuzzy: false };
    }
  }
  if (allowFuzzy) {
    const limit = getFuzzyLimit(token);
    if (limit > 0) {
      for (const w of passage.words) {
        if (Math.abs(w.length - token.length) <= limit && levenshtein(w, token) <= limit) {
          return { matched: true, exact: false, fuzzy: true };
        }
      }
    }
  }
  return { matched: false, exact: false, fuzzy: false };
}

function extractExcerpt(rawText: string, highlightTerms: string[], maxLen = 140): string {
  const clean = rawText.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;

  const termStems = highlightTerms.map(stemPolish).filter(Boolean);
  const regex = /[A-Za-zÀ-ÖØ-öø-ÿĄąĆćĘęŁłŃńÓóŚśŹźŻż0-9]+/g;
  let hitPos = -1;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(clean)) !== null) {
    const nw = normalizePolish(match[0]);
    const sw = stemPolish(nw);
    if (
      highlightTerms.some(
        (t) =>
          nw === t ||
          (t.length >= 4 && (sw === stemPolish(t) || nw.startsWith(t)))
      ) ||
      termStems.some((ts) => ts.length >= 4 && sw === ts)
    ) {
      hitPos = match.index;
      break;
    }
  }

  if (hitPos === -1) {
    return clean.slice(0, maxLen).trimEnd() + '…';
  }

  const half = Math.floor(maxLen / 2);
  let start = Math.max(0, hitPos - half);
  let end = Math.min(clean.length, start + maxLen);
  if (end - start < maxLen) {
    start = Math.max(0, end - maxLen);
  }

  if (start > 0) {
    const nextSpace = clean.indexOf(' ', start);
    if (nextSpace !== -1 && nextSpace < hitPos) {
      start = nextSpace + 1;
    }
  }
  if (end < clean.length) {
    const prevSpace = clean.lastIndexOf(' ', end);
    if (prevSpace > hitPos) {
      end = prevSpace;
    }
  }

  const prefix = start > 0 ? '…' : '';
  const suffix = end < clean.length ? '…' : '';
  return `${prefix}${clean.slice(start, end).trim()}${suffix}`;
}

function isTokenIdentityMatch(
  indexed: IndexedCard,
  token: string,
  allowFuzzy: boolean
): { matched: boolean; exact: boolean; fuzzy: boolean } {
  const card = indexed.card;

  // Special case: single-letter roman numeral 'I' matches romanNumeral === 'I' strictly (never conjunction 'i')
  if (token === 'i') {
    const matched = normalizePolish(card.romanNumeral) === 'i';
    return { matched, exact: matched, fuzzy: false };
  }

  const expanded = expandIdentityToken(token);
  for (const syn of expanded) {
    if (syn === 'i') continue;
    if (indexed.identityWords.has(syn)) {
      return { matched: true, exact: syn === token, fuzzy: false };
    }
  }

  if (token.length >= 4) {
    const stem = stemPolish(token);
    for (const iw of indexed.identityWords) {
      if (iw.length >= 4 && (iw.startsWith(token) || stemPolish(iw) === stem)) {
        return { matched: true, exact: false, fuzzy: false };
      }
    }
  }

  if (allowFuzzy) {
    const limit = getFuzzyLimit(token);
    if (limit > 0) {
      for (const iw of indexed.identityList) {
        if (Math.abs(iw.length - token.length) <= limit && levenshtein(iw, token) <= limit) {
          return { matched: true, exact: false, fuzzy: true };
        }
      }
    }
  }

  return { matched: false, exact: false, fuzzy: false };
}

function matchesPassageOrientation(
  passage: IndexedPassage,
  orientation: OrientationFilter
): boolean {
  if (orientation === 'both') return true;
  if (orientation === 'upright') return passage.orientation !== 'reversed';
  // reversed: match reversed passages + neutral name/identity passages
  if (passage.orientation === 'reversed') return true;
  return passage.scope === 'names';
}

function executeSearch(
  cards: TarotCard[],
  rawQuery: string,
  filters?: Partial<SearchFilters>,
  skipSuit = false
): SearchResult[] {
  const sortBy: SortOption = filters?.sortBy ?? 'deck';
  const scope: SearchScope = filters?.scope ?? 'all';
  const orientation: OrientationFilter = filters?.orientation ?? 'both';
  const queryNorm = normalizePolish(rawQuery);
  const indexedAll = getIndexedCards(cards);

  if (!queryNorm) {
    const filtered = indexedAll
      .filter((item) => matchesFacet(item, filters, skipSuit))
      .map((item) => ({
        card: item.card,
        score: 0,
        matchTier: 'direct' as const,
        highlightTerms: [],
      }));
    return sortResults(filtered, sortBy, false);
  }

  const rawTokens = queryNorm.split(' ').filter(Boolean);
  const tokenStems = rawTokens.map(stemPolish);

  // Detect if the user typed a pure single-card identity query:
  // e.g. "2 kijow", "1 bulaw", "as bulaw", "giermek monet", "10 pucharow", "krolowa mieczy", "VIII"
  const isSingleRomanQuery =
    rawTokens.length === 1 &&
    (/^[ivx]+$/.test(rawTokens[0]) || /^\d+$/.test(rawTokens[0]));

  const isNumberAndSuitQuery =
    rawTokens.length === 2 &&
    ((isPureNumberToken(rawTokens[0]) && isPureSuitOrCourtToken(rawTokens[1])) ||
      (isPureSuitOrCourtToken(rawTokens[0]) && isPureNumberToken(rawTokens[1])) ||
      (isPureSuitOrCourtToken(rawTokens[0]) && isPureSuitOrCourtToken(rawTokens[1])));

  const allTokensKnownIdentity = rawTokens.every(isKnownIdentityToken);
  const highlightTerms = Array.from(
    new Set(
      rawTokens.flatMap((t) => {
        if (t === 'i') return ['i'];
        const list = [t];
        const suitSyns = SUIT_SYN_MAP.get(t);
        if (suitSyns) list.push(...suitSyns);
        const nameSyns = NAME_SYN_MAP.get(t);
        if (nameSyns) list.push(...nameSyns);
        return list;
      })
    )
  );

  const results: SearchResult[] = [];

  for (const indexed of indexedAll) {
    if (!matchesFacet(indexed, filters, skipSuit)) continue;
    const card = indexed.card;

    // 1. Check direct card identity match (name, alternateNames, romanNumeral, number)
    let isDirectMatch = false;
    let directScore = 0;
    let directLabel: string | undefined;
    let directExcerpt: string | undefined;
    let directFuzzy = false;

    const exactPrimary =
      indexed.primaryNorms.includes(queryNorm) ||
      (rawTokens.length === 1 && normalizePolish(card.romanNumeral) === rawTokens[0]) ||
      (rawTokens.length === 1 && String(card.number) === rawTokens[0]);

    const exactAlt = indexed.aliasNorms.find((a) => a === queryNorm);

    if (exactPrimary) {
      isDirectMatch = true;
      directScore = 600;
      if (isSingleRomanQuery) {
        directLabel = 'Numer karty';
        directExcerpt = `${card.romanNumeral} — ${card.suitLabel}`;
        if (card.arcana === 'major') directScore += 40;
      } else {
        directLabel = 'Nazwa karty';
      }
    } else if (exactAlt && card.alternateNames.some((an) => normalizePolish(an) === queryNorm)) {
      isDirectMatch = true;
      directScore = 540;
      const matchedAlt = card.alternateNames.find((an) => normalizePolish(an) === queryNorm)!;
      directLabel = 'Synonim nazwy';
      directExcerpt = matchedAlt;
    } else if (
      scope === 'all' ||
      scope === 'names'
    ) {
      // Check token-wise match strictly against card identity words
      if (isSingleRomanQuery) {
        // Also match Marseille alternate numbers (e.g. VIII -> Moc & Sprawiedliwość)
        const marseilleHit = card.alternateNames.some((an) =>
          normalizePolish(an).split(' ').includes(rawTokens[0])
        );
        if (marseilleHit) {
          isDirectMatch = true;
          directScore = 520;
          directLabel = 'Numer (tradycja marsylska / RWS)';
          directExcerpt = card.alternateNames.find((an) =>
            normalizePolish(an).split(' ').includes(rawTokens[0])
          );
        }
      } else {
        const allowFuzzy = true;
        const idChecks = rawTokens.map((t) => isTokenIdentityMatch(indexed, t, allowFuzzy));
        if (idChecks.every((c) => c.matched)) {
          // For single-token queries matching a generic suit word ("bulaw", "kielichy"), treat as direct suit filter only if single-token suit
          isDirectMatch = true;
          const exactCount = idChecks.filter((c) => c.exact).length;
          directFuzzy = idChecks.some((c) => c.fuzzy);
          directScore = (directFuzzy ? 340 : 440) + exactCount * 25;

          const matchedName = normalizePolish(card.name).includes(queryNorm);
          const matchedAlt = card.alternateNames.find((an) => {
            const anNorm = normalizePolish(an);
            const anWords = anNorm.split(' ');
            return rawTokens.every((rt) =>
              expandIdentityToken(rt).some((syn) => syn !== 'i' && anWords.includes(syn))
            );
          });
          if (directFuzzy) {
            directLabel = 'Podobna nazwa (tolerancja literówki)';
            directExcerpt = card.name;
          } else if (matchedAlt && !matchedName) {
            directLabel = 'Synonim nazwy';
            directExcerpt = matchedAlt;
          } else if (isNumberAndSuitQuery) {
            directLabel = 'Nazwa i synonim';
            directExcerpt = card.alternateNames[0] || card.name;
          } else if (allTokensKnownIdentity && !matchedName) {
            directLabel = 'Synonim nazwy';
            directExcerpt = card.alternateNames[0] || card.name;
          }
        }
      }
    }

    // For strict number+suit queries (e.g. "2 kijow", "1 bulaw", "as bulaw", "giermek monet")
    // or single roman/number queries (e.g. "VIII"), do NOT pollute results with random essay mentions!
    if ((isNumberAndSuitQuery || isSingleRomanQuery) && !isDirectMatch) {
      continue;
    }

    if (isDirectMatch) {
      // Bonus when query also matches primary name prefix
      if (normalizePolish(card.name).startsWith(queryNorm)) {
        directScore += 80;
      }
      // Small bonus for shorter canonical names on exact hits
      if (card.arcana === 'major' && rawTokens.length === 1) {
        directScore += 20;
      }
      results.push({
        card,
        score: directScore,
        matchTier: 'direct',
        matchedSectionLabel: directLabel,
        excerpt: directExcerpt,
        matchedOrientation: 'neutral',
        highlightTerms,
        isFuzzy: directFuzzy,
      });
      continue;
    }

    // If scope is strictly 'names', stop here
    if (scope === 'names') {
      continue;
    }

    // 2. Content passage search across selected scope & orientation
    const candidatePassages = indexed.passages.filter((p) => {
      if (scope !== 'all' && p.scope !== scope) return false;
      if (scope === 'all' && p.scope === 'names') return false;
      return matchesPassageOrientation(p, orientation);
    });

    // Exclude raw pure-number token expansion inside essays so "2" doesn't match prose casually
    const contentTokens = rawTokens.filter((t) => !(t === 'i' || /^\d+$/.test(t)));
    if (contentTokens.length === 0) continue;

    let bestPassage: IndexedPassage | undefined;
    let bestPassageScore = 0;
    let anyFuzzyContent = false;

    // First look for a single passage containing ALL query tokens (highest relevance!)
    for (const passage of candidatePassages) {
      const checks = contentTokens.map((t, idx) =>
        tokenMatchesPassage(passage, t, tokenStems[rawTokens.indexOf(t) >= 0 ? rawTokens.indexOf(t) : idx], true)
      );
      if (checks.every((c) => c.matched)) {
        let pScore = passage.weight;
        if (passage.normText.includes(queryNorm)) {
          pScore += 75;
        }
        const fuzzyHit = checks.some((c) => c.fuzzy);
        if (fuzzyHit) pScore -= 22;
        if (checks.every((c) => c.exact)) pScore += 18;
        if (pScore > bestPassageScore) {
          bestPassageScore = pScore;
          bestPassage = passage;
          anyFuzzyContent = fuzzyHit;
        }
      }
    }

    // Fallback: multi-word query where tokens appear across different passages in the allowed scope
    if (!bestPassage && contentTokens.length > 1) {
      let allFoundSomewhere = true;
      let combinedWeight = 0;
      let topSinglePassage: IndexedPassage | undefined;
      let topSingleWeight = 0;
      let fuzzyFlag = false;

      for (const t of contentTokens) {
        const ts = stemPolish(t);
        let bestForToken: IndexedPassage | undefined;
        let bestScoreForToken = 0;
        let tokenFuzzy = false;
        for (const passage of candidatePassages) {
          const check = tokenMatchesPassage(passage, t, ts, false);
          if (check.matched) {
            const s = passage.weight + (check.exact ? 10 : 0);
            if (s > bestScoreForToken) {
              bestScoreForToken = s;
              bestForToken = passage;
              tokenFuzzy = check.fuzzy;
            }
          }
        }
        if (!bestForToken) {
          allFoundSomewhere = false;
          break;
        }
        combinedWeight += Math.round(bestScoreForToken * 0.55);
        if (tokenFuzzy) fuzzyFlag = true;
        if (bestScoreForToken > topSingleWeight) {
          topSingleWeight = bestScoreForToken;
          topSinglePassage = bestForToken;
        }
      }

      if (allFoundSomewhere && topSinglePassage) {
        bestPassage = topSinglePassage;
        bestPassageScore = combinedWeight;
        anyFuzzyContent = fuzzyFlag;
      }
    }

    if (!bestPassage) continue;

    // For short phrase searches inside essays that are purely card-name queries like "glupiec"
    // keep them in content tier with clear excerpt
    results.push({
      card,
      score: bestPassageScore,
      matchTier: 'content',
      matchedSectionLabel: anyFuzzyContent
        ? `${bestPassage.sectionLabel} — zbliżone brzmienie`
        : bestPassage.sectionLabel,
      excerpt: bestPassage.isShortField
        ? bestPassage.rawText
        : extractExcerpt(bestPassage.rawText, highlightTerms, 138),
      matchedOrientation: bestPassage.orientation,
      highlightTerms,
      isFuzzy: anyFuzzyContent,
    });
  }

  return sortResults(results, sortBy, true);
}

export function searchCards(
  cards: TarotCard[],
  rawQuery: string,
  filters?: Partial<SearchFilters>
): SearchResult[] {
  return executeSearch(cards, rawQuery, filters, false);
}
