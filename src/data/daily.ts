import type { AspectId } from '../utils/astrology';
import type { PlanetId } from './astrology/basics';

/**
 * Krótkie teksty horoskopów i podpowiedzi dnia. Własne opracowanie wyłącznie na podstawie książek
 * wymienionych w `BOOKS`, bez cytatów.
 */
export const BOOKS = {
  houses: 'J. R. Gałązkiewicz-Gołębiewska, „Podręcznik astrologii praktycznej”',
  intuitive: 'B. Esselmont, „Intuitive Tarot”',
  misterium: 'A. A. Chrzanowska, „Misterium Tarota”',
  tarok: 'W. Jóźwiak, „Tarok/tarot”',
} as const;

/** Księżyc w domach horoskopu, od pierwszego do dwunastego. */
export const MOON_IN_HOUSES: Array<{ title: string; text: string }> = [
  { title: 'Dzień po twojemu', text: 'Nastrój widać dziś na twarzy. Zacznij coś, zanim ktoś zacznie za ciebie.' },
  { title: 'Sprawdź, co ma wartość', text: 'Dobry dzień na rachunki i porządek w rzeczach. Zapytaj, co jest potrzebne, a co tylko uspokaja.' },
  { title: 'Zadzwoń, napisz, zapytaj', text: 'Słowa niosą dziś więcej uczuć niż zwykle. Załatw drobne sprawy i odezwij się do kogoś z bliska.' },
  { title: 'Bliżej domu', text: 'Najlepiej ładujesz siły we własnym kącie. Jedna rozmowa z rodziną może znaczyć dziś więcej niż cały plan.' },
  { title: 'Zrób coś dla radości', text: 'Fantazja ma dziś dobry dzień. Wróć do hobby albo spróbuj nowego, bez oceniania wyniku.' },
  { title: 'Małe rzeczy na miejsce', text: 'Uspokaja porządek i zwykła praca. Pomóż, ale nie bierz na siebie wszystkiego.' },
  { title: 'Dzień na dwoje', text: 'Dużo dowiesz się o sobie od drugiej osoby. Posłuchaj do końca, zanim odpowiesz.' },
  { title: 'Puść to, co się skończyło', text: 'Pora na przegrupowanie, a nie na ryzyko. Z większymi wydatkami i pożyczkami lepiej poczekać.' },
  { title: 'Szerszy widok', text: 'Ciągnie cię dalej: w książkę, w drogę, w wielkie pytania. Wybierz jedną myśl i sprawdź ją w praktyce.' },
  { title: 'Widać cię z daleka', text: 'Twoja praca zwraca dziś uwagę. Pokaż to, co jest porządnie przygotowane, resztę zostaw na później.' },
  { title: 'Poszukaj swoich', text: 'Wsparcie przychodzi od ludzi, z którymi dzielisz plany. Powiedz na głos, na co masz nadzieję.' },
  { title: 'Zwolnij bez wyrzutów', text: 'Ciało może prosić o dłuższy sen, a głowa o ciszę. Nie forsuj nowych spraw, same dojrzeją.' },
];

/** Co wnosi planeta, gdy przechodzi przez dom; zdanie kończy dziedzina tego domu. */
export const PASSAGES: Record<PlanetId, string> = {
  slonce: 'Kieruje uwagę na to, co dzieje się',
  ksiezyc: 'Na krótko porusza uczucia',
  merkury: 'Przynosi rozmowy, wiadomości i pomysły',
  wenus: 'Szuka zgody i przyjemności',
  mars: 'Dodaje energii i pośpiechu',
  jowisz: 'Otwiera możliwości i zachęca do rozmachu',
  saturn: 'Sprawdza, co jest solidne, i nagradza przygotowanie',
  uran: 'Wprowadza zmianę i swobodę',
  neptun: 'Budzi wyobraźnię i rozmywa granice',
  pluton: 'Prowadzi do głębokiej przebudowy',
};

export const ASPECT_DAY: Record<AspectId, string> = {
  koniunkcja: 'Obie siły działają dziś razem, więc temat trudno pominąć.',
  sekstyl: 'Sprzyjająca pora. Wystarczy wykonać pierwszy ruch.',
  trygon: 'Sprzyjająca pora. To, co zwykle wymaga starań, przychodzi łatwiej.',
  kwadratura: 'Coś może zgrzytać. Potraktuj to jako znak, gdzie potrzebna jest decyzja.',
  opozycja: 'Ktoś lub coś ciągnie w drugą stronę. Szukaj środka zamiast wygranej.',
};

/** Dziewięć liczb jako nastrój dnia; miejsce zerowe jest puste, żeby indeks był liczbą. */
export const NUMBER_DAYS: Array<{ keywords: string; text: string }> = [
  { keywords: '', text: '' },
  { keywords: 'początek, szansa, możliwości', text: 'Zrób pierwszy krok w sprawie, która czeka na lepszy moment.' },
  { keywords: 'równowaga, partnerstwo, dwie strony', text: 'Zanim wybierzesz, wysłuchaj drugiej strony. Razem pójdzie łatwiej.' },
  { keywords: 'twórczość, grupa, wzrost', text: 'Pokaż pomysł ludziom. W towarzystwie szybciej nabierze kształtu.' },
  { keywords: 'struktura, stabilność, konkret', text: 'Postaw na plan i porządek. Zrób jedną rzecz, której można dotknąć.' },
  { keywords: 'zmiana, niepokój, różnica zdań', text: 'Plan może się zachwiać. Zostaw w nim luz i nie bierz sporu do siebie.' },
  { keywords: 'rozmowa, współpraca, zgoda', text: 'Dobry dzień na pogodzenie się i wspólną pracę. Nie czekaj, aż druga strona odezwie się wcześniej.' },
  { keywords: 'namysł, ocena, wiedza', text: 'Zatrzymaj się i sprawdź, co już działa. Decyzja może poczekać na fakty.' },
  { keywords: 'działanie, wprawa, dokonanie', text: 'Masz już potrzebną wprawę. Weź się za to, co najważniejsze.' },
  { keywords: 'dojrzewanie, owoc, spełnienie', text: 'Doprowadź jedną rzecz do końca i ciesz się nią, zanim zaczniesz następną.' },
];
