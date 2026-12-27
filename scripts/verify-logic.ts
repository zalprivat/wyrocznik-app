import assert from 'node:assert/strict';
import fs from 'node:fs';
import { DOMAIN_GROUPS } from '../src/data/domains.ts';
import { ELEMENT_PAIRS } from '../src/data/elementPairs.ts';
import { ALL_CARDS } from '../src/data/index.ts';
import { TAROT_SPREADS } from '../src/data/spreads.ts';
import { getHoroscope, localToUtc } from '../src/utils/astrology.ts';
import { calculateHoroscope } from '../src/utils/birthHoroscope.ts';
import { EMPTY_BIRTH } from '../src/utils/birthMemory.ts';
import { getDailyTip } from '../src/utils/dailyTip.ts';
import { searchKnowledge } from '../src/utils/knowledgeSearch.ts';
import { getBirthNumbers, isValidBirthDate } from '../src/utils/numerology.ts';
import { movedTarotUrl } from '../src/utils/movedTarotUrl.ts';
import { getOwnStart } from '../src/utils/ownItems.ts';
import { getProfile } from '../src/utils/profile.ts';
import { getReadingStats } from '../src/utils/readingStats.ts';
import { KINDS, layersOf, ORB, parseStudio } from '../src/utils/studio.ts';

const TODAY = new Date(2026, 11, 27, 12);
const BIRTH = { ...EMPTY_BIRTH, day: '14', month: '3', year: '1987', hour: '7', minute: '35', city: 'Kraków' };

let count = 0;
function check(name: string, run: () => void) {
  try {
    run();
    count += 1;
  } catch (error) {
    console.error(`✗ ${name}\n${error instanceof Error ? error.message : error}`);
    process.exitCode = 1;
  }
}

const gap = (a: number, b: number) => Math.abs(((a - b + 540) % 360) - 180);

interface Reference {
  time: number;
  latitude: number;
  longitude: number;
  planets: number[];
  ascendant: number;
  midheaven: number;
  vertex: number;
  cusps: number[];
}

// Wzorzec wyliczony w Swiss Ephemeris; dopuszczamy jedną minutę kątową.
const charts: Reference[] = JSON.parse(
  fs.readFileSync(new URL('./reference-charts.json', import.meta.url), 'utf8')
);
check('kosmogram zgadza się ze Swiss Ephemeris', () => {
  for (const { time, latitude, longitude, ...expected } of charts) {
    const label = `${new Date(time).toISOString()} ${latitude}, ${longitude}`;
    const near = (name: string, a: number, b: number) =>
      assert.ok(gap(a, b) < 1 / 60, `${label}: ${name} ${a}, oczekiwano ${b}`);
    const chart = getHoroscope({ date: new Date(time), place: { latitude, longitude } }, 'placidus');
    chart.planets.forEach((planet, i) => near(planet.id, planet.longitude, expected.planets[i]));
    near('ascendent', chart.angles!.ascendant, expected.ascendant);
    near('medium coeli', chart.angles!.midheaven, expected.midheaven);
    near('vertex', chart.vertex!, expected.vertex);
    chart.cusps!.forEach((cusp, i) => near(`dom ${i + 1}`, cusp, expected.cusps[i]));
  }
});

check('czas lokalny uwzględnia zmianę czasu', () => {
  const utc = (month: number) =>
    localToUtc({ year: 2024, month, day: 10, hour: 12, minute: 0 }, 'Europe/Warsaw').getUTCHours();
  assert.equal(utc(1), 11);
  assert.equal(utc(7), 10);
});

check('tolerancja aspektów zawęża ich listę', () => {
  const counts = [ORB.min, 4, 8, ORB.max].map(
    (orb) => calculateHoroscope(BIRTH, orb).result!.horoscope.aspects.length
  );
  assert.deepEqual(counts, [...counts].sort((a, b) => a - b));
  assert.ok(counts[0] < counts[3]);
});

check('złe dane urodzenia nie wywracają obliczeń', () => {
  for (const change of [
    { day: '31', month: '2' },
    { day: 'x' },
    { hour: '' },
    { hour: '99' },
    { year: '1799' },
    { city: 'Atlantyda', timeZone: 'Zła/Strefa' },
  ]) {
    getProfile({ ...BIRTH, ...change });
  }
  assert.equal(isValidBirthDate({ day: 29, month: 2, year: 2023 }), false);
  assert.equal(isValidBirthDate({ day: 29, month: 2, year: 2024 }), true);
});

check('liczby z daty urodzenia', () => {
  // 14 + 3 + 1987 = 2004, a 2 + 0 + 0 + 4 = 6.
  assert.equal(getProfile(BIRTH)!.numbers.root, 6);
  assert.ok(getBirthNumbers({ day: 14, month: 3, year: 1987 }));
});

check('uszkodzone ustawienia koła wracają do domyślnych', () => {
  for (const raw of [null, 'x', 7, [], {}, { orb: 'x', layers: 3 }, { orb: 999 }]) {
    const memory = parseStudio(raw);
    assert.ok(memory.orb >= ORB.min && memory.orb <= ORB.max);
    for (const { id } of KINDS) {
      for (const isOn of Object.values(layersOf(memory, id))) assert.equal(typeof isOn, 'boolean');
    }
  }
});

check('strony dziedzin mają działające odnośniki i treść z danymi oraz bez nich', () => {
  for (const [id, groups] of Object.entries(DOMAIN_GROUPS)) {
    for (const { title, links } of groups) {
      assert.ok(title && links.length > 0, id);
      for (const link of links) {
        assert.ok(link?.label && link.text && link.to.startsWith('/'), `${id}, ${title}: ${JSON.stringify(link)}`);
      }
    }
    for (const profile of [null, getProfile(BIRTH)]) {
      const start = getOwnStart(id as keyof typeof DOMAIN_GROUPS, profile, TODAY);
      for (const item of start.items) assert.ok(item.title && item.text, `${id}: ${JSON.stringify(item)}`);
    }
  }
});

check('dawne adresy Talii, Rozkładów i Symboli prowadzą do zakładki Tarot', () => {
  for (const [old, now] of [
    ['/spis', { dzial: 'karty' }],
    ['/spis?grupa=all', { dzial: 'karty' }],
    ['/spis?grupa=wands', { dzial: 'karty', grupa: 'wands' }],
    ['/spis?grupa=notatki', { dzial: 'dziennik', widok: 'notatki' }],
    ['/spis?grupa=ostatnie', { dzial: 'dziennik', widok: 'ostatnie' }],
    ['/rozklady', { dzial: 'rozklady' }],
    ['/rozklady?dzial=Wszystkie', { dzial: 'rozklady' }],
    ['/rozklady?dzial=O%C5%9B%20czasu', { dzial: 'rozklady', rodzaj: 'Oś czasu' }],
    ['/rozklady?dzial=zapisane', { dzial: 'dziennik' }],
    ['/symbole', { dzial: 'symbole' }],
    ['/symbole?kategoria=wszystkie', { dzial: 'symbole' }],
    ['/symbole?szukaj=w%C4%85%C5%BC', { dzial: 'symbole', szukaj: 'wąż' }],
    ['/symbole?kategoria=mapa&karta=0-glupiec', { dzial: 'symbole', kategoria: 'mapa', karta: '0-glupiec' }],
  ] as const) {
    const [pathname, search = ''] = old.split('?');
    const [path, query] = movedTarotUrl(pathname, search).split('?');
    assert.equal(path, '/tarot');
    assert.deepEqual(Object.fromEntries(new URLSearchParams(query)), now, old);
  }
});

check('podpowiedź dnia losuje kolejne i zawsze jest pełna', () => {
  let tip = getDailyTip(BIRTH, TODAY)!;
  const seen = new Set<string>();
  for (let i = 0; i < 60; i += 1) {
    const next = getDailyTip(BIRTH, TODAY, tip)!;
    assert.ok(next.title && next.text && next.source && next.card && next.link.to.startsWith('/'));
    seen.add(next.id);
    tip = next;
  }
  assert.ok(seen.size > 3);
});

check('statystyki działają przy pustej historii', () => {
  getReadingStats([]);
});

check('wyszukiwarka zna horoskopy, rozkłady i pojęcia', () => {
  for (const query of ['ascendent', 'horoskop', 'krzyż celtycki', 'retrogradacja', 'vertex', 'numerologia', 'księżyc']) {
    assert.ok(searchKnowledge(query).length > 0, query);
  }
  assert.equal(searchKnowledge('zzzqqq').length, 0);
});

check('każdy żywioł kart ma opisane relacje', () => {
  for (const card of ALL_CARDS) {
    const own = card.esotericCorrespondences.primaryElement;
    assert.equal(ELEMENT_PAIRS.filter(({ pair }) => pair.some((name) => name === own)).length, 3, card.id);
  }
});

check('identyfikatory rozkładów są jednoznaczne', () => {
  assert.equal(new Set(TAROT_SPREADS.map(({ id }) => id)).size, TAROT_SPREADS.length);
});

if (!process.exitCode) console.log(`Obliczenia i odnośniki: ${count} z ${count} sprawdzeń zaliczone.`);
