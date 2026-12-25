import { ELEMENT_PAIRS } from './elementPairs';
import { INTUITION_SECTIONS } from './intuition';
import { PRACTICE_SECTIONS, START_SECTIONS } from './learning';
import {
  DECK_SECTIONS,
  ETHICS_SECTIONS,
  QUESTION_SECTION,
  READING_SECTIONS,
} from './readingCraft';
import { TAROK_SECTION } from './tarok';
import { TIMELINE } from './timeline';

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

export type KnowledgeTabId =
  | 'start'
  | 'cwiczenia'
  | 'intuicja'
  | 'praktyka'
  | 'czytanie'
  | 'etyka'
  | 'historia';

export interface KnowledgePart {
  lead: string;
  sections: KnowledgeSection[];
  /** Podział spisu rozdziałów; każdy rozdział należy do jednej grupy. */
  groups?: Array<{ title: string; ids: string[] }>;
}

/** Układa rozdziały w kolejności grup, żeby spis i strona zawsze się zgadzały. */
function inGroups(part: Required<KnowledgePart>): KnowledgePart {
  const order = part.groups.flatMap(({ ids }) => ids);
  return {
    ...part,
    sections: [...part.sections].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id)),
  };
}

export const KNOWLEDGE: Record<KnowledgeTabId, KnowledgePart> = {
  start: {
    lead: 'Znajdź temat albo wybierz drogę, która poprowadzi cię przez całą wiedzę krok po kroku.',
    sections: START_SECTIONS,
  },
  cwiczenia: {
    lead: 'Fiszki, porównania i odczyt na próbę. Najlepiej po kilka minut, za to często.',
    sections: PRACTICE_SECTIONS,
  },
  intuicja: inGroups({
    lead: 'Jak łączyć wiedzę o kartach z własnym spojrzeniem. Ćwiczenia na każdy dzień i plan na cały miesiąc.',
    sections: INTUITION_SECTIONS,
    groups: [
      { title: 'Punkt wyjścia', ids: ['miesiac', 'dwa-zrodla', 'przeczucie-czy-zyczenie'] },
      { title: 'Praca z obrazem', ids: ['historia-z-karty', 'medytacja', 'slownik-symboli'] },
      { title: 'Na co dzień', ids: ['karta-dnia', 'dziennik', 'watpliwosci'] },
    ],
  }),
  praktyka: inGroups({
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
          'Wejdź w scenę. Sprawdź, co słychać, jaka jest pogoda i w którym miejscu obrazu chcesz stanąć.',
          'Zapytaj postać o jedną rzecz i zanotuj pierwszą odpowiedź, nawet jeśli wydaje się bez sensu.',
          'Dopiero teraz przeczytaj opis karty. Zaznacz, co się zgadza, a co jest twoim własnym skojarzeniem.',
          'Wieczorem dopisz, gdzie w ciągu dnia pojawił się temat tej karty.',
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
              'Nie czytaj w chorobie, zmęczeniu i wzburzeniu ani po alkoholu. W takim stanie widzi się w kartach głównie siebie.',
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
          'Pytaj o sprawy, na które umiesz przyjąć każdą odpowiedź.',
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
    groups: [
      { title: 'Talia', ids: ['pierwsza-talia', 'poznanie-talii'] },
      { title: 'Przygotowanie', ids: ['cztery-przestrzenie', 'miejsce-i-czas', 'zasady-pracy'] },
      { title: 'Ćwiczenia', ids: ['codzienna-kontemplacja', 'karta-jako-lustro'] },
    ],
  }),
  czytanie: inGroups({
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
      ...READING_SECTIONS,
      {
        id: 'przypadek',
        title: 'Ile w tym przypadku',
        intro:
          'Trzy Wielkie Arkana na stole robią wrażenie, ale czy to rzadkie? Przesuń suwak i sprawdź, jak często dany układ wychodzi z dobrze potasowanej talii. Im rzadszy, tym więcej uwagi mu się należy.',
        topics: [
          {
            term: 'Jak z tego korzystać',
            text: [
              'Częsty układ czytaj jako tło, a rzadki jako główny temat. To zabezpiecza przed dopatrywaniem się znaku w każdym szczególe.',
            ],
          },
        ],
      },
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
    groups: [
      { title: 'Zanim odkryjesz karty', ids: ['pytania', 'sygnifikator', 'tasowanie'] },
      { title: 'Pojedyncza karta', ids: ['poziomy', 'dworskie', 'dwie-strony', 'odwrocone'] },
      { title: 'Karty razem', ids: ['laczenie', 'zywioly-w-parach', 'wielkie-i-male', 'przypadek'] },
      { title: 'Cały rozkład', ids: ['caly-odczyt', 'bez-pozycji', 'kolejne-karty', 'krzyz-zaleznosci', 'trygony', 'czas'] },
    ],
  }),
  etyka: inGroups({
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
        id: 'co-odpowiesz',
        title: 'Co odpowiesz',
        intro:
          'Osiem zdań, które naprawdę padają przy stole. Wybierz odpowiedź i zobacz, co może z niej wyniknąć.',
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
          'Czy mam teraz dość spokoju, by słuchać kogoś innego?',
          'Czy chcę się uczyć przez lata, a nie przez weekend?',
        ],
      },
      ...ETHICS_SECTIONS,
    ],
    groups: [
      { title: 'Postawa', ids: ['siedem-pytan', 'postawa', 'granice'] },
      { title: 'Rozmowa', ids: ['co-odpowiesz', 'dla-innych', 'trudne-sytuacje', 'informacja-zwrotna'] },
      { title: 'Własne odczyty', ids: ['dla-siebie'] },
    ],
  }),
  historia: inGroups({
    lead: 'Co wiemy z dokumentów, co jest legendą i dlaczego obie wersje są ciekawe.',
    sections: [
      {
        id: 'os-czasu',
        title: 'Oś czasu',
        topics: TIMELINE.map(({ label, title, text }) => ({
          term: label,
          text: [`${title}. ${text}`],
        })),
      },
      {
        id: 'fakt-czy-legenda',
        title: 'Fakt czy legenda',
        intro: 'Osiem zdań, które krążą o tarocie. Zdecyduj, które potwierdzają dokumenty.',
      },
      {
        id: 'trzy-tradycje',
        title: 'Trzy tradycje talii',
        intro:
          'Większość talii w sprzedaży wywodzi się z jednej z trzech rodzin. Warto wiedzieć, z której pochodzi twoja, bo różnią się numerami, nazwami i sposobem czytania Małych Arkanów.',
        table: {
          caption: 'Porównanie tarota marsylskiego, talii Waite’a i Smith oraz talii Thota',
          head: ['Tradycja', 'Małe Arkana', 'Numery i nazwy', 'Jak się ją czyta'],
          rows: [
            ['Marsylska', 'Bez scen, tylko znaki koloru', 'Sprawiedliwość 8, Moc 11', 'Przez liczbę, kolor i kierunek spojrzeń'],
            ['Waite i Smith', 'Każda karta ma scenę', 'Moc 8, Sprawiedliwość 11', 'Przez opowieść na obrazie; tak jak w tej aplikacji'],
            ['Thota', 'Układy znaków z tytułem karty', 'Zmienione nazwy, na przykład Żądza zamiast Mocy', 'Przez astrologię, kabałę i barwy'],
          ],
        },
      },
      {
        id: 'nazwy',
        title: 'Skąd wzięły się nazwy',
        topics: [
          {
            term: 'Tarot',
            text: ['Po włosku mówiono najpierw o triumfach, a od początku XVI wieku o tarocchi. Francuzi skrócili to słowo do tarot. Jego dalsze pochodzenie pozostaje niepewne, a opowieści o Egipcie dopisano później.'],
          },
          {
            term: 'Arkana',
            text: ['Od łacińskiego arcanum, czyli rzecz zamknięta lub tajemna. W odniesieniu do kart nazwa przyjęła się dopiero w XIX wieku, w kręgach okultystów.'],
          },
          {
            term: 'Buławy',
            text: ['Dawniej były to kije do gry. Dziś spotkasz też nazwy Różdżki, Laski i Pałki. To zawsze ten sam kolor.'],
          },
          {
            term: 'Denary',
            text: ['Monety z włoskich talii. W innych taliach noszą nazwę Pentakle, Monety albo Dyski.'],
          },
          {
            term: 'Kapłanka i Kapłan',
            text: ['Na dawnych kartach byli to Papieżyca i Papież. Nowe nazwy przyjęły się w taliach angielskich na początku XX wieku.'],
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
    groups: [
      { title: 'Dzieje', ids: ['os-czasu', 'trzy-tradycje', 'nazwy'] },
      { title: 'Prawda i opowieść', ids: ['fakt-czy-legenda', 'legendy', 'dwie-numeracje'] },
      { title: 'Skąd to wiemy', ids: ['zrodla'] },
    ],
  }),
};
