import type { SlotFocusDomain, SpreadVariant, TarotSpread } from '../types/spreads';

/**
 * Rozkłady inspirowane książką Brigit Esselmont „Intuitive Tarot”; nazwy i opisy miejsc własne.
 */
const SOURCE = 'Brigit Esselmont, „Intuitive Tarot”';

type PlaceTuple = [focus: SlotFocusDomain, label: string, meaning: string, question: string];

const places = (rows: PlaceTuple[]) =>
  rows.map(([focus, label, meaning, question]) => ({ focus, label, meaning, question }));

const variant = (group: string, id: string, name: string, rows: PlaceTuple[]): SpreadVariant => ({
  id,
  group,
  name,
  slots: places(rows),
});

const VARIANTS: SpreadVariant[] = [
  variant('Ogólne', 'sytuacja-problem-rada', 'Sytuacja, problem, rada', [
    ['present', 'Sytuacja', 'Stan sprawy na dziś, bez ocen.', 'Co się teraz naprawdę dzieje?'],
    ['warning', 'Problem', 'To, co utrudnia ruch, czasem ukryte w dobrych chęciach.', 'Co stoi na przeszkodzie?'],
    ['advice', 'Rada', 'Postawa albo krok, od którego warto zacząć.', 'Co mogę z tym zrobić?'],
  ]),
  variant('Ogólne', 'zakoncz-zacznij', 'Zakończ, zacznij, kontynuuj', [
    ['warning', 'Zakończ', 'Nawyk lub działanie, które przestało służyć.', 'Z czym pora skończyć?'],
    ['advice', 'Zacznij', 'Nowa rzecz, która wniesie potrzebną zmianę.', 'Co warto zacząć robić?'],
    ['present', 'Kontynuuj', 'To, co działa i zasługuje na dalszą uwagę.', 'Czego nie zmieniać?'],
  ]),
  variant('Ogólne', 'pomaga-przeszkadza', 'Co pomaga, co przeszkadza, czego nie widzę', [
    ['advice', 'Co pomaga', 'Wsparcie, które już masz w zasięgu ręki.', 'Na czym mogę się oprzeć?'],
    ['warning', 'Co przeszkadza', 'Siła, która spowalnia lub odciąga uwagę.', 'Co zabiera mi energię?'],
    ['spiritual', 'Czego nie widzę', 'Element, który dotąd umyka uwadze.', 'Co pomijam?'],
  ]),
  variant('Ogólne', 'wplyw', 'Na co mam wpływ', [
    ['advice', 'Zależy ode mnie', 'Część sprawy, którą możesz zmienić.', 'Co mogę zmienić?'],
    ['general', 'Nie zależy ode mnie', 'Część, którą trzeba przyjąć taką, jaka jest.', 'Czego nie zmienię?'],
    ['spiritual', 'Jak znaleźć spokój', 'Nastawienie, które pomaga pogodzić jedno z drugim.', 'Jak sobie z tym poradzić?'],
  ]),
  variant('Przeszłość i przyszłość', 'lekcja', 'Czego mnie to nauczyło', [
    ['past', 'Co się udało', 'Dobra strona tego doświadczenia.', 'Co warto powtórzyć?'],
    ['warning', 'Co się nie udało', 'Miejsce, w którym coś poszło inaczej niż w planie.', 'Co wymagało innego podejścia?'],
    ['spiritual', 'Lekcja na przyszłość', 'Wniosek, który warto zabrać dalej.', 'Czego mnie to nauczyło?'],
  ]),
  variant('Przeszłość i przyszłość', 'cel', 'Droga do celu', [
    ['present', 'Gdzie jestem', 'Punkt wyjścia, także ten, do którego trudno się przyznać.', 'Skąd wyruszam?'],
    ['future', 'Dokąd zmierzam', 'Cel w kształcie, jaki naprawdę ma teraz znaczenie.', 'Czego właściwie chcę?'],
    ['advice', 'Jak tam dojść', 'Sposób poruszania się, a nie gotowy plan.', 'Jaki krok mnie przybliży?'],
  ]),
  variant('Przeszłość i przyszłość', 'szanse', 'Szansa, trudność, kierunek', [
    ['advice', 'Szansa', 'Możliwość, którą niesie ta sytuacja.', 'Co się przede mną otwiera?'],
    ['warning', 'Trudność', 'Wyzwanie, na które lepiej się przygotować.', 'Z czym się zmierzę?'],
    ['future', 'Kierunek', 'Dokąd to zmierza, jeśli nic się nie zmieni.', 'Dokąd to prowadzi?'],
  ]),
  variant('Przeszłość i przyszłość', 'plan', 'Plan na najbliższy czas', [
    ['advice', 'Pierwszy krok', 'Mała rzecz do zrobienia w tym tygodniu.', 'Od czego zacząć?'],
    ['person', 'Wsparcie', 'Osoba, miejsce lub umiejętność, która pomoże.', 'Kto lub co mi pomoże?'],
    ['warning', 'Na co uważać', 'Ryzyko, które łatwo przeoczyć w zapale.', 'Co może mnie wybić z rytmu?'],
  ]),
  variant('Relacje', 'my', 'Ja, ty, my', [
    ['love', 'Ja', 'Co wnosisz do tej relacji.', 'Jak się w niej zachowuję?'],
    ['person', 'Ty', 'Jak odbierasz drugą osobę. To twój obraz, a nie jej myśli.', 'Jak widzę tę osobę?'],
    ['love', 'My', 'To, co powstaje między wami.', 'Co nas łączy?'],
  ]),
  variant('Relacje', 'blisko-daleko', 'Co zbliża, co oddala', [
    ['love', 'Co zbliża', 'Wspólna siła, o którą warto dbać.', 'Dzięki czemu jest nam po drodze?'],
    ['warning', 'Co oddala', 'Różnica lub przemilczenie, które tworzy dystans.', 'Co nas dzieli?'],
    ['advice', 'Co wymaga uwagi', 'Miejsce, od którego dobrze zacząć naprawę.', 'O co zadbać najpierw?'],
  ]),
  variant('Relacje', 'rozmowa', 'Przed ważną rozmową', [
    ['general', 'Co chcę powiedzieć', 'Sedno, które łatwo zgubić w słowach.', 'Co jest dla mnie najważniejsze?'],
    ['person', 'Co warto usłyszeć', 'Temat, na który dobrze mieć otwarte uszy.', 'Czego mogę nie dosłyszeć?'],
    ['advice', 'Jak zacząć', 'Ton i nastawienie na pierwsze minuty.', 'W jaki sposób zacząć?'],
  ]),
  variant('Relacje', 'oczekiwania', 'Czego pragnę, co mam, dokąd idziemy', [
    ['love', 'Czego pragnę', 'Potrzeba, z którą wchodzisz w tę relację.', 'Za czym tęsknię?'],
    ['present', 'Co mam', 'To, co relacja daje dzisiaj.', 'Co już dostaję?'],
    ['future', 'Dokąd idziemy', 'Kierunek, jeśli nic się nie zmieni.', 'Dokąd to zmierza?'],
  ]),
  variant('Decyzje', 'dwie-mozliwosci', 'Dwie możliwości', [
    ['general', 'Pierwsza możliwość', 'Jak wygląda ta droga, gdy przyjrzeć się jej z bliska.', 'Co niesie pierwsze rozwiązanie?'],
    ['general', 'Druga możliwość', 'Jak wygląda druga droga.', 'Co niesie drugie rozwiązanie?'],
    ['advice', 'Co wiedzieć przed wyborem', 'Informacja, która pomaga wybrać świadomie.', 'Czego jeszcze potrzebuję, by zdecydować?'],
  ]),
  variant('Decyzje', 'trzy-mozliwosci', 'Trzy możliwości', [
    ['general', 'Pierwsza możliwość', 'Charakter pierwszego rozwiązania.', 'Co niesie pierwsza droga?'],
    ['general', 'Druga możliwość', 'Charakter drugiego rozwiązania.', 'Co niesie druga droga?'],
    ['general', 'Trzecia możliwość', 'Charakter trzeciego rozwiązania, także tego, którego nie ma jeszcze na liście.', 'Co niesie trzecia droga?'],
  ]),
  variant('Decyzje', 'zysk-koszt', 'Zysk, koszt, warunek', [
    ['advice', 'Zysk', 'To, co ta decyzja naprawdę może dać.', 'Co zyskam?'],
    ['warning', 'Koszt', 'Cena, o której łatwo zapomnieć.', 'Z czego zrezygnuję?'],
    ['general', 'Warunek', 'Okoliczność, przy której ta decyzja ma sens.', 'Co musi być spełnione?'],
  ]),
  variant('Poznawanie siebie', 'mocna-slaba', 'Mocna strona, słabość, rada', [
    ['general', 'Mocna strona', 'Zaleta, na której możesz polegać.', 'Co robię dobrze?'],
    ['warning', 'Słabość', 'Miejsce, w którym siła zamienia się w przeszkodę.', 'Gdzie się potykam?'],
    ['advice', 'Rada', 'Sposób, by jedno pomogło drugiemu.', 'Jak z tego korzystać?'],
  ]),
  variant('Poznawanie siebie', 'cialo-umysl-duch', 'Ciało, umysł, duch', [
    ['health', 'Ciało', 'Rytm dnia, odpoczynek i wygoda.', 'Czego potrzebuje moja codzienność?'],
    ['general', 'Umysł', 'Myśl, która zajmuje najwięcej miejsca.', 'Czym karmię głowę?'],
    ['spiritual', 'Duch', 'To, co nadaje sens i dodaje otuchy.', 'Co mnie prowadzi?'],
  ]),
  variant('Poznawanie siebie', 'swiadome-ukryte', 'Świadome, ukryte, możliwe', [
    ['present', 'Świadome', 'To, co wiesz o sobie w tej sprawie.', 'Co już o sobie wiem?'],
    ['spiritual', 'Ukryte', 'Motyw, który działa z głębi.', 'Co kieruje mną po cichu?'],
    ['future', 'Możliwe', 'Dojrzalsza wersja ciebie w tej samej sytuacji.', 'Jaka część mnie czeka na głos?'],
  ]),
  variant('Poznawanie siebie', 'marzenie', 'Marzenie i to, co je trzyma', [
    ['future', 'Marzenie', 'Pragnienie, które wraca mimo upływu czasu.', 'Czego naprawdę chcę?'],
    ['warning', 'Co mnie trzyma', 'Obawa lub przekonanie, które każe czekać.', 'Czego się boję?'],
    ['advice', 'Co mnie uwalnia', 'Myśl albo gest, który pozwala ruszyć.', 'Co pozwoli mi zacząć?'],
  ]),
];

const THREE_X = [22, 50, 78];
const SIX_PLACES = [[18, 26], [50, 26], [82, 26], [18, 74], [50, 74], [82, 74]];

export const INTUITIVE_SPREADS: TarotSpread[] = [
  {
    id: 'trzy-karty',
    name: 'Trzy karty',
    category: 'Codzienny wgląd',
    source: SOURCE,
    purpose: 'Jeden prosty układ, dziewiętnaście zestawów pytań',
    description:
      'Trzy karty wystarczą na większość codziennych pytań. Karty leżą zawsze tak samo, a ty decydujesz, co oznaczają ich miejsca: od sytuacji, problemu i rady, przez decyzje i relacje, po pytania o siebie.',
    sampleQuestions: [
      'Co mogę zmienić w tej sytuacji?',
      'Jak przygotować się do tej rozmowy?',
      'Czego teraz najbardziej potrzebuję?',
    ],
    aspectRatio: '16 / 8',
    slots: VARIANTS[0].slots.map((slot, i) => ({ ...slot, position: i + 1, x: THREE_X[i], y: 50 })),
    pairs: [
      { a: 1, b: 2, title: 'Sytuacja i problem', meaning: 'Sprawdź, czy druga karta wyrasta z pierwszej, czy jej zaprzecza.' },
      { a: 2, b: 3, title: 'Problem i rada', meaning: 'Zobacz, czy trzecia karta odpowiada na drugą, czy otwiera nowy temat.' },
      { a: 1, b: 3, title: 'Sytuacja i rada', meaning: 'Porównaj obie skrajne karty: co zmieniło się po drodze?' },
    ],
    variants: VARIANTS,
  },
  {
    id: 'wywiad-z-talia',
    name: 'Wywiad z talią',
    category: 'Duchowość i rozwój',
    source: SOURCE,
    purpose: 'Sześć pytań na początek wspólnej pracy',
    description:
      'Rozkład dla nowej talii albo na nowy początek ze starą. Zamiast pytać o swoje sprawy, pytasz karty o nie same: po co się pojawiły, w czym są dobre i jak chcą z tobą pracować.',
    sampleQuestions: [
      'Jaka będzie nasza współpraca?',
      'Czego mogę nauczyć się dzięki tej talii?',
      'Jak najlepiej z niej korzystać?',
    ],
    boardHeight: 1.1,
    slots: places([
      ['present', 'Dlaczego teraz', 'Powód, dla którego ta talia pojawia się w tym momencie.', 'Co sprawiło, że się spotykamy?'],
      ['general', 'Mocna strona', 'Tematy, w których ta talia mówi najwyraźniej.', 'W czym możesz mi pomóc?'],
      ['warning', 'Ograniczenie', 'Pytania, przy których lepiej poszukać innego wsparcia.', 'Czego od ciebie nie oczekiwać?'],
      ['spiritual', 'Czego uczy', 'Lekcja, która wróci w wielu odczytach.', 'Czego chcesz mnie nauczyć?'],
      ['advice', 'Jak pracować razem', 'Tempo, nastrój i zwyczaje, które sprzyjają dobrym odczytom.', 'Jak mam z tobą rozmawiać?'],
      ['future', 'Co może wyrosnąć', 'Możliwy owoc tej współpracy.', 'Dokąd możemy dojść?'],
    ]).map((slot, i) => ({ ...slot, position: i + 1, x: SIX_PLACES[i][0], y: SIX_PLACES[i][1] })),
    pairs: [
      { a: 2, b: 3, title: 'Siła i granica', meaning: 'Razem pokazują, z jakimi pytaniami przychodzić do tej talii.' },
      { a: 4, b: 5, title: 'Lekcja i sposób pracy', meaning: 'Czy to, jak pracujesz, sprzyja temu, czego masz się nauczyć?' },
      { a: 1, b: 6, title: 'Początek i owoc', meaning: 'Porównaj powód spotkania z tym, co może z niego wyniknąć.' },
    ],
  },
];
