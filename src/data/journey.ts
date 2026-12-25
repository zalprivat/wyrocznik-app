/**
 * Droga Głupca przez Wielkie Arkana.
 * Autorska synteza koncepcji trzech kręgów z książki Alli Alicji Chrzanowskiej
 * „Misterium Tarota. Arkana Wielkie”. Kolejność i część nazw różnią się od talii Rider–Waite–Smith:
 * w książce Sprawiedliwość ma numer 8, a Moc 11 (układ marsylski).
 */

export type JourneyCircleId = 'pierwszy' | 'drugi' | 'trzeci';

export interface JourneyStation {
  slug: string;
  circle: JourneyCircleId;
  /** Nazwa i numer używane w książce, jeśli odbiegają od nazwy w aplikacji. */
  bookName?: string;
  theme: string;
  story: string;
  lesson: string;
  trap: string;
  question: string;
  message: string;
  otherNames: string;
  astrology: string;
  kabbalah: string;
  figure: string;
  places: string;
  personUpright: string;
  personReversed: string;
}

export const JOURNEY_CIRCLES: Array<{ id: JourneyCircleId; title: string; intro: string }> = [
  {
    id: 'pierwszy',
    title: 'Krąg pierwszy: poznawanie świata',
    intro:
      'Od Głupca do Koła Fortuny człowiek uczy się świata zewnętrznego. Zdobywa umiejętności, spotyka władzę i miłość, wygrywa, przegrywa, aż wreszcie pyta o przyczyny.',
  },
  {
    id: 'drugi',
    title: 'Krąg drugi: praca wewnętrzna',
    intro:
      'Od Mocy do Sądu Ostatecznego wszystko dzieje się głębiej. Te same siły, które wcześniej przychodziły z zewnątrz, wędrowiec odnajduje w sobie: pokusę, upadek, uczucia i sens.',
  },
  {
    id: 'trzeci',
    title: 'Krąg trzeci: powrót do całości',
    intro:
      'Świat kończy opowieść i otwiera ją na nowo. To etap, w którym wiedza i praca nad sobą zamieniają się w życzliwość wobec wszystkiego, co żyje.',
  },
];

export const JOURNEY: JourneyStation[] = [
  {
    slug: '0-glupiec', circle: 'pierwszy', theme: 'Przebudzenie przez lęk',
    story:
      'Na początku jest człowiek bezbronny. Żywioły odbierają mu jaskinię, jedyne znane schronienie, i nie dostaje niczego w zamian. Mógłby zostać na ziemi i czekać na koniec, ale coś w nim każe wstać. Nie wie jeszcze, że to intuicja. Rusza bez mapy i zbiera do sakwy wszystko, czego doświadcza, także to, czego nie rozumie. Upór, z jakim pyta świat o zasady, zmieni go wkrótce w Maga.',
    lesson: 'Utrata starego schronienia bywa jedynym sposobem, by zacząć się uczyć.',
    trap: 'Wieczne zaczynanie. Kto nie wyciąga wniosków z przygód, zbiera tylko ciężar.',
    question: 'Co straciłem i co ta strata każe mi wreszcie zobaczyć?',
    message:
      'Możesz dziś zacząć w dowolnym kierunku. Nieznane rzadko okazuje się tak groźne jak to, czym dręczysz się od dawna, więc idź lekko i nie traktuj siebie zbyt poważnie.',
    otherNames: 'Błazen, Bezmyślny, Duch Eteru', astrology: 'Merkury i Bliźnięta', kabbalah: 'życie materialne',
    figure: 'Joanna d’Arc', places: 'spontaniczne spotkania w plenerze, podróż autostopem, miejsca odwiedzane po raz pierwszy',
    personUpright: 'ktoś młody duchem, niezależny, uczący się na własnych błędach',
    personReversed: 'ktoś, kto gra na cudzej naiwności',
  },
  {
    slug: '1-mag', circle: 'pierwszy', theme: 'Umiejętność i jej cena',
    story:
      'Dawny uciekinier umie już użyć ognia, wody, ziemi i powietrza. Widzi związki, których inni nie widzą, i odkrywa, że porządek na ziemi przypomina porządek w górze. Ludzie przychodzą po pomoc i zaczynają się go bać. Wiedza daje mu władzę, a władza odbiera zwykłe towarzystwo. Musi też zdecydować, czy będzie służyć, czy wykorzystywać.',
    lesson: 'Zdolność staje się dojrzała dopiero wtedy, gdy bierze się odpowiedzialność za jej skutki.',
    trap: 'Pycha i tajemniczość, które odgradzają od ludzi.',
    question: 'Komu służy to, co potrafię najlepiej?',
    message:
      'Masz dość sił i środków, by samodzielnie rozwiązać tę sprawę. Nikt nie podejmie decyzji za ciebie, a brakuje przede wszystkim chęci, by zacząć.',
    otherNames: 'Magik, Kuglarz, Sztukmistrz', astrology: 'Pluton, Mars i Skorpion', kabbalah: 'panowanie nad sobą',
    figure: 'Albert Einstein', places: 'instytut, biblioteka, pracownia, gabinet, giełda',
    personUpright: 'badacz, odkrywca, rzetelny doradca', personReversed: 'szarlatan, który używa wiedzy dla własnej korzyści',
  },
  {
    slug: '2-kaplanka', circle: 'pierwszy', theme: 'Wiedza, która służy',
    story:
      'Kapłanka wie tyle samo co Mag, lecz inną drogą: słucha ziół, snów i ludzi. Nie potrzebuje podziwu, więc nikt się jej nie boi. Pośredniczy między tym, co widzialne, a tym, co ukryte, i płaci za to własnym spokojem, bo jest dostępna dla wszystkich. Mag jest słońcem w południe, ona światłem, które pozwala przejść przez noc.',
    lesson: 'Intuicja i dobroć są formami wiedzy, a nie jej brakiem.',
    trap: 'Oddawanie siebie bez reszty i bierność wobec losu.',
    question: 'Co podpowiada mi ciche przeczucie, które od dawna zbywam?',
    message:
      'Zajrzyj w siebie i nie wstydź się wrażliwości. Wpływasz na innych bardziej, niż sądzisz, więc nie rozmieniaj tej siły na drobiazgi i nie chowaj się za chłodem.',
    otherNames: 'Papieżyca, Wrota Światłości, Kapłanka Srebrnej Gwiazdy', astrology: 'Rak i Księżyc', kabbalah: 'myśl, nauka, intuicja',
    figure: 'Matka Teresa z Kalkuty', places: 'las, dzika przyroda, miejsce nauki lub medytacji',
    personUpright: 'opiekunka, terapeutka, kobieta wtajemniczona w sprawy życia', personReversed: 'ktoś, kto udaje wiedzę lub działa skrycie',
  },
  {
    slug: '3-cesarzowa', circle: 'pierwszy', theme: 'Wspólnota i wzrost',
    story:
      'Pojawiają się osady, zasiewy i zwyczaje. Cesarzowa pilnuje, żeby nikt nie był głodny, i rządzi jak matka: ciepło, ale stanowczo. Pod jej opieką jest dość miejsca dla Maga i Kapłanki. Kończy się to przez miłość do syna, któremu ustępuje miejsca, choć widzi, że będzie rządził inaczej.',
    lesson: 'To, co ma rosnąć, potrzebuje troski, cierpliwości i granic jednocześnie.',
    trap: 'Troska, która przeradza się w kontrolę lub ślepotę na wady ukochanych osób.',
    question: 'Co pielęgnuję, a co tylko kontroluję z miłości?',
    message:
      'Zanim cokolwiek zmienisz, zapytaj, czego naprawdę pragniesz i co robiłeś dotąd wbrew sobie. Większość potrzebnych darów już masz, wystarczy z nich korzystać.',
    otherNames: 'Gospodyni, Władczyni, Córa Wszechmocy', astrology: 'Byk i Wenus', kabbalah: 'potrzeba uwielbienia',
    figure: 'królowa Wiktoria', places: 'pałace, festiwale, miejsca pełne ludzi',
    personUpright: 'matka, starsza siostra, życzliwa kobieta na stanowisku', personReversed: 'osoba, która rządzi emocjami innych',
  },
  {
    slug: '4-cesarz', circle: 'pierwszy', theme: 'Porządek i siła',
    story:
      'Cesarz zamienia zwyczaj w prawo, a wspólnotę w państwo. Buduje mury, zbiera wojsko, wyznacza zadania. Skuteczność rośnie, a wraz z nią odległość między pałacem a ulicą. Z tronu znikają gołębie, pojawiają się lwy. Władca słyszy ciszę poddanych i bierze ją za szacunek, choć jest to strach.',
    lesson: 'Struktura chroni życie tylko wtedy, gdy pamięta, komu miała służyć.',
    trap: 'Mylenie posłuszeństwa z szacunkiem i siły z racją.',
    question: 'Gdzie wymagam posłuchu, zamiast zdobyć zaufanie?',
    message:
      'Jeśli walka nie przynosi skutku, dostosuj działanie do rzeczywistości, ale nie tłum przy tym uczuć. Zawsze można zawrócić i wybrać inną drogę.',
    otherNames: 'Gospodarz, Syn Jutra', astrology: 'Baran i Mars', kabbalah: 'władza',
    figure: 'Bolesław Chrobry', places: 'zamek, forteca, ratusz, najstarsza część miasta',
    personUpright: 'ojciec, mąż, przełożony z autorytetem', personReversed: 'despota, który musi mieć ostatnie słowo',
  },
  {
    slug: '5-kaplan', circle: 'pierwszy', bookName: 'Arcykapłan', theme: 'Wiara i dogmat',
    story:
      'Arcykapłan nadaje wspólnocie wspólny język świętości. Porządkuje obrzędy, uczy i spisuje, co wolno, a czego nie. Z czasem jego instytucja usuwa z drogi Maga i Kapłankę, bo ich wiedza nie potrzebuje pośrednika. Można jednak zakazać ksiąg i spotkań, ale nie da się zamknąć duszy, która szuka sama.',
    lesson: 'Tradycja jest drabiną, a nie sufitem.',
    trap: 'Przekonanie o własnej nieomylności i cenzura cudzych poszukiwań.',
    question: 'Które z moich przekonań przyjąłem, nigdy ich nie sprawdzając?',
    message:
      'Zobacz, z kim na karcie się utożsamiasz. Jeśli z uczniem, poszukaj nauczyciela i nie wstydź się prosić o pomoc. Jeśli z mistrzem, sprawdź, czy nie przemawia próżność.',
    otherNames: 'Papież, Hierofant, Mag Wieczności', astrology: 'Koziorożec i Saturn', kabbalah: 'pragnienie spokoju',
    figure: 'papież Grzegorz IX', places: 'świątynia, klasztor, dworek, dom z tradycjami',
    personUpright: 'autorytet moralny, duchowny z powołania', personReversed: 'fałszywy przewodnik duchowy',
  },
  {
    slug: '6-kochankowie', circle: 'pierwszy', theme: 'Własny wybór',
    story:
      'Dwoje ludzi chce żyć po swojemu. Zakładają Dom, w którym rządzi umowa, a nie rozkaz, i pierwszy raz ktoś w tej opowieści wybiera drogę zamiast ją dostać. Otoczenie szybko przypomina sobie o nich: jedni doradzają, inni żądają. Kochankowie uczą się, że wolność we dwoje wymaga codziennej obrony.',
    lesson: 'Miłość jest decyzją, a nie tylko uczuciem, które się przydarzyło.',
    trap: 'Pozwalanie, by o związku decydowali inni, albo wybór podjęty z buntu.',
    question: 'Czy wybieram tę osobę lub drogę, czy tylko uciekam przed inną?',
    message:
      'Przestań odkładać zaangażowanie. Pozwól uczuciom dojść do głosu, nazwij je przed bliską osobą i nie drwij z niczyich emocji, a zwłaszcza z własnych.',
    otherNames: 'Zakochani, Dzieci Głosu', astrology: 'Waga i Wenus', kabbalah: 'dusza poszukująca',
    figure: 'Marilyn Monroe', places: 'dom, mieszkanie, zaciszna kawiarnia',
    personUpright: 'partner, który szanuje niezależność', personReversed: 'ktoś, kto ogranicza lub zwodzi',
  },
  {
    slug: '7-rydwan', circle: 'pierwszy', theme: 'Ambicja w drodze',
    story:
      'Ambicja wyprowadza wędrowca z Domu. Dostaje zbroję, cel i sztandar, a wraz z nimi własny kodeks, w którym skutek usprawiedliwia sposób. Zwycięża i widzi, że oklaski szybko cichną. Zaprzęg ciągnie w dwie strony: do przodu i z powrotem, do tych, których zostawił.',
    lesson: 'Sukces wymaga nie tylko siły, ale i zgody między sercem a celem.',
    trap: 'Wygrana za cenę wartości, dla których warto było ruszyć.',
    question: 'Po co mi to zwycięstwo i kto stoi przy mnie, gdy jadę?',
    message:
      'Energii ci nie brakuje, więc ruszaj ku nowemu. Pamiętaj o zakrętach: rozsądek niech trzyma lejce, ale uczucia muszą mieć miejsce w wozie, inaczej straci równowagę.',
    otherNames: 'Powóz, Władca Tryumfu Świata', astrology: 'Wodnik i Uran', kabbalah: 'dążenie do zwycięstwa',
    figure: 'Ryszard Lwie Serce', places: 'dworzec, lotnisko, koszary, wszelkie środki transportu',
    personUpright: 'przywódca, szef, człowiek sukcesu', personReversed: 'karierowicz korzystający z układów',
  },
  {
    slug: '11-sprawiedliwosc', circle: 'pierwszy', bookName: 'Sprawiedliwość, Arkan 8', theme: 'Rachunek z sobą',
    story:
      'Zwycięzca musi rozliczyć drogę. Spotyka dwie postacie podobne z nazwy: Prawo, które ustalili rządzący, i Sprawiedliwość, która siedzi z zawiązanymi oczami i nie zna wyjątków. Pierwsze można obejść, przed drugą stoi się samemu. Wędrowiec po raz pierwszy ocenia nie wynik, lecz własne postępowanie.',
    lesson: 'Uczciwość wobec siebie jest warunkiem każdej innej uczciwości.',
    trap: 'Zasłanianie się przepisem albo surowość pozbawiona zrozumienia.',
    question: 'Jaki wyrok wydałbym we własnej sprawie, nie wiedząc, że jest moja?',
    message:
      'Prawda mogła zabrać ci złudzenia, lecz to nie powód do rezygnacji. Zanim wprowadzisz zmiany, spłać stare długi, żeby nie szły za tobą.',
    otherNames: 'Prawodawstwo, Władczyni Równowagi', astrology: 'Waga i Koziorożec, Wenus i Saturn', kabbalah: 'sprawiedliwość',
    figure: 'Alfred Dreyfus', places: 'sąd, urząd, kancelaria notarialna',
    personUpright: 'prawnik, człowiek opierający się na faktach', personReversed: 'ktoś, kto nagina zasady do swoich potrzeb',
  },
  {
    slug: '9-pustelnik', circle: 'pierwszy', bookName: 'Eremita', theme: 'Samotność z wyboru',
    story:
      'Po rozliczeniu przychodzi potrzeba ciszy. Wędrowiec odkłada zbroję, bierze kij, prostą szatę i latarnię, i schodzi do siebie spiralną ścieżką. Zauważa, że niektóre rzeczy da się zmienić, a innych nie, i że najwięcej spokoju daje ich rozróżnienie. Światło jest małe, ale po raz pierwszy należy do niego.',
    lesson: 'Dystans pozwala zobaczyć, co naprawdę jest moje.',
    trap: 'Odosobnienie, które z odpoczynku zamienia się w ucieczkę.',
    question: 'Co mogę zmienić, a co tylko nadal próbuję zmieniać?',
    message:
      'Odłóż na chwilę codzienne sprawy i pobądź ze sobą. Taki czas nie jest stracony: polubienie siebie to warunek, by naprawdę polubić innych.',
    otherNames: 'Pustelnik, Poszukiwacz, Prorok Wieczności', astrology: 'Panna i Merkury', kabbalah: 'mądrość',
    figure: 'Budda', places: 'pustelnia, pracownia, miejsce odosobnienia',
    personUpright: 'mędrzec, samotnik, surowy, lecz sprawiedliwy przełożony', personReversed: 'odludek, który stracił kontakt z ludźmi',
  },
  {
    slug: '10-kolo-fortuny', circle: 'pierwszy', theme: 'Przyczyna i skutek',
    story:
      'Pustelnik dostrzega wzór. Czyny wracają, choć często w innej postaci, a wielkie religie mówią o tym różnymi słowami. Wybór jest wolny, lecz jego skutków nie można już wybrać. To odkrycie zamyka pierwszy krąg: świat przestaje być zbiorem przypadków i staje się miejscem, za które współodpowiada.',
    lesson: 'Wolna wola działa przed decyzją, odpowiedzialność po niej.',
    trap: 'Zasłanianie się losem albo próba zatrzymania koła siłą.',
    question: 'Jakie zdarzenie powtarza się w moim życiu i co je uruchamia?',
    message:
      'Gdy wszystko wiruje, nie wykonuj gwałtownych ruchów. Zbliż się do środka, czyli do siebie, i pozwól nurtowi nieść cię tam, gdzie opór tylko pogłębia kłopot.',
    otherNames: 'Koło Losu, Koło Szczęścia, Władca Sił Życia', astrology: 'Strzelec i Skorpion, Jowisz i Pluton', kabbalah: 'wiara',
    figure: 'Helen Keller', places: 'kasyno, miejsce ciągłego ruchu, szpital',
    personUpright: 'fachowiec, człowiek spotkany w samą porę', personReversed: 'ktoś, kto biernie zdaje się na los',
  },
  {
    slug: '8-moc', circle: 'drugi', bookName: 'Moc, Arkan 11', theme: 'Siła wewnętrzna',
    story:
      'Drugi krąg zaczyna się od pytania, skąd naprawdę bierze się siła. Dawniej była nią broń i pozycja, teraz jest nią spokój, z jakim podchodzi się do własnego lwa. Wędrowiec odkrywa, że pod jego historią płynie pamięć wspólna wszystkim ludziom. Musi uważać, by odzyskanej energii nie wydać znów na podboje.',
    lesson: 'Panowanie nad sobą polega na przyjaźni z instynktem.',
    trap: 'Użycie wewnętrznej siły do dominowania nad innymi.',
    question: 'Którą część siebie próbuję pokonać, zamiast ją poznać?',
    message:
      'Sam rozum nie wystarczy. Zadbaj o ciało i słuchaj, o co prosi, bo dopiero ciało, umysł i dusza razem dają dostęp do nieużywanych zdolności.',
    otherNames: 'Siła, Potęga, Córa Płomiennego Miecza', astrology: 'Lew i Słońce', kabbalah: 'siła',
    figure: 'Ludwik XIV', places: 'parlament, siedziba władz',
    personUpright: 'sportowiec, ktoś dochodzący do celu własnym wysiłkiem', personReversed: 'osoba używająca przemocy lub żądna władzy',
  },
  {
    slug: '12-wisielec', circle: 'drugi', theme: 'Odwrócona perspektywa',
    story:
      'Aby pójść dalej, trzeba się zatrzymać. Wędrowiec wisi głową w dół i widzi, że to, co uważał za szczyt, bywa dnem, a strata okazuje się miejscem na coś nowego. Modlitwa i cisza są tu metodą, nie ozdobą. Kokon jest jednak potrzebny tylko przez pewien czas, bo motyl, który w nim zostaje, nigdy nie poleci.',
    lesson: 'Czasem trzeba przestać działać, by zmienić sposób widzenia.',
    trap: 'Pozostanie w zawieszeniu, bo jest bezpieczne.',
    question: 'Co zobaczyłbym, gdybym przyjął, że jest dokładnie odwrotnie?',
    message:
      'Jeśli świat stanął na głowie, spróbuj spojrzeć na niego z tej samej strony. Zachowaj spokój, nie zamykaj się w przeżyciach i bądź gotów ruszyć, gdy przyjdzie czas.',
    otherNames: 'Powieszony, Duch Wszechmocnych Wód', astrology: 'Ryby i Neptun', kabbalah: 'doświadczenie',
    figure: 'Stanisław Ignacy Witkiewicz', places: 'miejsca, w których trzeba przeczekać',
    personUpright: 'człowiek zadumy, oddany uczeń', personReversed: 'ktoś trzymający się sztywnego planu',
  },
  {
    slug: '13-smierc', circle: 'drugi', theme: 'Przemiana przekonań',
    story:
      'Nie umiera tu człowiek, tylko obraz, który miał o sobie. Odchodzą opinie, role i lęki, bez których jeszcze niedawno nie umiał żyć. Zostaje to, co trwalsze. Wędrowiec spostrzega, że życie jest nieustanną zmianą i że nawet bolesne zakończenia miały swoje miejsce w całości.',
    lesson: 'Trwa nie to, co się nie zmienia, lecz to, co potrafi się przemienić.',
    trap: 'Kurczowe trzymanie się formy, która już opustoszała.',
    question: 'Jaka wersja mnie skończyła się, choć jeszcze się za nią podaję?',
    message:
      'Kończy się etap i dojrzewa nowy sposób myślenia. Zmienią się wartości, zainteresowania, może i otoczenie, ale najgłębsza część ciebie pozostanie i to ona prowadzi tę zmianę.',
    otherNames: 'Kosa, Transformacja, Dziecię Wielkich Przemian', astrology: 'Skorpion i Pluton', kabbalah: 'miłość i zniszczenie',
    figure: 'Maksymilian Kolbe', places: 'nowe miejsce zamieszkania',
    personUpright: 'osoba po głębokiej przemianie, człowiek w podeszłym wieku', personReversed: 'ktoś, z kim łączy nas niezamknięta przeszłość',
  },
  {
    slug: '14-umiarkowanie', circle: 'drugi', bookName: 'Równowaga', theme: 'Spokój bez obojętności',
    story:
      'Po przemianie przychodzi wyważenie. Wędrowiec nie wpada już w skrajności, ale nie staje się też chłodny. Poznaje prawo obfitości: kiedy daje światu to, co umie najlepiej, świat znajduje sposób, by mu odpłacić. Wymiana zastępuje walkę o zasoby.',
    lesson: 'Równowaga to przepływ, a nie bezruch.',
    trap: 'Zawieszenie między przeszłością a przyszłością, wzięte za spokój.',
    question: 'Co ze swojej przeszłości zabieram dalej, a co zostawiam?',
    message:
      'Sprawdź, czy swoim zachowaniem nie burzysz spokoju bliskich lub własnego. Okaż im i sobie trochę czułości, a do dalszej drogi nie pakuj zbędnego balastu.',
    otherNames: 'Umiarkowanie, Wstrzemięźliwość, Córa Pojednania', astrology: 'Waga i Strzelec, Jowisz i Wenus', kabbalah: 'umiarkowanie',
    figure: 'Albert Schweitzer', places: 'zadbany dom, dobrze zarządzana firma',
    personUpright: 'osoba zrównoważona, pracująca nad sobą', personReversed: 'ktoś wytrącony z rytmu i miary',
  },
  {
    slug: '15-diabel', circle: 'drugi', theme: 'Pokusa na miarę',
    story:
      'Diabeł nie krzyczy, tylko dobrze zna rozmówcę. Skromnemu proponuje uznanie, zmęczonemu ulgę, a uduchowionemu przekonanie, że jest lepszy od innych. Pierwszy krok uchodzi bezkarnie i łatwo go uzasadnić, z następnym jest jeszcze prościej. Łańcuch nie jest zapięty, ale żeby to zauważyć, trzeba przestać się tłumaczyć.',
    lesson: 'Kto sam założył więzy, ten może je zdjąć.',
    trap: 'Usprawiedliwienia oraz duma z własnego rozwoju.',
    question: 'Jakiego zdania używam, żeby usprawiedliwić to, co mi szkodzi?',
    message:
      'Błąd nie zmusza cię do kolejnych. Przyjemność jest częścią życia, dopóki nie staje się najważniejsza, a siła do wyjścia z kręgu należy do ciebie. Jeśli to trudne, poproś o wsparcie.',
    otherNames: 'Szatan, Bafomet, Dziecię Czasu', astrology: 'Skorpion i Ryby, Pluton i Neptun', kabbalah: 'nauki tajemne',
    figure: 'markiz de Sade', places: 'miejsca o złej sławie, nocne lokale',
    personUpright: 'ktoś olśniewający, lecz pusty w środku', personReversed: 'przesadny moralista albo człowiek uwikłany w zależność',
  },
  {
    slug: '16-wieza', circle: 'drugi', bookName: 'Wieża Boga', theme: 'Spotkanie i upadek',
    story:
      'Wieża jest miejscem, gdzie człowiek staje bez pośrednika przed tym, co wyższe. Chciałoby się tam zostać, z dala od rachunków i sąsiadów, lecz życie dzieje się na dole. Piorun strąca więc wędrowca razem ze starym domem. Gdy opada kurz, okazuje się, że runęło to, co i tak stało na piasku, a grunt pod spodem jest mocny.',
    lesson: 'Rozpad fałszywych podstaw daje miejsce na prawdziwe.',
    trap: 'Pozostanie w zachwycie albo odbudowa dokładnie tego samego.',
    question: 'Na jakim założeniu stoi to, co się teraz chwieje?',
    message:
      'Spójrz na siebie odważnie, bez upiększeń. Nie odbudowuj ruiny. Przeżyj żal, a kiedy osłabnie, weź choćby stare narzędzia i zacznij stawiać coś nowego. Nie jesteś w tym sam.',
    otherNames: 'Wieża Boga, Przytułek', astrology: 'Ryby i Neptun', kabbalah: 'bojaźń Boża',
    figure: 'Fridtjof Nansen', places: 'szczyty, wieżowce, ruiny',
    personUpright: 'osoba w trakcie głębokiego rozwoju, zdolna do poświęceń', personReversed: 'ktoś po załamaniu, zamknięty na innych',
  },
  {
    slug: '17-gwiazda', circle: 'drugi', theme: 'Nauka uczuć',
    story:
      'Po wstrząsie zjawia się przewodniczka. Gwiazda uczy wędrowca, że nie ma emocji dobrych i złych, są tylko wysłuchane i zlekceważone. Prowadzi go do dziecka, którym był, i do pierwszych zranień. Kiedy przestaje się ich wstydzić, odzyskuje także radość, która była zamknięta w tym samym pokoju.',
    lesson: 'Każde uczucie jest informacją, a nie winą.',
    trap: 'Zagadywanie emocji i rozpraszanie talentu na drobiazgi.',
    question: 'Jakiego uczucia nie wolno mi było okazywać w dzieciństwie?',
    message:
      'Dobre poznanie siebie otwiera źródło natchnienia. Dziel się tym, co potrafisz, nawet jeśli nie każdy to doceni. Marnieje tylko to, co zatrzymasz wyłącznie dla siebie.',
    otherNames: 'Córa Niebios, Żyjąca Pośród Wód', astrology: 'Bliźnięta i Merkury', kabbalah: 'piękno',
    figure: 'Brigitte Bardot', places: 'ogród, galeria, teatr',
    personUpright: 'artysta, człowiek zakochany, ktoś znający swoje uczucia', personReversed: 'ktoś, kto rozmienia talent na drobne',
  },
  {
    slug: '18-ksiezyc', circle: 'drugi', theme: 'Zejście do podświadomości',
    story:
      'Wędrowiec wchodzi do archiwum, w którym zapisano wszystko, co kiedyś o sobie usłyszał. Cudze zdania z dzieciństwa działają tam jak zaklęcia i kierują dorosłymi wyborami. Niektóre są bolesne, inne tylko nieaktualne. Między nimi leży zapomniany dar, który czekał, aż ktoś po niego zejdzie.',
    lesson: 'Dawne zdania tracą moc, gdy się je usłyszy i nazwie.',
    trap: 'Lęk, który zatrzymuje na progu, albo błądzenie wśród domysłów.',
    question: 'Czyje słowa słyszę, kiedy mówię sobie, że nie dam rady?',
    message:
      'Obrazy i sny, które się pojawiają, niosą odpowiedzi na najprostsze pytania: kim jestem i dokąd idę. Dotarłeś zbyt daleko, by zawracać. Uważnie, krok za krokiem, idź głębiej.',
    otherNames: 'Luna, Dziecię Synów Wszechmocy', astrology: 'Rak i Księżyc', kabbalah: 'odbicie',
    figure: 'księżna Diana', places: 'brzeg wody, pracownia artysty, pokój dziecinny',
    personUpright: 'osoba oddana rodzinie i pracy dla innych', personReversed: 'ktoś przewrażliwiony, nierozumiejący swoich uczuć',
  },
  {
    slug: '19-slonce', circle: 'drugi', theme: 'Używanie daru',
    story:
      'Dar wyniesiony z nocy trzeba pokazać światu. Człowiek urzeczywistniony nie poucza i nie nawraca, tylko robi swoje i przez to dodaje innym odwagi. Wie, że słowo może uzdrowić i zranić, więc używa go starannie. Radość nie jest już nagrodą za wyniki, lecz sposobem poruszania się po świecie.',
    lesson: 'Najlepiej uczy się innych własnym życiem.',
    trap: 'Przekonanie, że wszyscy powinni iść naszą drogą.',
    question: 'Jaki dar mam od dawna, a używam go tylko od święta?',
    message:
      'Znasz swoje zalety i słabości i wiesz, na czym polega twoje zadanie. Nie uchylaj się od niego, bo realizując je, stajesz się sobą. Możesz też pomóc tym, którzy są wcześniej na tej drodze.',
    otherNames: 'Władający Światowym Ogniem', astrology: 'Lew i Słońce', kabbalah: 'topór',
    figure: 'Abraham Lincoln', places: 'żyzna ziemia, uczelnia',
    personUpright: 'naturalny przywódca, człowiek pełen życia', personReversed: 'ktoś żyjący w niezgodzie z własnymi możliwościami',
  },
  {
    slug: '20-sad-ostateczny', circle: 'drugi', bookName: 'Sąd Boży', theme: 'Akceptacja i powołanie',
    story:
      'Dawny Głupiec słyszy wezwanie i wstaje, tak jak na początku, lecz już bez lęku. Ogląda całe życie i ocenia je z miłością, nie z surowością. Przyjmuje siebie oraz innych takimi, jacy są, i rozumie, że jego historia należy do większej całości. Drugi krąg się zamyka.',
    lesson: 'Rachunek sumienia ma sens dopiero wtedy, gdy towarzyszy mu życzliwość.',
    trap: 'Poczucie misji, które pozwala narzucać innym prawdę.',
    question: 'Do czego jestem wzywany, nawet jeśli nikt tego nie zauważy?',
    message:
      'To, co wydawało się wielkim problemem, maleje, gdy patrzysz szerzej. Słuchaj wewnętrznego głosu, wypełniaj swoje zadanie z godnością i pamiętaj o jego wadze.',
    otherNames: 'Sąd Boży, Duch Prapoczątkowego Ognia', astrology: 'Strzelec i Koziorożec, Jowisz i Saturn', kabbalah: 'nieśmiertelność',
    figure: 'Dalajlama', places: 'pustynia, klasztor, miejsca z dzieciństwa',
    personUpright: 'idealista, który wciela przekonania w czyn', personReversed: 'fanatyk narzucający poglądy',
  },
  {
    slug: '21-swiat', circle: 'trzeci', theme: 'Miłość bez wyjątków',
    story:
      'Na końcu nie ma nagrody ani tronu. Jest zdolność kochania, która nie pyta o kolor skóry, płeć ani pochodzenie. Autorka odwołuje się tu do Hymnu o miłości z Pierwszego Listu do Koryntian: bez miłości wiedza, siła i ofiara nic nie znaczą. Potem krąg otwiera się ponownie, a w oddali znów ktoś przestraszony wychodzi z jaskini.',
    lesson: 'Całość to zgoda na świat, a nie ucieczka od niego.',
    trap: 'Uznanie się za skończonego i użycie wpływu w złej sprawie.',
    question: 'Komu lub czemu wciąż odmawiam miejsca w swoim świecie?',
    message:
      'Znalazłeś swoje miejsce i robisz to, co powinieneś. Przyjmij świat bez złudzeń i podziałów, a radość z bycia w drodze podaj dalej.',
    otherNames: 'Korona Magów, Wielki Pośród Nocy Czasu', astrology: 'Wodnik i Uran', kabbalah: 'prawda',
    figure: 'Jezus z Nazaretu', places: 'zagranica, przestrzeń kosmiczna',
    personUpright: 'człowiek spełniony, który przekroczył własne ograniczenia', personReversed: 'silna osobowość, która prowadzi innych na manowce',
  },
];

const BY_SLUG = new Map(JOURNEY.map((station) => [station.slug, station]));

export function getJourneyStation(slug: string): JourneyStation | undefined {
  return BY_SLUG.get(slug);
}
