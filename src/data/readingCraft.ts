import type { KnowledgeSection } from './knowledge';

/**
 * Rozszerzenie działów „Praktyka”, „Czytanie kart” i „Etyka”.
 * Opracowanie własne inspirowane książką Brigit Esselmont „Intuitive Tarot” (wyd. 3, 2019).
 */

export const DECK_SECTIONS: KnowledgeSection[] = [
  {
    id: 'poznanie-talii',
    title: 'Pierwsze spotkanie z talią',
    intro: 'Nowa talia, także ta na ekranie, potrzebuje chwili, zanim zacznie mówić. Przejdź przez nią trzy razy.',
    topics: [
      { term: 'Pierwszy raz', text: ['Tylko patrz. Nie zatrzymuj się dłużej niż na kilka sekund przy jednej karcie i nie sprawdzaj znaczeń.'] },
      { term: 'Drugi raz', text: ['Odłóż karty, które budzą silną reakcję, dobrą albo złą. One najszybciej staną się twoimi kartami osobistymi.'] },
      { term: 'Trzeci raz', text: ['Ułóż talię według kolorów i liczb. Zobaczysz powtarzające się barwy, stroje i krajobrazy, z których zbudowana jest całość.'] },
      {
        term: 'Rytuały',
        text: [
          'Jedni układają nową talię po kolei, inni stukają w nią, wietrzą ją albo zostawiają na noc przy oknie. To osobiste gesty, które oznaczają początek. Karty działają też bez nich.',
        ],
      },
      { term: 'Tarot a wyrocznia', text: ['Tarot ma siedemdziesiąt osiem kart i stałą budowę. Talie zwane wyroczniami mają dowolną liczbę kart i własne zasady, dlatego opisy z tej aplikacji do nich nie pasują.'] },
    ],
    link: { to: '/rozklady?rozklad=wywiad-z-talia', label: 'Przeprowadź wywiad z talią' },
  },
  {
    id: 'cztery-przestrzenie',
    title: 'Cztery rodzaje przygotowania',
    intro: 'Wystarczy pięć minut. Każda z tych przestrzeni odpowiada jednemu z czterech kolorów talii.',
    table: {
      caption: 'Przygotowanie do odczytu w czterech wymiarach',
      head: ['Przestrzeń', 'Kolor', 'Co zrobić'],
      rows: [
        ['Miejsce', 'Denary', 'Uprzątnij stół, wycisz telefon, przygotuj coś do pisania.'],
        ['Myśli', 'Miecze', 'Zapisz sprawy, które krążą w głowie, i odłóż kartkę na później.'],
        ['Uczucia', 'Kielichy', 'Nazwij nastrój, z jakim siadasz. Jeśli jest bardzo silny, przełóż odczyt.'],
        ['Intencja', 'Buławy', 'Powiedz sobie, komu i czemu ma służyć ten odczyt.'],
      ],
    },
  },
];

/** Rozdział otwierający dział „Czytanie kart”. */
export const QUESTION_SECTION: KnowledgeSection = {
  id: 'pytania',
  title: 'Dobre pytanie',
  intro:
    'Od pytania zależy połowa odpowiedzi. Najwięcej daje pytanie otwarte, które dotyczy ciebie i najbliższych miesięcy, najdalej roku. Wpisz swoje, a zobaczysz, co można w nim poprawić.',
  table: {
    caption: 'Pytania zamknięte i ich otwarte wersje',
    head: ['Zamiast', 'Zapytaj'],
    rows: [
      ['Czy dostanę tę pracę?', 'Co wzmocni moją pozycję w tej rekrutacji?'],
      ['Kiedy kogoś poznam?', 'Co pomaga mi otworzyć się na nową relację?'],
      ['Czy mam się wyprowadzić?', 'Co zyskam, a z czym się zmierzę, jeśli się wyprowadzę?'],
      ['Co ona do mnie czuje?', 'Co mogę wnieść do tej relacji i czego w niej potrzebuję?'],
      ['Dlaczego zawsze mi się nie udaje?', 'Jaki wzór się tu powtarza i jak mogę go przerwać?'],
    ],
  },
  topics: [
    {
      term: 'Pytania dodatkowe',
      text: ['Duże pytanie często składa się z trzech lub czterech mniejszych. Zapisz je osobno. Każde może zostać miejscem we własnym rozkładzie.'],
    },
    {
      term: 'Czego nie pytać',
      text: ['Zdrowie, prawo, śmierć, wygrane i cudze tajemnice zostają poza kartami. Z pierwszymi dwoma idzie się do specjalisty.'],
    },
  ],
};

export const READING_SECTIONS: KnowledgeSection[] = [
  {
    id: 'caly-odczyt',
    title: 'Cały odczyt krok po kroku',
    steps: [
      'Zapisz pytanie i wybierz rozkład, który ma tyle miejsc, ile naprawdę potrzebujesz.',
      'Tasuj spokojnie. Jeśli używasz kart odwróconych, podziel talię na trzy części, jedną obróć o pół obrotu i złóż całość.',
      'Odkryj wszystkie karty i przez chwilę nic nie mów. Zauważ nastrój, przeważający kolor i liczbę Wielkich Arkanów.',
      'Czytaj miejsce po miejscu. Do każdej karty zadaj pytanie tego miejsca, a nie pytanie ogólne.',
      'Gdy przy którejś jest pustka, idź dalej i wróć do niej na końcu.',
      'Połącz karty w pary i sprawdź, kto na kogo patrzy.',
      'Streść całość w trzech zdaniach, jakby to była opowieść z początkiem, zwrotem i zakończeniem.',
      'Przeczytaj jeszcze raz pytanie i odpowiedz na nie wprost. Dopisz jeden krok.',
    ],
    topics: [
      { term: 'Gdy wychodzi lista haseł', text: ['To najczęstszy błąd. Przejdź wtedy od szczegółu do całości: pojedyncza karta, potem sąsiedzi, potem trójki, a na końcu cały stół.'] },
      { term: 'Sąsiedzi', text: ['Zobacz, czy postacie na sąsiednich kartach patrzą na siebie, czy w przeciwne strony, i czy ich żywioły się wspierają.'] },
      { term: 'Trójki', text: ['Połącz karty po trzy. Środkowa staje się tematem, a boczne wyjaśniają, skąd się wziął i dokąd zmierza.'] },
      { term: 'Całość', text: ['Policz, co przeważa. Dużo Wielkich Arkanów wskazuje na ważny etap, a przewaga koloru na pole, na którym toczy się sprawa. Brak żywiołu mówi, czego w niej brakuje.'] },
    ],
  },
  {
    id: 'poziomy',
    title: 'Cztery kolory, cztery poziomy',
    intro:
      'Kolor mówi, na jakim poziomie toczy się sprawa. Gdy jeden wyraźnie przeważa, zacznij odczyt od niego, a potem zapytaj o ten, którego brakuje.',
    table: {
      caption: 'Poziomy, przewaga i cień czterech kolorów',
      head: ['Kolor', 'Poziom', 'Gdy przeważa', 'Cień'],
      rows: [
        ['Buławy', 'Energia i zapał', 'Sprawa dotyczy celu, twórczości i chęci do działania.', 'Pośpiech, złudzenia i słomiany ogień.'],
        ['Kielichy', 'Uczucia', 'Decyduje serce, więzi i to, co niewypowiedziane.', 'Nadwrażliwość i ucieczka w marzenia.'],
        ['Miecze', 'Myśl', 'Ważne są słowa, przekonania i trudne postanowienia.', 'Spór dla sporu, chłód i zamartwianie się.'],
        ['Denary', 'Materia', 'Chodzi o pracę, dom, pieniądze i sprawdzalne efekty.', 'Upór, przywiązanie do rzeczy i strach przed stratą.'],
      ],
    },
  },
  {
    id: 'wielkie-i-male',
    title: 'Dużo Wielkich, dużo Małych',
    topics: [
      { term: 'Przewaga Wielkich', text: ['Sprawa jest częścią dłuższej lekcji. Jej skutki sięgną dalej niż najbliższe tygodnie.'] },
      { term: 'Przewaga Małych', text: ['Mowa o codzienności, która szybko się zmienia. Masz na nią duży wpływ, często przez drobne decyzje.'] },
      { term: 'Wiele Wielkich odwróconych', text: ['Ważna lekcja czeka na uwagę. Zapytaj, co odkładasz, choć wiesz, że jest istotne.'] },
      { term: 'Jedna Wielka', text: ['Zwykle wskazuje, gdzie leży środek ciężkości. Pozostałe karty czytaj jako jej szczegóły.'] },
    ],
  },
  {
    id: 'dworskie',
    title: 'Karty dworskie jako role',
    intro:
      'Figury dworskie sprawiają najwięcej kłopotu, bo mogą oznaczać osobę, cechę albo sytuację. Zacznij od pytania, co z tej postaci jest w tobie. O kimś innym mów dopiero wtedy, gdy wskazuje na to miejsce w rozkładzie. Płeć i wiek z obrazka nie mają znaczenia.',
    table: {
      caption: 'Co robią cztery figury dworu',
      head: ['Figura', 'Co robi', 'Etap pomysłu', 'W nadmiarze'],
      rows: [
        ['Paź', 'Uczy się i próbuje', 'Pomysł przychodzi do głowy.', 'Zaczyna i nie kończy.'],
        ['Rycerz', 'Rusza i działa', 'Pomysł staje się czynem.', 'Wpada w skrajność.'],
        ['Królowa', 'Dojrzewa od środka', 'Pomysł zyskuje opiekę i głębię.', 'Troszczy się aż do zmęczenia.'],
        ['Król', 'Ustala i prowadzi', 'Pomysł dostaje trwałą formę.', 'Rządzi zamiast słuchać.'],
      ],
    },
  },
  {
    id: 'dwie-strony',
    title: 'Dwie strony każdej karty',
    intro: 'Nie ma kart wyłącznie dobrych ani złych. O sensie decyduje miejsce, sąsiedztwo i miara.',
    table: {
      caption: 'Światło i cień wybranych kart',
      head: ['Karta', 'Co daje', 'Kiedy przeszkadza'],
      rows: [
        ['Słońce', 'Radość i jasność', 'Gdy optymizm nie pozwala zobaczyć kłopotu.'],
        ['Dziesiątka Kielichów', 'Bliskość i spełnienie', 'Gdy obraz idealnej rodziny zasłania prawdziwą.'],
        ['As Denarów', 'Solidny początek', 'Gdy liczy się tylko to, co da się policzyć.'],
        ['Wieża', 'Koniec złudzenia', 'Gdy burzy się coś, co wymagało tylko naprawy.'],
        ['Diabeł', 'Uczciwe spojrzenie na pokusę', 'Gdy przyzwyczajenie podejmuje decyzje.'],
        ['Dziewiątka Mieczy', 'Nazwanie zmartwienia', 'Gdy nocne myśli bierze się za fakty.'],
      ],
    },
    topics: [
      { term: 'Trudna karta na dobrym miejscu', text: ['Wieża jako rada zachęca, by przestać podpierać to, co i tak się chwieje. Zapytaj, jaka siła kryje się w niewygodnym obrazie.'] },
      { term: 'Pogodna karta na trudnym miejscu', text: ['Słońce jako przeszkoda mówi o nadmiarze pewności. Zapytaj, czego jest za dużo.'] },
    ],
  },
  {
    id: 'odwrocone',
    title: 'Karty odwrócone na cztery sposoby',
    intro:
      'Odwrócona karta nie jest przeciwieństwem prostej. Wybierz jedną metodę, zanim zaczniesz tasować, i trzymaj się jej do końca odczytu. Poniżej możesz sprawdzić, jak każda działa na tej samej karcie.',
    topics: [
      { term: 'Proporcje', text: ['Większość kart prostych kieruje uwagę na wydarzenia, a większość odwróconych na to, co dzieje się w tobie.'] },
      { term: 'Bez odwróconych', text: ['To też pełnoprawna metoda. Odwracanie możesz wyłączyć w ustawieniach stołu.'] },
    ],
  },
  {
    id: 'laczenie',
    title: 'Trzy rodzaje połączeń',
    intro: 'Karty leżące obok siebie rozmawiają. Zanim połączysz całość, nazwij, jaka to rozmowa. Wybierz dwie karty i sprawdź, co je łączy.',
    topics: [
      { term: 'Wzmacniają się', text: ['Mają wspólną liczbę, żywioł lub symbol i mówią to samo na dwa sposoby. Trójka i Dziesiątka Kielichów razem mocno podkreślają wspólnotę.'] },
      { term: 'Spierają się', text: ['Ciągną w różne strony. Pustelnik obok Trójki Kielichów pyta, ile potrzebujesz ludzi, a ile ciszy.'] },
      { term: 'Zmieniają sens', text: ['Druga karta dopowiada pierwszą. Ósemka Kielichów przy Świecie jest zamknięciem etapu, a przy Księżycu odejściem bez pewności, dokąd.'] },
      { term: 'Na co patrzeć', text: ['Kolor, liczba, powtarzający się symbol, kierunek spojrzenia i proporcja Wielkich Arkanów do Małych.'] },
      { term: 'Cały stół', text: ['Na końcu czytaj karty jak kolejne kadry. Kto jest bohaterem, gdzie następuje zwrot i do czego to zmierza?'] },
    ],
  },
  {
    id: 'bez-pozycji',
    title: 'Rozkład bez pozycji',
    intro: 'Czasem gotowe miejsca przeszkadzają. Wtedy to karta podpowiada, o co zapytać dalej.',
    steps: [
      'Zadaj pytanie i odkryj jedną kartę.',
      'Przeczytaj ją do końca i zapisz, jakie nowe pytanie z niej wynika.',
      'Zadaj je i odkryj następną kartę.',
      'Powtarzaj, dopóki pojawiają się prawdziwe pytania, najwyżej do pięciu kart.',
      'Przeczytaj zapisane pytania po kolei. Często mówią tyle samo co odpowiedzi.',
    ],
    link: { to: '/rozklady?rozklad=kolejne-karty', label: 'Otwórz podobny rozkład Kolejne karty' },
  },
  {
    id: 'krzyz-zaleznosci',
    title: 'Zależności w krzyżu celtyckim',
    intro:
      'Dziesięć kart łatwo zamienia się w dziesięć osobnych opowieści. Najpierw porównaj krzyż, czyli miejsca od 1 do 6, z kolumną, czyli miejscami od 7 do 10. Krzyż pokazuje bieg wydarzeń, a kolumna ciebie w tych wydarzeniach. Potem przejdź do par.',
    table: {
      caption: 'Pary miejsc w krzyżu celtyckim',
      head: ['Miejsca', 'Co porównujesz', 'Pytanie'],
      rows: [
        ['3 i 5', 'Podświadomość i świadomy cel', 'Czy w głębi chcesz tego samego, co głośno?'],
        ['5 i 10', 'Cel i wynik', 'Czy obecna droga prowadzi tam, gdzie chcesz?'],
        ['6 i 10', 'Najbliższa przyszłość i wynik', 'Jak najbliższe wydarzenia zmienią zakończenie?'],
        ['3 i 9', 'Podstawa i nadzieje', 'Skąd bierze się ta nadzieja albo obawa?'],
        ['7 i 10', 'Ty i wynik', 'Co w twojej postawie przybliża taki finał?'],
      ],
    },
    topics: [
      { term: 'Gdy wynik się nie podoba', text: ['Miejsce 10 pokazuje, dokąd prowadzi dzisiejszy kierunek, a nie wyrok. Poszukaj karty, na którą masz wpływ, najczęściej na miejscu 2 lub 7, i zacznij od niej.'] },
    ],
    link: { to: '/rozklady?rozklad=krzyz-celtycki', label: 'Rozłóż krzyż celtycki' },
  },
];

export const ETHICS_SECTIONS: KnowledgeSection[] = [
  {
    id: 'dla-siebie',
    title: 'Czytanie dla siebie: sześć pułapek',
    intro: 'Dla siebie najtrudniej zachować dystans. Te sytuacje powtarzają się najczęściej.',
    topics: [
      { term: 'Silne emocje', text: ['W złości i lęku karty tylko odbijają nastrój. Poczekaj, aż będziesz w stanie przyjąć każdą odpowiedź.'] },
      { term: 'Dokładanie kart', text: ['Jedna lub dwie karty wyjaśniające wystarczą. Kolejne częściej zaciemniają obraz, niż go rozjaśniają.'] },
      { term: 'Pytanie do skutku', text: ['Do tej samej sprawy wróć po miesiącu albo wtedy, gdy coś się naprawdę zmieniło.'] },
      { term: 'Wygodne znaczenie', text: ['Przeglądanie opisów, aż któryś się spodoba, niczego nie wyjaśni. Zapisz pierwsze odczytanie, zanim zajrzysz do książki.'] },
      { term: 'Za duży rozkład', text: ['Do prostego pytania wystarczą trzy karty. Dziesięć miejsc przy błahej sprawie rozprasza.'] },
      { term: 'Pobożne życzenia', text: ['Wyobraź sobie, że te same karty wylosował ktoś bliski. Jak brzmiałaby twoja szczera odpowiedź?'] },
    ],
  },
  {
    id: 'dla-innych',
    title: 'Czytanie dla innych',
    topics: [
      { term: 'Na początku', text: ['Powiedz, jak pracujesz, ile to potrwa i czego nie robisz. Wspólnie dopracujcie pytanie.'] },
      { term: 'W trakcie', text: ['Opisuj, co widzisz, i pytaj, z czym się to kojarzy. Osoba, która pyta, zna swoje życie lepiej niż karty.'] },
      { term: 'Własne zdanie', text: ['Oddziel to, co pokazuje karta, od tego, co sądzisz o sprawie. Jeśli chcesz coś doradzić od siebie, powiedz, że to twoja opinia.'] },
      { term: 'Trudna karta', text: ['Nie ukrywaj jej ani nie dramatyzuj. Nazwij temat i od razu zapytaj, co może w nim pomóc.'] },
      { term: 'Na koniec', text: ['Streść odczyt w kilku zdaniach i zakończ jednym lub dwoma krokami, które ta osoba wybierze sama.'] },
    ],
  },
  {
    id: 'informacja-zwrotna',
    title: 'Jak uczyć się z opinii',
    table: {
      caption: 'Kiedy i o co pytać po odczycie',
      head: ['Kiedy', 'O co zapytać'],
      rows: [
        ['W trakcie', 'Czy to brzmi znajomo? Co wymaga dopowiedzenia?'],
        ['Zaraz po', 'Co było najbardziej pomocne, a co zostało niejasne?'],
        ['Po tygodniu', 'Która myśl z odczytu została z tobą?'],
        ['Po jednym do trzech miesięcy', 'Co z tego się potwierdziło i co udało się zmienić?'],
      ],
    },
    topics: [
      { term: 'Krytyka', text: ['Z każdej uwagi weź jedną rzecz do poprawy i resztę odłóż. Nietrafiony odczyt nie przekreśla ani kart, ani ciebie.'] },
    ],
  },
  {
    id: 'trudne-sytuacje',
    title: 'Trudne sytuacje przy stole',
    topics: [
      { term: '„To zupełnie nie o mnie”', text: ['Nie przekonuj. Zapytaj, która część nie pasuje, i zaproponuj, by wrócić do niej za kilka tygodni.'] },
      { term: 'Osoba sceptyczna', text: ['Ma do tego prawo. Zaproponuj, by potraktować karty jak obrazki, które pomagają zacząć rozmowę.'] },
      { term: 'Odrzucanie każdej rady', text: ['Oddaj inicjatywę: „Co z tego, co tu leży, wydaje ci się możliwe?”.'] },
      { term: 'Ciągle to samo pytanie', text: ['Wróćcie do poprzedniego odczytu i sprawdźcie, co udało się zrobić. Nowe karty niech poczekają.'] },
      { term: 'Rozczarowanie', text: ['Przypomnij, że karty pokazują kierunek, a nie gwarancję. Posłuchaj, co się wydarzyło, bez tłumaczenia się.'] },
      { term: 'Sprawa pilna', text: ['Gdy ktoś jest w kryzysie, odłóż karty. Pomóż dotrzeć do lekarza, telefonu zaufania lub bliskiej osoby.'] },
    ],
  },
];
