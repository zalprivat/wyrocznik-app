import type { AiQuestion } from './chat';

/** Polecenia krótkich podsumowań. Układ jest stały, bo strona składa z niego gotową sekcję. */

const summary = (lead: string, parts: Array<[title: string, content: string]>): AiQuestion => ({
  label: 'Podsumowanie',
  prompt: [
    'Napisz krótkie podsumowanie, najwyżej 170 słów. Trzymaj się dokładnie tego układu i nie dodawaj innych nagłówków ani wstępu.',
    `Na początku, bez nagłówka: ${lead}`,
    ...parts.map(([title, content]) => `## ${title}\n${content}`),
  ].join('\n\n'),
});

const KEY_CARDS =
  'Lista dwóch lub trzech najważniejszych kart. Każdy wiersz w postaci: - **Nazwa karty**: jedno zdanie, co wnosi tutaj.';

export const SPREAD_SUMMARY = summary(
  'jedno lub dwa zdania, które wprost odpowiadają na pytanie osoby.',
  [
    ['Główny wątek', 'Dwa lub trzy zdania o tym, jak karty łączą się ze sobą i gdzie jest napięcie.'],
    ['Następny krok', 'Jedno konkretne działanie na najbliższe dni i jedno pytanie do namysłu.'],
    ['Karty, które prowadzą', KEY_CARDS],
  ]
);

export const HOROSCOPE_SUMMARY = summary('jedno lub dwa zdania o głównym temacie horoskopu.', [
  ['Oparcie', 'Dwa zdania o tym, co w tym układzie przychodzi łatwo i z czego wynika.'],
  ['Napięcie', 'Dwa zdania o najważniejszym napięciu i o tym, jak można z niego korzystać.'],
  ['Na teraz', 'Jedno zdanie o najważniejszym dzisiejszym tranzycie i jedno pytanie do namysłu.'],
]);

export const NUMBERS_SUMMARY = summary('jedno lub dwa zdania, które łączą wszystkie karty i liczby.', [
  ['Wspólny motyw', 'Dwa zdania o tym, co się w nich powtarza i co się wspiera.'],
  ['Ten rok', 'Jedno zdanie o tym, co wnosi karta roku, i jedno pytanie do namysłu.'],
  ['Karty, które prowadzą', KEY_CARDS],
]);

export const CARD_SUMMARY = summary('jedno zdanie, które oddaje sedno karty w oglądanej pozycji.', [
  ['Po czym ją poznać', 'Dwa zdania: jak ta karta wygląda w zwykłym dniu. Podaj przykład.'],
  ['Szczegół obrazu', 'Jeden symbol z karty i to, co zmienia w jej odczytaniu.'],
  ['Na dziś', 'Jedna mała rzecz do zrobienia i jedno pytanie do namysłu.'],
]);

export const HISTORY_SUMMARY = summary('jedno lub dwa zdania o tym, co najbardziej łączy te odczyty.', [
  ['Co wraca', 'Dwa zdania o powtarzających się tematach. Zaznacz, co może być przypadkiem.'],
  ['Następne pytanie', 'Jedno pytanie, które warto teraz zadać kartom.'],
  ['Karty, które wracają', KEY_CARDS],
]);
