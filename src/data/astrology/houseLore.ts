import type { KnowledgeSection } from '../knowledge';

/**
 * Dawna nauka o domach i czytanie przez władców.
 * Własne opracowanie na podstawie: Jolanta Romualda Gałązkiewicz-Gołębiewska,
 * „Podręcznik astrologii praktycznej. Znaczenie domów w horoskopie urodzeniowym”.
 */
const HOUSES_SOURCE =
  'Jolanta Romualda Gałązkiewicz-Gołębiewska, „Podręcznik astrologii praktycznej. Znaczenie domów w horoskopie urodzeniowym”';

export interface HouseLore {
  /** Tradycyjna nazwa łacińska i jej sens. */
  latin: string;
  latinMeaning: string;
  /** Hellenistyczne „miejsce” domu. */
  place: string;
  tradition: string;
  /** Co wnosi skupienie planet w tym domu. */
  emphasis: string;
  /** Sprawy domu w liczbie mnogiej, jako podmiot zdania. */
  theme: string;
  /** Dziedzina, w której rozgrywają się sprawy innego domu. */
  arena: string;
}

/** Kolejność od pierwszego do dwunastego domu. */
export const HOUSE_LORE: HouseLore[] = [
  {
    latin: 'Vita',
    latinMeaning: 'życie',
    place: 'miejsce wschodu',
    tradition: 'Najsilniejszy z domów. Tu wchodzi światło, dlatego przypisywano mu biel i sam początek życia. Swoją radość ma w nim Merkury, pośrednik między światami.',
    emphasis: 'Dużo dzieje się przez samą twoją obecność. Zmiany zaczynają się od ciebie, a uczyć się warto pytania, jak widzą to inni.',
    theme: 'Twój sposób bycia i nowe początki',
    arena: 'w tym, jak się pokazujesz i jak zaczynasz sprawy',
  },
  {
    latin: 'Lucrum',
    latinMeaning: 'zysk',
    place: 'brama wyjścia z podziemi',
    tradition: 'Starożytni nie cenili go wysoko, bo nie łączy się aspektem z ascendentem. Porównywali go do wyjścia z podziemnego świata, w którym kryją się skarby.',
    emphasis: 'Poczucie bezpieczeństwa i własnej wartości to stały temat. Pomaga pytanie, co naprawdę jest ci potrzebne, a co tylko uspokaja.',
    theme: 'Pieniądze i poczucie wartości',
    arena: 'w zarabianiu, posiadaniu i budowaniu własnej wartości',
  },
  {
    latin: 'Fratres',
    latinMeaning: 'bracia',
    place: 'dom Bogini',
    tradition: 'Dom rodzeństwa, sąsiadów i krótkich dróg. Radość ma tu Księżyc, najszybszy wędrowiec nieba, który co miesiąc odwiedza cały zodiak.',
    emphasis: 'Żyjesz wśród wiadomości, rozmów i drobnych spraw. Umysł potrzebuje ruchu, ale też chwili, w której nic nie dzwoni.',
    theme: 'Rozmowy, nauka i codzienne kontakty',
    arena: 'w rozmowie, uczeniu się i najbliższym otoczeniu',
  },
  {
    latin: 'Genitor',
    latinMeaning: 'rodzic',
    place: 'dół nieba',
    tradition: 'Najniższy punkt koła: korzenie, ziemia i to, co pod nią. Dawni autorzy widzieli tu ojca, dzisiejsi częściej matkę. Bezpieczniej mówić o domu, w którym się wyrasta.',
    emphasis: 'Rodzina, miejsce i przeszłość silnie na ciebie działają. Własny kąt nie jest luksusem, tylko warunkiem spokoju.',
    theme: 'Dom, rodzina i korzenie',
    arena: 'w domu, rodzinie i życiu prywatnym',
  },
  {
    latin: 'Nati',
    latinMeaning: 'dzieci',
    place: 'dom Dobrego Losu',
    tradition: 'Miejsce pomyślności i przyjemności. Radość ma tu Wenus. Dawniej mówił przede wszystkim o potomstwie, dziś także o każdym dziele serca.',
    emphasis: 'Tworzenie, zabawa i zakochanie to źródło sił. Warto robić coś wyłącznie dla radości, bez oceny i bez zysku.',
    theme: 'Twórczość, radość i zauroczenia',
    arena: 'w twórczości, zabawie i sprawach serca',
  },
  {
    latin: 'Valetudo',
    latinMeaning: 'stan sił',
    place: 'dom Złego Losu',
    tradition: 'Dom trudu i służby, w którym radość ma Mars. Dawne podręczniki czytały z niego choroby. W tej aplikacji mówi o nawykach, bo horoskop nie służy do stawiania diagnoz.',
    emphasis: 'Zależy ci na tym, by pomagać, i lubisz, gdy rzeczy działają. Uczysz się odróżniać pomoc od brania na siebie wszystkiego.',
    theme: 'Codzienna praca i nawyki',
    arena: 'w codziennej pracy, nawykach i pomaganiu',
  },
  {
    latin: 'Uxor',
    latinMeaning: 'żona',
    place: 'miejsce zachodu',
    tradition: 'Naprzeciw wschodu leży drugi człowiek: małżonek, wspólnik, ale i jawny przeciwnik. Nieprzypadkowo umowa i spór mają wspólny dom.',
    emphasis: 'Poznajesz siebie przez innych. Relacje uruchamiają zmiany, a zadaniem jest zachować w nich własny głos.',
    theme: 'Związki, umowy i partnerstwo',
    arena: 'w związkach, umowach i spotkaniu z drugą osobą',
  },
  {
    latin: 'Mors',
    latinMeaning: 'śmierć',
    place: 'brama do podziemi',
    tradition: 'Dom strat i cudzych pieniędzy, dawniej budzący lęk. Dziś czyta się go jako miejsce głębokiej zmiany, zaufania i wspólnych zobowiązań. Nie pokazuje, kiedy ani jak ktoś umrze.',
    emphasis: 'Powierzchnia ci nie wystarcza. Umiesz przechodzić przez kryzysy i pytać o rzeczy, o których inni milczą.',
    theme: 'Wspólne zasoby i głębokie zmiany',
    arena: 'we wspólnych finansach, bliskości i sytuacjach granicznych',
  },
  {
    latin: 'Iter',
    latinMeaning: 'podróż',
    place: 'dom Boga',
    tradition: 'Dom dalekich dróg, wiary i nauki, w którym radość ma Słońce. Nazywano go też Pietas, czyli pobożność.',
    emphasis: 'Potrzebujesz szerokiego horyzontu i sensu. Uczysz się przekładać wielkie idee na jeden konkretny krok.',
    theme: 'Podróże, studia i przekonania',
    arena: 'w podróżach, studiach i szukaniu sensu',
  },
  {
    latin: 'Regnum',
    latinMeaning: 'królestwo',
    place: 'środek nieba',
    tradition: 'Najwyższy punkt koła, dla wielu dawnych autorów równie ważny jak pierwszy. Zawód, reputacja i to, co widać z daleka.',
    emphasis: 'Twoja praca i pozycja są widoczne. Ambicja niesie daleko, o ile po drodze pamiętasz, dla kogo to robisz.',
    theme: 'Zawód, ambicje i reputacja',
    arena: 'w zawodzie i na oczach innych',
  },
  {
    latin: 'Benefacta',
    latinMeaning: 'dobrodziejstwa',
    place: 'dom Dobrego Ducha',
    tradition: 'Uważany za najszczęśliwszy po osiach. Radość ma tu Jowisz. Zbiera owoce domu dziesiątego: poparcie, przyjaciół i spełnione nadzieje.',
    emphasis: 'Ludzie o podobnych poglądach otwierają ci drzwi. Ważne, by w grupie nie zgubić własnego zdania.',
    theme: 'Przyjaźnie i dalekie plany',
    arena: 'wśród przyjaciół, w grupach i planach na przyszłość',
  },
  {
    latin: 'Carcer',
    latinMeaning: 'więzienie',
    place: 'dom Złego Ducha',
    tradition: 'Dom odosobnienia i spraw ukrytych, w którym radość ma Saturn. Dawniej najgorszy ze wszystkich, dziś także miejsce odpoczynku, snu i pracy wewnętrznej.',
    emphasis: 'Potrzebujesz ciszy częściej niż inni. To, czego nie pokazujesz, bywa twoim najgłębszym zasobem, jeśli dajesz temu miejsce.',
    theme: 'Sprawy ukryte i potrzeba ciszy',
    arena: 'w samotności, ciszy i pracy, której nie widać',
  },
];

/** Oś dołu i środka nieba według znaku na Medium Coeli, od Barana do Ryb. */
export const AXIS_BY_MIDHEAVEN: string[] = [
  'Z domu, w którym liczyła się zgoda, idziesz ku samodzielnemu przewodzeniu. Uczysz się decydować, zanim wszyscy przytakną.',
  'Z doświadczenia zmian i silnych emocji idziesz ku temu, co trwałe. W zawodzie budujesz powoli i na lata.',
  'Z domu pełnego przekonań idziesz ku wymianie myśli. Światu pokazujesz ciekawość, a prywatnie szukasz sensu.',
  'Z domu, w którym ważne były obowiązki, idziesz ku trosce. Najwięcej osiągasz tam, gdzie ktoś czuje się dzięki tobie bezpiecznie.',
  'Z domu niezależnych myśli idziesz ku scenie. Uczysz się stanąć w świetle i podpisać swoje dzieło własnym imieniem.',
  'Z domu nastrojów i wyobraźni idziesz ku rzemiosłu. Marzenie dostaje narzędzia i dokładny plan.',
  'Z domu, w którym trzeba było sobie radzić, idziesz ku współpracy. Twoim zawodowym talentem jest łączenie stron.',
  'Z domu spokoju i przyzwyczajeń idziesz ku głębi. Przyciąga cię praca, która coś naprawdę zmienia.',
  'Z domu rozmów i nowinek idziesz ku szerokiej wizji. Zawodowo potrzebujesz przestrzeni i celu większego niż bieżące sprawy.',
  'Z domu uczuć i pamięci idziesz ku odpowiedzialności. Autorytet budujesz cierpliwie, a w domu odkładasz zbroję.',
  'Z domu, w którym liczyło się wyróżnienie, idziesz ku wspólnej sprawie. Własny blask służy pomysłowi ważnemu dla wielu.',
  'Z domu porządku i pożyteczności idziesz ku wyobraźni. Najlepiej pracujesz tam, gdzie technika służy współczuciu lub sztuce.',
];

export const HOUSE_ARTICLES: KnowledgeSection[] = [
  {
    id: 'wladcy-domow',
    title: 'Władcy domów',
    intro:
      'Pusty dom nie jest niemy. Mówi za niego planeta, która włada znakiem na początku tego domu. Jak gospodarz, który wyjechał, załatwia ona sprawy swojego domu tam, gdzie akurat przebywa.',
    steps: [
      'Sprawdź, jaki znak stoi na początku domu, który cię interesuje. Mówi o sposobie, w jaki podchodzisz do tych spraw.',
      'Znajdź planetę władającą tym znakiem i zobacz, w którym jest domu. Tam rozgrywają się sprawy domu, o który pytasz.',
      'Zobacz, w jakim znaku stoi władca i z czym się łączy. To mówi, ile ma swobody.',
      'Na końcu dodaj planety, które są w domu. To goście: wnoszą własne tematy, ale nie zastępują gospodarza.',
    ],
    topics: [
      {
        term: 'Przykład',
        text: ['Dom trzeci zaczyna się w Koziorożcu, więc włada nim Saturn. Saturn jest w domu szóstym. Rozmowa i nauka (trzeci) wchodzą do codziennej pracy (szósty), a Koziorożec podpowiada styl: rzeczowo, spokojnie i odpowiedzialnie. Tak może wyglądać praca tłumacza, nauczyciela lub redaktora.'],
      },
      {
        term: 'Dwaj władcy',
        text: ['Skorpion, Wodnik i Ryby mają władcę tradycyjnego i współczesnego. Kalkulator pokazuje obu. Tradycyjny mówi o konkretach, współczesny dopowiada tło.'],
      },
      {
        term: 'Dwa domy, jeden znak',
        text: ['Jeśli dwa kolejne domy zaczynają się w tym samym znaku, mają wspólnego władcę, a ich sprawy trudno rozdzielić. Wtedy zwykle gdzie indziej jakiś znak nie rozpoczyna żadnego domu. Jego cechy wymagają świadomego zaproszenia.'],
      },
    ],
  },
  {
    id: 'sila-domow',
    title: 'Rytm i siła domów',
    intro:
      'Domy powtarzają trzykrokowy rytm: zacząć, utrwalić, zmienić. Dlatego dzieli się je na kątowe, następujące i upadające.',
    table: {
      caption: 'Trzy rodzaje domów',
      head: ['Rodzaj', 'Domy', 'Co robią planety'],
      rows: [
        ['Kątowe', '1, 4, 7, 10', 'Działają wprost i widać je z zewnątrz.'],
        ['Następujące', '2, 5, 8, 11', 'Umacniają, gromadzą i dają wytrwałość.'],
        ['Upadające', '3, 6, 9, 12', 'Uczą, poprawiają i dostosowują.'],
      ],
    },
    topics: [
      {
        term: 'Widzieć ascendent',
        text: ['Dawni astrologowie cenili domy, które łączą się z ascendentem aspektem: 3, 4, 5, 7, 9, 10 i 11. Drugi, szósty, ósmy i dwunasty „nie widzą” ascendentu, dlatego nazywano je ciemnymi.'],
      },
      {
        term: 'Jak to rozumieć dziś',
        text: ['Słaby dom nie znaczy nieszczęśliwy. Jego sprawy są mniej widoczne i wymagają więcej uwagi. Wiele znanych osób ma większość planet właśnie w domach upadających.'],
      },
      {
        term: 'Bez planet w kątach',
        text: ['Taki horoskop nie ma jednej cechy, która przesłania inne. Często opisuje kogoś, kto umie patrzeć z wielu stron.'],
      },
      {
        term: 'Blisko granicy',
        text: ['Planeta stojąca najwyżej kilka stopni przed następnym domem działa już częściowo w nim, o ile nie dzieli ich granica znaku. Kalkulator zaznacza takie położenia.'],
      },
    ],
  },
  {
    id: 'radosci',
    title: 'Radości planet',
    intro:
      'W astrologii hellenistycznej siedem widocznych ciał miało domy, w których czuło się najlepiej. Słońce, Jowisz i Saturn cieszą się nad horyzontem, Księżyc, Wenus i Mars pod nim, a Merkury stoi na progu.',
    table: {
      caption: 'Domy radości planet',
      head: ['Planeta', 'Dom', 'Dawna nazwa'],
      rows: [
        ['Merkury', '1', 'Miejsce wschodu'],
        ['Księżyc', '3', 'Bogini'],
        ['Wenus', '5', 'Dobry Los'],
        ['Mars', '6', 'Zły Los'],
        ['Słońce', '9', 'Bóg'],
        ['Jowisz', '11', 'Dobry Duch'],
        ['Saturn', '12', 'Zły Duch'],
      ],
    },
    topics: [
      {
        term: 'Los i duch',
        text: ['Los, po grecku tyche, to przypadek, który spotyka człowieka. Duch, czyli daimon, wiąże się z tym, co wynika z własnych wyborów. Stąd dwie pary: piąty z szóstym i jedenasty z dwunastym.'],
      },
    ],
  },
  {
    id: 'domy-a-znaki',
    title: 'Dom to nie znak',
    topics: [
      {
        term: 'Współczesny pomysł',
        text: ['Zestawienie pierwszego domu z Baranem, drugiego z Bykiem i tak dalej pomaga w nauce, ale starożytni go nie używali. Jedenasty był domem dobrych spraw, a nie domem Wodnika.'],
      },
      {
        term: 'Czego się trzymać',
        text: ['Planety czytaj jak czasowniki, znaki jak przysłówki, a domy jak okoliczniki miejsca. Mars działa, w Rybach okrężnie, w siódmym domu wobec partnera.'],
      },
      {
        term: 'Pokrewne, lecz różne',
        text: [
          'Trzeci dom to drogi krótkie i rozmowy bliskie, dziewiąty to drogi dalekie i sens. Drugi mówi o własnych pieniądzach, ósmy o wspólnych.',
          'W piątym robisz coś z serca, w szóstym z obowiązku, w dziesiątym z ambicji. Piąty daje miłość, jedenasty uczy ją przyjmować.',
        ],
      },
    ],
  },
  {
    id: 'domy-dzis',
    title: 'Dawniej i dziś',
    intro:
      'Dawne podręczniki czytały z domów choroby, długość życia i śmierć, a części ciała przypisywały kolejnym sektorom. Te wątki pominięto celowo: nie da się ich sprawdzić, a mogą zaszkodzić.',
    topics: [
      {
        term: 'Źródło',
        text: [`${HOUSES_SOURCE}, Studio Astropsychologii, Białystok 2020. Teksty w aplikacji są opracowaniem, a nie cytatami.`],
      },
      {
        term: 'Odpowiedzialność',
        text: ['Planety są symbolami, a nie przyczynami. Dom pokazuje dziedzinę, w której masz wybór, a nie wyrok.'],
      },
    ],
  },
];
