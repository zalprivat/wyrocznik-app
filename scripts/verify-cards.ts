import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL_CARDS } from '../src/data/index.ts';
import { searchCards } from '../src/utils/search.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '../public');

const FORBIDDEN_PATTERNS = [/\bTODO\b/i, /\bLorem\b/i, /\bTBD\b/i, /w przygotowaniu/i];

const errors: string[] = [];

function checkText(cardId: string, field: string, value: unknown, minLen = 15) {
  if (typeof value !== 'string') {
    errors.push(`[${cardId}] ${field} is not a string`);
    return;
  }
  const trimmed = value.trim();
  if (trimmed.length < minLen) {
    errors.push(`[${cardId}] ${field} too short (${trimmed.length} < ${minLen}): "${trimmed.slice(0, 60)}"`);
  }
  for (const pat of FORBIDDEN_PATTERNS) {
    if (pat.test(trimmed)) {
      errors.push(`[${cardId}] ${field} contains forbidden placeholder matching ${pat}`);
    }
  }
}

// 1. Total counts and uniqueness
if (ALL_CARDS.length !== 78) {
  errors.push(`Expected 78 cards, found ${ALL_CARDS.length}`);
}

const suitCounts = new Map<string, number>();
const ids = new Set<string>();
const slugs = new Set<string>();
const orders = new Set<number>();

for (const card of ALL_CARDS) {
  suitCounts.set(card.suit, (suitCounts.get(card.suit) ?? 0) + 1);
  if (ids.has(card.id)) errors.push(`Duplicate id: ${card.id}`);
  ids.add(card.id);
  if (slugs.has(card.slug)) errors.push(`Duplicate slug: ${card.slug}`);
  slugs.add(card.slug);
  if (orders.has(card.deckOrder)) errors.push(`Duplicate deckOrder: ${card.deckOrder}`);
  orders.add(card.deckOrder);

  // Image check
  const imgPath = path.join(PUBLIC_DIR, card.image.replace(/^\//, ''));
  if (!fs.existsSync(imgPath)) {
    errors.push(`[${card.id}] Missing image file: ${imgPath}`);
  } else {
    const stat = fs.statSync(imgPath);
    if (stat.size <= 10000) {
      errors.push(`[${card.id}] Image file too small (${stat.size} bytes): ${imgPath}`);
    }
  }

  // Required text depth checks
  checkText(card.id, 'name', card.name, 2);
  checkText(card.id, 'englishName', card.englishName, 4);
  checkText(card.id, 'motto', card.motto, 18);

  if (card.keywords.upright.length < 6) {
    errors.push(`[${card.id}] keywords.upright has ${card.keywords.upright.length} items (< 6)`);
  }
  if (card.keywords.reversed.length < 6) {
    errors.push(`[${card.id}] keywords.reversed has ${card.keywords.reversed.length} items (< 6)`);
  }
  checkText(card.id, 'keywords.coreEssence', card.keywords.coreEssence, 30);

  checkText(card.id, 'visualSymbolism.sceneOverview', card.visualSymbolism.sceneOverview, 180);
  checkText(card.id, 'visualSymbolism.colorPaletteMeaning', card.visualSymbolism.colorPaletteMeaning, 50);
  if (card.visualSymbolism.elements.length < 5) {
    errors.push(`[${card.id}] visualSymbolism.elements has ${card.visualSymbolism.elements.length} (< 5)`);
  }
  for (const el of card.visualSymbolism.elements) {
    checkText(card.id, `visualSymbolism.element[${el.name}]`, el.meaning, 25);
  }

  checkText(card.id, 'generalMeaning.upright.summary', card.generalMeaning.upright.summary, 40);
  checkText(card.id, 'generalMeaning.upright.lifeSituation', card.generalMeaning.upright.lifeSituation, 40);
  checkText(card.id, 'generalMeaning.upright.attitudesAndEnergy', card.generalMeaning.upright.attitudesAndEnergy, 40);
  checkText(card.id, 'generalMeaning.upright.shadowOrWarning', card.generalMeaning.upright.shadowOrWarning, 30);
  checkText(card.id, 'generalMeaning.reversed.summary', card.generalMeaning.reversed.summary, 40);
  checkText(card.id, 'generalMeaning.reversed.blockagesAndDelays', card.generalMeaning.reversed.blockagesAndDelays, 30);
  checkText(card.id, 'generalMeaning.reversed.internalVsExternal', card.generalMeaning.reversed.internalVsExternal, 30);
  checkText(card.id, 'generalMeaning.reversed.pathToBalance', card.generalMeaning.reversed.pathToBalance, 30);
  checkText(card.id, 'generalMeaning.adviceAndCardOfTheDay.uprightAdvice', card.generalMeaning.adviceAndCardOfTheDay.uprightAdvice, 30);
  checkText(card.id, 'generalMeaning.adviceAndCardOfTheDay.reversedAdvice', card.generalMeaning.adviceAndCardOfTheDay.reversedAdvice, 30);

  checkText(card.id, 'love.inRelationship', card.contextualInterpretations.loveAndRelationships.inRelationship, 30);
  checkText(card.id, 'love.single', card.contextualInterpretations.loveAndRelationships.single, 30);
  checkText(card.id, 'love.feelingsAndIntentions', card.contextualInterpretations.loveAndRelationships.feelingsAndIntentions, 30);
  checkText(card.id, 'love.reversed', card.contextualInterpretations.loveAndRelationships.reversed, 30);
  checkText(card.id, 'work.currentPath', card.contextualInterpretations.workAndCareer.currentPath, 30);
  checkText(card.id, 'work.professionsAndRoles', card.contextualInterpretations.workAndCareer.professionsAndRoles, 20);
  checkText(card.id, 'work.reversed', card.contextualInterpretations.workAndCareer.reversed, 30);
  checkText(card.id, 'finances.upright', card.contextualInterpretations.finances.upright, 30);
  checkText(card.id, 'finances.reversed', card.contextualInterpretations.finances.reversed, 30);
  checkText(card.id, 'spiritual.upright', card.contextualInterpretations.spiritualDevelopment.upright, 30);
  checkText(card.id, 'spiritual.reversed', card.contextualInterpretations.spiritualDevelopment.reversed, 30);
  checkText(card.id, 'health.vitalityAndSomatics', card.contextualInterpretations.healthAndVitality.vitalityAndSomatics, 30);
  checkText(card.id, 'person.personProfile', card.contextualInterpretations.personAndPlaces.personProfile, 30);
  checkText(card.id, 'person.placesAndSituations', card.contextualInterpretations.personAndPlaces.placesAndSituations, 25);

  checkText(card.id, 'esoteric.elementDetail.name', card.esotericCorrespondences.elementDetail.name, 4);
  checkText(card.id, 'esoteric.elementDetail.explanation', card.esotericCorrespondences.elementDetail.explanation, 30);
  checkText(card.id, 'esoteric.astrology.correspondence', card.esotericCorrespondences.astrology.correspondence, 3);
  checkText(card.id, 'esoteric.astrology.explanation', card.esotericCorrespondences.astrology.explanation, 30);
  checkText(card.id, 'esoteric.numerology.numberLabel', card.esotericCorrespondences.numerology.numberLabel, 4);
  checkText(card.id, 'esoteric.numerology.explanation', card.esotericCorrespondences.numerology.explanation, 30);
  checkText(card.id, 'esoteric.kabbalah.pathOrSephira', card.esotericCorrespondences.kabbalah.pathOrSephira, 6);
  checkText(card.id, 'esoteric.kabbalah.explanation', card.esotericCorrespondences.kabbalah.explanation, 30);
  checkText(card.id, 'esoteric.polarityAndTiming.divinatoryTiming', card.esotericCorrespondences.polarityAndTiming.divinatoryTiming, 15);

  if (card.archetypesAndMythology.jungianArchetypes.length < 2) {
    errors.push(`[${card.id}] jungianArchetypes < 2`);
  }
  if (card.archetypesAndMythology.mythologicalParallels.length < 2) {
    errors.push(`[${card.id}] mythologicalParallels < 2`);
  }
  checkText(card.id, 'culturalAndPsychologicalContext', card.archetypesAndMythology.culturalAndPsychologicalContext, 50);

  if (card.practicalGuidance.dailyEnergyWork.length < 3) {
    errors.push(`[${card.id}] dailyEnergyWork < 3`);
  }
  if (card.practicalGuidance.reflectionQuestions.length < 4) {
    errors.push(`[${card.id}] reflectionQuestions < 4`);
  }
  checkText(card.id, 'practicalGuidance.readingInSpreadTip', card.practicalGuidance.readingInSpreadTip, 30);
  checkText(card.id, 'practicalGuidance.affirmation', card.practicalGuidance.affirmation, 15);
}

const expectedSuits: Record<string, number> = {
  major: 22,
  wands: 14,
  cups: 14,
  swords: 14,
  pentacles: 14,
};
for (const [suit, expected] of Object.entries(expectedSuits)) {
  const actual = suitCounts.get(suit) ?? 0;
  if (actual !== expected) {
    errors.push(`Suit "${suit}" expected ${expected}, got ${actual}`);
  }
}

for (let i = 0; i < 78; i++) {
  if (!orders.has(i)) errors.push(`Missing deckOrder ${i}`);
}

// 2. Check Marseille notes on VIII Strength & XI Justice
const strength = ALL_CARDS.find((c) => c.id === 'major-08');
const justice = ALL_CARDS.find((c) => c.id === 'major-11');
if (!strength?.marseilleNote) errors.push('[major-08] Missing marseilleNote');
if (!justice?.marseilleNote) errors.push('[major-11] Missing marseilleNote');

// 3. Check card-back.jpg exists
const cardBackPath = path.join(PUBLIC_DIR, 'cards/card-back.jpg');
if (!fs.existsSync(cardBackPath) || fs.statSync(cardBackPath).size <= 10000) {
  errors.push('Missing or invalid public/cards/card-back.jpg');
}

// 4. Search engine unit tests
function assertTop(query: string, expectedSlug: string, filters?: Parameters<typeof searchCards>[2]) {
  const res = searchCards(ALL_CARDS, query, filters);
  if (res.length === 0 || res[0].card.slug !== expectedSlug) {
    errors.push(
      `Search "${query}" expected #1="${expectedSlug}", got ${res
        .slice(0, 4)
        .map((r) => `${r.card.slug}(${r.matchTier}:${r.score})`)
        .join(', ')}`
    );
  }
  return res;
}

assertTop('glupiec', '0-glupiec');
assertTop('arcykaplan', '5-kaplan');

// Precision direct-match checks (no essay noise!)
const r2Kijow = assertTop('2 kijow', 'dwojka-bulaw');
const r2Direct = r2Kijow.filter((r) => r.matchTier === 'direct');
if (r2Direct.length !== 1 || r2Direct[0].card.slug !== 'dwojka-bulaw') {
  errors.push(`Search "2 kijow" expected direct=[dwojka-bulaw], got ${r2Direct.map((r) => r.card.slug).join(', ')}`);
}

const r1Bulaw = assertTop('1 bulaw', 'as-bulaw');
if (r1Bulaw.length > 5) {
  errors.push(`Search "1 bulaw" returned too many cards (${r1Bulaw.length}) — conjunction 'i' leak?`);
}
const rAsBulaw = assertTop('as bulaw', 'as-bulaw');
if (rAsBulaw.length > 5) {
  errors.push(`Search "as bulaw" returned too many cards (${rAsBulaw.length}) — conjunction 'i' leak?`);
}

const rGiermekMonet = assertTop('giermek monet', 'paz-denarow');
const rGiermekDirect = rGiermekMonet.filter((r) => r.matchTier === 'direct');
if (rGiermekDirect.length !== 1 || rGiermekDirect[0].card.slug !== 'paz-denarow') {
  errors.push(`Search "giermek monet" expected direct=[paz-denarow], got ${rGiermekDirect.map((r) => r.card.slug).join(', ')}`);
}

assertTop('10 pucharow', 'dziesiatka-kielichow');

const viiiRes = searchCards(ALL_CARDS, 'VIII');
const viiiSlugs = viiiRes.map((r) => r.card.slug);
if (!viiiSlugs.includes('8-moc') || !viiiSlugs.includes('11-sprawiedliwosc')) {
  errors.push(`Search "VIII" expected both 8-moc and 11-sprawiedliwosc, got: ${viiiSlugs.slice(0, 10).join(', ')}`);
}

// Polish inflection stemming checks
const ciazaRes = searchCards(ALL_CARDS, 'ciaza');
const ciazyRes = searchCards(ALL_CARDS, 'ciąży');
if (ciazaRes.length === 0 || !ciazaRes.some((r) => r.card.slug === '3-cesarzowa')) {
  errors.push(`Inflection "ciaza" expected 3-cesarzowa, got: ${ciazaRes.map((r) => r.card.slug).join(', ')}`);
}
if (ciazyRes.length === 0) {
  errors.push('Inflection "ciąży" returned 0 results');
}
const podrozeRes = searchCards(ALL_CARDS, 'podroze');
if (podrozeRes.length === 0) {
  errors.push('Inflection "podroze" returned 0 results');
}

// Fuzzy typo tolerance checks
assertTop('sprawiedlwosc', '11-sprawiedliwosc');
assertTop('kaplnka', '2-kaplanka');

// Scope filtering check
const catRes = assertTop('czarny kot', 'krolowa-bulaw', { scope: 'symbols' });
if (!catRes[0]?.excerpt || !catRes[0]?.matchedSectionLabel) {
  errors.push('Scope "symbols" for "czarny kot" missing excerpt or matchedSectionLabel');
}

// Whole-word Astrology facet filter checks (no false positives like "lewej" or "brak")
const lewRes = searchCards(ALL_CARDS, '', { astrology: 'Lew' });
if (lewRes.length === 0 || lewRes.some((r) => !/\bl(ew|wa|wie)\b/i.test(r.card.esotericCorrespondences.astrology.correspondence))) {
  errors.push(`Astrology filter "Lew" returned unexpected cards: ${lewRes.map((r) => `${r.card.name}(${r.card.esotericCorrespondences.astrology.correspondence})`).join(', ')}`);
}
const rakRes = searchCards(ALL_CARDS, '', { astrology: 'Rak' });
if (rakRes.length === 0 || rakRes.some((r) => !/\brak(a|u)?\b/i.test(r.card.esotericCorrespondences.astrology.correspondence))) {
  errors.push(`Astrology filter "Rak" returned unexpected cards: ${rakRes.map((r) => `${r.card.name}(${r.card.esotericCorrespondences.astrology.correspondence})`).join(', ')}`);
}

// Numerology facet filter check
const num2Res = searchCards(ALL_CARDS, '', { numerology: '2' });
if (num2Res.length === 0 || num2Res.some((r) => r.card.numerologyBase !== 2)) {
  errors.push(`Numerology filter "2" returned invalid cards: ${num2Res.map((r) => `${r.card.name}(${r.card.numerologyBase})`).join(', ')}`);
}

// Orientation filter check
const revRes = searchCards(ALL_CARDS, 'manipulacja', { orientation: 'reversed' });
if (revRes.length === 0 || revRes.some((r) => r.matchedOrientation === 'upright')) {
  errors.push('Orientation "reversed" check failed');
}

const skorpionRes = searchCards(ALL_CARDS, 'Skorpion');
if (skorpionRes.length === 0 || !skorpionRes.some((r) => r.matchedSectionLabel)) {
  errors.push(`Search "Skorpion" returned empty or without matchedSectionLabel (${skorpionRes.length})`);
}

const piesRes = searchCards(ALL_CARDS, 'pies');
if (piesRes.length === 0 || !piesRes.some((r) => r.matchedSectionLabel)) {
  errors.push(`Search "pies" returned empty or without matchedSectionLabel (${piesRes.length})`);
}

if (errors.length > 0) {
  console.error(`VERIFICATION FAILED with ${errors.length} error(s):`);
  for (const e of errors.slice(0, 50)) {
    console.error('  -', e);
  }
  if (errors.length > 50) {
    console.error(`  ...and ${errors.length - 50} more.`);
  }
  process.exit(1);
}

console.log('VERIFICATION PASSED: 78/78 cards complete');
console.log(
  `Counts: major=${suitCounts.get('major')}, wands=${suitCounts.get('wands')}, cups=${suitCounts.get('cups')}, swords=${suitCounts.get('swords')}, pentacles=${suitCounts.get('pentacles')}`
);
console.log(
  `Precision checks OK: 2 kijow (total=${r2Kijow.length}, direct=${r2Direct.length}), 1 bulaw (${r1Bulaw.length}), as bulaw (${rAsBulaw.length}), giermek monet (direct=${rGiermekDirect.length}), sprawiedlwosc, kaplnka, ciaza (${ciazaRes.length}), czarny kot [symbols], Lew (${lewRes.length}), Rak (${rakRes.length}), Num 2 (${num2Res.length})`
);
