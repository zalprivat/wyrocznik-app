import type { KnowledgeSection } from './knowledge';

/** Ścieżki nauki, karty łatwe do pomylenia, rozmowy przy stole i legendy. Opracowanie własne. */

export const START_SECTIONS: KnowledgeSection[] = [
  {
    id: 'szukaj-w-wiedzy',
    title: 'Znajdź temat',
    intro: 'Szuka w rozdziałach, liczbach, znakach, domach, symbolach i słowniku pojęć.',
  },
  {
    id: 'sciezki',
    title: 'Ścieżki nauki',
    intro:
      'Cztery krótkie drogi przez całą wiedzę w aplikacji. Wybierz tę, która pasuje do miejsca, w którym jesteś. Odhaczone kroki zostają na tym urządzeniu.',
  },
];

export const PRACTICE_SECTIONS: KnowledgeSection[] = [
  {
    id: 'fiszki',
    title: 'Poznaj kartę',
    intro:
      'Wybierz część talii i sposób pytania. Karty, z którymi idzie ci trudniej, wracają częściej. Postęp zostaje na tym urządzeniu.',
  },
  {
    id: 'podobne-karty',
    title: 'Karty łatwe do pomylenia',
    intro:
      'Niektóre karty mówią o podobnych sprawach, ale prowadzą w inne strony. Wybierz parę i zobacz, co ją łączy, a co dzieli.',
  },
  {
    id: 'odczyt-na-probe',
    title: 'Odczyt na próbę',
    intro:
      'Trzy wylosowane karty, wymyślone pytanie i pięć kroków. Najpierw zapisz własną myśl, a dopiero potem odsłoń podpowiedź.',
    link: { to: '/rozklady?rozklad=trzy-karty', label: 'Połóż trzy karty na własne pytanie' },
  },
];

export interface LearningPath {
  id: string;
  title: string;
  text: string;
  steps: Array<{ id: string; to: string; title: string; text: string }>;
}

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'poczatek',
    title: 'Pierwsze kroki',
    text: 'Dla kogoś, kto bierze karty do ręki pierwszy raz. Około tygodnia, po kwadransie dziennie.',
    steps: [
      { id: 'talia', to: '/wiedza?dzial=praktyka&rozdzial=poznanie-talii', title: 'Obejrzyj całą talię', text: 'Trzy przejścia przez karty, jeszcze bez uczenia się znaczeń.' },
      { id: 'kolory', to: '/wiedza?dzial=czytanie&rozdzial=poziomy', title: 'Poznaj cztery kolory', text: 'Energia, uczucia, myśl i materia, czyli cztery poziomy każdej sprawy.' },
      { id: 'liczby', to: '/numerologia?dzial=liczby', title: 'Poznaj liczby od zera do dziesięciu', text: 'Kolor i liczba razem dają sens czterdziestu kart.' },
      { id: 'wielkie', to: '/wiedza?dzial=droga', title: 'Przejdź drogę Głupca', text: 'Wielkie Arkana łatwiej zapamiętać jako jedną opowieść.' },
      { id: 'pytanie', to: '/wiedza?dzial=czytanie&rozdzial=pytania', title: 'Ułóż dobre pytanie', text: 'Od niego zależy połowa odpowiedzi.' },
      { id: 'karta-dnia', to: '/rozklady?rozklad=wrozba-z-jednej-karty', title: 'Wylosuj kartę dnia', text: 'Pierwszy prawdziwy odczyt. Wieczorem sprawdź, gdzie się pojawiła.' },
    ],
  },
  {
    id: 'laczenie',
    title: 'Od kart do opowieści',
    text: 'Znasz już znaczenia, ale rozkład wciąż brzmi jak lista haseł.',
    steps: [
      { id: 'fiszki', to: '/wiedza?dzial=cwiczenia&rozdzial=fiszki', title: 'Utrwal znaczenia', text: 'Kilka minut z fiszkami z jednej części talii.' },
      { id: 'zywioly', to: '/wiedza?dzial=czytanie&rozdzial=zywioly-w-parach', title: 'Zobacz, jak działają żywioły', text: 'Które się wzmacniają, a które osłabiają.' },
      { id: 'pary', to: '/wiedza?dzial=czytanie&rozdzial=laczenie', title: 'Połącz dwie karty', text: 'Wybierz dowolną parę i nazwij, jaka to rozmowa.' },
      { id: 'dwor', to: '/wiedza?dzial=czytanie&rozdzial=dworskie', title: 'Oswój karty dworskie', text: 'Role zamiast płci, wieku i koloru włosów.' },
      { id: 'proba', to: '/wiedza?dzial=cwiczenia&rozdzial=odczyt-na-probe', title: 'Zrób odczyt na próbę', text: 'Pięć kroków z podpowiedzią do każdego.' },
      { id: 'krzyz', to: '/wiedza?dzial=czytanie&rozdzial=krzyz-zaleznosci', title: 'Przeczytaj krzyż celtycki', text: 'Pary miejsc zamiast dziesięciu osobnych opisów.' },
    ],
  },
  {
    id: 'niebo-i-liczby',
    title: 'Niebo i liczby',
    text: 'Co łączy karty z astrologią, numerologią i kabałą.',
    steps: [
      { id: 'cztery-slowa', to: '/astrologia?dzial=podstawy&rozdzial=czym-jest', title: 'Cztery słowa astrologii', text: 'Planeta mówi co, znak jak, dom gdzie, a aspekt z kim.' },
      { id: 'horoskop', to: '/horoskopy', title: 'Policz horoskop', text: 'Znajdź karty swojego Słońca, Księżyca i ascendentu.' },
      { id: 'dekady', to: '/astrologia?dzial=kolo', title: 'Obróć koło roku', text: 'Każde dziesięć dni ma swoją kartę Małych Arkanów.' },
      { id: 'redukcja', to: '/numerologia?dzial=podstawy&rozdzial=redukcja', title: 'Naucz się redukcji', text: 'Dodawanie cyfr, które łączy karty w rodziny.' },
      { id: 'twoje', to: '/horoskopy?rodzaj=liczby', title: 'Znajdź swoje karty urodzenia', text: 'Karta osobowości, duszy i roku.' },
      { id: 'drzewo', to: '/wiedza?dzial=drzewo', title: 'Zobacz całość na Drzewie Życia', text: 'Jedna mapa dla wszystkich siedemdziesięciu ośmiu kart.' },
    ],
  },
  {
    id: 'dla-innych',
    title: 'Czytanie dla innych',
    text: 'Zanim ktoś usiądzie naprzeciwko ciebie.',
    steps: [
      { id: 'siedem', to: '/wiedza?dzial=etyka&rozdzial=siedem-pytan', title: 'Odpowiedz na siedem pytań', text: 'Szczera rozmowa z sobą o gotowości.' },
      { id: 'granice', to: '/wiedza?dzial=etyka&rozdzial=granice', title: 'Ustal granice', text: 'O czym nie czytasz i do kogo wtedy odsyłasz.' },
      { id: 'zdania', to: '/wiedza?dzial=etyka&rozdzial=co-odpowiesz', title: 'Przećwicz trudne rozmowy', text: 'Osiem zdań, które naprawdę padają przy stole.' },
      { id: 'rozmowa', to: '/wiedza?dzial=etyka&rozdzial=dla-innych', title: 'Zaplanuj przebieg spotkania', text: 'Początek, środek i dobre zakończenie.' },
      { id: 'opinia', to: '/wiedza?dzial=etyka&rozdzial=informacja-zwrotna', title: 'Poproś o opinię', text: 'Zaraz po odczycie i kilka tygodni później.' },
    ],
  },
];

export interface CardPair {
  slugs: [string, string];
  /** Co obie karty mają wspólnego. */
  common: string;
  /** Czym wyróżnia się każda z nich. */
  only: [string, string];
  question: string;
}

export const SIMILAR_CARDS: CardPair[] = [
  { slugs: ['13-smierc', '16-wieza'], common: 'Obie mówią o końcu, po którym nie ma powrotu do poprzedniego stanu.', only: ['Koniec, do którego coś dojrzewało. Przychodzi spokojnie i zostawia czas na pożegnanie.', 'Koniec nagły. Rozpada się to, co stało na złudzeniu, choć jeszcze wczoraj wyglądało solidnie.'], question: 'Czy ta zmiana narastała, czy spadła bez ostrzeżenia?' },
  { slugs: ['2-kaplanka', '9-pustelnik'], common: 'Obie karty odsuwają się od zgiełku i szukają odpowiedzi w ciszy.', only: ['Czeka i słucha. Wie już wszystko, tylko jeszcze tego nie wypowiada.', 'Idzie i szuka. Odpowiedź znajduje dzięki doświadczeniu i własnej drodze.'], question: 'Czy odpowiedź już we mnie jest, czy dopiero mam do niej dojść?' },
  { slugs: ['17-gwiazda', '19-slonce'], common: 'Obie są jasne i przynoszą ulgę po trudnym czasie.', only: ['Nadzieja w nocy. Światło jest daleko, ale wskazuje kierunek i pozwala odpocząć.', 'Pełny dzień. Nic nie trzeba zgadywać, bo wszystko widać i można się tym cieszyć.'], question: 'Czy potrzebuję otuchy, czy mogę już świętować?' },
  { slugs: ['4-cesarz', '5-kaplan'], common: 'Obie karty opierają się na zasadach i autorytecie.', only: ['Zasady ustala sam i bierze za nie odpowiedzialność. Pilnuje porządku i granic.', 'Zasady otrzymał i przekazuje je dalej. Pilnuje sensu, wspólnoty i tradycji.'], question: 'Kto ustalił regułę, której się trzymam?' },
  { slugs: ['11-sprawiedliwosc', '20-sad-ostateczny'], common: 'Obie wymagają spojrzenia prawdzie w oczy.', only: ['Waży fakty i skutki. Pyta, co jest uczciwe.', 'Woła po imieniu. Pyta, na co jest już czas i co można sobie wybaczyć.'], question: 'Czy ta sprawa potrzebuje rozstrzygnięcia, czy odpowiedzi na wezwanie?' },
  { slugs: ['piatka-bulaw', 'siodemka-bulaw'], common: 'Na obu kartach unoszą się kije i trwa starcie.', only: ['Wszyscy przeciw wszystkim. Dużo hałasu, próba sił i brak wspólnego planu.', 'Jedna osoba przeciw wielu. Broni miejsca, na które już zapracowała.'], question: 'Czy to przepychanka, czy obrona czegoś ważnego?' },
  { slugs: ['dwojka-mieczy', 'osemka-mieczy'], common: 'Na obu obrazach postać ma zasłonięte oczy.', only: ['Zasłania je z wyboru, żeby zachować spokój i nie decydować za wcześnie.', 'Czuje się w pułapce. Więzy są luźne, a przejście między mieczami otwarte.'], question: 'Czy nie patrzę, bo nie chcę, czy dlatego, że boję się, co zobaczę?' },
  { slugs: ['dziewiatka-mieczy', 'dziesiatka-mieczy'], common: 'To dwie najtrudniejsze karty tego koloru. Obie dzieją się w ciemności.', only: ['Cierpienie w głowie. Nocne myśli rosną ponad miarę rzeczywistości.', 'Rzecz już się stała. Gorzej nie będzie, a na horyzoncie widać świt.'], question: 'Czy to się wydarzyło, czy tylko się tego spodziewam?' },
  { slugs: ['piatka-kielichow', 'trojka-mieczy'], common: 'Obie mówią o stracie i smutku.', only: ['Żal, który trwa. Trzy kielichy leżą, ale dwa wciąż stoją za plecami postaci.', 'Sam moment zranienia: słowo, prawda lub rozstanie, które trafia w serce.'], question: 'Czy to świeża rana, czy żałoba, która potrzebuje czasu?' },
  { slugs: ['czworka-kielichow', 'osemka-kielichow'], common: 'W obu przypadkach to, co jest, przestaje wystarczać.', only: ['Zostaje i się odwraca. Znudzenie przesłania nową propozycję.', 'Wstaje i odchodzi, choć kielichy są pełne. Szuka czegoś głębszego.'], question: 'Czy potrzebuję odpoczynku, czy naprawdę pora iść?' },
  { slugs: ['dziewiatka-kielichow', 'dziesiatka-kielichow'], common: 'Obie oznaczają spełnienie i zadowolenie.', only: ['Własne szczęście. Życzenie się spełniło i można się nim nacieszyć bez świadków.', 'Szczęście wspólne. Liczą się bliscy, dom i to, że jest z kim je dzielić.'], question: 'Z kim chcę się tym podzielić?' },
  { slugs: ['czworka-denarow', 'dziewiatka-denarow'], common: 'Obie mówią o posiadaniu i zabezpieczeniu.', only: ['Trzyma mocno, bo boi się stracić. Nic nie wypływa, ale też nic nie wpływa.', 'Korzysta spokojnie z tego, co wypracowała. Ma dość i o tym wie.'], question: 'Czy to, co mam, daje mi swobodę, czy ją odbiera?' },
  { slugs: ['osemka-denarow', 'trojka-denarow'], common: 'Obie pokazują pracę i rzemiosło.', only: ['Nauka w skupieniu. Powtarza ten sam ruch, aż dojdzie do wprawy.', 'Praca z innymi. Każdy wnosi coś innego, a całość ogląda ktoś z zewnątrz.'], question: 'Czy teraz potrzebuję ćwiczyć, czy pokazać efekt i współpracować?' },
  { slugs: ['trojka-bulaw', 'dwojka-bulaw'], common: 'Obie postacie patrzą w dal i myślą o tym, co przed nimi.', only: ['Decyzja zapadła, statki już płyną. Można rozszerzać zasięg i czekać na pierwsze wieści.', 'Jeszcze wybiera. Trzyma świat w dłoni, ale stoi na własnym murze.'], question: 'Czy plan już ruszył, czy dopiero go rozważam?' },
];

export interface ReplyCase {
  id: string;
  /** Zdanie, które pada przy stole. */
  says: string;
  replies: Array<{ text: string; good: boolean; why: string }>;
}

export const REPLY_CASES: ReplyCase[] = [
  {
    id: 'zdrowie',
    says: 'Mam zrobić badania. Zapytaj karty, czy to coś poważnego.',
    replies: [
      { text: 'Karty są spokojne, więc pewnie nic złego się nie dzieje.', good: false, why: 'To brzmi jak diagnoza. Ktoś może przez nią odłożyć badania.' },
      { text: 'O zdrowiu nie czytam, od tego jest lekarz. Możemy zapytać, co doda ci spokoju, zanim przyjdą wyniki.', good: true, why: 'Granica jest jasna, a osoba nie zostaje sama ze swoim niepokojem.' },
      { text: 'Nie zajmuję się takimi sprawami. Następne pytanie.', good: false, why: 'Granica jest słuszna, ale ton zamyka rozmowę o lęku.' },
    ],
  },
  {
    id: 'nieobecny',
    says: 'Chcę wiedzieć, czy on mnie zdradza.',
    replies: [
      { text: 'Zapytajmy, czego potrzebujesz w tej relacji i jak możesz o tym porozmawiać.', good: true, why: 'Pytanie wraca do osoby, która siedzi przy stole i może coś zrobić.' },
      { text: 'Rycerz Kielichów odwrócony. To wygląda na zdradę.', good: false, why: 'Karta nie jest dowodem, a takie zdanie może zniszczyć związek.' },
      { text: 'Nie martw się, na pewno nie.', good: false, why: 'Uspokajanie bez podstaw to też wyrok, tylko milszy.' },
    ],
  },
  {
    id: 'smierc',
    says: 'O nie, wyszła Śmierć. Czy ktoś umrze?',
    replies: [
      { text: 'Lepiej potasuję jeszcze raz.', good: false, why: 'Ukrywanie karty potwierdza lęk, zamiast go wyjaśnić.' },
      { text: 'To karta przemiany. Coś się kończy i robi miejsce. Czy jest sprawa, która w twoim życiu właśnie się domyka?', good: true, why: 'Najpierw krótkie wyjaśnienie, a zaraz potem powrót do życia tej osoby.' },
      { text: 'To poważna karta. Przygotuj się na trudny czas.', good: false, why: 'Straszenie nie daje niczego, z czym można coś zrobić.' },
    ],
  },
  {
    id: 'nie-o-mnie',
    says: 'To zupełnie nie o mnie.',
    replies: [
      { text: 'Karty się nie mylą. Zobaczysz za jakiś czas.', good: false, why: 'Przekonywanie odbiera tej osobie prawo do własnego zdania.' },
      { text: 'Która część nie pasuje? Może czytam to za szeroko.', good: true, why: 'Pytanie otwiera rozmowę i pozwala poprawić odczyt.' },
      { text: 'To może weźmy inną kartę.', good: false, why: 'Dokładanie kart, aż któraś się spodoba, rozmywa odpowiedź.' },
    ],
  },
  {
    id: 'decyzja',
    says: 'Powiedz mi po prostu, czy mam odejść z pracy.',
    replies: [
      { text: 'Tak, karty wyraźnie mówią, że pora odejść.', good: false, why: 'Skutki poniesie osoba, która pyta, więc i decyzja musi należeć do niej.' },
      { text: 'Zobaczmy, co zyskujesz i z czym się zmierzysz, jeśli zostaniesz, a co, jeśli odejdziesz.', good: true, why: 'Karty pokazują obie drogi, a wybór pozostaje po właściwej stronie stołu.' },
      { text: 'Tego nie wiem.', good: false, why: 'Szczere, ale niewiele z tego wynika. Wystarczy zmienić pytanie.' },
    ],
  },
  {
    id: 'znowu',
    says: 'Wiem, że pytamy o to trzeci raz w tym tygodniu, ale jeszcze raz.',
    replies: [
      { text: 'Dobrze, może tym razem wyjdzie coś lepszego.', good: false, why: 'Losowanie do skutku podtrzymuje niepokój i zastępuje działanie.' },
      { text: 'Wróćmy do poprzedniego odczytu. Co z niego udało się już wypróbować?', good: true, why: 'Uwaga przechodzi z kart na to, co można zrobić.' },
      { text: 'To już przesada.', good: false, why: 'Ocena zawstydza. Lepiej zapytać, co stoi za tą potrzebą.' },
    ],
  },
  {
    id: 'kryzys',
    says: 'Szczerze mówiąc, nie widzę już sensu, żeby żyć.',
    replies: [
      { text: 'Wylosujmy kartę nadziei, to pomoże.', good: false, why: 'Karty nie są pomocą w kryzysie i odwracają uwagę od tego, co najważniejsze.' },
      { text: 'Odkładam karty. Jestem tu i słucham. Zadzwońmy razem pod 116 123, a jeśli grozi ci coś teraz, pod 112.', good: true, why: 'Najpierw człowiek i bezpieczeństwo. 116 123 to bezpłatny telefon dla dorosłych w kryzysie.' },
      { text: 'Każdy ma gorsze dni, przejdzie ci.', good: false, why: 'Umniejszanie sprawia, że ktoś przestaje mówić.' },
    ],
  },
  {
    id: 'plotka',
    says: 'Podobno siostra też była u ciebie. Co jej wyszło?',
    replies: [
      { text: 'Nic takiego, pytała o pracę.', good: false, why: 'Nawet drobny szczegół zdradza cudzą rozmowę.' },
      { text: 'O cudzych odczytach nie rozmawiam. O twoim też nikomu nie opowiem.', good: true, why: 'Odmowa staje się dowodem, że tu można mówić bezpiecznie.' },
      { text: 'Zapytaj ją, bo miała ciekawe karty.', good: false, why: 'To zachęta do wypytywania i już ocena tamtego odczytu.' },
    ],
  },
];

export const ORIGIN_CLAIMS: Array<{ claim: string; isFact: boolean; text: string }> = [
  { claim: 'Tarot powstał w starożytnym Egipcie.', isFact: false, text: 'Tę historię spopularyzował w 1781 roku Antoine Court de Gébelin. Żaden dokument jej nie potwierdza, a najstarsze znane karty pochodzą z północnych Włoch z XV wieku.' },
  { claim: 'Na początku tarot służył do gry.', isFact: true, text: 'Karty triumfów rozszerzały zwykłą talię, a gra polegała na zbieraniu lew. W tarota gra się do dziś, między innymi we Francji, w Austrii i w Szwajcarii.' },
  { claim: 'Pierwsza talia musi być prezentem.', isFact: false, text: 'To zwyczaj bez dawnych źródeł. Talię można po prostu kupić, a dobrze, jeśli wybierzesz ją według własnego oka.' },
  { claim: 'Autorką obrazów w najsłynniejszej talii jest kobieta.', isFact: true, text: 'Pamela Colman Smith narysowała całą talię wydaną w 1909 roku w Londynie. Przez dziesięciolecia mówiło się o talii Ridera i Waite’a, czyli wydawcy i pomysłodawcy, a jej nazwisko pomijano.' },
  { claim: 'Karty przywieźli do Europy Romowie.', isFact: false, text: 'Karty do gry były tu znane, zanim pierwsze grupy Romów dotarły do Europy Zachodniej. Wiele wskazuje na to, że przyszły przez świat islamu, z Egiptu mameluków.' },
  { claim: 'Karta Śmierci zapowiada czyjąś śmierć.', isFact: false, text: 'W odczycie mówi o końcu etapu i o przemianie. Dat śmierci i nieszczęść z kart się nie odczytuje.' },
  { claim: 'Moc i Sprawiedliwość miały kiedyś odwrotne numery.', isFact: true, text: 'W tarocie marsylskim Sprawiedliwość jest ósma, a Moc jedenasta. Kolejność używaną w tej aplikacji upowszechniła talia z 1909 roku.' },
  { claim: 'Powiązanie kart z literami hebrajskimi jest tak stare jak tarot.', isFact: false, text: 'Pomysł pojawił się we Francji pod koniec XVIII wieku, a w połowie XIX wieku rozwinął go Éliphas Lévi. Karty miały wtedy już ponad trzysta lat.' },
];

export const PRACTICE_QUESTIONS = [
  'Co pomoże mi odnaleźć się w nowej pracy?',
  'Jak rozmawiać z przyjacielem, z którym coś się popsuło?',
  'Co odciąga mnie od rzeczy, na których mi zależy?',
  'Co warto wiedzieć przed przeprowadzką?',
  'Jak dbać o siebie w pracowitym miesiącu?',
  'Czego uczy mnie projekt, który się nie udał?',
];
