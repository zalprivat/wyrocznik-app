/** Słownik pojęć z całej aplikacji. Definicje własne. */

export type GlossaryGroup = 'talia' | 'czytanie' | 'astrologia' | 'liczby' | 'tradycja';

export const GLOSSARY_GROUPS: Array<{ id: GlossaryGroup; label: string }> = [
  { id: 'talia', label: 'Talia' },
  { id: 'czytanie', label: 'Czytanie' },
  { id: 'astrologia', label: 'Astrologia' },
  { id: 'liczby', label: 'Liczby' },
  { id: 'tradycja', label: 'Tradycja' },
];

export interface GlossaryEntry {
  id: string;
  term: string;
  group: GlossaryGroup;
  text: string;
  link?: { to: string; label: string };
}

const k = (tab: string, chapter: string) => `/wiedza?dzial=${tab}&rozdzial=${chapter}`;
const a = (chapter: string) => `/astrologia?dzial=podstawy&rozdzial=${chapter}`;
const n = (tab: string, chapter: string) => `/numerologia?dzial=${tab}&rozdzial=${chapter}`;

export const GLOSSARY: GlossaryEntry[] = [
  { id: 'arkana', term: 'Arkana', group: 'talia', text: 'Karty tarota. Nazwa pochodzi od łacińskiego słowa arcanum, czyli „tajemnica”. Jedna karta to arkan.', link: { to: '/tarot?dzial=karty', label: 'Cała talia' } },
  { id: 'wielkie-arkana', term: 'Wielkie Arkana', group: 'talia', text: 'Dwadzieścia dwie karty od Głupca do Świata. Mówią o ważnych tematach i punktach zwrotnych.', link: { to: '/wiedza?dzial=droga', label: 'Droga Głupca' } },
  { id: 'male-arkana', term: 'Małe Arkana', group: 'talia', text: 'Pięćdziesiąt sześć kart w czterech kolorach. Opisują codzienne sytuacje, na które masz duży wpływ.', link: { to: '/numerologia?dzial=siatka', label: 'Siatka kart' } },
  { id: 'kolor', term: 'Kolor, czyli dwór', group: 'talia', text: 'Jedna z czterech części Małych Arkanów: Buławy, Kielichy, Miecze lub Denary. Każda ma swój żywioł i dziedzinę życia.', link: { to: k('czytanie', 'poziomy'), label: 'Cztery poziomy' } },
  { id: 'as', term: 'As', group: 'talia', text: 'Pierwsza karta koloru. Pokazuje jego siłę w czystej postaci: szansę, która jeszcze nie ma kształtu.', link: { to: '/numerologia/1', label: 'Jedynka' } },
  { id: 'karty-dworskie', term: 'Karty dworskie', group: 'talia', text: 'Paź, Rycerz, Królowa i Król każdego koloru, razem szesnaście kart. Oznaczają role, cechy albo osoby.', link: { to: k('czytanie', 'dworskie'), label: 'Role kart dworskich' } },
  { id: 'rws', term: 'Tradycja Rider–Waite–Smith', group: 'talia', text: 'Talia z 1909 roku i wszystkie, które się na niej wzorują, także ta w aplikacji. Każda karta ma pełną scenę.', link: { to: k('historia', 'trzy-tradycje'), label: 'Trzy tradycje' } },
  { id: 'marsylski', term: 'Tarot marsylski', group: 'talia', text: 'Dawny francuski wzór kart. Małe Arkana pokazują w nim tylko odpowiednią liczbę znaków, bez scen.', link: { to: k('historia', 'trzy-tradycje'), label: 'Trzy tradycje' } },
  { id: 'wyrocznia', term: 'Karty wyroczni', group: 'talia', text: 'Talie o dowolnej liczbie kart i własnych zasadach. Nie są tarotem, choć często leżą obok niego na półce.', link: { to: k('praktyka', 'poznanie-talii'), label: 'Pierwsze spotkanie z talią' } },

  { id: 'rozklad', term: 'Rozkład', group: 'czytanie', text: 'Układ miejsc, z których każde ma własne pytanie. Ta sama karta mówi coś innego w każdym z nich.', link: { to: '/tarot?dzial=rozklady', label: 'Wszystkie rozkłady' } },
  { id: 'odczyt', term: 'Odczyt', group: 'czytanie', text: 'Rozmowa o ułożonych kartach: od pierwszego wrażenia do odpowiedzi na pytanie.', link: { to: k('czytanie', 'caly-odczyt'), label: 'Odczyt krok po kroku' } },
  { id: 'pozycja-odwrocona', term: 'Pozycja odwrócona', group: 'czytanie', text: 'Karta leżąca do góry nogami. Zwykle oznacza opóźnienie, nadmiar, brak albo sprawę przeżywaną wewnątrz.', link: { to: k('czytanie', 'odwrocone'), label: 'Cztery metody' } },
  { id: 'sygnifikator', term: 'Sygnifikator', group: 'czytanie', text: 'Karta, która przedstawia osobę pytającą. Wybiera się ją przed losowaniem i kładzie obok lub pośrodku rozkładu.', link: { to: k('czytanie', 'sygnifikator'), label: 'Znajdź kartę osoby' } },
  { id: 'karta-wyjasniajaca', term: 'Karta wyjaśniająca', group: 'czytanie', text: 'Dodatkowa karta dołożona do miejsca, które jest niejasne. Dopowiada tamtą kartę, zamiast ją zastępować.', link: { to: k('etyka', 'dla-siebie'), label: 'Pułapka dokładania kart' } },
  { id: 'karta-dnia', term: 'Karta dnia', group: 'czytanie', text: 'Jedna karta losowana rano jako temat, na który warto zwracać uwagę do wieczora.', link: { to: k('intuicja', 'karta-dnia'), label: 'Karta dnia w czterech krokach' } },
  { id: 'godnosc-zywiolow', term: 'Godność żywiołów', group: 'czytanie', text: 'Sposób czytania sąsiednich kart przez ich żywioły: wzmacniają się, są neutralne albo się osłabiają.', link: { to: k('czytanie', 'zywioly-w-parach'), label: 'Żywioły obok siebie' } },
  { id: 'kwintesencja', term: 'Kwintesencja', group: 'czytanie', text: 'Wielki Arkan otrzymany z sumy numerów wszystkich kart rozkładu. Działa jak tytuł opowieści.', link: { to: n('rozklad', 'suma'), label: 'Suma rozkładu' } },
  { id: 'krzyz-celtycki', term: 'Krzyż celtycki', group: 'czytanie', text: 'Najbardziej znany rozkład z dziesięciu kart. Krzyż pokazuje bieg wydarzeń, a kolumna osobę w tych wydarzeniach.', link: { to: '/rozklady?rozklad=krzyz-celtycki', label: 'Otwórz rozkład' } },
  { id: 'archetyp', term: 'Archetyp', group: 'czytanie', text: 'Wzór postaci lub sytuacji, który wraca w mitach i snach, na przykład mędrzec, matka albo wędrowiec. Pojęcie rozwinął Carl Gustav Jung.', link: { to: '/wiedza?dzial=droga', label: 'Archetypy na drodze Głupca' } },
  { id: 'cien', term: 'Cień', group: 'czytanie', text: 'Trudniejsza strona karty albo cechy: to, co staje się kłopotem w nadmiarze lub gdy się tego nie zauważa.', link: { to: k('czytanie', 'dwie-strony'), label: 'Dwie strony każdej karty' } },

  { id: 'horoskop', term: 'Horoskop urodzeniowy', group: 'astrologia', text: 'Mapa nieba z chwili i miejsca narodzin. Nazywa się go też kosmogramem lub radiksem.', link: { to: '/horoskopy', label: 'Policz horoskop' } },
  { id: 'ascendent', term: 'Ascendent', group: 'astrologia', text: 'Punkt zodiaku, który wschodził w chwili narodzin. Mówi o sposobie bycia i pierwszym wrażeniu.', link: { to: a('ascendent'), label: 'Ascendent i Medium Coeli' } },
  { id: 'medium-coeli', term: 'Medium Coeli', group: 'astrologia', text: 'Punkt przecięcia ekliptyki z południkiem. Wskazuje kierunek zawodowy i to, jak widzi cię świat.', link: { to: a('ascendent'), label: 'Ascendent i Medium Coeli' } },
  { id: 'dom', term: 'Dom', group: 'astrologia', text: 'Jedna z dwunastu dziedzin życia w horoskopie, na przykład praca, bliscy albo przyjaźnie.', link: { to: '/astrologia?dzial=domy', label: 'Dwanaście domów' } },
  { id: 'aspekt', term: 'Aspekt', group: 'astrologia', text: 'Kąt między dwiema planetami. Mówi, czy ich siły współpracują, czy się ścierają.', link: { to: '/astrologia?dzial=aspekty', label: 'Wszystkie aspekty' } },
  { id: 'orb', term: 'Orb', group: 'astrologia', text: 'Dopuszczalne odchylenie aspektu od dokładnego kąta. Im mniejsze, tym wyraźniejsze działanie.', link: { to: '/astrologia?dzial=aspekty&rozdzial=jak-czytac-aspekty', label: 'Jak czytać aspekty' } },
  { id: 'dekada', term: 'Dekada', group: 'astrologia', text: 'Dziesięć stopni zodiaku, czyli około dziesięciu dni roku. Każda z trzydziestu sześciu dekad ma swoją kartę.', link: { to: '/astrologia?dzial=kolo', label: 'Koło roku' } },
  { id: 'jakosc', term: 'Jakość znaku', group: 'astrologia', text: 'Sposób działania: kardynalne znaki zaczynają, stałe podtrzymują, a zmienne dostosowują się.', link: { to: a('zywioly-jakosci'), label: 'Żywioły i jakości' } },
  { id: 'wladca', term: 'Władca znaku', group: 'astrologia', text: 'Planeta, która w danym znaku czuje się jak w domu. Mars włada Baranem, a Wenus Bykiem i Wagą.', link: { to: '/astrologia?dzial=planety', label: 'Planety' } },
  { id: 'tranzyt', term: 'Tranzyt', group: 'astrologia', text: 'Obecne położenie planety porównane z horoskopem urodzeniowym. Opisuje pogodę dnia, a nie zdarzenia.', link: { to: '/horoskopy', label: 'Twoje tranzyty w horoskopie' } },
  { id: 'retrogradacja', term: 'Retrogradacja', group: 'astrologia', text: 'Pozorny ruch planety wstecz. Czyta się go jako czas poprawek i powrotów.', link: { to: a('wezly'), label: 'Węzły i retrogradacja' } },
  { id: 'wezly-ksiezyca', term: 'Węzły Księżyca', group: 'astrologia', text: 'Dwa miejsca, w których droga Księżyca przecina drogę Słońca. Północny pokazuje kierunek rozwoju, południowy to, co już umiesz.', link: { to: a('wezly'), label: 'Węzły i retrogradacja' } },

  { id: 'redukcja', term: 'Redukcja', group: 'liczby', text: 'Dodawanie cyfr liczby, aż zostanie jedna. 19 to 1 + 9 = 10, a potem 1 + 0 = 1.', link: { to: n('podstawy', 'redukcja'), label: 'Policz dowolną liczbę' } },
  { id: 'droga-zycia', term: 'Droga życia', group: 'liczby', text: 'Liczba otrzymana z pełnej daty urodzenia. Wskazuje temat, który wraca przez całe życie.', link: { to: '/horoskopy?rodzaj=liczby', label: 'Twoje liczby' } },
  { id: 'liczba-mistrzowska', term: 'Liczba mistrzowska', group: 'liczby', text: 'Jedenaście, dwadzieścia dwa lub trzydzieści trzy. Opisuje duży zamiar, który trzeba wykonywać na co dzień.', link: { to: n('podstawy', 'mistrzowskie'), label: 'Liczby mistrzowskie' } },
  { id: 'rok-osobisty', term: 'Rok osobisty', group: 'liczby', text: 'Miejsce w dziewięcioletnim cyklu, liczone z dnia i miesiąca urodzenia oraz wybranego roku.', link: { to: '/horoskopy?rodzaj=liczby', label: 'Karta roku' } },
  { id: 'rodzina-arkanow', term: 'Rodzina arkanów', group: 'liczby', text: 'Wielkie Arkana, których numery po redukcji dają tę samą cyfrę, na przykład Kochankowie i Diabeł.', link: { to: '/numerologia?dzial=rodziny', label: 'Dziewięć rodzin' } },
  { id: 'gematria', term: 'Gematria', group: 'liczby', text: 'Dawna sztuka liczenia wartości słów, w której każda litera hebrajska jest zarazem liczbą.', link: { to: n('podstawy', 'pochodzenie'), label: 'Skąd się wzięła numerologia' } },

  { id: 'kabala', term: 'Kabała', group: 'tradycja', text: 'Nurt żydowskiej mistyki. Tarot korzysta z jej późnej, zachodniej wersji, którą stworzyli okultyści w Europie.', link: { to: '/wiedza?dzial=drzewo', label: 'Drzewo Życia' } },
  { id: 'sefira', term: 'Sefira', group: 'tradycja', text: 'Jeden z dziesięciu punktów Drzewa Życia. Asy leżą na pierwszej, a dziesiątki na ostatniej.', link: { to: '/wiedza?dzial=drzewo', label: 'Drzewo Życia' } },
  { id: 'zloty-brzask', term: 'Złoty Brzask', group: 'tradycja', text: 'Londyńskie stowarzyszenie ezoteryczne założone w 1888 roku. Od niego pochodzi większość przypisań kart do planet i znaków.', link: { to: k('historia', 'os-czasu'), label: 'Oś czasu' } },
  { id: 'uroboros', term: 'Uroboros', group: 'tradycja', text: 'Wąż zjadający własny ogon. Oznacza cykl, który sam siebie odnawia. W talii pojawia się przy Magu.', link: { to: '/symbole/waz', label: 'Wąż w słowniku symboli' } },
  { id: 'lemniskata', term: 'Lemniskata', group: 'tradycja', text: 'Leżąca ósemka, znak nieskończoności. Unosi się nad głową Maga i postaci z karty Moc.', link: { to: '/symbole/lemniskata', label: 'Lemniskata w słowniku symboli' } },
  { id: 'triumfy', term: 'Triumfy', group: 'tradycja', text: 'Najstarsza nazwa Wielkich Arkanów, po włosku trionfi. W grze biły karty wszystkich kolorów. Od tego słowa pochodzi angielskie trump, czyli atut.', link: { to: k('historia', 'nazwy'), label: 'Skąd wzięły się nazwy' } },
];
