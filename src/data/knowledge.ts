import { ELEMENT_PAIRS } from './elementPairs';
import { INTUITION_SECTIONS } from './intuition';
import {
  DECK_SECTIONS,
  ETHICS_SECTIONS,
  QUESTION_SECTION,
  READING_SECTIONS,
} from './readingCraft';
import { TAROK_SECTION } from './tarok';

/**
 * Dział „Wiedza”: intuicja, praktyka, czytanie, etyka i historia tarota.
 * Opracowanie własne; część zaleceń na podstawie Alli Alicji Chrzanowskiej „Misterium Tarota. Arkana Wielkie”.
 */

export interface KnowledgeTopic {
  term: string;
  text: string[];
}

export interface KnowledgeSection {
  id: string;
  title: string;
  intro?: string;
  topics?: KnowledgeTopic[];
  steps?: string[];
  table?: { caption: string; head: string[]; rows: string[][] };
  /** Miejsce w aplikacji, w którym można to od razu wypróbować. */
  link?: { to: string; label: string };
}

export type KnowledgeTabId = 'intuicja' | 'praktyka' | 'czytanie' | 'etyka' | 'historia';

export const KNOWLEDGE: Record<KnowledgeTabId, { lead: string; sections: KnowledgeSection[] }> = {
  intuicja: {
    lead: 'Jak łączyć wiedzę o kartach z własnym spojrzeniem. Ćwiczenia na każdy dzień i plan na cały miesiąc.',
    sections: INTUITION_SECTIONS,
  },
  praktyka: {
    lead: 'Jak oswoić talię, ćwiczyć na co dzień i przygotować miejsce, w którym dobrze się myśli.',
    sections: [
      {
        id: 'pierwsza-talia',
        title: 'Pierwsza talia',
        topics: [
          {
            term: 'Skąd ją wziąć',
            text: [
              'Talię można kupić, dostać lub odziedziczyć. Rada, że pierwsza talia musi być prezentem, jest zwyczajem, a nie warunkiem. Najważniejsze, by obrazy coś w tobie poruszały.',
              'Początkującym najłatwiej uczyć się z talii, w której także Małe Arkana mają sceny. Do takich należy tradycja Rider–Waite–Smith, na której opiera się ta aplikacja.',
            ],
          },
          {
            term: 'Przechowywanie',
            text: [
              'Karty dobrze trzymać osobno, w pudełku lub zawinięte w tkaninę. Praktycznie chroni to papier, a psychologicznie oddziela czas czytania od reszty dnia.',
            ],
          },
          {
            term: 'Dwie talie',
            text: [
              'Wiele osób używa jednej talii do pracy z innymi, a drugiej wyłącznie do własnych rozważań. Dzięki temu cudze historie nie mieszają się z osobistymi notatkami.',
            ],
          },
        ],
      },
      ...DECK_SECTIONS,
      {
        id: 'codzienna-kontemplacja',
        title: 'Kwadrans z jedną kartą',
        intro:
          'Podstawowe ćwiczenie polega na oglądaniu kolejnych kart po piętnaście minut dziennie. Przejście przez Wielkie Arkana zajmuje 22 dni, a przez całą talię niecałe trzy miesiące.',
        steps: [
          'Usiądź tam, gdzie nikt ci nie przeszkodzi, i połóż przed sobą jedną kartę. Idź po kolei, bez losowania.',
          'Przez kilka minut tylko patrz. Nazwij w myślach kolory, przedmioty, kierunek spojrzenia postaci.',
          'Wejdź w scenę. Sprawdź, co słychać, jaka jest pogoda i gdzie sam byś stanął.',
          'Zapytaj postać o jedną rzecz i zanotuj pierwszą odpowiedź, nawet jeśli wydaje się bez sensu.',
          'Dopiero teraz przeczytaj opis karty. Zaznacz, co się zgadza, a co jest twoim własnym skojarzeniem.',
          'Wieczorem dopisz, gdzie w ciągu dnia spotkałeś temat tej karty.',
        ],
      },
      {
        id: 'karta-jako-lustro',
        title: 'Karta jako lustro',
        intro:
          'Ta metoda służy pracy nad sobą, a nie przewidywaniu. Losuje się jedną kartę spośród Wielkich Arkanów i traktuje ją jak pytanie na najbliższe dni.',
        steps: [
          'Sformułuj temat jednym zdaniem i wylosuj jedną z 22 kart.',
          'Przeczytaj opis jej stacji na drodze Głupca i znajdź zdanie, które wywołuje opór. Tam zwykle leży sedno.',
          'Odczytaj przesłanie karty i zamień je na jeden mały krok, który da się wykonać w tym tygodniu.',
          'Zapisz datę i kartę. Wróć do notatki po siedmiu dniach.',
          'Jeśli ta sama karta wraca w ciągu tygodnia, temat pozostał nieprzepracowany. Kiedy wraca wciąż na nowo i sprawia ból, porozmawiaj o tym z psychologiem lub inną osobą, która zawodowo pomaga.',
        ],
      },
      {
        id: 'miejsce-i-czas',
        title: 'Miejsce i czas',
        topics: [
          {
            term: 'Miejsce',
            text: [
              'Wystarczy czysty stół, dobre światło i drzwi, które można zamknąć. Świeca lub chusta pomagają się skupić, ale nie są warunkiem ważności odczytu.',
              'Prywatność jest ważniejsza od nastroju. Osoba, która pyta, powinna mieć pewność, że nikt obcy jej nie słyszy.',
            ],
          },
          {
            term: 'Kiedy odłożyć karty',
            text: [
              'Nie czytaj, gdy jesteś chory, zmęczony, wzburzony lub po alkoholu. W takim stanie widzi się w kartach głównie siebie.',
            ],
          },
          {
            term: 'Karty zamykające',
            text: [
              'Według zwyczaju opisanego przez Chrzanowską po przełożeniu talii sprawdza się spodnią kartę. Mag, Głupiec albo Kapłanka w tym miejscu oznaczają, że lepiej wrócić do pytania kiedy indziej.',
            ],
          },
        ],
      },
      {
        id: 'zasady-pracy',
        title: 'Dziesięć zasad na start',
        steps: [
          'Pytaj o sprawy, na których odpowiedź jesteś gotów.',
          'Nie popisuj się. Tarot nie jest sztuczką towarzyską.',
          'Nie powtarzaj pytania, dopóki nie zmieniły się okoliczności.',
          'W trakcie odczytu odłóż książki i zaufaj temu, co widzisz. Opisy sprawdzaj później.',
          'Pracuj z kartami codziennie, choćby krótko.',
          'Obserwuj swoje nastroje, bo wpływają na interpretację.',
          'To, co usłyszysz, zachowaj dla siebie.',
          'Nie przekonuj nikogo na siłę ani do kart, ani do swojej interpretacji.',
          'Lubisz ludzi albo nie czytasz ludziom.',
          'Zachowaj trzeźwość i zdrowy rozsądek.',
        ],
      },
    ],
  },
  czytanie: {
    lead: 'Od pytania, przez tasowanie, po łączenie kart w jedną opowieść.',
    sections: [
      QUESTION_SECTION,
      {
        id: 'sygnifikator',
        title: 'Karta osoby, czyli sygnifikator',
        intro:
          'W części rozkładów osobę pytającą przedstawia jedna wybrana karta. Można pozwolić jej wskazać jedną z trzech kart dworskich albo skorzystać z tabeli znaków zodiaku.',
        table: {
          caption: 'Karta osoby według znaku zodiaku',
          head: ['Znak', 'Karta osoby', 'Dwór'],
          rows: [
            ['Baran', 'Królowa Buław', 'Ogień'],
            ['Byk', 'Rycerz Denarów', 'Ziemia'],
            ['Bliźnięta', 'Paź Mieczy', 'Powietrze'],
            ['Rak', 'Królowa Kielichów', 'Woda'],
            ['Lew', 'Rycerz Buław', 'Ogień'],
            ['Panna', 'Paź Denarów', 'Ziemia'],
            ['Waga', 'Królowa Mieczy', 'Powietrze'],
            ['Skorpion', 'Rycerz Kielichów', 'Woda'],
            ['Strzelec', 'Paź Buław', 'Ogień'],
            ['Koziorożec', 'Królowa Denarów', 'Ziemia'],
            ['Wodnik', 'Rycerz Mieczy', 'Powietrze'],
            ['Ryby', 'Paź Kielichów', 'Woda'],
          ],
        },
        topics: [
          {
            term: 'Ukryta reguła tabeli',
            text: [
              'Królowe odpowiadają znakom kardynalnym, które otwierają pory roku. Rycerze należą do znaków stałych, a Paziowie do zmiennych. Dwór wskazuje żywioł znaku. Płeć postaci na karcie nie ma tu znaczenia.',
            ],
          },
        ],
      },
      {
        id: 'tasowanie',
        title: 'Tasowanie i wykładanie',
        steps: [
          'Wyjmij kartę osoby, jeśli rozkład jej wymaga, i połóż ją na stole.',
          'Tasuj, myśląc o pytaniu, tak długo, aż poczujesz, że wystarczy.',
          'Przełóż talię lewą ręką na trzy części i złóż ją ponownie.',
          'Wykładaj karty według numerów pozycji.',
          'Odwracaj wszystkie w ten sam sposób, z boku na bok. Odwracanie przez górną krawędź zmienia pozycję prostą na odwróconą.',
        ],
      },
      TAROK_SECTION,
      {
        id: 'cztery-kroki',
        title: 'Cztery kroki interpretacji',
        intro: 'Najczęstszy błąd to czytanie rozkładu jak listy haseł. Lepiej przechodzić od szczegółu do całości.',
        topics: [
          {
            term: 'Pojedyncze karty',
            text: ['Nazwij każdą kartę jednym zdaniem i odnieś je do pozycji, na której leży.'],
          },
          {
            term: 'Sąsiedzi',
            text: [
              'Porównaj karty leżące obok siebie. Zobacz, czy postacie patrzą na siebie, czy w przeciwne strony, i czy ich żywioły się wspierają.',
            ],
          },
          {
            term: 'Trójki',
            text: ['Połącz karty po trzy. Środkowa staje się tematem, a boczne wyjaśniają, skąd się wziął i dokąd zmierza.'],
          },
          {
            term: 'Całość',
            text: [
              'Na końcu policz, co przeważa. Dużo Wielkich Arkanów wskazuje na ważny etap. Przewaga jednego koloru pokazuje pole, na którym toczy się sprawa, a brak żywiołu mówi, czego w niej brakuje.',
            ],
          },
        ],
      },
      ...READING_SECTIONS,
      {
        id: 'zywioly-w-parach',
        title: 'Żywioły obok siebie',
        table: {
          caption: 'Jak żywioły działają na siebie w parach kart',
          head: ['Para', 'Relacja', 'Jak to czytać'],
          rows: ELEMENT_PAIRS.map(({ pair, relation, text }) => [pair.join(' i '), relation, text]),
        },
      },
      {
        id: 'trygony',
        title: 'Cztery trygony kosmogramu',
        intro:
          'W rozkładzie na dwanaście domów pozycje łączą się w trójkąty tego samego żywiołu. Czytane razem dają cztery krótkie opowieści zamiast dwunastu osobnych uwag.',
        table: {
          caption: 'Domy kosmogramu połączone w trygony',
          head: ['Domy', 'Żywioł', 'O czym mówią'],
          rows: [
            ['1, 5, 9', 'Ogień', 'Osobowość, twórczość i światopogląd.'],
            ['2, 6, 10', 'Ziemia', 'Pieniądze, codzienna praca i pozycja.'],
            ['3, 7, 11', 'Powietrze', 'Rozmowy, związki i przyjaźnie.'],
            ['4, 8, 12', 'Woda', 'Korzenie, przemiany i to, co ukryte.'],
          ],
        },
      },
      {
        id: 'czas',
        title: 'Pytanie o czas',
        intro:
          'Kolory talii łączy się z porami roku, lecz szkoły robią to różnie. Wybierz jeden system i trzymaj się go. Traktuj wynik jako wskazówkę, a nie termin.',
        table: {
          caption: 'Pory roku w dwóch systemach',
          head: ['Dwór', 'W tej aplikacji', 'W „Misterium Tarota”'],
          rows: [
            ['Buławy', 'wiosna', 'wiosna'],
            ['Kielichy', 'zima lub pora deszczowa', 'jesień'],
            ['Miecze', 'jesień', 'wiosna, prawdopodobnie pomyłka druku zamiast lata'],
            ['Denary', 'zima', 'zima'],
          ],
        },
      },
    ],
  },
  etyka: {
    lead: 'Karty mówią o ludziach, dlatego sposób mówienia jest ważniejszy od efektownej przepowiedni.',
    sections: [
      {
        id: 'postawa',
        title: 'Postawa osoby czytającej',
        topics: [
          {
            term: 'Bezstronność',
            text: ['Nie oceniasz wyborów osoby, która pyta, i nie wciągasz jej w swoje sympatie.'],
          },
          {
            term: 'Dyskrecja',
            text: ['To, co padło przy stole, zostaje przy stole. Także bez imienia i „tylko jako przykład”.'],
          },
          {
            term: 'Brak gotowych recept',
            text: [
              'Karty pokazują możliwości i skutki. Decyzję podejmuje ten, kto będzie z nią żył, dlatego zamiast „zrób tak” lepiej zapytać „co się stanie, jeśli wybierzesz tę drogę?”.',
            ],
          },
          {
            term: 'Prawo do odmowy',
            text: ['Możesz nie przyjąć pytania, które przekracza twoje siły, kompetencje lub sumienie.'],
          },
        ],
      },
      {
        id: 'granice',
        title: 'Granice odczytu',
        topics: [
          {
            term: 'Zdrowie i prawo',
            text: [
              'Tarot nie stawia diagnoz i nie zastępuje lekarza, psychologa ani prawnika. Z takim pytaniem kieruje się do specjalisty.',
            ],
          },
          {
            term: 'Śmierć i nieszczęścia',
            text: ['Nie podaje się dat śmierci ani nie straszy. Karta Śmierci mówi o przemianie, a Wieża o zmianie podstaw.'],
          },
          {
            term: 'Osoby nieobecne',
            text: ['Pytanie o kogoś nieobecnego lepiej przeformułować: co mogę zrobić w tej relacji ja?'],
          },
          {
            term: 'Rodzina i przyjaciele',
            text: ['Najbliższych zna się zbyt dobrze, by czytać im bezstronnie. Lepiej poprosić o to kogoś innego.'],
          },
          {
            term: 'Częstotliwość',
            text: ['Obszerny rozkład dla jednej osoby najwyżej raz w miesiącu. Częste powtórki zastępują decyzję, zamiast ją ułatwiać.'],
          },
        ],
      },
      {
        id: 'siedem-pytan',
        title: 'Siedem pytań do siebie',
        intro: 'Zanim zaczniesz czytać innym, odpowiedz sobie szczerze.',
        steps: [
          'Czy naprawdę interesują mnie ludzie, a nie tylko karty?',
          'Czy umiem wczuć się w kogoś, z kim się nie zgadzam?',
          'Czy potrafię zachować tajemnicę?',
          'Czy mam cierpliwość, by słuchać dłużej, niż mówię?',
          'Czy szanuję przekonania inne niż moje?',
          'Czy sam jestem teraz w równowadze?',
          'Czy chcę się uczyć przez lata, a nie przez weekend?',
        ],
      },
      ...ETHICS_SECTIONS,
    ],
  },
  historia: {
    lead: 'Co wiemy z dokumentów, co jest legendą i dlaczego obie wersje są ciekawe.',
    sections: [
      {
        id: 'os-czasu',
        title: 'Oś czasu',
        topics: [
          {
            term: 'XV wiek',
            text: [
              'Najstarsze zachowane karty powstały w północnych Włoszech, w pierwszej połowie i w połowie stulecia. Malowano je ręcznie dla dworów takich jak mediolański ród Viscontich i Sforzów. Służyły do gry w triumfy, czyli trionfi.',
            ],
          },
          {
            term: 'XVI i XVII wiek',
            text: [
              'Druk drzeworytniczy upowszechnia talię. We Francji utrwala się wzór nazwany później tarotem marsylskim, ze Sprawiedliwością pod numerem VIII i Mocą pod XI.',
            ],
          },
          {
            term: 'XVIII wiek',
            text: [
              'W 1781 roku Antoine Court de Gébelin ogłasza, że tarot jest egipską księgą mądrości. Dowodów brak, a hieroglifów nikt jeszcze wtedy nie umie czytać. Wkrótce Etteilla publikuje pierwszą talię przeznaczoną do wróżenia.',
            ],
          },
          {
            term: 'XIX wiek',
            text: [
              'Éliphas Lévi łączy 22 karty z 22 literami alfabetu hebrajskiego. Stowarzyszenie Złotego Brzasku dodaje przypisania do planet i znaków, z których do dziś korzysta większość szkół.',
            ],
          },
          {
            term: '1909',
            text: [
              'W Londynie wychodzi talia zaprojektowana przez Arthura Edwarda Waite’a i narysowana przez Pamelę Colman Smith. Po raz pierwszy w talii tak popularnej każda karta Małych Arkanów ma własną scenę. Moc i Sprawiedliwość zamieniają się numerami.',
            ],
          },
          {
            term: 'Współczesność',
            text: [
              'Pod wpływem prac Carla Gustava Junga tarot coraz częściej traktuje się jako zbiór archetypów i narzędzie rozmowy z sobą.',
            ],
          },
        ],
      },
      {
        id: 'legendy',
        title: 'Legendy o pochodzeniu',
        topics: [
          {
            term: 'Egipt',
            text: ['Kapłani mieli ukryć mądrość w obrazkach do gry, licząc, że ludzka skłonność do hazardu przetrwa dłużej niż świątynie.'],
          },
          {
            term: 'Romowie',
            text: ['Przypisywano im przywiezienie kart do Europy. Dokumenty wskazują jednak, że karty do gry pojawiły się tu niezależnie od nich.'],
          },
          {
            term: 'Obrazy z nieba',
            text: [
              '„Misterium Tarota” przytacza legendę o obrazach zesłanych ludziom z góry. Zły wiatr rozrzucił je po świecie, a kto chce poznać całość, musi zbierać je sam, jeden po drugim.',
            ],
          },
        ],
      },
      {
        id: 'dwie-numeracje',
        title: 'Dlaczego Moc bywa ósma, a bywa jedenasta',
        topics: [
          {
            term: 'Układ marsylski',
            text: [
              'Sprawiedliwość jest ósma, Moc jedenasta. Tę kolejność zachowuje „Misterium Tarota”. Rachunek sumienia zamyka tam etap sukcesów, a siła otwiera drugi, wewnętrzny krąg.',
            ],
          },
          {
            term: 'Układ Waite’a',
            text: [
              'Moc jest ósma, Sprawiedliwość jedenasta. Zmianę uzasadniano astrologią: Lew poprzedza Pannę, a Waga następuje po niej, więc karty ustawiają się w kolejności zodiaku. Tak numeruje karty ta aplikacja.',
            ],
          },
        ],
      },
      {
        id: 'zrodla',
        title: 'Źródła',
        topics: [
          {
            term: 'Skye Alexander',
            text: ['„Wielka Księga Tarota”, Studio Astropsychologii. Podstawa opisów kart i dwunastu rozkładów.'],
          },
          {
            term: 'Alla Alicja Chrzanowska',
            text: [
              '„Misterium Tarota. Arkana Wielkie”. Podstawa drogi Głupca, siedemnastu rozkładów oraz części zaleceń praktycznych. Teksty w aplikacji są opracowaniem, a nie cytatami.',
            ],
          },
          {
            term: 'Wojciech Jóźwiak',
            text: [
              '„Tarok/tarot. Pełny przegląd znaczeń kart”, taraka.pl. Podstawa akapitów „Inne spojrzenie” i rozkładu Kolejne karty. To własne streszczenia, a nie cytaty.',
            ],
          },
          {
            term: 'Jolanta Romualda Gałązkiewicz-Gołębiewska',
            text: [
              '„Podręcznik astrologii praktycznej. Znaczenie domów w horoskopie urodzeniowym”, Studio Astropsychologii, 2020. Podstawa artykułów o władcach, sile i dawnych nazwach domów w dziale Astrologia.',
            ],
          },
          {
            term: 'Brigit Esselmont',
            text: [
              '„Intuitive Tarot. 31 Days to Learn to Read Tarot Cards and Develop Your Intuition”, wydanie trzecie, 2019. Inspiracja działu Intuicja, rozdziałów o pytaniach, kartach dworskich i odwróconych oraz rozkładów Trzy karty i Wywiad z talią. Teksty są własnym opracowaniem po polsku, a nie tłumaczeniem.',
            ],
          },
          {
            term: 'otylia.pl',
            text: ['Polska tradycja interpretacyjna wykorzystana w znaczeniach kart.'],
          },
          {
            term: 'Pamela Colman Smith',
            text: [
              'Ryciny talii Rider–Waite–Smith ze skanów wydania z 1910 roku. Rysunki należą do domeny publicznej. Aplikacja pokazuje ich opracowanie z własną paletą, niebem i strojami postaci.',
            ],
          },
        ],
      },
    ],
  },
};
