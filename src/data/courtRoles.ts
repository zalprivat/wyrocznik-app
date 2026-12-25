import type { ElementName } from './elementPairs';
import type { SuitType } from '../types/tarot';

/** Karty dworskie jako role; opisy własne. Żywioły figur są takie jak w opisach kart. */

export const COURT_RANKS: Array<{ number: number; label: string; element: ElementName; role: string }> = [
  { number: 11, label: 'Paź', element: 'Ziemia', role: 'Uczy się i próbuje' },
  { number: 12, label: 'Rycerz', element: 'Ogień', role: 'Rusza i działa' },
  { number: 13, label: 'Królowa', element: 'Woda', role: 'Dojrzewa od środka' },
  { number: 14, label: 'Król', element: 'Powietrze', role: 'Ustala i prowadzi' },
];

export const COURT_SUITS: Array<{ suit: SuitType; label: string; element: ElementName }> = [
  { suit: 'wands', label: 'Buławy', element: 'Ogień' },
  { suit: 'cups', label: 'Kielichy', element: 'Woda' },
  { suit: 'swords', label: 'Miecze', element: 'Powietrze' },
  { suit: 'pentacles', label: 'Denary', element: 'Ziemia' },
];

/** Żywioł figury i żywioł koloru są ten sam. */
export const DOUBLE_ELEMENT: Record<ElementName, string> = {
  Ogień: 'Ogień jest tu podwójny: ogromny zapał, który potrzebuje celu.',
  Woda: 'Woda jest tu podwójna: głębokie czucie, które potrzebuje brzegów.',
  Powietrze: 'Powietrze jest tu podwójne: jasny umysł, któremu przyda się ciepło.',
  Ziemia: 'Ziemia jest tu podwójna: cierpliwość, której przyda się odrobina ruchu.',
};

export interface CourtRole {
  /** Część osoby, która pyta. */
  self: string;
  /** Sytuacja, bez udziału konkretnej osoby. */
  situation: string;
  excess: string;
  motto: string;
}

export const COURT_ROLES: Record<string, CourtRole> = {
  'paz-bulaw': { self: 'Ciekawość, która zapala się od jednej iskry i chce spróbować wszystkiego.', situation: 'Zaproszenie, pomysł na wyjazd albo pierwszy dzień czegoś nowego.', excess: 'Wiele rozpoczętych rzeczy i żadnej skończonej.', motto: 'Sprawdzę, co się stanie.' },
  'rycerz-bulaw': { self: 'Odwaga, która rusza, zanim powstanie plan.', situation: 'Nagłe przyspieszenie, podróż lub zmiana kierunku.', excess: 'Porzucanie sprawy, gdy tylko opadnie pierwsze podniecenie.', motto: 'Jedziemy, resztę ustalimy po drodze.' },
  'krolowa-bulaw': { self: 'Pewność siebie, która ogrzewa innych i zachęca ich do działania.', situation: 'Moment, w którym warto pokazać się z tym, co robisz.', excess: 'Potrzeba bycia w centrum i niecierpliwość wobec wolniejszych.', motto: 'Jest tu miejsce także dla ciebie.' },
  'krol-bulaw': { self: 'Umiejętność zarażania wizją i rozdzielania zadań.', situation: 'Przedsięwzięcie, które potrzebuje przywództwa i szerokiego spojrzenia.', excess: 'Wielkie plany narzucone ludziom, których nikt nie zapytał.', motto: 'Wiem, dokąd idziemy.' },
  'paz-kielichow': { self: 'Wrażliwość, która wciąż potrafi się zdziwić.', situation: 'Miła wiadomość, wyznanie albo pomysł, który przyszedł znikąd.', excess: 'Obrażanie się i życie w marzeniach zamiast w rozmowie.', motto: 'Coś mi mówi, że to ważne.' },
  'rycerz-kielichow': { self: 'Pójście za głosem serca, nawet gdy inni kręcą głową.', situation: 'Propozycja, zaproszenie lub gest, za którym stoi uczucie.', excess: 'Zakochanie w samym zakochaniu i obietnice bez pokrycia.', motto: 'Zrobię to, bo tak czuję.' },
  'krolowa-kielichow': { self: 'Zdolność słuchania, przy której inni przestają udawać.', situation: 'Czas opieki, bliskości i spokojnej rozmowy.', excess: 'Przejmowanie cudzych uczuć tak długo, aż brakuje miejsca na własne.', motto: 'Słyszę, czego nie mówisz.' },
  'krol-kielichow': { self: 'Spokój, który przyjmuje silne uczucia i nie daje się im ponieść.', situation: 'Spór, który może załagodzić ktoś dojrzały i życzliwy.', excess: 'Opanowanie, za którym chowa się to, co naprawdę boli.', motto: 'Czuję to i nadal steruję.' },
  'paz-mieczy': { self: 'Umysł, który pyta „dlaczego?” i sprawdza fakty.', situation: 'Nowa informacja, nauka albo rozmowa wymagająca czujności.', excess: 'Plotki, pochopne wnioski i spór dla samego sporu.', motto: 'Skąd to wiemy?' },
  'rycerz-mieczy': { self: 'Ambicja, która idzie prosto do celu i mówi, co myśli.', situation: 'Szybka decyzja, ostra wymiana zdań lub napięty termin.', excess: 'Słowa, które ranią, bo nikt ich wcześniej nie sprawdził.', motto: 'Powiem to teraz.' },
  'krolowa-mieczy': { self: 'Jasny osąd zbudowany na doświadczeniu i umiejętność stawiania granic.', situation: 'Chwila, w której trzeba nazwać rzeczy po imieniu.', excess: 'Dystans tak duży, że nikt nie próbuje go pokonać.', motto: 'Powiedzmy sobie prawdę.' },
  'krol-mieczy': { self: 'Myślenie według zasad, a nie nastroju.', situation: 'Umowa, zasady lub decyzja wymagająca bezstronności.', excess: 'Racja ważniejsza od człowieka.', motto: 'Najpierw fakty, potem wyrok.' },
  'paz-denarow': { self: 'Skupienie na nauce i radość z pierwszych efektów.', situation: 'Kurs, oferta albo plan, który da się sprawdzić na małą skalę.', excess: 'Wieczne przygotowania i odkładanie pierwszego kroku.', motto: 'Zacznę od podstaw.' },
  'rycerz-denarow': { self: 'Wytrwałość, która codziennie robi to, co trzeba.', situation: 'Długa praca bez fajerwerków, ale z pewnym skutkiem.', excess: 'Trzymanie się rutyny, która przestała służyć.', motto: 'Powoli, ale do końca.' },
  'krolowa-denarow': { self: 'Praktyczna troska: ciepły posiłek, porządek i rozsądny budżet.', situation: 'Dbanie o dom, zasoby i codzienne wygody.', excess: 'Obsługiwanie wszystkich i zapominanie o sobie.', motto: 'Usiądź, zaraz coś na to zaradzimy.' },
  'krol-denarow': { self: 'Umiejętność budowania czegoś trwałego i dzielenia się tym.', situation: 'Stabilna firma, dojrzała inwestycja lub sprawa, która daje oparcie.', excess: 'Mierzenie wartości ludzi i spraw pieniędzmi.', motto: 'To ma służyć przez lata.' },
};
