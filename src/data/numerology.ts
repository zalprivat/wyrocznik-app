/**
 * Dział „Numerologia”: liczby od 0 do 10, liczby złożone i rodziny Wielkich Arkanów.
 * Opracowanie własne. Światło, cień, pytanie i pochodzenie liczb trzyma słownik symboli (`liczba-N`).
 */

export interface NumberEntry {
  value: number;
  theme: string;
  /** Omówienie w dwóch akapitach. */
  essence: [string, string];
  /** Miejsce liczby w cyklu: co przejmuje i co przekazuje dalej. */
  cycle: string;
  /** Porównanie tej samej liczby w czterech kolorach; zero go nie ma. */
  suits?: string;
  /** Wspólne zadanie rodziny, używane też w odczycie rozkładu. */
  family: string;
  /** Liczba drogi życia (tylko 1–9). */
  life?: string;
  /** Rok osobisty (tylko 1–9). */
  year?: string;
}

export const NUMBER_GENITIVE = [
  'zera',
  'jedynki',
  'dwójki',
  'trójki',
  'czwórki',
  'piątki',
  'szóstki',
  'siódemki',
  'ósemki',
  'dziewiątki',
  'dziesiątki',
];

export const NUMBERS: NumberEntry[] = [
  {
    value: 0,
    theme: 'Możliwość',
    essence: [
      'Zero nie liczy niczego, a jednak bez niego nie da się zapisać dziesiątki. Tak samo działa w talii: Głupiec nie wnosi własnego wyniku, tylko zmienia położenie wszystkich pozostałych kart. Tam, gdzie się pojawia, pytanie „ile już mam” ustępuje pytaniu „na co jestem gotów lub gotowa”.',
      'W odczycie zero oznacza chwilę przed decyzją. Nie jest obietnicą powodzenia ani ostrzeżeniem. Mówi, że sprawa nie ma jeszcze kształtu, więc można go wybrać, a doświadczenie z przeszłości pomoże mniej niż zwykle.',
    ],
    cycle:
      'Zero stoi przed jedynką i po ostatnim arkanie. Zamyka cykl, bo oddaje wszystko, co zebrano, i w tej samej chwili otwiera następny.',
    family:
      'Głupiec nie ma krewnych wśród liczb, dlatego może stanąć obok każdej z nich.',
  },
  {
    value: 1,
    theme: 'Początek',
    essence: [
      'Jedynka jest punktem. Nie ma jeszcze kierunku ani towarzystwa, ma za to całą energię w jednym miejscu. W tarocie widać ją w geście Maga, który sięga po narzędzia, i w asach, gdzie dłoń z chmury podaje kolor w najczystszej postaci.',
      'W odczycie jedynka mówi o inicjatywie. Ktoś musi zacząć i zwykle jest to osoba pytająca. Asy dają szansę, a nie wynik: pokazują, że drzwi są otwarte, ale przez próg trzeba przejść samodzielnie.',
    ],
    cycle:
      'Jedynka wybiera jedną z możliwości zera. Potrzebuje dwójki, bo dopiero wobec kogoś lub czegoś drugiego widać, czym naprawdę jest.',
    suits:
      'Cztery asy to cztery rodzaje początku. Buławy zaczynają od zapału, Kielichy od otwarcia serca, Miecze od jasnej myśli, a Denary od czegoś, co można wziąć do ręki. Dwa asy obok siebie podpowiadają, że pomysł ma już sojusznika w innej sferze życia.',
    family: 'Wspólnym zadaniem jest zaczynać świadomie i brać odpowiedzialność za własny ruch.',
    life:
      'Uczysz się samodzielności i pierwszego kroku. Mocną stroną jest odwaga, by robić coś po swojemu. Wyzwaniem bywa proszenie o pomoc i kończenie tego, co zaczęte.',
    year:
      'Czas zasiewu. Dobrze służy nowym projektom, zmianie kierunku i decyzjom, które długo czekały. Efekty zwykle przychodzą później, więc nie warto oceniać tego roku po pierwszych wynikach.',
  },
  {
    value: 2,
    theme: 'Relacja',
    essence: [
      'Dwójka wprowadza różnicę. Pojawia się druga strona, a z nią wybór, rozmowa i możliwość sporu. Kapłanka siedzi między jasną i ciemną kolumną i nie staje po żadnej ze stron. Czeka, aż odpowiedź dojrzeje.',
      'W odczycie dwójka spowalnia. Radzi zebrać informacje, wysłuchać drugiej osoby albo przyznać, że w tobie także ścierają się dwa głosy. Trudna dwójka to zawieszenie, w którym brak decyzji staje się decyzją.',
    ],
    cycle:
      'Dwójka daje jedynce odbicie. Kiedy dwie strony wreszcie się spotkają, powstaje coś trzeciego.',
    suits:
      'Buławy ważą dwa kierunki drogi, Kielichy zawierają przymierze, Miecze wstrzymują oddech przed wyborem, a Denary utrzymują w ruchu dwie sprawy naraz. Wspólne jest napięcie między biegunami, różny jest sposób, w jaki się je znosi.',
    family: 'Wspólnym zadaniem jest wysłuchać obu stron, zanim zapadnie rozstrzygnięcie.',
    life:
      'Uczysz się współpracy i zaufania do intuicji. Mocną stroną jest wyczucie nastrojów i umiejętność godzenia ludzi. Wyzwaniem bywa stawianie granic i mówienie wprost, czego chcesz.',
    year:
      'Czas dojrzewania. Sprzyja partnerstwu, cierpliwości i pracy w tle. To, co rozpoczęto rok wcześniej, wypuszcza korzenie, choć na powierzchni niewiele widać.',
  },
  {
    value: 3,
    theme: 'Wzrost',
    essence: [
      'Trójka jest pierwszą liczbą, która tworzy powierzchnię: trzy punkty wystarczą, by narysować figurę. Dlatego w tarocie oznacza to, co wyszło na świat i żyje już własnym życiem. Cesarzowa rodzi, karmi i pozwala rosnąć.',
      'W odczycie trójka mówi o pierwszych owocach i o wspólnocie. Coś nabrało kształtu, więc można to pokazać innym. Trójka Mieczy przypomina, że na jaw wychodzi także ból. On też jest skutkiem spotkania i też potrzebuje wyrazu.',
    ],
    cycle:
      'Trójka rozwiązuje napięcie dwójki. Nadmiar jej pomysłów porządkuje dopiero czwórka.',
    suits:
      'Buławy patrzą za wysłanymi statkami, Kielichy świętują w gronie bliskich, Miecze nazywają zranienie, a Denary budują wspólnie z innymi. Trzy z tych kart są radosne, jedna boli, a wszystkie pokazują coś, czego nie da się już ukryć.',
    family: 'Wspólnym zadaniem jest nadać temu, co powstało, własny wyraz i miejsce w świecie.',
    life:
      'Uczysz się wyrażać siebie. Mocną stroną jest wyobraźnia, humor i łatwość kontaktu. Wyzwaniem bywa rozpraszanie sił na zbyt wiele spraw naraz.',
    year:
      'Czas kwitnienia. Sprzyja twórczości, spotkaniom i pokazywaniu swojej pracy. Dobrze pilnować dwóch lub trzech najważniejszych rzeczy, bo zaproszeń może być więcej niż sił.',
  },
  {
    value: 4,
    theme: 'Fundament',
    essence: [
      'Czwórka stawia ściany. Są cztery strony świata i cztery kolory Małych Arkanów, a Cesarz siedzi na kamiennym tronie, który nie potrzebuje już zdobywania. To liczba zasad, dzięki którym jutro przypomina dzisiaj.',
      'W odczycie czwórka mówi o stabilizacji: czymś, co działa, co się zamknęło albo co wymaga przerwy. Warto sprawdzić, czy porządek nadal komuś służy. Bezpieczeństwo i zastój bywają na pierwszy rzut oka nie do odróżnienia.',
    ],
    cycle:
      'Czwórka utrwala dorobek trójki. Im mocniej go broni, tym silniejszy ruch przyniesie piątka.',
    suits:
      'Buławy świętują pod girlandą, Kielichy nie zauważają podanego kubka, Miecze odpoczywają w ciszy, a Denary trzymają się mocno tego, co mają. Od radosnego domu po zaciśnięte dłonie: to cała skala stabilności.',
    family: 'Wspólnym zadaniem jest zbudować coś trwałego i umieć rozebrać to, co się przeżyło.',
    life:
      'Uczysz się budować krok po kroku. Mocną stroną jest rzetelność i wytrwałość. Wyzwaniem bywa elastyczność oraz odpoczynek bez poczucia winy.',
    year:
      'Czas pracy u podstaw. Sprzyja porządkowaniu finansów, zdrowych nawyków i formalności. Bywa mniej widowiskowy, ale to on niesie kilka następnych lat.',
  },
  {
    value: 5,
    theme: 'Zmiana',
    essence: [
      'Piątka stoi pośrodku drogi od jedynki do dziewiątki i chwieje tym, co czwórka ustawiła. Nie robi tego ze złośliwości. Sprawdza, które ściany coś podtrzymują, a które zostały tylko z przyzwyczajenia.',
      'W odczycie piątka zapowiada tarcie, stratę lub spór, z którego można wyjść z nową wiedzą. Kapłan pyta przy tym o wartości: czego trzymasz się wtedy, gdy wygoda się kończy? Umiarkowanie, druga piątka Wielkich Arkanów, pokazuje, że zmianę można też dozować.',
    ],
    cycle:
      'Piątka wyrywa czwórkę z bezruchu. Szóstka pozbiera to, co po wstrząsie okazało się ważne.',
    suits:
      'Buławy ścierają się w sporze, Kielichy opłakują rozlane wino, Miecze wygrywają kosztem relacji, a Denary marzną pod oświetlonym oknem. Na każdej z tych kart zostaje coś, czego postać jeszcze nie widzi: pełne kielichy z tyłu, światło nad głową, możliwość odejścia.',
    family: 'Wspólnym zadaniem jest przejść przez zmianę bez utraty tego, w co się wierzy.',
    life:
      'Uczysz się wolności, która ma sens. Mocną stroną jest ciekawość i szybkie odnajdywanie się w nowym miejscu. Wyzwaniem bywa zostanie przy czymś, kiedy mija urok nowości.',
    year:
      'Czas ruchu. Sprzyja podróżom, nauce i zmianom, które wymagają odwagi. Plany warto robić z zapasem, bo okoliczności będą się przestawiać.',
  },
  {
    value: 6,
    theme: 'Wzajemność',
    essence: [
      'Szóstka przywraca równowagę, ale nie tę samą co przed wstrząsem. Tym razem trzeba ją uzgodnić. Kochankowie stoją przed wyborem, a dwa trójkąty tworzące sześcioramienną gwiazdę spotykają się w połowie drogi.',
      'W odczycie szóstka mówi o dawaniu i braniu: uznaniu, pomocy, wspomnieniu, przeprawie na spokojniejszy brzeg. Jej cieniem jest Diabeł, czyli piętnastka. Ta sama więź, która karmi, może wiązać, gdy rządzi nią lęk.',
    ],
    cycle:
      'Szóstka godzi strony skłócone przez piątkę. Siódemka zapyta, czy ta zgoda jest prawdziwa.',
    suits:
      'Buławy przyjmują uznanie, Kielichy podają kwiaty z przeszłości, Miecze przewożą na drugi brzeg, a Denary odmierzają pomoc na wadze. Każda z tych kart ma dającego i biorącego. Warto zapytać, którą z tych osób jesteś.',
    family: 'Wspólnym zadaniem jest wybierać więź w wolności, a nie z lęku lub przyzwyczajenia.',
    life:
      'Uczysz się troski, która nie zapomina o sobie. Mocną stroną jest ciepło, odpowiedzialność i zmysł piękna. Wyzwaniem bywa kontrolowanie bliskich w imię ich dobra.',
    year:
      'Czas domu i bliskich. Sprzyja zobowiązaniom, naprawianiu relacji i urządzaniu swojego miejsca. Obowiązków może przybyć, więc dobrze ustalić, które są naprawdę twoje.',
  },
  {
    value: 7,
    theme: 'Próba',
    essence: [
      'Siódemka wychodzi z zacisza szóstki, by sprawdzić siebie. Rydwan rusza, choć ciągną go dwie różne siły. Zwycięstwo zależy od tego, kto trzyma kierunek, a nie od siły zaprzęgu.',
      'W odczycie siódemka każe zajrzeć głębiej. Pyta o motywy, strategię i cierpliwość. Wieża, druga siódemka Wielkich Arkanów, pokazuje, co się dzieje, gdy prawdy nie sprawdza się w porę: przychodzi z zewnątrz i wtedy jest głośniejsza.',
    ],
    cycle:
      'Siódemka bada to, co szóstka uznała za zgodne. Sprawdzone przekonanie ósemka zamienia w działanie.',
    suits:
      'Buławy bronią stanowiska, Kielichy wybierają wśród złudzeń, Miecze wymykają się po cichu, a Denary oceniają plon, zanim dojrzeje. Każda siódemka jest chwilą samotnego osądu, kiedy nikt inny nie podpowie właściwej odpowiedzi.',
    family: 'Wspólnym zadaniem jest sprawdzić, co jest prawdą, zanim sprawdzi to życie.',
    life:
      'Uczysz się zaufania do własnego poznania. Mocną stroną jest dociekliwość i skupienie. Wyzwaniem bywa dopuszczanie innych do tego, co dzieje się w środku.',
    year:
      'Czas namysłu. Sprzyja nauce, badaniom i porządkowaniu przekonań. Mniej wydarzeń na zewnątrz nie oznacza straconego roku, bo praca toczy się w głębi.',
  },
  {
    value: 8,
    theme: 'Sprawczość',
    essence: [
      'Ósemka to dwa połączone kręgi. Energia przechodzi z jednego do drugiego i wraca, dlatego nad głową Mocy unosi się leżąca ósemka. Siła nie polega tu na nacisku, tylko na ciągłości.',
      'W odczycie ósemka przyspiesza albo ujawnia powtarzający się wzór. Ćwiczenie prowadzi do mistrzostwa, a powtarzana obawa do poczucia uwięzienia. Mechanizm jest ten sam, więc zmiana jednego nawyku potrafi zmienić całość. Gwiazda, siedemnastka, przypomina, że siły trzeba też odnawiać.',
    ],
    cycle:
      'Ósemka wprowadza w czyn wnioski siódemki. Dziewiątka zbierze plony i policzy koszty.',
    suits:
      'Buławy lecą prosto do celu, Kielichy odchodzą od tego, co już nie wystarcza, Miecze krępują wyobrażeniem, a Denary doskonalą rzemiosło. Dwie z tych kart uwalniają ruch, jedna go blokuje, a jedna zamienia w wprawę.',
    family: 'Wspólnym zadaniem jest używać siły tak, by nie trzeba było za nią przepraszać.',
    life:
      'Uczysz się odpowiedzialnego wpływu. Mocną stroną jest skuteczność i wytrzymałość. Wyzwaniem bywa oddzielenie własnej wartości od wyników.',
    year:
      'Czas skutków. Sprzyja decyzjom zawodowym, finansom i sprawom, które wymagają stanowczości. Wraca to, co włożono wcześniej, zarówno praca, jak i zaniedbania.',
  },
  {
    value: 9,
    theme: 'Dojrzałość',
    essence: [
      'Dziewiątka jest ostatnią pojedynczą cyfrą. Ma osobliwą własność: gdy pomnoży się ją przez dowolną liczbę całkowitą większą od zera, suma cyfr wyniku po redukcji znów daje dziewięć. Pustelnik działa podobnie. Dokądkolwiek pójdzie, wraca do własnego światła.',
      'W odczycie dziewiątka pokazuje, z czym zostajesz przed końcem. Może to być zadowolenie, dostatek, czujność albo bezsenna noc. Księżyc, osiemnastka, dodaje, że nie wszystko, co wtedy straszy, istnieje naprawdę.',
    ],
    cycle:
      'Dziewiątka podsumowuje całą drogę. Dziesiątka domknie ją i odda miejsce nowej jedynce.',
    suits:
      'Buławy stoją na straży mimo zmęczenia, Kielichy cieszą się spełnieniem, Miecze nie śpią przez własne myśli, a Denary spacerują po własnym ogrodzie. Na każdej z tych kart ktoś jest sam. Różni je to, czy ta samotność jest wyborem.',
    family: 'Wspólnym zadaniem jest zamienić doświadczenie w mądrość i zaufać jej po ciemku.',
    life:
      'Uczysz się szerokiego spojrzenia i odpuszczania. Mocną stroną jest współczucie i mądrość z doświadczenia. Wyzwaniem bywa domykanie spraw oraz przyjmowanie, a nie tylko dawanie.',
    year:
      'Czas zamykania. Sprzyja porządkom, pożegnaniom i dzieleniu się tym, co umiesz. Miejsce zwolnione teraz przyda się za rok, gdy zacznie się nowy cykl.',
  },
  {
    value: 10,
    theme: 'Pełny obrót',
    essence: [
      'Dziesiątka zapisuje się jedynką i zerem, a więc początkiem i możliwością. Kolor doszedł do końca, a zapis już wskazuje następny ruch. Koło Fortuny pokazuje to dosłownie: kto był na dole, zaczyna się wznosić.',
      'W odczycie dziesiątka mówi o pełni, także takiej, która ciąży. Sprawa osiągnęła skalę, przy której nie da się już niczego dodać. Można ją przekazać, zakończyć albo zacząć od nowa na innym poziomie.',
    ],
    cycle:
      'Dziesiątka zamyka drogę od asa i po redukcji sama staje się jedynką. Dlatego należy zarazem do własnej liczby i do rodziny jedynki.',
    suits:
      'Buławy uginają się pod ciężarem, Kielichy cieszą się wspólnym szczęściem, Miecze leżą po ostatecznej klęsce, a Denary siedzą w gronie trzech pokoleń. Ogień i powietrze dochodzą do przesytu, woda i ziemia do dostatku.',
    family: 'Wspólnym zadaniem jest domknąć cykl i nie ciągnąć go dalej z przyzwyczajenia.',
  },
];

export function getNumberEntry(value: number): NumberEntry | undefined {
  return NUMBERS.find((entry) => entry.value === value);
}

/** Liczby od 11 do 22: dwie cyfry, które rozmawiają ze sobą, i ich wspólny wynik. */
export const COMPOUND_NUMBERS: Array<{ value: number; title: string; text: string }> = [
  { value: 11, title: 'Dwie jedynki naprzeciw siebie', text: 'Dwie równe siły, których nie da się rozstrzygnąć przewagą. Potrzebna jest miara i dlatego jedenastka należy do Sprawiedliwości. Liczba mistrzowska: czytaj zarówno 11, jak i 2.' },
  { value: 12, title: 'Początek zatrzymany przez drugą stronę', text: 'Impuls jedynki spotyka namysł dwójki i zawisa. Z tej przerwy rodzi się trójka, czyli nowe spojrzenie Wisielca.' },
  { value: 13, title: 'Wola i wzrost po drugiej stronie końca', text: 'Jedynka zaczyna, trójka rodzi, a razem dają czwórkę. Śmierć usuwa to, co martwe, żeby nowy porządek miał na czym stanąć.' },
  { value: 14, title: 'Ruch wlany w stałe naczynie', text: 'Jedynka i czwórka tworzą piątkę, która umie zmieniać się powoli. Umiarkowanie przelewa wodę i nie traci ani kropli.' },
  { value: 15, title: 'Pragnienie, które nie zna miary', text: 'Wola jedynki łączy się z niepokojem piątki. Wynikiem jest szóstka w krzywym zwierciadle: Diabeł zamienia więź w uwięzienie.' },
  { value: 16, title: 'Ego kontra więź', text: 'Jedynka chce stać najwyżej, szóstka przypomina o innych. Wieża rozstrzyga spór i zostawia siódemkę, czyli pytanie o prawdę.' },
  { value: 17, title: 'Wola po próbie', text: 'Jedynka przeszła przez doświadczenie siódemki i nie musi niczego udowadniać. Gwiazda daje ósemkę bez wysiłku: siłę, która płynie.' },
  { value: 18, title: 'Siła zanurzona we śnie', text: 'Jedynka i ósemka tracą z oczu wyraźne kształty. Księżyc prowadzi do dziewiątki przez niepewność, a nie przez rozumowanie.' },
  { value: 19, title: 'Od początku do końca i z powrotem', text: 'Pierwsza i ostatnia cyfra stoją obok siebie. Po redukcji dają 10, a potem 1, dlatego Słońce łączy dojrzałość z dziecięcą prostotą.' },
  { value: 20, title: 'Relacja wobec wieczności', text: 'Dwójka przy zerze przestaje być sporem dwóch stron. Sąd Ostateczny godzi to, co było, z tym, co woła.' },
  { value: 21, title: 'Relacja, która znalazła środek', text: 'Dwanaście czytane od końca. Wisielec patrzył na świat z zawieszenia, a postać z karty Świat tańczy w tym samym układzie nóg.' },
  { value: 22, title: 'Powrót do zera', text: 'Tyle jest Wielkich Arkanów razem z Głupcem, dlatego przy obliczeniach 22 oznacza właśnie jego. Liczba mistrzowska: czytaj zarówno 22, jak i 4.' },
];

export interface ArcanaFamily {
  root: number;
  title: string;
  /** Jak karty rodziny odnoszą się do siebie. */
  text: string[];
  question: string;
}

export const ARCANA_FAMILIES: ArcanaFamily[] = [
  {
    root: 1,
    title: 'Wola, los i światło',
    text: [
      'Mag wierzy, że wszystko zależy od niego. Koło Fortuny pokazuje, że niektóre sprawy obracają się same. Słońce łączy oba doświadczenia: działa z radością, bo wie, co należy do niego, a co nie.',
      'To jedyna rodzina, w której redukcja przechodzi przez trzy arkana po kolei: 19, 10 i 1. Kiedy dwie z tych kart spotkają się w rozkładzie, warto zapytać o proporcję między staraniem a przyjmowaniem tego, co przychodzi.',
    ],
    question: 'Na co mam wpływ, a co mogę tylko dobrze przyjąć?',
  },
  {
    root: 2,
    title: 'Cisza, miara i przebudzenie',
    text: [
      'Kapłanka wie, ale milczy. Sprawiedliwość waży i wypowiada wyrok. Sąd Ostateczny woła po imieniu i czeka na odpowiedź. To trzy stopnie ujawniania prawdy: przeczucie, rozstrzygnięcie i zgoda.',
      'Razem przypominają, że intuicja potrzebuje sprawdzenia, a sprawiedliwy osąd potrzebuje przebaczenia.',
    ],
    question: 'Jaką prawdę już znam, choć jeszcze nie została wypowiedziana?',
  },
  {
    root: 3,
    title: 'Płodność, przerwa i spełnienie',
    text: [
      'Cesarzowa tworzy z nadmiaru. Wisielec niczego nie wytwarza i właśnie wtedy dojrzewa w nim nowe widzenie. Świat tańczy w dopełnionej całości.',
      'Numery Wisielca i Świata to te same cyfry w odwrotnej kolejności, 12 i 21. Podobnie jest z postaciami: jedna wisi, druga stoi, a obie krzyżują nogi. Twórczość potrzebuje więc zarówno wzrostu, jak i przerwy.',
    ],
    question: 'Czy to, co tworzę, potrzebuje teraz działania, czy dojrzewania?',
  },
  {
    root: 4,
    title: 'Porządek i jego koniec',
    text: [
      'Cesarz buduje, Śmierć zwalnia miejsce. Na pozór są przeciwnikami, a naprawdę pilnują tego samego porządku z dwóch stron. Struktura, która nie umie się kończyć, zamienia się w ruinę.',
      'Dołącza do nich Głupiec, gdy liczyć go jako 22. Wnosi pytanie, czy porządek pozostawia jeszcze miejsce na drogę.',
    ],
    question: 'Która zasada spełniła już swoje zadanie?',
  },
  {
    root: 5,
    title: 'Nauka i proporcja',
    text: [
      'Kapłan przekazuje sprawdzoną naukę, Umiarkowanie miesza ją z życiem. Pierwszy odpowiada na pytanie „co jest słuszne”, druga karta pyta „ile tego potrzeba teraz”.',
      'Obok burzliwych piątek Małych Arkanów ta para pokazuje dwa sposoby przechodzenia przez kryzys: oparcie się na wartościach i cierpliwe szukanie właściwych proporcji.',
    ],
    question: 'Która z moich zasad potrzebuje łagodniejszego zastosowania?',
  },
  {
    root: 6,
    title: 'Więź i uwięzienie',
    text: [
      'To najbardziej widoczna para w talii. Na obu kartach stoją dwie postacie, na dawnych ilustracjach nagie, a nad nimi ktoś większy: anioł albo Diabeł. Układ jest ten sam, zmienia się to, kto patrzy z góry i czy postacie mogą odejść.',
      'Diabeł nie jest przeciwieństwem miłości, tylko miłością, z której zniknął wybór. Łańcuchy na jego karcie są luźne, a więc można je zdjąć.',
    ],
    question: 'Czy zostaję, bo chcę, czy dlatego, że boję się odejść?',
  },
  {
    root: 7,
    title: 'Pęd i wstrząs',
    text: [
      'Rydwan zwycięża dzięki pancerzowi i dyscyplinie. Wieża pokazuje, co dzieje się z pancerzem, który stał się więzieniem. Jedna karta jedzie, druga spada, a obie pytają, na czym opiera się twoja pewność.',
      'Para bywa czytana jako ostrzeżenie, lecz niesie też ulgę: po upadku fałszywej twierdzy znów można ruszyć w drogę.',
    ],
    question: 'Czego bronię, choć już mnie nie chroni?',
  },
  {
    root: 8,
    title: 'Siła i odnowa',
    text: [
      'Moc trzyma w dłoniach paszczę lwa, Gwiazda trzyma dzbany i nic jej nie grozi. Pierwsza oswaja energię, druga pozwala jej płynąć. Obie są spokojne i żadna nie używa przymusu.',
      'W układzie marsylskim ósma jest Sprawiedliwość, więc rodzina zmienia tam znaczenie: uczciwe rozliczenie otwiera drogę do nadziei.',
    ],
    question: 'Skąd czerpię siłę, gdy nie muszę nikomu jej pokazywać?',
  },
  {
    root: 9,
    title: 'Latarnia i noc',
    text: [
      'Pustelnik niesie własne światło, Księżyc świeci odbitym. Obie karty rozgrywają się nocą i na obu trzeba iść dalej mimo niepełnej widoczności.',
      'Pustelnik wybiera samotność i dlatego mu służy. Księżyc prowadzi przez samotność, której nikt nie wybrał, wśród lęków i snów. Lekcja z pierwszej karty pomaga przejść przez drugą.',
    ],
    question: 'Co widzę wyraźnie, a co dopowiada mi lęk?',
  },
];
