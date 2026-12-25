import type { AspectId } from '../../utils/astrology';
import type { KnowledgeSection } from '../knowledge';

/** Aspekty, fazy Księżyca i artykuły działu „Astrologia”. Opracowanie własne. */

export const ASPECT_INFO: Record<
  AspectId,
  { name: string; angle: string; tone: 'zgodny' | 'napięty' | 'łączący'; reading: string; text: string[] }
> = {
  koniunkcja: {
    name: 'Koniunkcja',
    angle: '0°, tolerancja do 8°',
    tone: 'łączący',
    reading: 'działają jak jedna siła i trudno je od siebie oddzielić.',
    text: [
      'Dwie planety stoją obok siebie i mówią jednym głosem. Koniunkcja skupia energię, dlatego jest najmocniejszym z aspektów.',
      'Czy będzie wygodna, zależy od planet. Wenus z Jowiszem wzmacnia łagodność, Mars z Saturnem uczy sterować hamulcem i gazem naraz.',
    ],
  },
  sekstyl: {
    name: 'Sekstyl',
    angle: '60°, tolerancja do 4°',
    tone: 'zgodny',
    reading: 'chętnie współpracują, jeśli dasz im okazję.',
    text: [
      'Sekstyl łączy znaki, które dobrze się rozumieją: ogień z powietrzem, ziemię z wodą. Jest jak otwarte okno, przez które trzeba jeszcze wyjrzeć.',
      'Daje talent do rozwinięcia, a nie gotowy dar. Nieużywany po prostu śpi.',
    ],
  },
  kwadratura: {
    name: 'Kwadratura',
    angle: '90°, tolerancja do 6°',
    tone: 'napięty',
    reading: 'ścierają się i domagają działania, a z tego tarcia rośnie siła.',
    text: [
      'Planety ciągną w poprzek. Kwadratura irytuje, popycha i nie pozwala zostawić sprawy samej sobie, dlatego stoi za wieloma osiągnięciami.',
      'Pomaga konkretne działanie i zgoda na to, że obie potrzeby są prawdziwe. Szkodzi wybieranie zawsze tej samej strony.',
    ],
  },
  trygon: {
    name: 'Trygon',
    angle: '120°, tolerancja do 6°',
    tone: 'zgodny',
    reading: 'wspierają się bez wysiłku.',
    text: [
      'Trygon łączy planety w znakach tego samego żywiołu. Energia płynie swobodnie i pojawia się wrażenie, że coś umie się od zawsze.',
      'Jego cieniem jest wygoda. To, co przychodzi łatwo, bywa niedoceniane i nierozwijane.',
    ],
  },
  opozycja: {
    name: 'Opozycja',
    angle: '180°, tolerancja do 8°',
    tone: 'napięty',
    reading: 'stoją naprzeciw siebie i szukają równowagi, często za pośrednictwem innych ludzi.',
    text: [
      'Planety patrzą na siebie przez całe koło. Łatwo utożsamić się z jedną, a drugą zobaczyć u partnera, szefa lub rywala.',
      'Opozycja uczy świadomości: obie strony są twoje. Rozwiązaniem bywa rytm, a nie rozstrzygnięcie.',
    ],
  },
};

export const ASPECT_NOTES: KnowledgeSection = {
  id: 'jak-czytac-aspekty',
  title: 'Jak czytać aspekty',
  topics: [
    {
      term: 'Kolejność',
      text: ['Najpierw aspekty najdokładniejsze oraz te, które dotyczą Słońca, Księżyca i ascendentu. Reszta dopowiada szczegóły.'],
    },
    {
      term: 'Tolerancja',
      text: ['Aspekt rzadko jest dokładny. Dopuszczalne odchylenie nazywa się orbem. Szkoły przyjmują różne wartości, tutaj podano umiarkowane.'],
    },
    {
      term: 'Dobre i złe',
      text: ['Podział na aspekty szczęśliwe i nieszczęśliwe jest zbyt prosty. Zgodne dają łatwość, napięte dają motywację. Horoskop bez napięć bywa horoskopem bez pośpiechu, a nie szczęśliwszym.'],
    },
    {
      term: 'Brak aspektów',
      text: ['Planeta bez aspektów działa na własną rękę: czasem milczy, czasem przejmuje ster. Warto nauczyć się ją zapraszać świadomie.'],
    },
  ],
};

export const MOON_PHASES = [
  { name: 'Nów', text: 'Księżyca nie widać. Dobra pora na ciszę i jedno zdanie o tym, co chcesz zacząć.' },
  { name: 'Przybywający sierp', text: 'Zamiar robi się widoczny. Wystarczy pierwszy mały krok.' },
  { name: 'Pierwsza kwadra', text: 'Pojawia się opór i potrzeba decyzji. Sprawdź, co wymaga zdecydowanego ruchu.' },
  { name: 'Księżyc przybywający', text: 'Czas poprawiania i dopracowania, zanim rzecz się dopełni.' },
  { name: 'Pełnia', text: 'Wszystko widać wyraźnie, także uczucia. Zobacz, co dojrzało, i daj sobie więcej spokoju.' },
  { name: 'Księżyc ubywający', text: 'Pora dzielenia się i podziękowania. To, co wiesz, przyda się komuś jeszcze.' },
  { name: 'Ostatnia kwadra', text: 'Czas porządków. Zostaw to, co swoje zadanie już spełniło.' },
  { name: 'Ubywający sierp', text: 'Zwolnij i odpocznij. Nowy cykl zacznie się sam.' },
];

export const ASTRO_TAROT: KnowledgeSection[] = [
  {
    id: 'dwa-jezyki',
    title: 'Dwa języki, jedna mapa',
    intro:
      'Astrologia opisuje czas i układ, tarot opisuje obraz i chwilę. Połączyli je okultyści XIX wieku, a najpełniejszy system stworzył Zakon Złotego Brzasku. To z niego pochodzą przypisania używane w tej aplikacji.',
    topics: [
      {
        term: 'Wielkie Arkana',
        text: ['Dwanaście kart odpowiada znakom zodiaku, siedem klasycznym planetom, a trzy żywiołom. Później dodano do nich Urana, Neptuna i Plutona.'],
      },
      {
        term: 'Małe Arkana',
        text: ['Karty od dwójki do dziesiątki odpowiadają dekadom, czyli odcinkom zodiaku po dziesięć stopni. Jest ich trzydzieści sześć, tyle samo co kart.'],
      },
      {
        term: 'Asy i dwór',
        text: ['Asy są korzeniem swojego żywiołu. Postacie dworskie łączy się z żywiołami i odcinkami zodiaku, a szkoły różnią się w szczegółach.'],
      },
    ],
  },
  {
    id: 'horoskop-z-kart',
    title: 'Jak łączyć horoskop z kartami',
    steps: [
      'Policz swój horoskop i zapisz znaki Słońca, Księżyca oraz ascendentu.',
      'Wyjmij z talii trzy odpowiadające im Wielkie Arkana i połóż je obok siebie.',
      'Dodaj kartę dekady Słońca. Pokazuje, w jakiej codziennej sytuacji ćwiczysz swoją główną lekcję.',
      'Dolosuj jedną kartę z pytaniem, czego ten układ potrzebuje dzisiaj.',
      'Zapisz jedno zdanie. Wróć do niego przy następnym nowiu.',
    ],
  },
  {
    id: 'domy-jako-rozklad',
    title: 'Domy jako rozkład',
    intro:
      'Dwanaście domów to gotowy rozkład kart: każda pozycja ma swoją dziedzinę życia. W dziale Rozkłady znajdziesz go pod nazwą Kosmogram. Przy każdym domu w tym dziale podano, jak czytać kartę, która na nim leży.',
  },
];

export const ASTRO_BASICS: KnowledgeSection[] = [
  {
    id: 'czym-jest',
    title: 'Czym jest horoskop',
    intro:
      'Horoskop urodzeniowy to mapa nieba widzianego z miejsca narodzin w określonej chwili. Koło w środku oznacza Ziemię, a dokoła układają się znaki, planety i domy.',
    topics: [
      { term: 'Planeta', text: ['Mówi, co działa: wola, potrzeba, myśl, uczucie.'] },
      { term: 'Znak', text: ['Mówi, w jaki sposób: szybko, ostrożnie, z rozmachem.'] },
      { term: 'Dom', text: ['Mówi, gdzie: w pracy, w domu, w przyjaźni.'] },
      { term: 'Aspekt', text: ['Mówi, z kim: które siły pomagają sobie, a które się ścierają.'] },
      {
        term: 'Przykład',
        text: ['Merkury w Bliźniętach w domu dziesiątym: myślenie (planeta) szybkie i ciekawe (znak) wyraża się w zawodzie (dom).'],
      },
    ],
  },
  {
    id: 'zywioly-jakosci',
    title: 'Żywioły i jakości',
    intro: 'Każdy znak jest jedynym połączeniem żywiołu z jakością. Dlatego dwanaście znaków nie powtarza się ani razu.',
    table: {
      caption: 'Znaki według żywiołu i jakości',
      head: ['Żywioł', 'Kardynalny', 'Stały', 'Zmienny'],
      rows: [
        ['Ogień', 'Baran', 'Lew', 'Strzelec'],
        ['Ziemia', 'Koziorożec', 'Byk', 'Panna'],
        ['Powietrze', 'Waga', 'Wodnik', 'Bliźnięta'],
        ['Woda', 'Rak', 'Skorpion', 'Ryby'],
      ],
    },
    topics: [
      { term: 'Kardynalne', text: ['Zaczynają porę roku i zaczynają sprawy.'] },
      { term: 'Stałe', text: ['Przypadają na środek pory roku. Utrwalają i podtrzymują.'] },
      { term: 'Zmienne', text: ['Kończą porę roku. Dostosowują się i przygotowują następną zmianę.'] },
    ],
  },
  {
    id: 'ascendent',
    title: 'Ascendent i Medium Coeli',
    topics: [
      {
        term: 'Ascendent',
        text: ['Punkt zodiaku, który wschodził w chwili narodzin. Zmienia znak średnio co dwie godziny, dlatego potrzebna jest dokładna godzina i miejsce.'],
      },
      {
        term: 'Medium Coeli',
        text: ['Punkt, w którym ekliptyka przecina południk. Wskazuje kierunek zawodowy i to, jak widzi cię świat.'],
      },
      {
        term: 'Gdy nie znasz godziny',
        text: ['Godzinę często podaje pełny odpis aktu urodzenia lub dokumentacja ze szpitala. Bez niej wiarygodne są znaki planet, a osie i domy trzeba pominąć.'],
      },
    ],
  },
  {
    id: 'systemy-domow',
    title: 'Systemy domów',
    topics: [
      {
        term: 'Placidus',
        text: ['Dzieli drogę każdego stopnia nad i pod horyzontem na równe odcinki czasu. Jest najpopularniejszy w Polsce. Domy mają różną wielkość, a daleko na północy system przestaje działać.'],
      },
      {
        term: 'Całe znaki',
        text: ['Najstarszy system: cały znak ascendentu jest pierwszym domem, następny drugim i tak dalej. Jest prosty i działa pod każdą szerokością geograficzną.'],
      },
      {
        term: 'Inne podziały',
        text: ['Porfiriusz dzieli na trzy równe części każdą ćwiartkę między osiami. Koch, Regiomontanus i Campanus liczą domy z czasu lub przestrzeni nieba. Dom równy ma zawsze 30 stopni od ascendentu. Osie są w większości systemów te same, różnią się domy pośrednie.'],
      },
      {
        term: 'Szerokie i wąskie',
        text: ['W Placidusie domy mają różną szerokość. Szeroki dom opisuje sprawy, które rozwijają się długo i wracają. Wąski mówi o tematach przeżywanych krócej i gęściej.'],
      },
      {
        term: 'Który wybrać',
        text: ['Jeżeli planeta leży blisko granicy, systemy mogą dać różne domy. Przeczytaj oba opisy i sprawdź, który lepiej pasuje do doświadczenia.'],
      },
    ],
  },
  {
    id: 'wezly',
    title: 'Węzły Księżyca i retrogradacja',
    topics: [
      {
        term: 'Węzły',
        text: ['Miejsca, w których droga Księżyca przecina drogę Słońca. Węzeł północny czyta się jako kierunek rozwoju, południowy jako to, co już umiesz. Zaćmienia zdarzają się w ich pobliżu.'],
      },
      {
        term: 'Ruch wsteczny',
        text: ['Planeta nie cofa się naprawdę. To złudzenie, podobne do tego, gdy wyprzedzany pociąg zdaje się jechać do tyłu. Astrologia czyta je jako czas powrotu i poprawek.'],
      },
    ],
  },
  {
    id: 'dokladnosc',
    title: 'Jak liczy kalkulator',
    topics: [
      {
        term: 'Pozycje',
        text: ['Położenia planet wyznacza biblioteka Astronomy Engine, na tym urządzeniu i bez internetu. Zodiak jest zwrotnikowy, czyli liczony od punktu równonocy wiosennej. Węzeł jest średni.'],
      },
      {
        term: 'Czas',
        text: ['Aplikacja uwzględnia historyczne zmiany czasu letniego i zimowego w wybranej strefie. Dla dat przed 1945 rokiem sprawdź, jaki czas obowiązywał w danym miejscu, bo granice i strefy się zmieniały.'],
      },
    ],
  },
  {
    id: 'astronomia',
    title: 'Astrologia a astronomia',
    topics: [
      {
        term: 'Znaki i gwiazdozbiory',
        text: ['Znaki to dwanaście równych odcinków liczonych od równonocy. Gwiazdozbiory o tych samych nazwach mają różną wielkość i przez precesję osi Ziemi przesunęły się względem znaków o ponad dwadzieścia stopni.'],
      },
      {
        term: 'Vertex, asteroidy i inne punkty',
        text: ['Astrologowie korzystają też z dodatkowych punktów. Kalkulator ich nie liczy, bo bez dobrej znajomości planet, znaków i domów częściej zaciemniają obraz, niż go dopełniają.'],
      },
      {
        term: 'Granice',
        text: ['Badania naukowe nie potwierdzają, że położenie planet kształtuje charakter lub przyszłość. Horoskop służy tu jako język do namysłu. Nie zastępuje lekarza, prawnika ani własnej decyzji.'],
      },
    ],
  },
];
