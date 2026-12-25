import type { AspectId } from '../../utils/astrology';
import type { KnowledgeSection } from '../knowledge';
import { BOOKS } from '../daily';

/**
 * Księżyc: fazy, droga przez znaki i rozdziały. Własne opracowanie na podstawie książek:
 * J. R. Gałązkiewicz-Gołębiewska (godności, domy, węzły, Czarny Księżyc, aspekty),
 * A. A. Chrzanowska i W. Jóźwiak (karta Księżyc), B. Esselmont (pełnia i oczyszczanie talii).
 * Książki nie opisują ośmiu faz osobno: znaczenie fazy wynika tu z aspektu, który
 * Księżyc tworzy ze Słońcem, oraz z tego, czy światła przybywa, czy ubywa.
 */
export interface MoonPhaseEntry {
  name: string;
  text: string;
  aspect: AspectId | null;
  reading: string;
  practice: string;
  /** Urodzenie w tej fazie. */
  birth: string;
}

/** Kolejność od nowiu do ostatniego sierpa. */
export const MOON_PHASES: MoonPhaseEntry[] = [
  {
    name: 'Nów',
    text: 'Księżyca nie widać. Dobra pora na ciszę i jedno zdanie o tym, co chcesz zacząć.',
    aspect: 'koniunkcja',
    reading: 'Słońce i Księżyc stoją w tym samym miejscu, więc wola i uczucia chcą tego samego. Cykl zaczyna się w ciemności, zanim cokolwiek widać.',
    practice: 'Wylosuj jedną kartę z pytaniem, co chce się zacząć. Zapisz pierwsze wrażenie i zajrzyj do niego za dwa tygodnie.',
    birth: 'Wola i uczucia mówią u ciebie jednym głosem. Działasz z wnętrza, a skutki widzisz dopiero po czasie.',
  },
  {
    name: 'Przybywający sierp',
    text: 'Zamiar robi się widoczny. Wystarczy pierwszy mały krok.',
    aspect: 'sekstyl',
    reading: 'Światła przybywa, a Słońce i Księżyc chętnie współpracują. Okazja jest otwarta, ale sama się nie wydarzy.',
    practice: 'Wybierz z talii kartę, która wygląda jak twój następny krok. Zrób go jeszcze dziś, choćby w najmniejszej wersji.',
    birth: 'Uczucia chętnie idą za zamiarem. Rozwija cię ciekawość i małe próby, a nie wielkie deklaracje.',
  },
  {
    name: 'Pierwsza kwadra',
    text: 'Pojawia się opór i potrzeba decyzji. Sprawdź, co wymaga zdecydowanego ruchu.',
    aspect: 'kwadratura',
    reading: 'Światła jest tyle samo co cienia, a wola i potrzeby ciągną w poprzek. To tarcie, z którego rośnie siła.',
    practice: 'Połóż dwie karty: czego chcę i czego potrzebuję. Poszukaj trzeciej, która pozwoli pogodzić obie.',
    birth: 'Chęci i potrzeby często się u ciebie ścierają. To napięcie popycha do działania i uczy decydować.',
  },
  {
    name: 'Księżyc przybywający',
    text: 'Czas poprawiania i dopracowania, zanim rzecz się dopełni.',
    aspect: 'trygon',
    reading: 'Światło przeważa i nadal rośnie. Wola i uczucia wspierają się bez wysiłku, więc łatwo o wygodę tuż przed końcem.',
    practice: 'Wróć do karty z nowiu. Sprawdź, co się z niej spełnia, a co trzeba poprawić.',
    birth: 'Dojrzewasz przez dopracowywanie. Uczucia wspierają twoje cele, a cierpliwość daje więcej niż zryw.',
  },
  {
    name: 'Pełnia',
    text: 'Wszystko widać wyraźnie, także uczucia. Zobacz, co dojrzało, i daj sobie więcej spokoju.',
    aspect: 'opozycja',
    reading: 'Słońce i Księżyc patrzą na siebie przez całe niebo. To, czego nie widać w sobie, łatwo zobaczyć w drugiej osobie.',
    practice: 'Połóż talię na parapecie w świetle Księżyca. To jeden ze zwyczajów oczyszczania kart, najlepszy właśnie teraz.',
    birth: 'Poznajesz siebie w odbiciu innych. Uczysz się rytmu między tym, czego chcesz, a tym, co czujesz.',
  },
  {
    name: 'Księżyc ubywający',
    text: 'Pora dzielenia się i podziękowania. To, co wiesz, przyda się komuś jeszcze.',
    aspect: 'trygon',
    reading: 'Światło wciąż przeważa, choć już słabnie. To, co dojrzało, można spokojnie rozdać.',
    practice: 'Opowiedz komuś o jednej karcie, która ostatnio coś ci wyjaśniła.',
    birth: 'Łatwo dzielisz się tym, co rozumiesz. Dajesz z doświadczenia i dobrze czujesz się w roli kogoś, kto objaśnia.',
  },
  {
    name: 'Ostatnia kwadra',
    text: 'Czas porządków. Zostaw to, co swoje zadanie już spełniło.',
    aspect: 'kwadratura',
    reading: 'Światła jest znów tyle co cienia, ale droga prowadzi w dół. Tarcie dotyczy tego, co zatrzymać, a co puścić.',
    practice: 'Połóż dwie karty: co zostaje i co odchodzi. Przy drugiej powiedz na głos, za co dziękujesz.',
    birth: 'Kwestionujesz to, co zastane, i umiesz kończyć. Własne przekonania budujesz przez sprawdzanie cudzych.',
  },
  {
    name: 'Ubywający sierp',
    text: 'Zwolnij i odpocznij. Nowy cykl zacznie się sam.',
    aspect: 'sekstyl',
    reading: 'Światło niemal znika i Księżyc wraca do Słońca. Najwięcej dzieje się w środku: we śnie, w pamięci, w przeczuciach.',
    practice: 'Połóż talię obok łóżka. Rano zapisz jeden obraz ze snu i poszukaj karty, która go przypomina.',
    birth: 'Blisko ci do ciszy, snów i pamięci. Często czujesz koniec sprawy, zanim zobaczą go inni.',
  },
];

/** Księżyc w znakach jako nastrój dwóch dni, od Barana do Ryb. */
export const MOON_SIGN_DAYS: string[] = [
  'Uczucia są szybkie i szczere. Zrób coś od razu, a z ostrą odpowiedzią odczekaj chwilę.',
  'Księżyc jest tu wywyższony i działa najspokojniej. Służy mu jedzenie, dotyk i wszystko, co rośnie powoli.',
  'Nastrój zmienia się razem z rozmową. Nazwij to, co czujesz, i nie zaczynaj zbyt wielu spraw naraz.',
  'Księżyc jest u siebie, więc uczucia sięgają szczytu. Najlepiej służą dom, bliscy i własna kołdra.',
  'Serce chce być widoczne. Pochwal kogoś szczerze i pozwól, żeby ktoś zauważył ciebie.',
  'Uspokaja porządek i drobna, pożyteczna praca. Uważaj, by troska nie zmieniła się w poprawianie innych.',
  'Potrzeba zgody jest silniejsza niż zwykle. Dobry czas na rozmowę, byle nie za cenę własnego zdania.',
  'W tym znaku Księżycowi trudniej o lekkość. Uczucia są głębokie, więc wybieraj szczerość zamiast domysłów.',
  'Nastrój ciągnie w drogę i w szeroki widok. Pomoże ruch, nadzieja i jedna dobra książka.',
  'Tu Księżyc jest najdalej od swojego domu. Emocje chowają się za obowiązkiem, więc zaplanuj też czas na czułość.',
  'Uczucia oglądasz z dystansu. Dobrze służą przyjaciele i nietypowe pomysły, gorzej wymuszona bliskość.',
  'Granice robią się cienkie i chłoniesz nastroje innych. Muzyka, woda i sen pomogą wrócić do siebie.',
];

export const MOON_SOURCE = Object.values(BOOKS).join('; ');

export const MOON_CHAPTERS: KnowledgeSection[] = [
  {
    id: 'ksiezyc-w-horoskopie',
    title: 'O czym mówi Księżyc',
    intro:
      'Słońce pokazuje, kim chcesz być. Księżyc pokazuje, co dzieje się w tobie, zanim zdążysz pomyśleć. Najszybciej ze wszystkich ciał obiega niebo, dlatego oznacza też zmianę i ruch.',
    topics: [
      { term: 'Bezpieczeństwo', text: ['Znak i dom Księżyca mówią, co cię uspokaja. W domu trzecim będzie to rozmowa i ruch, w drugim oszczędności, w czwartym własny kąt.'] },
      { term: 'Dom i opieka', text: ['Księżyc opisuje osobę, która się tobą opiekowała, najczęściej matkę, oraz sposób, w jaki dziś dbasz o siebie i innych. Dziedzina domu, w którym stoi, nosi ślad tej relacji.'] },
      { term: 'Przypływy i odpływy', text: ['Tam, gdzie stoi Księżyc, sprawy rosną, dochodzą do szczytu, maleją i zaczynają się od nowa. W domu dziesiątym taki rytm ma kariera: raz na scenie, raz poza nią.'] },
      { term: 'Intuicja', text: ['Wrażliwy Księżyc pomaga wejść w uczucia innych. Silnie czują go osoby, które mają go w domu czwartym, ósmym lub dwunastym.'] },
    ],
    link: { to: '/astrologia/planeta/ksiezyc', label: 'Księżyc w znakach i domach' },
  },
  {
    id: 'cykl-ksiezyca',
    title: 'Cykl i osiem faz',
    intro:
      'Od nowiu do nowiu mija około dwudziestu dziewięciu i pół dnia. Przez pierwszą połowę światła przybywa, przez drugą ubywa.',
    topics: [
      { term: 'Skąd biorą się znaczenia', text: ['Książki, na których opiera się aplikacja, opisują Księżyc rosnący i malejący, a nie osiem osobnych faz. Fazę czytamy więc przez aspekt: nów to koniunkcja Słońca i Księżyca, kwadry to kwadratury, a pełnia to opozycja.'] },
      { term: 'Księżyc rosnący', text: ['Światła przybywa. Dawni astrologowie cenili go wyżej, zwłaszcza u osób urodzonych w nocy. Sprzyja zaczynaniu i dokładaniu.'] },
      { term: 'Księżyc malejący', text: ['Światła ubywa. Sprzyja porządkom, dzieleniu się i kończeniu.'] },
      { term: 'Granice', text: ['Faza podpowiada rytm, a nie wynik. Jeśli coś jest pilne albo dotyczy zdrowia, nie czekaj na właściwy Księżyc.'] },
    ],
  },
  {
    id: 'godnosci-ksiezyca',
    title: 'Gdzie Księżycowi dobrze, a gdzie trudniej',
    table: {
      caption: 'Godności Księżyca w znakach i domach',
      head: ['Położenie', 'Znak', 'Dom'],
      rows: [
        ['U siebie', 'Rak', 'IV'],
        ['W wywyższeniu', 'Byk', 'II'],
        ['Na wygnaniu', 'Koziorożec', 'X'],
        ['W upadku', 'Skorpion', 'VIII'],
        ['W radości', 'brak', 'III'],
      ],
    },
    topics: [
      { term: 'Dom radości', text: ['Dom trzeci należy do rozmów, drogi i ludzi z sąsiedztwa. Księżyc, który sam wciąż jest w ruchu, czuje się tam najlepiej.'] },
      { term: 'Wyjątek', text: ['Upadek nie jest wyrokiem. Dawna tradycja bardzo wysoko ceniła Księżyc w domu ósmym, jeśli rósł, a urodzenie wypadło w nocy.'] },
    ],
  },
  {
    id: 'ksiezyc-w-kartach',
    title: 'Księżyc w kartach',
    topics: [
      { term: 'Karta XVIII', text: ['Brama między jawą a snem. W talii marsylskiej w tarczę pełni wpisano twarz Księżyca z nowiu, więc obraz przypomina o całym cyklu. Karta sprzyja twórczości i marzeniom, a w sprawach praktycznych prosi o trzeźwe spojrzenie.'] },
      { term: 'Praca z cieniem', text: ['Chrzanowska widzi w tej karcie dawne przeżycia, które nadal kierują reakcjami. Samowiedza jest według niej pierwszym krokiem, a nagrodą są ukryte talenty.'] },
      { term: 'Kapłanka', text: ['Jej korona i sierp u stóp wywodzą się od dawnych księżycowych bogiń. To wiedza, która działa bez udziału woli.'] },
      { term: 'Rydwan', text: ['Półksiężyce na ramionach woźnicy przypominają, że nawet zwycięzca zależy od sił, których nie kontroluje.'] },
      { term: 'Małe Arkana', text: ['Crowley łączył z Księżycem trzy karty: Czwórkę Kielichów z Księżycem w Raku, Szóstkę Denarów z Księżycem w Byku i Siódemkę Mieczy z Księżycem w Wodniku.'] },
    ],
    link: { to: '/karta/18-ksiezyc', label: 'Zobacz kartę Księżyc' },
  },
  {
    id: 'kapiel-w-pelni',
    title: 'Kąpiel talii w świetle pełni',
    intro:
      'Brigit Esselmont poleca pełnię na odświeżenie talii, zwłaszcza gdy odczyty robią się niejasne albo karty przeszły przez wiele rąk.',
    steps: [
      'Ułóż karty w kolejności i sprawdź, czy są wszystkie.',
      'Połóż je na parapecie albo na dworze, w suchym miejscu, na które pada światło Księżyca.',
      'Zostaw je na noc. Jeśli chcesz, powiedz, za co im dziękujesz.',
      'Rano potasuj i wylosuj jedną kartę na nowy początek.',
    ],
  },
  {
    id: 'wezly-i-lilith',
    title: 'Węzły, Czarny i Biały Księżyc',
    intro: 'To punkty wyliczone z orbity Księżyca. Nie widać ich na niebie, więc czytaj je na końcu.',
    topics: [
      { term: 'Węzeł północny', text: ['Pokazuje cel i cechy, które warto w sobie rozwinąć, oraz sposób, w jaki wchodzisz w życie zbiorowe.'] },
      { term: 'Czarny Księżyc, Lilith', text: ['Miejsce, w którym trudno powiedzieć, czego potrzebujesz. Niewypowiedziana potrzeba zmienia się tam w złość lub zazdrość. Nazwana wprost, przestaje rządzić z ukrycia.'] },
      { term: 'Biały Księżyc, Selene', text: ['Odwrotność Lilith: punkt wsparcia, opisywany jak anioł stróż. Astrologowie liczą go różnie, dlatego aplikacja go nie wyznacza.'] },
    ],
    link: { to: '/astrologia?dzial=horoskopy&rodzaj=punkty', label: 'Zobacz swoje punkty' },
  },
];
