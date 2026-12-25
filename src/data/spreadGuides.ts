import type { SlotFocusDomain } from '../types/spreads';

/** Objaśnienia do rozkładów. Opracowanie własne na podstawie działów Wiedza, Numerologia i Astrologia. */

export interface SlotGroup {
  title: string;
  positions: number[];
  text: string;
  /** Pozycje leżą w kolejności czasu, więc można porównać kierunek liczb. */
  timeline?: boolean;
}

export interface SpreadGuide {
  /** Kiedy ten rozkład pomaga najbardziej. */
  when: string;
  /** Kiedy lepiej wybrać inny i który. */
  instead: { text: string; id: string };
  /** Kolejność czytania. */
  steps: string[];
  tip: string;
  groups?: SlotGroup[];
  /** Karty wybiera się świadomie, z odkrytej talii. */
  chosen?: boolean;
  /** Karty, które przed tasowaniem wyjmuje się z talii. */
  removed?: string[];
  /** Karty wykłada się od ostatniego miejsca do pierwszego. */
  fromLast?: boolean;
  /** Układ zakłada wyłącznie pozycję prostą. */
  uprightOnly?: boolean;
}

export const FOCUS_GUIDE: Record<SlotFocusDomain, { name: string; how: string; reversed: string }> = {
  general: {
    name: 'Miejsce otwarte',
    how: 'Zacznij od pierwszego skojarzenia z obrazem, a potem sprawdź, jak pasuje do nazwy miejsca.',
    reversed: 'Temat jest obecny, ale działa słabiej, z opóźnieniem albo w środku.',
  },
  advice: {
    name: 'Rada',
    how: 'Czytaj kartę jak czasownik. Zapytaj, co robi postać na obrazie i jak możesz zrobić to samo na małą skalę.',
    reversed: 'Najpierw usuń przeszkodę lub zrób mniej. Rada dotyczy nastawienia, zanim dotyczy działania.',
  },
  warning: {
    name: 'Trudność',
    how: 'Nawet pogodna karta pokazuje tu swój nadmiar lub słabość. To informacja, na co uważać, a nie wyrok.',
    reversed: 'Przeszkoda jest ukryta albo właśnie traci siłę. Sprawdź, które z tych dwojga bardziej pasuje.',
  },
  love: {
    name: 'Uczucia i relacja',
    how: 'Szukaj na karcie postaci: czy patrzą na siebie, co trzymają i kto wykonuje ruch.',
    reversed: 'Uczucie istnieje, lecz nie zostało wypowiedziane albo potrzebuje więcej bezpieczeństwa.',
  },
  work: {
    name: 'Praca i działanie',
    how: 'Zapytaj, jakie zadanie wykonuje postać i jakich narzędzi używa. To podpowiedź, które umiejętności są potrzebne.',
    reversed: 'Wysiłek idzie w złym kierunku lub brakuje mu planu. Warto coś poprawić przed przyspieszeniem.',
  },
  finances: {
    name: 'Zasoby',
    how: 'Mowa o pieniądzach, czasie i energii. Karta pokazuje twój stosunek do nich, a nie kwotę.',
    reversed: 'Coś przecieka albo jest zatrzymywane zbyt mocno. Zacznij od sprawdzenia faktów.',
  },
  spiritual: {
    name: 'Głębszy sens',
    how: 'Nie szukaj tu wydarzenia. Karta mówi, czego uczysz się przy okazji tej sprawy.',
    reversed: 'Lekcja powtarza się, bo nie została jeszcze nazwana.',
  },
  health: {
    name: 'Rytm i nawyki',
    how: 'Czytaj kartę jako opis dnia: tempa, odpoczynku i obowiązków. Rozkład nie służy do rozpoznawania chorób.',
    reversed: 'Rytm się rozregulował. Pomyśl o jednej małej zmianie, a z dolegliwościami idź do lekarza.',
  },
  person: {
    name: 'Osoba lub otoczenie',
    how: 'Karta może opisywać kogoś konkretnego, twoją rolę albo atmosferę miejsca. Zacznij od sprawdzenia, czy to nie ty.',
    reversed: 'Ta osoba działa inaczej, niż mówi, albo widzisz ją przez własne obawy.',
  },
  past: {
    name: 'Przeszłość',
    how: 'Zapytaj, co z tej karty nadal działa. Przeszłość jest tu ważna tylko o tyle, o ile wpływa na dziś.',
    reversed: 'Sprawa nie została domknięta albo pamiętasz ją inaczej, niż wyglądała.',
  },
  present: {
    name: 'Teraźniejszość',
    how: 'Porównaj kartę z faktami. Jeżeli zupełnie nie pasuje, może pokazywać to, czego jeszcze nie widzisz.',
    reversed: 'Energia jest wstrzymana. Nie dzieje się to, co powinno, albo dzieje się tylko w myślach.',
  },
  future: {
    name: 'Kierunek',
    how: 'To tendencja, a nie obietnica. Karta mówi, dokąd prowadzi obecna droga, jeśli nic nie zmienisz.',
    reversed: 'Rezultat przyjdzie później lub w innej formie. Zobacz, które miejsce rozkładu może to zmienić.',
  },
};

export const SPREAD_GUIDES: Record<string, SpreadGuide> = {
  'wrozba-z-jednej-karty': {
    when: 'Rano, przed rozmową albo gdy potrzebujesz jednego słowa na początek.',
    instead: { text: 'Gdy chcesz wiedzieć, skąd coś się wzięło i dokąd zmierza, weź', id: 'co-bylo-co-jest-co-bedzie' },
    steps: ['Opisz obraz na głos, zanim przeczytasz znaczenie.', 'Wybierz jeden szczegół, który przyciąga wzrok.', 'Zamień go w zdanie zaczynające się od „Dzisiaj…”.'],
    tip: 'Wieczorem dopisz do notatki, gdzie ta karta pojawiła się w ciągu dnia.',
  },
  'tak-czy-nie': {
    when: 'Gdy pytanie jest konkretne i da się na nie odpowiedzieć decyzją.',
    instead: { text: 'Gdy masz do porównania dwie możliwości, lepiej sprawdzi się', id: 'decyzja' },
    steps: ['Zapisz pytanie tak, by dotyczyło twojego kroku, a nie cudzej decyzji.', 'Porównaj wagę pierwszej i drugiej karty: Wielki Arkan waży więcej niż Mały.', 'Trzecią kartę czytaj jako warunek, pod którym odpowiedź jest dobra.'],
    tip: 'Nie powtarzaj pytania aż do skutku. Druga próba pokazuje zwykle tylko niecierpliwość.',
  },
  'co-bylo-co-jest-co-bedzie': {
    when: 'Gdy sprawa ma historię i chcesz zobaczyć jej kierunek.',
    instead: { text: 'Gdy oprócz czasu interesują cię rada i przeszkody, weź', id: 'podkowa' },
    steps: ['Zacznij od środka i sprawdź, czy zgadza się z faktami.', 'Zapytaj, co z pierwszej karty nadal trwa w drugiej.', 'Trzecią potraktuj jako skutek dwóch poprzednich.'],
    tip: 'Zwróć uwagę, w którą stronę patrzą postacie. Wzrok skierowany w lewo często dotyczy tego, co minęło.',
    groups: [{ title: 'Oś czasu', positions: [1, 2, 3], text: 'Cały rozkład jest jedną linią. Kierunek liczb podpowiada, czy sprawa dojrzewa, czy wraca do początku.', timeline: true }],
  },
  'rozklad-z-czterech-kart': {
    when: 'Gdy znasz problem, a brakuje ci planu.',
    instead: { text: 'Gdy najpierw chcesz wiedzieć, czego nie robić, weź', id: 'cztery-strony-swiata' },
    steps: ['Nazwij sytuację z pierwszej karty jednym zdaniem.', 'Porównaj przeszkodę z radą: czy druga odpowiada na pierwszą?', 'Ostatnią kartę czytaj jako skutek pójścia za radą.'],
    tip: 'Jeśli rada i przeszkoda mają ten sam żywioł, chodzi o miarę, a nie o zmianę kierunku.',
    groups: [
      { title: 'Rozpoznanie', positions: [1, 2], text: 'Co jest i co przeszkadza.' },
      { title: 'Wyjście', positions: [3, 4], text: 'Co zrobić i dokąd to prowadzi.' },
    ],
  },
  'piecioramienna-gwiazda': {
    when: 'Gdy chcesz sprawdzić równowagę między ciałem, uczuciami, myślą, wolą i sensem.',
    instead: { text: 'Gdy interesują cię dziedziny życia, a nie żywioły, weź', id: 'feng-shui' },
    steps: ['Porównaj żywioł karty z żywiołem miejsca, na którym leży.', 'Zgodność oznacza swobodę, a różnica pole do nauki.', 'Na końcu przeczytaj Ducha jako to, co łączy pozostałe cztery.'],
    tip: 'Karta ognista w miejscu Wody nie jest błędem. Mówi, że uczucia chcą teraz działać.',
    groups: [
      { title: 'Żywioły lekkie', positions: [3, 4], text: 'Powietrze i Ogień: jak myślisz i jak działasz.' },
      { title: 'Żywioły ciężkie', positions: [2, 5], text: 'Woda i Ziemia: co czujesz i na czym stoisz.' },
    ],
  },
  'super-siedem': {
    when: 'Gdy sprawa jest złożona, ale nie chcesz jeszcze dziesięciu kart.',
    instead: { text: 'Gdy potrzebujesz pełnego obrazu z nastawieniem i otoczeniem, weź', id: 'krzyz-celtycki' },
    steps: ['Przeczytaj oś czasu: przeszłość, teraźniejszość, wynik.', 'Sprawdź, co działa w tle: ukryte wpływy i ludzie.', 'Porównaj przeszkodę z radą i zakończ jednym postanowieniem.'],
    tip: 'Ukryte wpływy często wyjaśniają przeszkodę. Porównaj te dwie karty w dziale Powiązania.',
    groups: [
      { title: 'Oś czasu', positions: [1, 2, 7], text: 'Skąd sprawa przychodzi i dokąd zmierza.', timeline: true },
      { title: 'Tło', positions: [3, 5], text: 'To, co działa bez twojego udziału.' },
      { title: 'Twoje pole działania', positions: [4, 6], text: 'Z czym się mierzysz i co możesz zrobić.' },
    ],
  },
  'krzyz-celtycki': {
    when: 'Przy jednej ważnej sprawie, na którą masz czas i spokój.',
    instead: { text: 'Gdy potrzebujesz krótkiej wskazówki na dziś, weź', id: 'cztery-strony-swiata' },
    steps: ['Zacznij od dwóch kart w środku: one nazywają temat.', 'Przeczytaj krzyż, czyli podstawę, przeszłość, cel i najbliższą przyszłość.', 'Przejdź kolumnę od dołu do góry.', 'Porównaj cel z miejsca 5 z wynikiem z miejsca 10.'],
    tip: 'Karta przecinająca nie jest ani prosta, ani odwrócona. Pytaj, co wnosi, a nie czy jest dobra.',
    groups: [
      { title: 'Serce krzyża', positions: [1, 2], text: 'Temat i to, co go przecina.' },
      { title: 'Oś czasu', positions: [4, 1, 6], text: 'Co odchodzi, co trwa i co nadchodzi.', timeline: true },
      { title: 'Oś świadomości', positions: [3, 5], text: 'Czego nie widzisz i do czego świadomie dążysz.' },
      { title: 'Kolumna', positions: [7, 8, 9, 10], text: 'Ty, ludzie wokół, nadzieje i wynik. To droga od postawy do skutku.' },
    ],
  },
  harmonia: {
    when: 'Gdy pytasz o relację dwóch osób, nie tylko miłosną.',
    instead: { text: 'Gdy chcesz poznać dynamikę między wami krok po kroku, weź', id: 'nieskonczonosc' },
    steps: ['Porównaj karty obu osób, zanim ocenisz całość.', 'Sprawdź, czy most łączy ich żywioły.', 'Napięcie i zasób czytaj razem, bo często mówią o tym samym.'],
    tip: 'Karta drugiej strony pokazuje, jak odbierasz tę osobę. Najlepiej sprawdzić to w rozmowie.',
    groups: [
      { title: 'Dwie osoby', positions: [1, 2], text: 'Z czym każde z was przychodzi.' },
      { title: 'To, co między wami', positions: [3, 4, 5], text: 'Most, napięcie i zasób.' },
      { title: 'Dokąd to prowadzi', positions: [6, 7], text: 'Lekcja i wspólna perspektywa.' },
    ],
  },
  kosmogram: {
    when: 'Raz na jakiś czas, na przykład w urodziny, gdy chcesz zobaczyć całe życie naraz.',
    instead: { text: 'Gdy interesuje cię kolejność miesięcy, a nie dziedziny życia, weź', id: 'zegar' },
    steps: ['Przejdź przez dwanaście domów i zaznacz trzy, które cię zatrzymały.', 'Przeczytaj trygony: cztery trójki tego samego żywiołu.', 'Porównaj domy leżące naprzeciw siebie, na przykład pierwszy i siódmy.'],
    tip: 'Nie musisz omawiać wszystkich domów. Wielki Arkan pokazuje, gdzie dzieje się najwięcej.',
    groups: [
      { title: 'Trygon Ognia', positions: [1, 5, 9], text: 'Osobowość, twórczość i światopogląd.' },
      { title: 'Trygon Ziemi', positions: [2, 6, 10], text: 'Pieniądze, codzienna praca i pozycja.' },
      { title: 'Trygon Powietrza', positions: [3, 7, 11], text: 'Rozmowy, związki i przyjaźnie.' },
      { title: 'Trygon Wody', positions: [4, 8, 12], text: 'Korzenie, przemiany i to, co ukryte.' },
    ],
  },
  'drzewo-swiata': {
    when: 'Gdy pytasz o sens i rozwój, a nie o termin.',
    instead: { text: 'Gdy sprawa jest praktyczna, lepiej wybierz', id: 'krzyz-celtycki' },
    steps: ['Czytaj z góry na dół: od idei do codzienności.', 'Porównaj lewą i prawą kolumnę drzewa: jedna ogranicza, druga daje.', 'Wróć do serca układu, miejsca 6, które je równoważy.'],
    tip: 'Droga w górę też ma sens: zacznij od codzienności i pytaj, z czego wyrasta.',
    groups: [
      { title: 'Filar miłosierdzia', positions: [2, 4, 7], text: 'To, co się rozszerza: pomysł, życzliwość, uczucie.' },
      { title: 'Filar surowości', positions: [3, 5, 8], text: 'To, co nadaje kształt: rozumienie, granice, umysł.' },
      { title: 'Filar środka', positions: [1, 6, 9, 10], text: 'Droga równowagi od sensu do codzienności.' },
    ],
  },
  spirala: {
    when: 'Gdy masz wrażenie, że ten sam temat wraca po raz kolejny.',
    instead: { text: 'Gdy zmiana już się zaczęła i chcesz ją zrozumieć, weź', id: 'przelom' },
    steps: ['Zacznij w środku i idź na zewnątrz.', 'Zatrzymaj się na powracającym wzorcu i przypomnij sobie, kiedy był ostatnio.', 'Porównaj początek z ostatnią kartą: co jest inaczej niż poprzednio?'],
    tip: 'Powrót tematu nie oznacza porażki. Na spirali mijasz to samo miejsce, ale wyżej.',
    groups: [
      { title: 'Krąg wewnętrzny', positions: [1, 2, 3], text: 'Skąd temat się bierze i jak reagujesz.' },
      { title: 'Zwrot', positions: [4, 5, 6], text: 'Czego się uczysz, co puszczasz i po co sięgasz.' },
      { title: 'Krąg zewnętrzny', positions: [7, 8], text: 'Jak wygląda ten sam temat po zmianie.' },
    ],
  },
  'feng-shui': {
    when: 'Przy przeglądzie codzienności, na przykład na początku pory roku.',
    instead: { text: 'Gdy chcesz objąć więcej dziedzin i znasz domy horoskopu, weź', id: 'kosmogram' },
    steps: ['Zacznij od środka: pokazuje ogólny rytm.', 'Przeczytaj siatkę rzędami, od góry do dołu.', 'Wybierz jedno pole, którym zajmiesz się w tym miesiącu.'],
    tip: 'Pole z najtrudniejszą kartą nie zawsze jest najpilniejsze. Sprawdź, które wzmocni pozostałe.',
    groups: [
      { title: 'Górny rząd', positions: [4, 9, 2], text: 'Dokąd rośniesz: obfitość, uznanie i miłość.' },
      { title: 'Środkowy rząd', positions: [3, 5, 7], text: 'Co cię trzyma: korzenie, rytm i radość.' },
      { title: 'Dolny rząd', positions: [8, 1, 6], text: 'Na czym stoisz: wiedza, droga i pomocni ludzie.' },
    ],
  },
  'cztery-strony-swiata': {
    when: 'Gdy trzeba coś zrobić szybko i wystarczy jedna rada.',
    instead: { text: 'Gdy sprawa ciągnie się długo, weź', id: 'podkowa' },
    steps: ['Sprawdź, czy pierwsza karta mówi o tym, o co pytasz.', 'Połóż obok siebie w myślach drugą i trzecią: odruch i radę.', 'Czwartą czytaj jako skutek rady, nie odruchu.'],
    tip: 'Jeżeli karta „czego nie robić” bardzo ci się podoba, właśnie ona jest odpowiedzią.',
    groups: [{ title: 'Droga', positions: [1, 3, 4], text: 'Od sprawy, przez krok, do skutku.', timeline: true }],
  },
  'szesc-kart': {
    when: 'Gdy chcesz poznać siebie, a nie przyszłość.',
    instead: { text: 'Gdy wolisz zdać się na przypadek, weź', id: 'piecioramienna-gwiazda' },
    steps: ['Przejrzyj odkryte Wielkie Arkana i wybieraj szybko, bez czytania opisów.', 'Najpierw omów trzy ulubione karty.', 'Potem zapytaj odrzucone, co mają ci do dania.'],
    tip: 'Powtórz ten rozkład po roku i porównaj wybory z zapisanym odczytem.',
    chosen: true,
    groups: [
      { title: 'To, co znasz', positions: [1, 2, 3], text: 'Cechy, które chętnie u siebie widzisz.' },
      { title: 'To, co odsuwasz', positions: [4, 5, 6], text: 'Cechy, które łatwiej zauważyć u innych.' },
    ],
  },
  decyzja: {
    when: 'Gdy masz dokładnie dwie możliwości i umiesz je nazwać.',
    instead: { text: 'Gdy pytasz tylko, czy zrobić jeden krok, weź', id: 'tak-czy-nie' },
    steps: ['Przypisz możliwości do kolumn, zanim odkryjesz karty.', 'Porównaj rzędami: stan, radę i wynik.', 'Zapytaj, za którą radą naprawdę chcesz pójść.'],
    tip: 'Rozkład nie wybiera za ciebie. Jeśli wynik cię rozczarował, to też jest odpowiedź.',
    groups: [
      { title: 'Pierwsza droga', positions: [1, 2, 3], text: 'Prawa kolumna: jak jest, czego wymaga i dokąd prowadzi.', timeline: true },
      { title: 'Druga droga', positions: [4, 5, 6], text: 'Lewa kolumna: te same trzy pytania dla drugiej możliwości.', timeline: true },
    ],
  },
  'siedem-perel-izydy': {
    when: 'Przy jednej sprawie, w której liczą się inni ludzie i przeciwności.',
    instead: { text: 'Gdy ważniejsza jest kolejność wydarzeń, weź', id: 'podkowa' },
    steps: ['Przejdź po kolei od tła do najbliższej przyszłości.', 'Porównaj otoczenie z siłami przeciwnymi: czy to te same osoby?', 'Sprawdź, czy rozwiązanie z miejsca 3 pasuje do rezultatu.'],
    tip: 'Siły przeciwne bywają w tobie. Karta dworska w tym miejscu nie musi oznaczać wroga.',
    groups: [
      { title: 'Oś czasu', positions: [1, 2, 4, 7], text: 'Od tła do zakończenia.', timeline: true },
      { title: 'Wpływy', positions: [5, 6], text: 'Kto lub co popycha sprawę i co ją hamuje.' },
    ],
  },
  podkowa: {
    when: 'Gdy chcesz krótko prześledzić sprawę od przyczyny do skutku.',
    instead: { text: 'Gdy wystarczą trzy karty, weź', id: 'co-bylo-co-jest-co-bedzie' },
    steps: ['Przeczytaj lewe ramię: trzy karty czasu.', 'Zatrzymaj się na radzie na szczycie łuku.', 'Zejdź prawym ramieniem przez ludzi i trudności do rezultatu.'],
    tip: 'Rada leży w środku łuku, bo może zmienić wszystko, co po niej następuje.',
    groups: [
      { title: 'Lewe ramię', positions: [1, 2, 3], text: 'Jak sprawa rozwija się sama.', timeline: true },
      { title: 'Prawe ramię', positions: [5, 6, 7], text: 'Z kim i z czym się spotkasz.' },
    ],
  },
  'dolek-zyciowy': {
    when: 'Gdy jest trudno i chcesz znaleźć pierwszy mały krok.',
    instead: { text: 'Gdy czujesz, że kończy się cały etap, weź', id: 'przelom' },
    steps: ['Schodź powoli przez trzy pierwsze karty, bez szukania winnych.', 'Nazwij punkt krytyczny jednym zdaniem.', 'Dłużej niż na dole zostań przy kartach 5 i 6.'],
    tip: 'Karty nie zastąpią rozmowy. Jeżeli ciężar trwa długo, poproś o wsparcie kogoś bliskiego lub specjalistę.',
    groups: [
      { title: 'Droga w dół', positions: [1, 2, 3, 4], text: 'Jak doszło do tego miejsca.', timeline: true },
      { title: 'Droga w górę', positions: [5, 6, 7], text: 'Co pomaga, co zrobić i co z tego wyniknie.', timeline: true },
    ],
  },
  nieskonczonosc: {
    when: 'Gdy relacja kręci się wokół tych samych spraw.',
    instead: { text: 'Gdy chcesz prostego porównania dwóch osób, weź', id: 'harmonia' },
    steps: ['Przeczytaj dolną pętlę, czyli sytuację i jej rozwój.', 'Przejdź do górnej: przeszkód i drugiej strony.', 'Na końcu wróć do środka, w którym pętle się krzyżują.'],
    tip: 'Karta w środku należy do obu pętli. Sprawdź, czy pasuje do nadziei, czy do obaw z miejsca 2.',
    groups: [
      { title: 'Rozwój sprawy', positions: [4, 1, 5, 8], text: 'Od punktu wyjścia do możliwego rezultatu.', timeline: true },
      { title: 'Ludzie i nastawienie', positions: [2, 3, 7], text: 'Nadzieje, przeszkody i druga strona.' },
    ],
  },
  'tajemnica-kaplanki': {
    when: 'Gdy czujesz, że czegoś ważnego o sobie jeszcze nie wiesz.',
    instead: { text: 'Gdy pytanie jest jasne i praktyczne, weź', id: 'super-siedem' },
    steps: ['Połącz dwie pierwsze karty w jeden temat.', 'Porównaj to, co w cieniu, z tym, co ujawnione.', 'Zakończ na pytaniu „dlaczego” i nie spiesz się z odpowiedzią.'],
    tip: 'Kapłanka leży na stole, dlatego aplikacja wyjmuje ją z talii przy losowaniu.',
    removed: ['2-kaplanka'],
    groups: [
      { title: 'Temat', positions: [1, 2, 3], text: 'O czym jest sprawa i co na nią wpływa.' },
      { title: 'Siły', positions: [4, 5], text: 'Co pomaga, a co przeszkadza.' },
      { title: 'Zasłona', positions: [6, 7, 8, 9], text: 'Co ukryte, co się odsłania, którędy i po co.' },
    ],
  },
  'krzyz-celtycki-dziewiec-kart': {
    when: 'Gdy lubisz krzyż celtycki, a w środku chcesz położyć kartę osoby.',
    instead: { text: 'Gdy wolisz klasyczny układ z kartą przecinającą, weź', id: 'krzyz-celtycki' },
    steps: ['Wybierz kartę osoby w ustawieniach stołu.', 'Przeczytaj ramiona krzyża.', 'Przejdź kolumnę od dołu do góry.'],
    tip: 'Ostatnia karta nie mówi, co się stanie, tylko co ta sprawa zostawi w tobie.',
    groups: [
      { title: 'Krzyż', positions: [1, 2, 3, 4], text: 'Wpływ, potrzeba, przeszłość i prawdopodobny wynik.' },
      { title: 'Kolumna', positions: [6, 7, 8, 9], text: 'Od dodatkowych informacji po zmianę w tobie.' },
    ],
  },
  przelom: {
    when: 'Gdy stare już się skończyło, a nowe nie ma jeszcze kształtu.',
    instead: { text: 'Gdy wiesz, że skręcasz, i pytasz, co za rogiem, weź', id: 'zakret-zyciowy' },
    steps: ['Połącz trzy pierwsze karty w jedno zdanie o sile zmiany.', 'Oddziel wpływy trwałe od przelotnych.', 'Kartę losu czytaj na końcu, jak widok ze szczytu.'],
    tip: 'Przelotna szansa i trudność mają krótki termin. Zajmij się nimi najpierw.',
    groups: [
      { title: 'Serce zmiany', positions: [1, 2, 3], text: 'Co naprawdę napędza przełom.' },
      { title: 'Wpływy trwałe', positions: [4, 5, 6, 7], text: 'Ty, okoliczności i ludzie.' },
      { title: 'Wpływy przelotne', positions: [8, 9], text: 'Trudność i szansa, które szybko miną.' },
    ],
  },
  'zakret-zyciowy': {
    when: 'Przed przeprowadzką, zmianą pracy lub inną zmianą, której datę już znasz.',
    instead: { text: 'Gdy nie wiesz jeszcze, co się zmienia, weź', id: 'przelom' },
    steps: ['Porównaj sytuację zewnętrzną z wewnętrzną.', 'Przejdź drogę do zakrętu.', 'Zatrzymaj się przy tym, co nieuniknione, a potem zajrzyj za róg.'],
    tip: 'Jeśli karty przed zakrętem i za nim mają ten sam żywioł, zmienia się miejsce, a nie temat.',
    groups: [
      { title: 'Prosta', positions: [1, 2, 3, 4], text: 'Skąd ruszasz i co jeszcze przed zakrętem.' },
      { title: 'Zakręt', positions: [5, 6, 7], text: 'Co skręca, z kim i czego nie da się ominąć.' },
      { title: 'Za rogiem', positions: [8, 9, 10], text: 'Nowa codzienność i trwały skutek.', timeline: true },
    ],
  },
  zegar: {
    when: 'Na początku roku, w urodziny albo jako podsumowanie dwunastu miesięcy.',
    instead: { text: 'Gdy interesuje cię tylko najbliższy dzień, weź', id: 'analiza-dnia' },
    steps: ['Znajdź bieżący miesiąc i zacznij od niego.', 'Zaznacz miesiące z Wielkimi Arkanami.', 'Porównaj miesiące naprzeciw siebie: to samo zadanie z dwóch stron.'],
    tip: 'Zapisz odczyt i wracaj do niego co miesiąc z jednym zdaniem w notatce.',
    groups: [
      { title: 'Pierwszy kwartał', positions: [1, 2, 3], text: 'Styczeń, luty i marzec.', timeline: true },
      { title: 'Drugi kwartał', positions: [4, 5, 6], text: 'Kwiecień, maj i czerwiec.', timeline: true },
      { title: 'Trzeci kwartał', positions: [7, 8, 9], text: 'Lipiec, sierpień i wrzesień.', timeline: true },
      { title: 'Czwarty kwartał', positions: [10, 11, 12], text: 'Październik, listopad i grudzień.', timeline: true },
    ],
  },
  'krzyz-celtycki-dwanascie-kart': {
    when: 'Gdy chcesz zobaczyć nie tylko wynik, ale i jego skutki uboczne.',
    instead: { text: 'Gdy wystarczy ci sam wynik, weź', id: 'krzyz-celtycki' },
    steps: ['Zacznij od obecnego stanu, doświadczeń i dążeń.', 'Prześledź trzy etapy rozwoju.', 'Zanim ocenisz wynik, przeczytaj trzy skutki uboczne.'],
    tip: 'Skutek uboczny nie znaczy szkodliwy. Często to właśnie on okazuje się najcenniejszy.',
    groups: [
      { title: 'Trzy etapy', positions: [4, 5, 6], text: 'Jak sprawa będzie się rozwijać.', timeline: true },
      { title: 'Skutki uboczne', positions: [9, 10, 11], text: 'Bliscy, sprawy materialne i to, czego nie przewidzisz.' },
      { title: 'Wynik', positions: [7, 8, 12], text: 'Od pierwszego efektu po dalszą przyszłość.', timeline: true },
    ],
  },
  'poprzednie-wcielenie': {
    when: 'Gdy chcesz spojrzeć na powtarzający się wzorzec jak na opowieść.',
    instead: { text: 'Gdy wolisz mówić o wzorcu wprost, weź', id: 'spirala' },
    steps: ['Ułóż karty 4, 5 i 6 w scenę: miejsce, rola, okoliczności.', 'Zapytaj, co z tej sceny przypomina twoje życie.', 'Przejdź do rozwiązania i zadania.'],
    fromLast: true,
    tip: 'Traktuj tę opowieść jak baśń. Nie musi być prawdziwa, żeby coś ci powiedzieć.',
    groups: [
      { title: 'Scena', positions: [4, 5, 6], text: 'Gdzie, kto i w jakich okolicznościach.' },
      { title: 'Wzorzec', positions: [2, 3, 7], text: 'Motyw, jego druga strona i problem, który pozostał.' },
      { title: 'Wyjście', positions: [8, 9, 10, 11], text: 'Rozwiązanie, lekcja, zadanie i zrozumienie.' },
    ],
  },
  'siedem-czakramow': {
    when: 'Gdy chcesz porównać własny nastrój z tym, co dzieje się w relacji.',
    instead: { text: 'Gdy wystarczy ogólny obraz relacji, weź', id: 'harmonia' },
    steps: ['Przeczytaj pionową oś, która opisuje ciebie.', 'Porównaj lewą stronę, emocje, z prawą, czyli współpracą.', 'Znajdź miejsce, w którym obie strony się różnią.'],
    tip: 'Czakramy są tu mapą tematów, a nie narzędziem do oceny zdrowia.',
    groups: [
      { title: 'Twoja oś', positions: [1, 2, 3, 4, 5, 6, 7], text: 'Od ideałów po energię działania.' },
      { title: 'Emocje drugiej osoby', positions: [8, 10, 12], text: 'Źródło, zdarzenia i rozwiązanie.', timeline: true },
      { title: 'Współpraca', positions: [9, 11, 13], text: 'Stan, rozwój i efekt.', timeline: true },
    ],
  },
  'krzyz-kabalistyczny': {
    when: 'Gdy coś cię uwiera, ale nie umiesz tego nazwać.',
    instead: { text: 'Gdy umiesz już zadać pytanie, wystarczy', id: 'krzyz-celtycki' },
    steps: ['Porównaj stan wewnętrzny z zewnętrznym.', 'Przeczytaj ramię przeszłości, a potem przyszłości.', 'Zestaw myśli, uczucia i działanie: czy mówią to samo?', 'Na końcu sprawdź otoczenie.'],
    tip: 'Przy czternastu kartach część się powtórzy w tematach. Szukaj powtórzeń, a nie szczegółów.',
    groups: [
      { title: 'Przeszłość', positions: [2, 3, 4], text: 'Od dawnych spraw do niedawnych.', timeline: true },
      { title: 'Przyszłość', positions: [6, 7, 8], text: 'Od najbliższych tygodni po dalszy czas.', timeline: true },
      { title: 'Myśl, uczucie, działanie', positions: [9, 10, 11], text: 'Czy twoje trzy głosy są zgodne.' },
      { title: 'Otoczenie', positions: [12, 13, 14], text: 'Bliscy, praca i ukryty wpływ.' },
    ],
  },
  'analiza-dnia': {
    when: 'Przed ważnym dniem, gdy chcesz przemyśleć go po kawałku.',
    instead: { text: 'Na zwykły poranek wystarczy', id: 'wrozba-z-jednej-karty' },
    steps: ['Przejdź przez poranek, południe i wieczór.', 'Porównaj szansę z ostrzeżeniem.', 'Wieczorem wróć i sprawdź, co się zgadzało.'],
    tip: 'Nie układaj planu dnia pod karty. Użyj ich do przygotowania się na różne możliwości.',
    groups: [
      { title: 'Poranek', positions: [1, 2, 3], text: 'Nastrój, zdarzenie i rada.' },
      { title: 'Południe', positions: [5, 6, 7], text: 'Zadanie, ludzie i efekt.' },
      { title: 'Wieczór', positions: [8, 9, 10], text: 'Bliskość, odpoczynek i refleksja.' },
      { title: 'Najważniejsze', positions: [11, 12, 13], text: 'Szansa, ostrzeżenie i nauka.' },
      { title: 'Dalej', positions: [14, 15], text: 'Jak ten dzień wpisze się w tydzień i miesiąc.', timeline: true },
    ],
  },
  'kolejne-karty': {
    when: 'Gdy nie wiesz, ile kart potrzebujesz. Możesz skończyć w dowolnej chwili.',
    instead: { text: 'Gdy wolisz stałą liczbę kart, weź', id: 'super-siedem' },
    steps: ['Umów się ze sobą, przy której karcie skończysz.', 'Odkrywaj po jednej i czytaj ją, zanim weźmiesz następną.', 'Po karcie 12 wróć do pierwszej i sprawdź, czy pytanie było właściwe.'],
    tip: 'Nie kończ na siódmej karcie. Niespodzianka potrzebuje ósmej, która mówi, co pozostanie.',
    uprightOnly: true,
    groups: [
      { title: 'Odpowiedź', positions: [1, 2, 3], text: 'Istota, ostrzeżenie i krok.' },
      { title: 'Tło', positions: [4, 5, 6], text: 'Przeszłość, ludzie i najbliższy czas.' },
      { title: 'Rozwinięcie', positions: [7, 8, 9], text: 'Co zaskoczy, co zostanie i co warto ćwiczyć.' },
      { title: 'Domknięcie', positions: [10, 11, 12], text: 'Ślad, niewykorzystane i klucz.' },
    ],
  },
  'trzy-karty': {
    when: 'Na co dzień, gdy wiesz, o co pytasz, i chcesz jasnej odpowiedzi w kilka minut.',
    instead: { text: 'Gdy sprawa ma wiele wątków, weź', id: 'super-siedem' },
    steps: ['Wybierz zestaw miejsc, który najlepiej pasuje do pytania.', 'Przeczytaj karty osobno, każdą jako odpowiedź na jej własne pytanie.', 'Zobacz, która z trzech wyróżnia się kolorem, liczbą albo rangą. Tam leży sedno.', 'Połącz wszystko w jedno zdanie ze słowami „ponieważ” i „dlatego”.'],
    tip: 'Zestaw wybierz przed losowaniem. Zmiana znaczeń po odkryciu kart kusi, by szukać wygodnej odpowiedzi.',
  },
  'wywiad-z-talia': {
    when: 'Gdy zaczynasz pracę z nową talią albo wracasz do kart po długiej przerwie.',
    instead: { text: 'Gdy chcesz sprawdzić swój stosunek do poszczególnych kart, weź', id: 'szesc-kart' },
    steps: ['Losuj z całej talii i czytaj odpowiedzi tak, jakby mówiła osoba, którą dopiero poznajesz.', 'Porównaj mocną stronę z ograniczeniem. Razem opisują styl tej współpracy.', 'Zapisz jedną zasadę, której chcesz się trzymać, i zachowaj odczyt.'],
    tip: 'Wróć do tego odczytu po miesiącu. Karty, które wtedy były zagadką, zwykle zdążą się wyjaśnić.',
    groups: [
      { title: 'Kim jest ta talia', positions: [1, 2, 3], text: 'Powód spotkania, siła i granica.' },
      { title: 'Wspólna droga', positions: [4, 5, 6], text: 'Nauka, sposób pracy i to, co może z niej wyrosnąć.' },
    ],
  },
};
