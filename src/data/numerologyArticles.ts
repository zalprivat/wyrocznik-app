import { NUMEROLOGY_REPEAT_MEANINGS } from '../utils/spreadAnalysis';
import type { KnowledgeSection } from './knowledge';

/** Artykuły działów „W rozkładzie” i „Podstawy”. Opracowanie własne. */

export const SPREAD_NUMBERS: KnowledgeSection[] = [
  {
    id: 'kolejnosc',
    title: 'Od czego zacząć',
    intro:
      'Liczby pokazują etap sprawy, a kolory jej dziedzinę. Dlatego warto spojrzeć na nie razem, zanim zaczniesz czytać pojedyncze karty.',
    steps: [
      'Sprawdź, które liczby się powtarzają.',
      'Odszukaj karty z tej samej rodziny, na przykład Kochanków i Diabła.',
      'Zobacz, czy liczby układają się w ciąg.',
      'Policz sumę rozkładu i odczytaj ją jako tło, a nie jako dodatkową kartę.',
    ],
  },
  {
    id: 'powtorzenia',
    title: 'Powtórzenia',
    intro:
      'Dwie karty z tą samą liczbą to wątek wart uwagi. Trzy lub cztery oznaczają temat całego odczytu. W dużym rozkładzie para zdarza się często, więc im więcej kart, tym mniej znaczy pojedyncze powtórzenie.',
    table: {
      caption: 'Znaczenie powtarzających się liczb i figur dworskich',
      head: ['Powtórzenie', 'Znaczenie'],
      rows: Object.entries(NUMEROLOGY_REPEAT_MEANINGS)
        // Zero ma tylko Głupiec, więc nie może się powtórzyć.
        .filter(([number]) => number !== '0')
        .map(([, { label, meaning }]) => [label, meaning]),
    },
  },
  {
    id: 'uklady',
    title: 'Rodziny, ciągi i braki',
    topics: [
      {
        term: 'Rodzina',
        text: [
          'Karty o różnych numerach, które po redukcji dają tę samą cyfrę, mówią o jednym zadaniu na różnych poziomach. Wielki Arkan pokazuje lekcję, a Mały sytuację, w której ją odrabiasz.',
        ],
      },
      {
        term: 'Ciąg',
        text: [
          'Trzy kolejne liczby, na przykład 4, 5 i 6, układają się w proces: porządek, wstrząs i nowa równowaga. Jeżeli leżą w kolejności czasu, sprawa posuwa się naprzód. W odwrotnej kolejności pytają, do czego trzeba wrócić.',
        ],
      },
      {
        term: 'Same niskie liczby',
        text: [
          'Przewaga kart od 1 do 3 mówi o sprawie młodej i podatnej na zmianę. Za wcześnie na ocenę wyniku.',
        ],
      },
      {
        term: 'Same wysokie liczby',
        text: [
          'Przewaga kart od 8 do 10 mówi o sprawie dojrzałej. Bardziej niż nowy pomysł przyda się domknięcie.',
        ],
      },
      {
        term: 'Brak',
        text: [
          'Brakująca liczba coś znaczy dopiero w rozkładzie z około dziesięciu kart lub większym. Gdy wiele jest początków i zakończeń, a nie ma czwórek, można zapytać o fundament. W małym układzie brak jest zwykłym przypadkiem.',
        ],
      },
    ],
  },
  {
    id: 'suma',
    title: 'Suma rozkładu',
    intro:
      'Suma numerów wszystkich kart sprowadzona do Wielkiego Arkanu nazywana jest kwintesencją. Traktuj ją jak tytuł opowieści: nie zmienia znaczenia kart, tylko podpowiada, pod jakim hasłem je czytać.',
    topics: [
      {
        term: 'Jak liczyć',
        text: [
          'Dodaj numery kart. Asy mają 1, Paź 11, Rycerz 12, Królowa 13, Król 14, a Głupiec 0. Jeżeli wynik przekracza 22, zsumuj jego cyfry. Wynik 22 oznacza Głupca.',
        ],
      },
      {
        term: 'Przykład',
        text: [
          'Dwójka Kielichów, Rycerz Buław i Wieża to 2 + 12 + 16 = 30, a 3 + 0 = 3. Tłem odczytu jest Cesarzowa: po wstrząsie coś może zacząć rosnąć.',
        ],
      },
      {
        term: 'Inne zwyczaje',
        text: [
          'W części szkół figury dworskie liczy się jako zero, a karty odwrócone odejmuje. Każda z tych zasad jest umowna. Ważne, by wybrać jedną przed rozłożeniem kart i się jej trzymać.',
        ],
      },
      {
        term: 'W aplikacji',
        text: [
          'Powtórzenia, rodziny, ciągi i sumę Wyrocznik wylicza sam. W omówieniu rozkładu suma jest w zakładce Całość, a reszta w zakładce Powiązania.',
        ],
      },
    ],
  },
];

export const NUMEROLOGY_BASICS: KnowledgeSection[] = [
  {
    id: 'redukcja',
    title: 'Redukcja',
    intro:
      'Redukcja to dodawanie cyfr, aż zostanie jedna. Dzięki niej wszystkie karty poza Głupcem mieszczą się w dziewięciu rodzinach. Wpisz rok, datę albo sumę kart i sprawdź, dokąd prowadzi.',
    table: {
      caption: 'Przykłady redukcji numerów kart',
      head: ['Karta', 'Obliczenie', 'Rodzina'],
      rows: [
        ['Diabeł', '1 + 5 = 6', 'szóstka, razem z Kochankami'],
        ['Słońce', '1 + 9 = 10, 1 + 0 = 1', 'jedynka, razem z Magiem i Kołem Fortuny'],
        ['Dziesiątka Buław', '1 + 0 = 1', 'jedynka, a zarazem własna liczba'],
        ['Królowa Mieczy', '1 + 3 = 4', 'czwórka, razem z Cesarzem i Śmiercią'],
      ],
    },
    topics: [
      {
        term: 'Numer i rodzina',
        text: [
          'Redukcja niczego nie zastępuje. Diabeł pozostaje piętnastką, a szóstka dopowiada, czego dotyczy. Najpierw czytaj kartę, potem jej liczbę, a dopiero na końcu rodzinę.',
        ],
      },
    ],
  },
  {
    id: 'imie',
    title: 'Liczby w imieniu',
    intro:
      'W tabeli przypisywanej Pitagorasowi każda litera ma wartość od 1 do 9. Suma wszystkich liter, samych samogłosek i samych spółgłosek daje trzy liczby imienia.',
    topics: [
      {
        term: 'Polskie litery',
        text: ['Tabela powstała dla alfabetu łacińskiego bez znaków diakrytycznych. Dlatego ą liczy się tu jak a, a ł jak l. Y jest w polszczyźnie samogłoską.'],
      },
      {
        term: 'Które imię',
        text: ['Jedni liczą pełne imię i nazwisko z aktu urodzenia, inni to, którym się podpisujesz. Porównaj oba i sprawdź, co zmieniło się razem z nazwiskiem lub zdrobnieniem.'],
      },
      {
        term: 'Imię a data',
        text: ['Data urodzenia jest dana raz na zawsze, a imię można zmienić. Dlatego pierwszą czyta się jako zadanie, a drugie jako sposób, w jaki się je wykonuje.'],
      },
    ],
  },
  {
    id: 'mistrzowskie',
    title: 'Liczby mistrzowskie',
    topics: [
      {
        term: '11, 22 i 33',
        text: [
          'We współczesnej numerologii liczby z dwiema jednakowymi cyframi uchodzą za bardziej wymagające. Jedenastka łączy się z wglądem, dwadzieścia dwa z budowaniem na dużą skalę, a trzydzieści trzy ze służbą innym.',
        ],
      },
      {
        term: 'Jak czytamy je tutaj',
        text: [
          'Aplikacja pokazuje oba odczyty: 11 i 2, 22 i 4. Jedenastka należy do Sprawiedliwości i czterech Paziów. Dwadzieścia dwa oznacza Głupca. Trzydzieści trzy przekracza liczbę Wielkich Arkanów, więc w tarocie zostaje po redukcji sama szóstka.',
        ],
      },
      {
        term: 'Bez wyższości',
        text: [
          'Liczba mistrzowska nie czyni nikogo lepszym. Opisuje napięcie między dużym zamiarem a codziennym wykonaniem.',
        ],
      },
    ],
  },
  {
    id: 'dwor',
    title: 'Karty dworskie',
    intro:
      'Figury dworskie nie mają numeru wydrukowanego na karcie. Liczy się je dalej po dziesiątce, od 11 do 14. To umowa, która pozwala połączyć je z resztą talii.',
    table: {
      caption: 'Numery kart dworskich i ich związki z Wielkimi Arkanami',
      head: ['Figura', 'Liczba', 'Pokrewne arkana'],
      rows: [
        ['Paź', '11 → 2', 'Sprawiedliwość, Kapłanka: uczy się słuchać i ważyć'],
        ['Rycerz', '12 → 3', 'Wisielec, Cesarzowa: ruch, który potrzebuje przerwy, by coś stworzyć'],
        ['Królowa', '13 → 4', 'Śmierć, Cesarz: ład, który przeszedł przez zmianę'],
        ['Król', '14 → 5', 'Umiarkowanie, Kapłan: władza oparta na proporcji i wartościach'],
      ],
    },
  },
  {
    id: 'osiem-jedenascie',
    title: 'Ósemka i jedenastka',
    topics: [
      {
        term: 'Dwa układy',
        text: [
          'W tej aplikacji Moc ma numer 8, a Sprawiedliwość 11, zgodnie z talią Waite’a i Pameli Colman Smith. W tarocie marsylskim i w „Misterium Tarota” jest odwrotnie.',
        ],
      },
      {
        term: 'Co to zmienia',
        text: [
          'Zmieniają się dwie rodziny. W układzie marsylskim Sprawiedliwość dołącza do Gwiazdy, a Moc do Kapłanki i Sądu Ostatecznego. Jeżeli z daty urodzenia wychodzi ci 8 lub 11, możesz przeczytać obie karty i sprawdzić, która trafniej opisuje twoje doświadczenie.',
        ],
      },
    ],
  },
  {
    id: 'pochodzenie',
    title: 'Skąd się wzięła numerologia',
    topics: [
      {
        term: 'Pitagorejczycy',
        text: [
          'W VI i V wieku p.n.e. uczniowie Pitagorasa szukali w liczbach zasady porządkującej świat, od muzyki po ruch gwiazd. Szczególną czcią otaczali tetraktys, czyli dziesięć punktów ułożonych w trójkąt: 1 + 2 + 3 + 4. Sam Pitagoras nie zostawił żadnych pism.',
        ],
      },
      {
        term: 'Litery i liczby',
        text: [
          'Grecy i Hebrajczycy zapisywali liczby literami, więc każde słowo miało swoją wartość. Z tego wyrosły izopsefia i gematria, które porównują słowa o równej sumie.',
        ],
      },
      {
        term: 'Numerologia współczesna',
        text: [
          'System z redukcją daty urodzenia i liczbami mistrzowskimi ukształtował się dopiero na początku XX wieku, głównie w Stanach Zjednoczonych. Nazywa się go pitagorejskim, choć ze starożytną szkołą łączy go przede wszystkim inspiracja.',
        ],
      },
      {
        term: 'Spotkanie z tarotem',
        text: [
          'Karty osobowości i duszy spopularyzowały w latach osiemdziesiątych XX wieku Angeles Arrien i Mary K. Greer. To młoda metoda, a nie starożytna tradycja.',
        ],
      },
    ],
  },
  {
    id: 'granice',
    title: 'Czego liczby nie powiedzą',
    topics: [
      {
        term: 'Język, nie dowód',
        text: [
          'Nie ma badań, które potwierdzałyby, że data urodzenia wyznacza charakter lub przyszłość. Liczby służą tu jako język do rozmowy ze sobą. Jeżeli opis nie pasuje, rację masz ty, a nie wynik.',
        ],
      },
      {
        term: 'Bez wyroków',
        text: [
          'Nie używaj liczb do oceniania innych ani do decyzji o zdrowiu, pieniądzach czy związku. Mogą zadać dobre pytanie, ale nie podejmą decyzji.',
        ],
      },
    ],
  },
];
