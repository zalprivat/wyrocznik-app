import type { KnowledgeSection } from './knowledge';

/**
 * Rozdziały inspirowane książką Brigit Esselmont „Intuitive Tarot” (wyd. 3, 2019).
 * Opracowanie własne po polsku: idee ćwiczeń zapisane od nowa, bez cytatów.
 */

export const INTUITION_SECTIONS: KnowledgeSection[] = [
  {
    id: 'miesiac',
    title: 'Miesiąc z tarotem',
    intro:
      'Trzydzieści jeden krótkich zadań, od pierwszego obejrzenia talii do samodzielnego odczytu. Wybierz dzień i odhaczaj to, co już za tobą. Postęp zostaje na tym urządzeniu.',
  },
  {
    id: 'dwa-zrodla',
    title: 'Dwa źródła znaczenia',
    intro:
      'Dobry odczyt łączy to, co o karcie mówi tradycja, z tym, co widzisz w niej tego dnia. Sama tradycja brzmi jak słownik, a samo przeczucie łatwo staje się zgadywaniem.',
    topics: [
      {
        term: 'Wiedza',
        text: [
          'Znaczenia, symbole, liczby i żywioły dają wspólny język. Dzięki nim masz się na czym oprzeć, gdy skojarzenia milczą.',
        ],
      },
      {
        term: 'Intuicja',
        text: [
          'Podpowiada, które z wielu znaczeń pasuje do tej osoby i do tego pytania. Często odzywa się jako obraz, słowo, wspomnienie albo wrażenie w ciele.',
        ],
      },
      {
        term: 'Między odczytami',
        text: [
          'Kilka minut ciszy dziennie, zapisywanie snów i spacer bez telefonu uczą zauważać sygnały, które na co dzień zagłusza hałas.',
        ],
      },
      {
        term: 'Podczas odczytu',
        text: [
          'Zapamiętaj pierwszą reakcję i szczegół, na którym zatrzymał się wzrok. Mów na głos, bo myśl często układa się dopiero w trakcie zdania. Potem sprawdź, co z tego się potwierdziło.',
        ],
      },
    ],
  },
  {
    id: 'przeczucie-czy-zyczenie',
    title: 'Przeczucie, życzenie czy lęk',
    intro: 'Wszystkie trzy potrafią udawać głos kart. Różnią się tonem i tym, co dzieje się po chwili.',
    table: {
      caption: 'Jak odróżnić przeczucie od życzenia i lęku',
      head: ['Głos', 'Jak brzmi', 'Co zrobić'],
      rows: [
        ['Przeczucie', 'Krótko i spokojnie. Pojawia się od razu i nie potrzebuje uzasadnienia.', 'Zapisz je, zanim zaczniesz je poprawiać.'],
        ['Życzenie', 'Namawia. Pomija karty, które do niego nie pasują.', 'Przeczytaj rozkład tak, jakby pytał ktoś obcy.'],
        ['Lęk', 'Przyspiesza, powtarza się i rysuje najgorszy scenariusz.', 'Odłóż karty, odetchnij i wróć, gdy opadnie.'],
      ],
    },
  },
  {
    id: 'karta-dnia',
    title: 'Karta dnia w czterech krokach',
    intro:
      'W tym ćwiczeniu kartę się losuje, inaczej niż w kwadransie z jedną kartą. Chodzi o sprawdzenie, jak znaczenie wygląda w zwykłym życiu.',
    steps: [
      'Rano wylosuj jedną kartę z pytaniem: na co warto dziś zwrócić uwagę?',
      'Poświęć jej pięć minut. Zapisz pięć słów, główny nastrój i zdanie, które zmieściłoby się na pocztówce.',
      'W ciągu dnia szukaj jej tematu w rozmowach, zadaniach i własnych reakcjach.',
      'Wieczorem dopisz, gdzie się pojawiła i co było inne, niż mówi opis.',
    ],
    link: { to: '/rozklady?rozklad=wrozba-z-jednej-karty', label: 'Wylosuj kartę dnia' },
  },
  {
    id: 'dziennik',
    title: 'Dziennik tarota',
    intro:
      'Po kilku miesiącach staje się twoją własną książką o kartach. Wystarczy zeszyt albo notatki przy zapisanych odczytach w aplikacji.',
    topics: [
      {
        term: 'Co zapisać',
        text: ['Datę, pytanie, układ i karty. Jedno zdanie, które zostało w pamięci. Krok, który z niego wynika.'],
      },
      {
        term: 'Kiedy wrócić',
        text: [
          'Po miesiącu i po kwartale. Dopisz, co się wydarzyło, i sprawdź, które skojarzenia były trafne. To najlepszy sposób, by poznać własny styl czytania.',
        ],
      },
      {
        term: 'Strona karty',
        text: [
          'Każdej z siedemdziesięciu ośmiu kart możesz dać osobną stronę. Zbieraj na niej osoby, sytuacje i słowa, z którymi karta spotkała się w twoim życiu.',
        ],
      },
      {
        term: 'Bez zdań',
        text: [
          'Narysuj kartę po swojemu albo pisz o niej przez pięć minut bez przerywania i poprawiania. Liczy się ruch, nie efekt.',
        ],
      },
    ],
    link: { to: '/tarot?dzial=dziennik', label: 'Zobacz zapisane odczyty' },
  },
  {
    id: 'historia-z-karty',
    title: 'Historia ukryta w karcie',
    intro:
      'Gdy znaczenie nie przychodzi do głowy, opowiedz kartę jak kadr z filmu. Cztery części wystarczą, by powstało zdanie, które można odnieść do pytania.',
    topics: [
      { term: 'Scena', text: ['Gdzie to się dzieje, jaka jest pora i kto jest na obrazie?'] },
      { term: 'Akcja', text: ['Co ta postać robi albo czego unika? Co wydarzyło się chwilę wcześniej?'] },
      { term: 'Wynik', text: ['Co stanie się za chwilę, jeśli nic się nie zmieni?'] },
      { term: 'Morał', text: ['Czego uczy ta historia? Powiedz to jednym zdaniem i dopiero teraz wróć do pytania.'] },
    ],
  },
  {
    id: 'medytacja',
    title: 'Medytacja z kartą',
    intro: 'Zajmuje około dziesięciu minut. Wybierz kartę, którą chcesz lepiej poznać, a na początek raczej pogodną.',
    steps: [
      'Usiądź wygodnie, postaw kartę na wysokości oczu i weź kilka spokojnych oddechów.',
      'Obejrzyj obraz kawałek po kawałku, aż uda się go odtworzyć z zamkniętymi oczami.',
      'Wyobraź sobie, że rama karty jest drzwiami, i przejdź przez nie.',
      'Rozejrzyj się. Zauważ temperaturę, dźwięki i zapach tego miejsca.',
      'Podejdź do postaci i zapytaj, co chce ci pokazać. Możesz też na chwilę zająć jej miejsce.',
      'Podziękuj, wróć przez ramę i poczuj pod stopami podłogę.',
      'Od razu zapisz trzy rzeczy, których nie było na karcie. To twoja część znaczenia.',
    ],
  },
  {
    id: 'slownik-symboli',
    title: 'Własny słownik symboli',
    intro:
      'Ten sam symbol zmienia się razem z kartą. Woda u Gwiazdy koi, a u Księżyca niepokoi. Taki słownik najlepiej powstaje z porównań.',
    steps: [
      'Wybierz jeden symbol, na przykład wodę, mur albo psa.',
      'Znajdź trzy karty, na których się pojawia, i połóż je obok siebie.',
      'Zapisz, co robi na każdej z nich i co jest wspólne.',
      'Dopisz osobiste skojarzenie, nawet jeśli różni się od tradycji.',
      'Sprawdź to skojarzenie w kilku odczytach, zanim zostanie w słowniku na stałe.',
    ],
    link: { to: '/tarot?dzial=symbole', label: 'Przejdź do symboli' },
  },
  {
    id: 'watpliwosci',
    title: 'Gdy przychodzą wątpliwości',
    topics: [
      {
        term: 'Odczyt jest niejasny',
        text: ['Zapisz karty i zostaw je. Po tygodniu albo miesiącu sens często widać od razu, bo znasz już dalszy ciąg.'],
      },
      {
        term: 'Odpowiedź się nie podoba',
        text: ['Zapytaj, jaką odpowiedź chcesz usłyszeć i dlaczego. To zwykle mówi więcej niż kolejne losowanie.'],
      },
      {
        term: 'Czy ja to zmyślam?',
        text: [
          'Skojarzenia zawsze powstają w głowie, także te trafne. Zamiast pytać, skąd przyszły, sprawdź, czy pomagają zobaczyć sprawę wyraźniej.',
        ],
      },
      {
        term: 'Karta milczy',
        text: ['Przejdź do następnej. Kiedy wrócisz, sąsiednie karty podpowiedzą, o czym mówiła.'],
      },
    ],
  },
];

export interface MonthDay {
  title: string;
  task: string;
  link?: { to: string; label: string };
}

export const MONTH_STAGES: Array<{ title: string; from: number; to: number }> = [
  { title: 'Poznanie', from: 1, to: 7 },
  { title: 'Obraz', from: 8, to: 13 },
  { title: 'Budowa talii', from: 14, to: 19 },
  { title: 'Pytania i połączenia', from: 20, to: 25 },
  { title: 'Samodzielny odczyt', from: 26, to: 31 },
];

export const MONTH_DAYS: MonthDay[] = [
  { title: 'Pierwszy przegląd', task: 'Obejrzyj całą talię bez czytania opisów. Zapisz trzy karty, które przyciągają, i trzy, które wolisz szybko odłożyć.', link: { to: '/tarot?dzial=karty', label: 'Otwórz talię' } },
  { title: 'Po co mi karty', task: 'Dokończ zdanie: „Sięgam po karty, żeby…”. Zapisz też jedną rzecz, do której nie chcesz ich używać.', link: { to: '/wiedza?dzial=etyka', label: 'Przeczytaj o granicach odczytu' } },
  { title: 'Karta dnia', task: 'Wylosuj pierwszą kartę dnia i zapisz pięć słów, które przychodzą na jej widok. Od dziś rób to codziennie.', link: { to: '/rozklady?rozklad=wrozba-z-jednej-karty', label: 'Wylosuj kartę' } },
  { title: 'Własny dziennik', task: 'Załóż zeszyt albo plik na odczyty. Przygotuj miejsce na pytanie, karty, jedno zdanie i krok do zrobienia.', link: { to: '/wiedza?dzial=intuicja&rozdzial=dziennik', label: 'Zobacz, co zapisywać' } },
  { title: 'Trzy minuty ciszy', task: 'Zanim odkryjesz kartę dnia, posiedź trzy minuty w ciszy. Zauważ, jakie myśli przychodzą same, i zapisz jedną.', link: { to: '/wiedza?dzial=intuicja&rozdzial=przeczucie-czy-zyczenie', label: 'Odróżnij przeczucie od życzenia' } },
  { title: 'Najpierw ja, potem opis', task: 'Wybierz nieznaną kartę i zapisz jej sens własnymi słowami. Dopiero potem otwórz opis i podkreśl to, co wspólne.', link: { to: '/tarot?dzial=karty', label: 'Wybierz kartę' } },
  { title: 'Wywiad z talią', task: 'Zadaj talii sześć pytań o to, jak będziecie razem pracować. Zachowaj ten odczyt, wrócisz do niego ostatniego dnia.', link: { to: '/rozklady?rozklad=wywiad-z-talia', label: 'Rozłóż karty' } },
  { title: 'Kadr z filmu', task: 'Opowiedz kartę dnia w czterech częściach: scena, akcja, wynik i morał. Najlepiej na głos.', link: { to: '/wiedza?dzial=intuicja&rozdzial=historia-z-karty', label: 'Przypomnij sobie cztery części' } },
  { title: 'Barwa i nastrój', task: 'Połóż obok siebie trzy karty o różnych kolorach tła. Zapisz, jaki nastrój tworzy każda, zanim spojrzysz na postacie.', link: { to: '/tarot?dzial=symbole&kategoria=kolory', label: 'Sprawdź znaczenie barw' } },
  { title: 'Jeden symbol, trzy karty', task: 'Wybierz symbol i znajdź go na trzech kartach. Porównaj, co robi na każdej z nich.', link: { to: '/tarot?dzial=symbole', label: 'Wybierz symbol' } },
  { title: 'Wejście w obraz', task: 'Zrób dziesięciominutową medytację z kartą, którą lubisz. Zapisz trzy szczegóły, których nie było na obrazie.', link: { to: '/wiedza?dzial=intuicja&rozdzial=medytacja', label: 'Zobacz kolejne kroki' } },
  { title: 'Cień ulubionej karty', task: 'Weź kartę, którą lubisz najbardziej, i zapisz, kiedy jej siła staje się przesadą.', link: { to: '/wiedza?dzial=czytanie&rozdzial=dwie-strony', label: 'Przeczytaj o dwóch stronach karty' } },
  { title: 'Światło trudnej karty', task: 'Wróć do karty, którą w pierwszym dniu trudno było polubić. Znajdź sytuację, w której byłaby dobrą wiadomością.', link: { to: '/tarot?dzial=karty&grupa=major', label: 'Otwórz Wielkie Arkana' } },
  { title: 'Cztery asy', task: 'Połóż obok siebie cztery asy. Każdemu daj jedno zdanie, zaczynające się kolejno od: chcę, czuję, myślę, mam.', link: { to: '/wiedza?dzial=czytanie&rozdzial=poziomy', label: 'Poznaj cztery poziomy' } },
  { title: 'Liczba i kolor', task: 'Wybierz liczbę od jednego do dziesięciu i prześledź ją w czterech kolorach. Zapisz, co się powtarza.', link: { to: '/numerologia?dzial=siatka', label: 'Otwórz siatkę liczb' } },
  { title: 'Droga Głupca', task: 'Przeczytaj jeden krąg Wielkich Arkanów i zaznacz stację, na której jesteś teraz.', link: { to: '/wiedza?dzial=droga', label: 'Wejdź na drogę' } },
  { title: 'Szesnaście postaci', task: 'Dopasuj karty dworskie do czterech osób z książek lub filmów. Potem znajdź tę, która dziś najlepiej opisuje ciebie.', link: { to: '/wiedza?dzial=czytanie&rozdzial=dworskie', label: 'Poznaj dwór' } },
  { title: 'Rozmowa przy stole', task: 'Wylosuj dwie karty dworskie i napisz krótki dialog. O co by się spierały, a w czym by sobie pomogły?', link: { to: '/wiedza?dzial=czytanie&rozdzial=dworskie', label: 'Porównaj postacie' } },
  { title: 'Karta do góry nogami', task: 'Odwróć kartę dnia i przeczytaj ją czterema metodami. Wybierz tę, która mówi do ciebie najwyraźniej.', link: { to: '/wiedza?dzial=czytanie&rozdzial=odwrocone', label: 'Wypróbuj cztery metody' } },
  { title: 'Karty w parze', task: 'Wylosuj dwie karty i sprawdź, czy się wzmacniają, spierają, czy zmieniają swój sens. Dołóż trzecią i zobacz, co się przesunęło.', link: { to: '/wiedza?dzial=czytanie&rozdzial=laczenie', label: 'Zobacz trzy rodzaje połączeń' } },
  { title: 'Lepsze pytanie', task: 'Zapisz trzy pytania, które od dawna wracają. Przeformułuj je tak, by zaczynały się od „co” albo „jak”.', link: { to: '/wiedza?dzial=czytanie&rozdzial=pytania', label: 'Sprawdź swoje pytanie' } },
  { title: 'Sytuacja, problem, rada', task: 'Weź jedno z wczorajszych pytań i połóż trzy karty. Zakończ jednym krokiem na ten tydzień.', link: { to: '/rozklady?rozklad=trzy-karty', label: 'Połóż trzy karty' } },
  { title: 'Ta sama trójka inaczej', task: 'W rozkładzie Trzy karty wybierz inny zestaw miejsc i zadaj nowe pytanie. Zauważ, jak miejsce zmienia sens karty.', link: { to: '/rozklady?rozklad=trzy-karty', label: 'Wybierz zestaw' } },
  { title: 'Karta za kartą', task: 'Zadaj pytanie i odkryj jedną kartę. Niech jej odpowiedź podpowie następne pytanie. Skończ najdalej na piątej.', link: { to: '/wiedza?dzial=czytanie&rozdzial=bez-pozycji', label: 'Przeczytaj, jak to zrobić' } },
  { title: 'Przegląd notatek', task: 'Przeczytaj swój dziennik od początku. Policz, które karty wracały, i dopisz, co już się wydarzyło.', link: { to: '/tarot?dzial=dziennik', label: 'Otwórz zapisane odczyty' } },
  { title: 'Dziesięć kart', task: 'Połóż krzyż celtycki dla jednej ważnej sprawy. Dziś przeczytaj tylko pojedyncze karty i zapisz odczyt.', link: { to: '/rozklady?rozklad=krzyz-celtycki', label: 'Rozłóż krzyż' } },
  { title: 'Zależności w krzyżu', task: 'Wróć do wczorajszego odczytu i porównaj pary miejsc. Na końcu odpowiedz jednym zdaniem na pierwotne pytanie.', link: { to: '/wiedza?dzial=czytanie&rozdzial=krzyz-zaleznosci', label: 'Zobacz, które pary porównać' } },
  { title: 'Własny rozkład', task: 'Zapisz trzy pytania, na które naprawdę potrzebujesz odpowiedzi. Każde z nich jest miejscem w twoim nowym rozkładzie.', link: { to: '/wiedza?dzial=czytanie&rozdzial=pytania', label: 'Popraw brzmienie pytań' } },
  { title: 'Czytanie dla kogoś', task: 'Zaproponuj krótki odczyt osobie, która ma na to ochotę. Trzy karty, piętnaście minut i więcej pytań niż odpowiedzi.', link: { to: '/wiedza?dzial=etyka&rozdzial=dla-innych', label: 'Przygotuj się do rozmowy' } },
  { title: 'Co z tego zostało', task: 'Zapytaj tę osobę, co było pomocne, a co niejasne. Zapisz jedną rzecz, którą następnym razem zrobisz inaczej.', link: { to: '/wiedza?dzial=etyka&rozdzial=informacja-zwrotna', label: 'Zobacz, kiedy pytać o opinię' } },
  { title: 'Dalsza droga', task: 'Wróć do wywiadu z talią z siódmego dnia. Zapisz, co się potwierdziło, i wybierz jedno ćwiczenie, które zostanie z tobą na stałe.', link: { to: '/tarot?dzial=dziennik', label: 'Otwórz zapisane odczyty' } },
];
