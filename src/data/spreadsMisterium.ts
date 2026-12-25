import type { SlotFocusDomain, SpreadSlot, TarotSpread } from '../types/spreads';

/**
 * 17 rozkładów na podstawie układów z książki Alli Alicji Chrzanowskiej
 * „Misterium Tarota. Arkana Wielkie”, z własnymi opisami pozycji.
 * Karta osoby (sygnifikator) nie zajmuje numerowanego miejsca; wspomina o niej opis rozkładu.
 */

type SlotTuple = [
  x: number,
  y: number,
  focus: SlotFocusDomain,
  label: string,
  meaning: string,
  question: string,
];

/** Numer pozycji wynika z kolejności na liście. */
function slots(rows: SlotTuple[]): SpreadSlot[] {
  return rows.map(([x, y, focus, label, meaning, question], index) => ({
    position: index + 1,
    label,
    meaning,
    question,
    focus,
    x,
    y,
  }));
}

const SOURCE = 'Alla Alicja Chrzanowska, „Misterium Tarota”';

const MONTHS: Array<[name: string, theme: string]> = [
  ['Styczeń', 'początek roku i to, co wnosisz z poprzedniego'],
  ['Luty', 'sprawy, które dojrzewają jeszcze pod śniegiem'],
  ['Marzec', 'pierwszy ruch i nowe inicjatywy'],
  ['Kwiecień', 'zasiew: relacje, plany i umowy'],
  ['Maj', 'rozkwit, przyjemność i to, co się rozwija'],
  ['Czerwiec', 'połowa drogi i pierwsze efekty'],
  ['Lipiec', 'pełnia sił i kontakt z ludźmi'],
  ['Sierpień', 'zbiory i odpoczynek'],
  ['Wrzesień', 'porządkowanie i powrót do obowiązków'],
  ['Październik', 'wyważenie i trudniejsze rozmowy'],
  ['Listopad', 'pożegnania i głębsze przemyślenia'],
  ['Grudzień', 'podsumowanie i bliskość'],
];

/** Układ kolejnych kart Wojciecha Jóźwiaka z „Tarok/tarot. Pełny przegląd znaczeń kart”, opisy własne. */
export const TAROK_SPREAD: TarotSpread = {
  id: 'kolejne-karty', name: 'Kolejne karty', category: 'Diagnoza i rada', source: 'Wojciech Jóźwiak, „Tarok/tarot”',
  purpose: 'Karta po karcie, aż odpowiedź będzie pełna',
  boardHeight: 1.5,
  description:
    'Pozycje mają stałe znaczenia, a liczba kart jest zmienna. Umów się ze sobą, ile kart odkryjesz: jedną, trzy, sześć, dziewięć, dwanaście albo trzynaście. Trzy pierwsze mówią, co się dzieje, na co uważać i co zrobić. Karty kładzie się prosto, bo trudniejszą stronę sprawy opisuje osobne, drugie miejsce.',
  sampleQuestions: ['Co naprawdę dzieje się w tej sprawie?', 'Jak podejść do nowego zadania?', 'Dokąd prowadzą moje obecne plany?'],
  slots: slots([
    [20, 12, 'present', 'Istota sprawy', 'Ogólny obraz i soczewka, przez którą czyta się wszystkie następne karty.', 'O czym to jest naprawdę?'],
    [50, 12, 'warning', 'Ostrzeżenie', 'Trudniejsza strona sprawy. Kartę czyta się tu od strony jej słabości.', 'Na co mam uważać?'],
    [80, 12, 'advice', 'Co robić', 'Postawa lub krok, który pomaga.', 'Jak najlepiej postąpić?'],
    [20, 37, 'past', 'Ciężar przeszłości', 'Dawne nawyki i doświadczenia oraz to, co stanie się, gdy nic nie zmienisz.', 'Co ciągnę za sobą?'],
    [50, 37, 'person', 'Inni', 'Partnerzy, sojusznicy i osoby po drugiej stronie sprawy.', 'Kto bierze w tym udział?'],
    [80, 37, 'future', 'Najbliższa przyszłość', 'To, co wynika z obecnych planów i działań.', 'Dokąd to zmierza?'],
    [12.5, 62, 'general', 'Niespodzianka', 'Coś z zewnątrz, czego nie ma w planie.', 'Co może mnie zaskoczyć?'],
    [37.5, 62, 'general', 'To, co pozostanie', 'Stały element, tak oczywisty, że łatwo go przeoczyć.', 'Co się nie zmieni?'],
    [62.5, 62, 'work', 'Mistrzostwo', 'Umiejętność lub kierunek warty rozwijania.', 'W czym mogę dojrzewać?'],
    [87.5, 62, 'general', 'Wpływ na innych', 'Ślad, jaki twoje działanie zostawi u ludzi.', 'Co wnoszę w życie innych?'],
    [20, 87, 'general', 'Niewykorzystane', 'Szansa, która się rozprasza, albo złudzenie, któremu ulegasz.', 'Co mi się wymyka?'],
    [50, 87, 'spiritual', 'Klucz do całości', 'Wskazówka, jak spojrzeć na rozkład jeszcze raz.', 'O co naprawdę pytam?'],
    [80, 87, 'future', 'Dalszy horyzont', 'Sprawy odłożone w czasie i zalążek następnego początku.', 'Co dojrzeje później?'],
  ]),
  pairs: [
    { a: 1, b: 12, title: 'Pytanie i klucz', meaning: 'Pierwsza karta nazywa sprawę, dwunasta poprawia sposób patrzenia na nią.' },
    { a: 2, b: 3, title: 'Ostrzeżenie i rada', meaning: 'Czego unikać i co zrobić zamiast tego.' },
    { a: 6, b: 13, title: 'Bliżej i dalej', meaning: 'Najbliższy skutek obok tego, co przyjdzie później.' },
  ],
};

export const MISTERIUM_SPREADS: TarotSpread[] = [
  {
    id: 'cztery-strony-swiata', name: 'Cztery strony świata', category: 'Diagnoza i rada', source: SOURCE,
    purpose: 'Krótka rada: co robić, a czego unikać',
    description:
      'Cztery karty tworzą krzyż. Pierwsza nazywa sprawę, dwie następne ustawiają obok siebie zachowanie niekorzystne i pomocne, a ostatnia pokazuje, dokąd to prowadzi. Rozkład sprawdza się, gdy potrzebujesz wskazówki, a nie długiej analizy.',
    sampleQuestions: ['Jak zachować się w tej rozmowie?', 'Czego nie robić w najbliższym tygodniu?', 'Jak mądrze pomóc bliskiej osobie?'],
    slots: slots([
      [18, 50, 'present', 'Zagadnienie', 'Istota sprawy, czasem inna niż ta, o którą pytasz.', 'O co tu naprawdę chodzi?'],
      [82, 50, 'warning', 'Czego nie robić', 'Reakcja lub nawyk, który pogorszy sytuację.', 'Jaki odruch powinienem powstrzymać?'],
      [50, 18, 'advice', 'Co robić', 'Postawa, która otwiera drogę do rozwiązania.', 'Jaki krok ma teraz sens?'],
      [50, 78, 'future', 'Rezultat', 'Prawdopodobny skutek pójścia za radą.', 'Dokąd to mnie zaprowadzi?'],
    ]),
    pairs: [
      { a: 2, b: 3, title: 'Odruch i rada', meaning: 'Porównaj obie karty. Często pokazują tę samą energię użytą źle i dobrze.' },
      { a: 1, b: 4, title: 'Od pytania do skutku', meaning: 'Różnica między tymi kartami mówi, ile naprawdę może się zmienić.' },
    ],
  },
  {
    id: 'szesc-kart', name: 'Sześć kart', category: 'Duchowość i rozwój', source: SOURCE,
    purpose: 'Co w sobie lubię, a co przed sobą ukrywam',
    description:
      'Ten rozkład wykonuje się z odkrytymi kartami. Obejrzyj Wielkie Arkana i wybierz trzy, które podobają ci się najbardziej, oraz trzy, które odrzucają. Pierwsze mówią o cechach uświadomionych, drugie o tym, co wypierasz. Im silniejsza niechęć, tym ważniejsza wiadomość.',
    sampleQuestions: ['Co w sobie akceptuję?', 'Która moja cecha drażni mnie u innych?', 'Czego nie chcę o sobie wiedzieć?'],
    boardHeight: 1.1,
    slots: slots([
      [18, 26, 'general', 'Najbliższa karta', 'Obraz, z którym utożsamiasz się najchętniej.', 'Co w tej postaci jest moje?'],
      [50, 26, 'person', 'Druga ulubiona', 'Zdolność, z której już korzystasz.', 'Gdzie na co dzień używam tej siły?'],
      [82, 26, 'advice', 'Trzecia ulubiona', 'Cecha, którą cenisz i chcesz rozwijać.', 'Czego jeszcze mogę się od niej nauczyć?'],
      [18, 74, 'warning', 'Najmocniejszy sprzeciw', 'Treść odsunięta najdalej od świadomości.', 'Co dokładnie mnie w niej odpycha?'],
      [50, 74, 'spiritual', 'Druga odrzucona', 'Potrzeba lub lęk, do których trudno się przyznać.', 'Kiedy ostatnio zdarzyło mi się właśnie tak zachować?'],
      [82, 74, 'advice', 'Trzecia odrzucona', 'Ukryta siła, która czeka na zgodę.', 'Do czego mogłaby mi się przydać?'],
    ]),
    pairs: [
      { a: 1, b: 4, title: 'Światło i cień', meaning: 'Najbardziej lubiana i najbardziej odrzucana karta często opisują dwa bieguny tej samej sprawy.' },
      { a: 3, b: 6, title: 'Kierunek rozwoju', meaning: 'To, co chcesz rozwijać, może wymagać przyjęcia tego, co odrzucasz.' },
    ],
  },
  {
    id: 'decyzja', name: 'Dwie drogi', category: 'Decyzja i odpowiedź', source: SOURCE,
    purpose: 'Porównanie dwóch możliwości',
    description:
      'Każda kolumna opisuje jedną możliwość: jej stan, radę i wynik. Zanim wyłożysz karty, nazwij obie drogi na głos i nie zmieniaj ich w trakcie. Porównuj karty poziomo, parami, a dopiero potem całe kolumny. Kartę osoby możesz położyć pośrodku.',
    sampleQuestions: ['Zostać czy odejść z pracy?', 'Którą ofertę wybrać?', 'Przeprowadzić się teraz czy za rok?'],
    slots: slots([
      [75, 17, 'present', 'Pierwsza droga: stan', 'Jak ta możliwość wygląda dzisiaj, bez upiększeń.', 'Co już o niej wiem?'],
      [75, 50, 'advice', 'Pierwsza droga: rada', 'Czego wymaga od ciebie jej wybór.', 'Co muszę dać z siebie?'],
      [75, 83, 'future', 'Pierwsza droga: wynik', 'Prawdopodobny skutek tej decyzji.', 'Dokąd prowadzi?'],
      [25, 17, 'present', 'Druga droga: stan', 'Obecny kształt drugiej możliwości.', 'Co przyciąga mnie w tej stronie?'],
      [25, 50, 'advice', 'Druga droga: rada', 'Warunek, od którego zależy jej powodzenie.', 'Na co muszę się zgodzić?'],
      [25, 83, 'future', 'Druga droga: wynik', 'Prawdopodobny skutek tego wyboru.', 'Kim będę na końcu tej drogi?'],
    ]),
    pairs: [
      { a: 1, b: 4, title: 'Punkt wyjścia', meaning: 'Która możliwość opiera się na faktach, a która na nadziei?' },
      { a: 2, b: 5, title: 'Cena', meaning: 'Porównaj wysiłek, jakiego wymaga każda z dróg.' },
      { a: 3, b: 6, title: 'Dwa finały', meaning: 'Sprawdź, który wynik lepiej zgadza się z twoimi wartościami.' },
    ],
  },
  {
    id: 'siedem-perel-izydy', name: 'Siedem pereł Izydy', category: 'Diagnoza i rada', source: SOURCE,
    purpose: 'Rozwiązanie jednej, konkretnej sprawy',
    description:
      'Siedem kart otacza środek jak perły na nici. Rozkład najlepiej odpowiada na pytanie o jedną sprawę i pokazuje, co jej sprzyja, co przeszkadza i jaki wpływ będzie miało zakończenie. Kartę osoby kładzie się przed pierwszą perłą.',
    sampleQuestions: ['Jak rozwiązać ten spór?', 'Co stoi na przeszkodzie temu projektowi?', 'Jaki będzie skutek tej zmiany?'],
    slots: slots([
      [50, 12, 'past', 'Tło', 'Okoliczności, z których wyrosła sprawa.', 'Od czego to się zaczęło?'],
      [80, 69, 'present', 'Stan obecny', 'Jak sprawa wygląda w tej chwili.', 'Na czym stoję?'],
      [20, 69, 'advice', 'Rozwiązanie', 'Sposób, który ma największe szanse.', 'Co naprawdę pomoże?'],
      [50, 88, 'future', 'Najbliższa przyszłość', 'Wydarzenia, które nadejdą jako pierwsze.', 'Czego mogę się wkrótce spodziewać?'],
      [20, 31, 'person', 'Otoczenie', 'Wpływ ludzi, którzy są blisko.', 'Kto i jak oddziałuje na tę sprawę?'],
      [80, 31, 'warning', 'Siły przeciwne', 'Opór z zewnątrz albo własna wątpliwość.', 'Co mnie zatrzymuje?'],
      [50, 50, 'general', 'Rezultat', 'Wynik i ślad, jaki pozostawi w twoim życiu.', 'Co zmieni we mnie to zakończenie?'],
    ]),
    pairs: [
      { a: 5, b: 6, title: 'Pomoc i opór', meaning: 'Zobacz, czy przeszkoda nie pochodzi od tych samych osób, które chcą dobrze.' },
      { a: 3, b: 7, title: 'Sposób i wynik', meaning: 'Rezultat zależy od tego, czy pójdziesz za kartą rozwiązania.' },
    ],
  },
  {
    id: 'podkowa', name: 'Podkowa', category: 'Oś czasu', source: SOURCE,
    purpose: 'Przebieg sprawy od przeszłości do wyniku',
    description:
      'Siedem kart układa się w podkowę otwartą ku górze, jak nad drzwiami domu. Lewe ramię schodzi z przeszłości, prawe wznosi się ku wynikowi, a na dole leży rada, wokół której wszystko się obraca.',
    sampleQuestions: ['Jak rozwinie się ta sytuacja?', 'Co zrobić, by sprawa poszła dobrze?', 'Na kogo mogę liczyć?'],
    slots: slots([
      [12, 13, 'past', 'Przeszłość', 'Zdarzenia, które wciąż wpływają na sprawę.', 'Co z przeszłości jest nadal żywe?'],
      [16, 48, 'present', 'Teraźniejszość', 'Obecny układ sił.', 'Co jest faktem dzisiaj?'],
      [26, 84, 'future', 'Rozwój', 'Kierunek, w którym sprawa zmierza sama z siebie.', 'Co się stanie, jeśli nic nie zrobię?'],
      [50, 87, 'advice', 'Rada', 'Najlepszy sposób postępowania.', 'Co zależy ode mnie?'],
      [74, 84, 'person', 'Otoczenie', 'Postawa ludzi, których dotyczy sprawa.', 'Co myślą i czego chcą inni?'],
      [84, 48, 'warning', 'Trudności', 'Przeszkoda, z którą trzeba się liczyć.', 'Na co mam uważać?'],
      [88, 13, 'future', 'Rezultat', 'Prawdopodobne zakończenie.', 'Czym to się skończy?'],
    ]),
    pairs: [
      { a: 1, b: 7, title: 'Dwa końce podkowy', meaning: 'Porównaj punkt wyjścia z wynikiem, by zobaczyć sens całej drogi.' },
      { a: 3, b: 4, title: 'Bieg spraw i wybór', meaning: 'Rada jest potrzebna tam, gdzie samoczynny rozwój ci nie odpowiada.' },
      { a: 5, b: 6, title: 'Ludzie i przeszkody', meaning: 'Sprawdź, czy trudność ma twarz konkretnej osoby.' },
    ],
  },
  {
    id: 'dolek-zyciowy', name: 'Dołek życiowy', category: 'Diagnoza i rada', source: SOURCE,
    purpose: 'Zrozumienie gorszego okresu i drogi z niego',
    description:
      'Karty schodzą w dół, zatrzymują się na dnie i wracają w górę. Pierwsze trzy opowiadają, jak do tego doszło, czwarta nazywa punkt krytyczny, a trzy ostatnie pokazują wyjście. Rozkład służy zrozumieniu, dlatego nie zastąpi rozmowy ze specjalistą, jeśli smutek trwa długo.',
    sampleQuestions: ['Skąd wziął się ten trudny czas?', 'Co pomoże mi stanąć na nogi?', 'Czego uczy mnie ten kryzys?'],
    slots: slots([
      [9, 14, 'past', 'Dalsza przeszłość', 'Dawne źródło obecnego stanu.', 'Kiedy naprawdę zaczęło się to zmęczenie?'],
      [22, 38, 'past', 'Ostatnie tygodnie', 'Napięcie, które się gromadziło.', 'Co umknęło mi po drodze?'],
      [35, 62, 'present', 'Ostatnie wydarzenia', 'Zdarzenie, które przelało czarę.', 'Co było ostatnią kroplą?'],
      [50, 86, 'warning', 'Punkt krytyczny', 'Istota kryzysu i to, co w nim najtrudniejsze.', 'Czego najbardziej się boję?'],
      [65, 62, 'general', 'Co pomoże', 'Wpływ, który ułatwi wyjście.', 'Skąd nadejdzie wsparcie?'],
      [78, 38, 'advice', 'Co zrobić', 'Pierwszy realny krok w górę.', 'Co mogę zrobić już teraz?'],
      [91, 14, 'future', 'Rezultat', 'Stan po wyjściu z trudnego okresu.', 'Co zyskam, przechodząc przez to?'],
    ]),
    pairs: [
      { a: 3, b: 5, title: 'Upadek i podpora', meaning: 'Pomoc bywa odpowiedzią dokładnie na to, co przelało czarę.' },
      { a: 1, b: 7, title: 'Przed i po', meaning: 'Zestawienie pokazuje, czego nauczył cię ten czas.' },
      { a: 4, b: 6, title: 'Dno i odbicie', meaning: 'Krok w górę staje się możliwy, gdy nazwiesz lęk z czwartej karty.' },
    ],
  },
  {
    id: 'nieskonczonosc', name: 'Nieskończoność', category: 'Relacje i harmonia', source: SOURCE,
    purpose: 'Sprawa, w której uczestniczą dwie strony',
    description:
      'Karty układają się w stojącą ósemkę. Dolna pętla pokazuje sytuację i jej rozwój, górna przeszkody i nastawienie drugiej osoby. Pośrodku, gdzie pętle się krzyżują, leży ostateczny wynik.',
    sampleQuestions: ['Co dzieje się między nami?', 'Jak druga strona widzi tę sprawę?', 'Co przyniesie nam ta współpraca?'],
    slots: slots([
      [16, 69, 'present', 'Sytuacja', 'Obecny stan sprawy lub relacji.', 'Jak jest naprawdę?'],
      [32, 89, 'general', 'Nadzieje i obawy', 'To, czego pragniesz, i to, czego się boisz.', 'Czego oczekuję po cichu?'],
      [16, 31, 'warning', 'Przeszkody', 'Czynnik, który utrudnia porozumienie.', 'Co staje między nami?'],
      [32, 11, 'past', 'Punkt wyjścia', 'Podstawa, na której oparła się ta sprawa.', 'Z czym w to weszliśmy?'],
      [68, 89, 'future', 'Rozwój', 'Naturalny dalszy ciąg.', 'W którą stronę to się toczy?'],
      [84, 69, 'advice', 'Co to da', 'Korzyść lub nauka płynąca z tej drogi.', 'Co mogę z tego wynieść?'],
      [84, 31, 'person', 'Druga strona', 'Nastawienie i potrzeby drugiej osoby.', 'Czego chce ta druga osoba?'],
      [68, 11, 'future', 'Możliwy rezultat', 'Wynik, jeśli nic się nie zmieni.', 'Do czego prowadzą obecne zachowania?'],
      [50, 50, 'general', 'Ostateczny wynik', 'Finał uwzględniający obie strony.', 'Co zostanie z tego na dłużej?'],
    ]),
    pairs: [
      { a: 2, b: 7, title: 'Ja i ty', meaning: 'Porównaj swoje oczekiwania z nastawieniem drugiej osoby.' },
      { a: 8, b: 9, title: 'Możliwe i ostateczne', meaning: 'Różnica między kartami to przestrzeń na zmianę.' },
      { a: 3, b: 6, title: 'Trudność i korzyść', meaning: 'Zobacz, czy to, co przeszkadza, nie jest zarazem nauką.' },
    ],
  },
  {
    id: 'tajemnica-kaplanki', name: 'Tajemnica Najwyższej Kapłanki', category: 'Duchowość i rozwój', source: SOURCE,
    purpose: 'To, co zostało ukryte, i odpowiedź na pytanie „dlaczego”',
    description:
      'Przed tasowaniem wyjmij z talii Kapłankę i połóż ją w środku górnej części, między kartami 1 i 2. Strzeże ona sprawy, której nie rozumiesz. Rozkład pokazuje, co już widać, co pozostaje w cieniu i kiedy zasłona się uchyli. Służy do poznawania własnych tajemnic, a nie śledzenia cudzych.',
    sampleQuestions: ['Czego nie dostrzegam w tej sprawie?', 'Dlaczego to się powtarza?', 'Co próbuje mi powiedzieć przeczucie?'],
    slots: slots([
      [20, 37, 'present', 'Temat, pierwsza część', 'Widoczna strona tajemnicy.', 'O czym właściwie jest ta zagadka?'],
      [80, 37, 'present', 'Temat, druga część', 'Uzupełnienie, bez którego obraz jest niepełny.', 'Jakiego fragmentu brakuje?'],
      [50, 12, 'general', 'Główny wpływ', 'Siła odczuwalna tu i teraz.', 'Co najmocniej działa na tę sprawę?'],
      [20, 12, 'advice', 'Siły pomocne', 'Wsparcie w odkrywaniu prawdy.', 'Kto lub co mi pomoże?'],
      [80, 12, 'warning', 'Siły przeciwne', 'To, co zaciemnia obraz.', 'Co mnie zwodzi?'],
      [20, 87, 'spiritual', 'W cieniu', 'Treść, która nadal pozostaje ukryta.', 'Na co jest jeszcze za wcześnie?'],
      [80, 87, 'future', 'Ujawnione', 'To, co wkrótce wyjdzie na jaw.', 'Co stanie się jasne?'],
      [50, 87, 'advice', 'Droga', 'Kierunek, który warto obrać.', 'Dokąd iść z tą wiedzą?'],
      [50, 62, 'spiritual', 'Dlaczego', 'Głębszy powód całej sytuacji.', 'Po co mi to doświadczenie?'],
    ]),
    pairs: [
      { a: 6, b: 7, title: 'Cień i światło', meaning: 'To, co się odsłania, rzuca światło na to, co pozostanie zakryte.' },
      { a: 4, b: 5, title: 'Pomoc i mgła', meaning: 'Sprawdź, czy źródło pomocy i zamętu nie jest tym samym.' },
      { a: 8, b: 9, title: 'Droga i sens', meaning: 'Kierunek nabiera wagi, gdy znasz odpowiedź na pytanie „dlaczego”.' },
    ],
  },
  {
    id: 'krzyz-celtycki-dziewiec-kart', name: 'Krzyż celtycki, wariant z dziewięciu kart', category: 'Diagnoza i rada', source: SOURCE,
    purpose: 'Krótsza wersja klasycznego krzyża',
    description:
      'Kartę osoby kładzie się w środku krzyża, dlatego żadna karta jej nie przecina. Ramiona pokazują wpływy, przeszłość i prawdopodobny wynik, a prawą kolumnę czyta się od dołu do góry: od dodatkowych informacji po zmianę, jaką sprawa wywoła w tobie.',
    sampleQuestions: ['Co wpływa na moją sytuację?', 'Jaki mam wpływ na wynik?', 'Czego ktoś mi nie mówi?'],
    slots: slots([
      [37, 63, 'general', 'Wpływ z zewnątrz', 'Okoliczności niezależne od ciebie.', 'Co przychodzi do mnie ze świata?'],
      [37, 87, 'love', 'Uczucia i potrzeby', 'To, co czujesz pod powierzchnią.', 'Czego mi trzeba?'],
      [13, 38, 'past', 'Przeszłość', 'Doświadczenie, na którym opiera się sprawa.', 'Co mnie tu przyprowadziło?'],
      [37, 13, 'future', 'Prawdopodobny wynik', 'Rozwój przy obecnym kursie.', 'Dokąd to zmierza?'],
      [61, 38, 'future', 'Wynik ostateczny', 'Zakończenie całego procesu.', 'Jak się to domknie?'],
      [88, 87, 'general', 'Dodatkowe informacje', 'Szczegół, który łatwo przeoczyć.', 'Co jeszcze powinienem wiedzieć?'],
      [88, 63, 'person', 'Twój wpływ', 'To, co sam wnosisz do sprawy.', 'Co zależy ode mnie?'],
      [88, 38, 'warning', 'Ukrywane', 'Sprawa przemilczana przez ciebie lub innych.', 'O czym nikt nie mówi?'],
      [88, 13, 'spiritual', 'Ślad w tobie', 'Jak doświadczenie zmieni twoją osobowość.', 'Kim się przez to stanę?'],
    ]),
    pairs: [
      { a: 1, b: 7, title: 'Świat i ja', meaning: 'Oddziel to, co narzucone, od tego, co możesz zmienić.' },
      { a: 4, b: 5, title: 'Prawdopodobne i ostateczne', meaning: 'Pierwszy wynik bywa tylko etapem drugiego.' },
      { a: 2, b: 8, title: 'Uczucia i milczenie', meaning: 'Przemilczana sprawa często dotyczy niewypowiedzianej potrzeby.' },
    ],
  },
  {
    id: 'przelom', name: 'Przełom', category: 'Cykl i przestrzeń', source: SOURCE,
    purpose: 'Zmiana, która właśnie się zaczyna',
    description:
      'Rozkład na czas, gdy czujesz, że coś się kończy, a jeszcze nie widać, co nadejdzie. Trzy pierwsze karty są sercem układu i pokazują, co napędza zmianę. Pozostałe opisują wpływy trwałe i chwilowe, a karta na szczycie to najszersza perspektywa.',
    sampleQuestions: ['Co właściwie się zmienia w moim życiu?', 'Co popycha mnie do zmiany?', 'Które wpływy zaraz miną?'],
    slots: slots([
      [50, 50, 'general', 'Główna siła zmiany', 'Najważniejszy powód przełomu.', 'Co naprawdę się we mnie poruszyło?'],
      [34, 70, 'past', 'Druga siła zmiany', 'Doświadczenie, które dojrzało do zmiany.', 'Co nie mieści się już w dawnym życiu?'],
      [66, 70, 'future', 'Trzecia siła zmiany', 'Pragnienie, które ciągnie naprzód.', 'Ku czemu idę?'],
      [22, 90, 'present', 'Istotny czynnik wewnętrzny', 'Twoja postawa wobec zmiany.', 'Jak się na to przygotowuję?'],
      [12, 50, 'present', 'Istotny czynnik zewnętrzny', 'Warunki, z którymi trzeba się liczyć.', 'Jakie są realia?'],
      [24, 30, 'person', 'Wpływ ludzi', 'Kto teraz oddziałuje na twoje decyzje.', 'Czyj głos słyszę najgłośniej?'],
      [76, 30, 'work', 'Wpływ okoliczności', 'Sprawy zawodowe i codzienne.', 'Co z codzienności nadaje tempo?'],
      [88, 50, 'warning', 'Przelotna trudność', 'Kłopot, który minie sam.', 'Czym nie warto się teraz przejmować?'],
      [78, 90, 'advice', 'Przelotna szansa', 'Okazja, która nie będzie czekać.', 'Z czego skorzystać od razu?'],
      [50, 10, 'spiritual', 'Karta losu', 'Sens przełomu widziany z dystansu.', 'Do czego potrzebna jest mi ta zmiana?'],
    ]),
    pairs: [
      { a: 2, b: 3, title: 'Pchnięcie i przyciąganie', meaning: 'Zobacz, czy bardziej uciekasz od dawnego, czy idziesz ku nowemu.' },
      { a: 8, b: 9, title: 'To, co mija', meaning: 'Obie karty mówią o krótkim czasie, dlatego nie buduj na nich całego planu.' },
      { a: 1, b: 10, title: 'Przyczyna i sens', meaning: 'Pierwsza karta odpowiada na „dlaczego”, ostatnia na „po co”.' },
    ],
  },
  {
    id: 'zakret-zyciowy', name: 'Zakręt życiowy', category: 'Cykl i przestrzeń', source: SOURCE,
    purpose: 'Przygotowanie do poważnej decyzji lub zmiany',
    description:
      'Karty prowadzą prostą drogą, a potem skręcają. Dwie pierwsze opisują sytuację, trzy następne najbliższy czas, a za zakrętem leżą trzy karty wyniku. Kartę osoby kładzie się na końcu górnego rzędu.',
    sampleQuestions: ['Co czeka mnie po tej zmianie?', 'Jak przygotować się do przeprowadzki lub nowej pracy?', 'Czego nie da się już uniknąć?'],
    slots: slots([
      [12, 13, 'present', 'Sytuacja zewnętrzna', 'Co dzieje się teraz w twoim życiu.', 'Jakie są fakty?'],
      [34, 13, 'present', 'Sytuacja wewnętrzna', 'Jak to przeżywasz.', 'Co czuję wobec tych faktów?'],
      [34, 38, 'future', 'Pierwszy odcinek', 'Najbliższe wydarzenia.', 'Co nastąpi najpierw?'],
      [34, 63, 'future', 'Drugi odcinek', 'Dalszy ciąg i pierwsze skutki.', 'Co się zmieni po pierwszym kroku?'],
      [34, 88, 'advice', 'Zakręt', 'Chwila, w której trzeba zdecydować.', 'Gdzie wybieram kierunek?'],
      [56, 88, 'person', 'Czas i ludzie', 'Tempo zmian oraz ich tło społeczne.', 'Kogo to dotyczy i jak szybko?'],
      [12, 88, 'warning', 'Nieuniknione', 'To, z czym trzeba się pogodzić.', 'Czego nie warto już zatrzymywać?'],
      [56, 63, 'general', 'Za zakrętem', 'Pierwszy obraz nowej sytuacji.', 'Co zobaczę jako pierwsze?'],
      [74, 63, 'work', 'Nowa codzienność', 'Jak zmiana wpłynie na zwykłe dni.', 'Jak będzie wyglądał mój dzień?'],
      [91, 63, 'spiritual', 'Trwały skutek', 'Co pozostanie, gdy emocje opadną.', 'Co zyskam na dłużej?'],
    ]),
    pairs: [
      { a: 5, b: 7, title: 'Wybór i konieczność', meaning: 'Oddziel to, o czym decydujesz, od tego, co i tak nadejdzie.' },
      { a: 1, b: 10, title: 'Początek i skutek', meaning: 'Zestawienie pokazuje, jak daleko zaprowadzi cię zakręt.' },
      { a: 2, b: 8, title: 'Uczucia i pierwszy widok', meaning: 'Sprawdź, czy lęk przed zmianą odpowiada temu, co jest za rogiem.' },
    ],
  },
  {
    id: 'zegar', name: 'Zegar roku', category: 'Cykl i przestrzeń', source: SOURCE,
    purpose: 'Dwanaście miesięcy, jedna karta na każdy',
    description:
      'Dwanaście kart tworzy tarczę zegara, na której każda godzina odpowiada miesiącowi. Rozkład jest prosty, a można nim spojrzeć zarówno na rok, który nadchodzi, jak i na ten, który minął. Kartę osoby kładzie się pośrodku.',
    sampleQuestions: ['Jaki będzie dla mnie ten rok?', 'Kiedy zadbać o odpoczynek, a kiedy działać?', 'Czego nauczył mnie miniony rok?'],
    guideCircle: { cx: 50, cy: 50, r: 40 },
    slots: slots(
      MONTHS.map(([name, theme], i): SlotTuple => {
        const angle = (i * Math.PI) / 6;
        return [
          Math.round((50 + 40 * Math.sin(angle)) * 10) / 10,
          Math.round((50 - 40 * Math.cos(angle)) * 10) / 10,
          'general',
          name,
          `Klimat miesiąca: ${theme}.`,
          `Na co zwrócić uwagę, gdy nadejdzie ${name.toLowerCase()}?`,
        ];
      })
    ),
    pairs: [
      { a: 1, b: 7, title: 'Zima i lato', meaning: 'Dwie karty naprzeciw siebie pokazują, w co zamieni się zamiar z początku roku.' },
      { a: 4, b: 10, title: 'Zasiew i rozliczenie', meaning: 'To, co zaczniesz wiosną, wróci jesienią w formie skutku.' },
      { a: 6, b: 12, title: 'Połowa i koniec', meaning: 'Porównaj pierwsze efekty z podsumowaniem roku.' },
    ],
  },
  {
    id: 'krzyz-celtycki-dwanascie-kart', name: 'Krzyż celtycki, wariant z dwunastu kart', category: 'Oś czasu', source: SOURCE,
    purpose: 'Długa linia rozwoju wraz ze skutkami ubocznymi',
    description:
      'Siedem kart w poziomie to droga od doświadczeń do ostatecznego rezultatu. Karta nad nimi opisuje obecny stan, a cztery pod nimi pokazują skutki uboczne i dalszą przyszłość, o której zwykle się nie myśli.',
    sampleQuestions: ['Jakie będą dalekie skutki tej decyzji?', 'Jak rozwinie się moja kariera?', 'Co wydarzy się przy okazji?'],
    boardHeight: 1,
    slots: slots([
      [50, 13, 'present', 'Obecny stan', 'Punkt, z którego patrzysz.', 'Jak się teraz mam?'],
      [8, 38, 'past', 'Doświadczenia', 'Zasoby wyniesione z przeszłości.', 'Co już umiem?'],
      [22, 38, 'general', 'Dążenia', 'Cel, który nadaje kierunek.', 'Czego chcę?'],
      [36, 38, 'future', 'Rozwój, etap pierwszy', 'Najbliższy krok.', 'Co zacznie się wkrótce?'],
      [50, 38, 'future', 'Rozwój, etap drugi', 'Środek drogi.', 'Co okaże się najważniejsze?'],
      [64, 38, 'advice', 'Rozwój, etap trzeci', 'Czas ostatnich poprawek.', 'Co jeszcze mogę zmienić?'],
      [78, 38, 'future', 'Wynik', 'Bezpośredni efekt starań.', 'Co osiągnę?'],
      [92, 38, 'spiritual', 'Ostateczny rezultat', 'Znaczenie wyniku po latach.', 'Co z tego zostanie?'],
      [36, 62, 'love', 'Skutek uboczny: bliscy', 'Wpływ na relacje.', 'Jak odczują to inni?'],
      [50, 62, 'finances', 'Skutek uboczny: sprawy materialne', 'Wpływ na zasoby i codzienność.', 'Ile to będzie kosztować?'],
      [64, 62, 'warning', 'Skutek uboczny: nieprzewidziane', 'To, czego nie bierzesz pod uwagę.', 'Czego nie wziąłem pod uwagę?'],
      [50, 87, 'future', 'Dalsza przyszłość', 'Nowy początek, który z tego wyrośnie.', 'Co zacznie się potem?'],
    ]),
    pairs: [
      { a: 3, b: 7, title: 'Zamiar i wynik', meaning: 'Sprawdź, czy osiągniesz to, czego naprawdę chcesz.' },
      { a: 8, b: 12, title: 'Koniec i nowy początek', meaning: 'Rezultat jest zarazem punktem startu kolejnej historii.' },
      { a: 7, b: 11, title: 'Sukces i niespodzianka', meaning: 'Pomyśl zawczasu o tym, co może towarzyszyć wynikowi.' },
    ],
  },
  {
    id: 'poprzednie-wcielenie', name: 'Poprzednie wcielenie', category: 'Duchowość i rozwój', source: SOURCE,
    purpose: 'Motyw, który niesiesz ze sobą, i lekcja do odrobienia',
    description:
      'Rozkład dla osób, którym bliska jest idea reinkarnacji. Można czytać go także symbolicznie: jako opowieść o wzorcach odziedziczonych po rodzinie i wcześniejszych etapach życia. Karty wykłada się od ostatniej do pierwszej, a talię przekłada od siebie, a nie do siebie.',
    sampleQuestions: ['Jaki wzór powtarza się w moim życiu?', 'Co mam po poprzednich pokoleniach?', 'Czego mam się tym razem nauczyć?'],
    boardHeight: 0.9,
    slots: slots([
      [92, 84, 'past', 'Najstarsze wpływy', 'To, co sięga najdalej w głąb historii.', 'Skąd pochodzi najstarszy ślad?'],
      [73, 84, 'spiritual', 'Motyw powracający', 'Wątek obecny w wielu etapach.', 'Co wraca wciąż na nowo?'],
      [58, 84, 'spiritual', 'Druga strona motywu', 'Uzupełnienie powracającego wątku.', 'W jakiej innej postaci się pojawia?'],
      [43, 84, 'past', 'Miejsce', 'Otoczenie, w którym wzór powstał.', 'W jakim świecie to się zaczęło?'],
      [28, 84, 'past', 'Rola', 'Rola, jaką się wtedy pełniło.', 'Jaka była moja rola w tej historii?'],
      [13, 84, 'past', 'Okoliczności', 'Wydarzenia, które ukształtowały wzór.', 'Co się wtedy stało?'],
      [84, 50, 'warning', 'Przeniesiony problem', 'Niedokończona sprawa obecna do dziś.', 'Co przyniosłem ze sobą?'],
      [10, 50, 'advice', 'Sposób rozwiązania', 'Jak zająć się tym teraz.', 'Co mogę zrobić inaczej?'],
      [66, 16, 'general', 'Lekcja', 'Pierwsza część zadania na to życie.', 'Czego się uczę?'],
      [46, 16, 'work', 'Zadanie', 'Druga część, widoczna w działaniu.', 'Gdzie to ćwiczę na co dzień?'],
      [26, 16, 'spiritual', 'Zrozumienie', 'Trzecia część, czyli sens całości.', 'Co pozwoli mi zamknąć ten wątek?'],
      [90, 16, 'future', 'Możliwy dalszy ciąg', 'Kierunek zależny od odrobionej lekcji.', 'Co otworzy się potem?'],
    ]),
    pairs: [
      { a: 7, b: 8, title: 'Problem i sposób', meaning: 'To najważniejsza para rozkładu. Od niej zacznij interpretację.' },
      { a: 1, b: 12, title: 'Najdawniejsze i przyszłe', meaning: 'Skrajne karty pokazują, jak zmienia się powracający wzór.' },
      { a: 5, b: 10, title: 'Dawna i dzisiejsza rola', meaning: 'Sprawdź, czy nie grasz wciąż tej samej postaci.' },
    ],
  },
  {
    id: 'siedem-czakramow', name: 'Siedem czakramów', category: 'Relacje i harmonia', source: SOURCE,
    purpose: 'Ty na siedmiu poziomach i to, co wnosi druga osoba',
    description:
      'Siedem kart w pionie opisuje ciebie, od ideałów po energię ciała. Karty z lewej strony mówią o emocjach drugiej osoby wobec ciebie, a karty z prawej o wspólnych sprawach praktycznych. Rozkład dotyczy samopoczucia i relacji, nie stanu zdrowia.',
    sampleQuestions: ['Na jakim poziomie się rozumiemy?', 'Która część mnie potrzebuje teraz uwagi?', 'Co łączy nas poza uczuciami?'],
    boardHeight: 1.6,
    slots: slots([
      [50, 8, 'spiritual', 'Ideały', 'Wartości, które wyznaczają kierunek.', 'W co wierzę?'],
      [50, 22, 'general', 'Najważniejsze sprawy', 'To, na czym skupia się umysł.', 'O czym myślę najczęściej?'],
      [50, 36, 'advice', 'Ekspresja', 'Sposób, w jaki mówisz i działasz.', 'Czy mówię to, co myślę?'],
      [50, 50, 'love', 'Stan serca', 'Obecny stan emocji.', 'Co czuję, gdy jest cicho?'],
      [50, 64, 'person', 'Okazywanie uczuć', 'Jak uczucia wychodzą na zewnątrz.', 'Czy bliscy wiedzą, co czuję?'],
      [50, 78, 'present', 'Samopoczucie', 'Poczucie bezpieczeństwa i swobody.', 'Kiedy czuję się u siebie?'],
      [50, 92, 'general', 'Energia zmysłów', 'Radość z ciała i żywotność.', 'Co daje mi przyjemność?'],
      [22, 8, 'love', 'Emocje: źródło', 'Skąd biorą się uczucia drugiej osoby.', 'Co porusza ją we mnie?'],
      [78, 8, 'work', 'Współpraca: stan', 'Jak wyglądają dziś sprawy praktyczne.', 'Jak działamy razem?'],
      [22, 22, 'love', 'Emocje: zdarzenia', 'Wydarzenia, które wpływają na uczucia.', 'Co ostatnio się między nami stało?'],
      [78, 22, 'finances', 'Współpraca: rozwój', 'Kierunek wspólnych przedsięwzięć.', 'Co razem budujemy?'],
      [22, 92, 'future', 'Emocje: rozwiązanie', 'Dokąd zmierzają uczucia.', 'Co przyniesie ulgę?'],
      [78, 92, 'future', 'Współpraca: efekt', 'Namacalny wynik wspólnych działań.', 'Co z tego powstanie?'],
    ]),
    pairs: [
      { a: 1, b: 7, title: 'Góra i dół', meaning: 'Sprawdź, czy ideały i ciało ciągną w tę samą stronę.' },
      { a: 4, b: 5, title: 'Czuję i pokazuję', meaning: 'Różnica między kartami mówi, ile uczuć zostaje niewypowiedzianych.' },
      { a: 12, b: 13, title: 'Serce i praktyka', meaning: 'Relacja jest trwała, gdy oba zakończenia się wspierają.' },
    ],
  },
  {
    id: 'krzyz-kabalistyczny', name: 'Krzyż kabalistyczny', category: 'Diagnoza i rada', source: SOURCE,
    purpose: 'Gdy trudno nazwać, w czym tkwi problem',
    description:
      'Czternaście kart opisuje cztery kierunki: przeszłość z lewej, przyszłość z prawej, obecny stan u góry i otoczenie na dole. Rozkład pomaga, gdy coś ci dolega, ale nie wiesz co. Kartę osoby kładzie się na skrzyżowaniu.',
    sampleQuestions: ['Skąd bierze się mój niepokój?', 'Co wpływa na mnie bardziej, niż sądzę?', 'Od czego zacząć porządki w życiu?'],
    slots: slots([
      [6, 50, 'spiritual', 'Stan wewnętrzny', 'Kondycja ducha i nastawienie.', 'Co dzieje się we mnie?'],
      [17, 50, 'past', 'Dalsza przeszłość', 'Najstarszy wpływ.', 'Co ciągnie się za mną najdłużej?'],
      [28, 50, 'past', 'Przeszłość', 'Doświadczenie, które ukształtowało nawyk.', 'Czego mnie to wtedy nauczyło?'],
      [39, 50, 'past', 'Niedawna przeszłość', 'Ostatnie zdarzenia.', 'Co wciąż jest świeże?'],
      [61, 50, 'present', 'Stan zewnętrzny', 'Jak widzą cię inni i jak wygląda twoja codzienność.', 'Co widać z zewnątrz?'],
      [72, 50, 'future', 'Najbliższa przyszłość', 'To, co zaczyna się rysować.', 'Co nadchodzi?'],
      [83, 50, 'future', 'Przyszłość', 'Rozwój sytuacji.', 'Co z tego wyniknie?'],
      [94, 50, 'future', 'Dalsza przyszłość', 'Skutek w dłuższym czasie.', 'Do czego to prowadzi?'],
      [50, 8, 'general', 'Obecnie: myśli', 'To, co zajmuje głowę.', 'O czym nie mogę przestać myśleć?'],
      [50, 22, 'love', 'Obecnie: uczucia', 'To, co dzieje się w sercu.', 'Co naprawdę czuję?'],
      [50, 36, 'advice', 'Obecnie: działanie', 'To, co z tym robisz.', 'Czy moje działanie pomaga?'],
      [50, 64, 'person', 'Otoczenie: bliscy', 'Wpływ rodziny i przyjaciół.', 'Co dostaję od bliskich?'],
      [50, 78, 'work', 'Otoczenie: praca', 'Wpływ spraw zawodowych.', 'Jak wpływa na mnie praca?'],
      [50, 92, 'warning', 'Otoczenie: ukryty wpływ', 'Nacisk, którego nie zauważasz.', 'Kto lub co wpływa na mnie po cichu?'],
    ]),
    pairs: [
      { a: 1, b: 5, title: 'Wnętrze i fasada', meaning: 'Duża różnica oznacza, że dużo sił idzie na utrzymanie pozorów.' },
      { a: 4, b: 6, title: 'Wczoraj i jutro', meaning: 'Zobacz, co z ostatnich zdarzeń przechodzi dalej.' },
      { a: 11, b: 14, title: 'Działanie i nacisk', meaning: 'Sprawdź, czy robisz to z własnej woli.' },
    ],
  },
  {
    id: 'analiza-dnia', name: 'Analiza dnia', category: 'Codzienny wgląd', source: SOURCE,
    purpose: 'Szczegółowy przebieg dnia od rana do wieczora',
    description:
      'Poziomy rząd prowadzi od rana do popołudnia, pionowy od wieczoru do spraw najważniejszych. Dwie boczne karty poszerzają obraz o tydzień i miesiąc. Rozkład przydaje się przed ważnym dniem, a także do ćwiczeń: wieczorem porównaj karty z tym, co się wydarzyło.',
    sampleQuestions: ['Jak najlepiej ułożyć jutrzejszy dzień?', 'Na co uważać podczas ważnego spotkania?', 'Jak ten dzień wpisuje się w cały tydzień?'],
    boardHeight: 1.6,
    slots: slots([
      [8, 50, 'present', 'Poranek: nastrój', 'Z czym się budzisz.', 'Jak zacząć ten dzień?'],
      [22, 50, 'general', 'Poranek: zdarzenie', 'Pierwsza ważna sprawa.', 'Co wydarzy się rano?'],
      [36, 50, 'advice', 'Poranek: rada', 'Wskazówka na pierwszą część dnia.', 'O czym pamiętać od rana?'],
      [50, 50, 'general', 'Atmosfera dnia', 'Ton, który łączy wszystkie godziny.', 'Jaki będzie ten dzień?'],
      [64, 50, 'work', 'Południe: zadanie', 'Główna praca lub obowiązek.', 'Na czym się skupić?'],
      [78, 50, 'person', 'Południe: ludzie', 'Spotkania i rozmowy.', 'Kto będzie dziś ważny?'],
      [92, 50, 'finances', 'Południe: efekt', 'Konkretny wynik działań.', 'Co uda się załatwić?'],
      [50, 8, 'love', 'Wieczór: bliskość', 'Czas dla ludzi i dla siebie.', 'Z kim chcę spędzić wieczór?'],
      [50, 22, 'advice', 'Wieczór: odpoczynek', 'Co przywróci ci siły.', 'Jak odpocząć?'],
      [50, 36, 'spiritual', 'Wieczór: refleksja', 'Myśl na zakończenie dnia.', 'Co wziąć z tego dnia?'],
      [50, 64, 'general', 'Najważniejsze: szansa', 'Okazja, której nie warto przegapić.', 'Co dziś się otwiera?'],
      [50, 78, 'warning', 'Najważniejsze: ostrzeżenie', 'Możliwe potknięcie.', 'Na co uważać?'],
      [50, 92, 'spiritual', 'Najważniejsze: nauka', 'Lekcja całego dnia.', 'Czego się dziś nauczę?'],
      [22, 22, 'future', 'Tydzień', 'Szersze tło najbliższych dni.', 'Jak ten dzień wpłynie na tydzień?'],
      [78, 22, 'future', 'Miesiąc', 'Najszersze tło.', 'Jaki temat przewija się w tym miesiącu?'],
    ]),
    pairs: [
      { a: 1, b: 10, title: 'Rano i wieczorem', meaning: 'Zestawienie pokazuje, jak zmieni się twój nastrój.' },
      { a: 11, b: 12, title: 'Szansa i ostrzeżenie', meaning: 'Często dotyczą tej samej sytuacji.' },
      { a: 14, b: 15, title: 'Tydzień i miesiąc', meaning: 'Sprawdź, czy dzień wpisuje się w dłuższy kierunek.' },
    ],
  },
];
