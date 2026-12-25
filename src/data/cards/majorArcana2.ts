import type { TarotCard } from '../../types/tarot';

export const MAJOR_ARCANA_2: TarotCard[] = [
  {
    id: 'major-11',
    deckOrder: 11,
    slug: '11-sprawiedliwosc',
    name: 'Sprawiedliwość',
    englishName: 'Justice',
    alternateNames: ['VIII Sprawiedliwość', 'XI Sprawiedliwość'],
    searchAliases: [
      '11',
      '8',
      'XI',
      'VIII',
      'waga',
      'karma',
      'prawo',
      'sąd',
      'prawda',
      'równowaga',
      'uczciwość',
      'umowa',
      'miecz',
      'Temida',
      'Maat',
      'Justice',
    ],
    arcana: 'major',
    suit: 'major',
    suitLabel: 'Wielkie Arkana',
    cardGroup: 'major',
    number: 11,
    numerologyBase: 2,
    romanNumeral: 'XI',
    marseilleNote:
      'W talii Rider-Waite-Smith (1909) oraz w opracowaniu Skye Alexander („Wielka Księga Tarota”) Sprawiedliwość nosi numer XI, natomiast Moc zajmuje pozycję VIII. W klasycznym Tarocie Marsylskim, na którym opiera się m.in. tradycyjna numeracja serwisu otylia.pl, kolejność ta jest odwrotna: Sprawiedliwość figuruje jako VIII Wielkie Arkanum, a Moc jako XI. Zmianę wprowadził Arthur Edward Waite, by przyporządkować Moc astrologicznemu znakowi Lwa, a Sprawiedliwość znakowi Wagi w porządku zodiakalnym.',
    image: '/cards/major-11.jpg',
    motto: 'Każda decyzja jest nasieniem przyszłego plonu, a czysta prawda stoi wyżej niż wygoda chwili.',
    keywords: {
      upright: [
        'sprawiedliwość',
        'równowaga',
        'karma',
        'prawda',
        'odpowiedzialność',
        'obiektywizm',
        'uczciwy osąd',
      ],
      reversed: [
        'niesprawiedliwość',
        'stronniczość',
        'unikanie winy',
        'nierównowaga',
        'manipulacja',
        'opóźniony wyrok',
        'surowość bez empatii',
      ],
      coreEssence:
        'Karta stanowi oś przyczyny i skutku: między jasnym, trzeźwym rozpoznaniem faktów a pokusą naginania rzeczywistości do własnych lęków i uprzedzeń.',
    },
    visualSymbolism: {
      sceneOverview:
        'Na oryginalnej ilustracji Pameli Colman Smith z 1909 roku dostojna, bezstronna postać siedzi na prostym kamiennym tronie pomiędzy dwiema smukłymi szarymi kolumnami, rozdzielającymi przestrzeń przednią od świetlistego złotego tła. Za jej plecami rozpięta jest ciężka fioletowa zasłona, zakrywająca tajemnicę wyższego porządku. Ubrana w purpurowo-czerwoną szatę i zielony płaszcz spięty kwadratową klamrą, postać patrzy wprost na odbiorcę spokojnym, przenikliwym wzrokiem. W prawej dłoni wznosi pionowo obosieczny miecz, a w lewej trzyma nieruchome, doskonale wyważone złote szale wagi. Spod dolnej krawędzi szaty nieznacznie wysuwa się biały but, symbolizujący czystość intencji i gotowość do wkroczenia w działanie po wydaniu wyroku.',
      elements: [
        {
          name: 'Złote szale wagi w lewej dłoni',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Uosabiają bezstronne ważenie argumentów, intencji i faktów bez domieszki emocjonalnych uprzedzeń. W lewej dłoni łączą się z intuicyjnym, receptywnym wglądem w głębsze pobudki człowieka.',
        },
        {
          name: 'Obosieczny stalowy miecz skierowany w górę',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Symbol żywiołu Powietrza i nieprzekupnej jasności umysłu. Dwa ostrza przypominają, że każda decyzja tnie w obie strony i pociąga za sobą konsekwencje dla wszystkich zaangażowanych stron.',
        },
        {
          name: 'Fioletowa zasłona między szarymi kolumnami',
          category: 'Tło i architektura',
          meaning:
            'Kolumny nawiązują do dwoistości znanej z karty Arcykapłanki, jednak tutaj tworzą równe ramy prawa i porządku. Fioletowa kurtyna oddziela surową logikę świata jawnego od tajemnicy miłosierdzia i duchowej karmy.',
        },
        {
          name: 'Korona i zapięcie płaszcza z kwadratem w kole',
          category: 'Postacie i gesty',
          meaning:
            'Kwadrat osadzony w koronie podkreśla precyzyjne, uporządkowane myślenie oraz zakorzenienie prawa w czterech żywiołach. Klamra spajająca zielony płaszcz wskazuje, że współczucie musi być powściągane przez rozsądek.',
        },
        {
          name: 'Biały trzewik wysunięty spod szaty',
          category: 'Postacie i gesty',
          meaning:
            'Drobny, lecz znaczący detal: stopa sprawiedliwości pozostaje w ruchu i czystości. Przypomina, że prawdziwe rozstrzygnięcie nie jest martwą teorią z kodeksu, lecz przekłada się na realny krok w życiu.',
        },
        {
          name: 'Czerwień szaty na tle złotej poświaty',
          category: 'Kolory i światło',
          meaning:
            'Purpurowa czerwień łączy energię działania z autorytetem władzy wykonawczej, zielony płaszcz wnosi życzliwość i zdolność wzrostu, a żółte tło rozświetla scenę bezlitosnym, lecz uzdrawiającym światłem świadomości.',
        },
      ],
      colorPaletteMeaning:
        'Dominacja szkarłatnej czerwieni, głębokiej zieleni i nasyconego fioletu osadzonych na świetlistej żółci odzwierciedla w ujęciu Skye Alexander połączenie odwagi czynu (czerwień), harmonii serca (zieleń) i wyższej mądrości etycznej (fiolet). Szarość kamiennych kolumn wprowadza neutralność i chłód obiektywnego umysłu, który nie ulega nastrojom.',
    },
    generalMeaning: {
      upright: {
        summary:
          'W pozycji prostej Sprawiedliwość zapowiada moment rozliczenia, przywrócenia równowagi oraz uzyskania odpowiedzi dokładnie odpowiadającej wcześniejszym wyborom. Jest to karta uczciwości, umów, spraw urzędowych i sądowych, ale przede wszystkim etycznej dojrzałości. Jeśli twoje działania były rzetelne, przynosi satysfakcję, oczyszczenie z pomówień lub sprawiedliwy werdykt; jeśli coś zostało zaniedbane, wymaga wzięcia pełnej odpowiedzialności.',
        lifeSituation:
          'Na planie codziennym karta często pojawia się przy podpisywaniu kontraktów, rozwodach, podziale majątku, egzaminach, decyzjach administracyjnych czy negocjacjach. Może również sygnalizować konieczność przecięcia niejasnej sytuacji stanowczą, uczciwą rozmową. Wszelkie półprawdy przestają działać, ponieważ energia Sprawiedliwości wydobywa fakty na światło dzienne.',
        attitudesAndEnergy:
          'Aura karty jest spokojna, trzeźwa i pozbawiona melodramatu. Zachęca do odłożenia na bok urażonej dumy i zadania sobie pytania: co jest tutaj obiektywnie słuszne? Jej siła płynie ze spójności między słowem, myślą a czynem oraz z gotowości do przyjęcia własnego udziału w tym, co się wydarzyło.',
        shadowOrWarning:
          'Cieniem nawet prostej Sprawiedliwości bywa nadmierny chłód, perfekcjonizm i moralizatorska sztywność. Zbytnie skupienie na literze prawa może zasłonić ludzką kruchość i potrzebę łaski, a chęć zachowania absolutnej bezstronności czasem zamienia się w bezduszne odcinanie emocji.',
      },
      reversed: {
        summary:
          'Odwrócona Sprawiedliwość wskazuje na zaburzenie równowagi, nieuczciwe traktowanie, przewlekłe spory lub głęboką niechęć do spojrzenia prawdzie w oczy. Sprawa może zostać rozstrzygnięta stronniczo, na podstawie błędnych danych albo celowej manipulacji. Równie często karta ujawnia wewnętrzne poczucie winy lub przeciwnie — przerzucanie odpowiedzialności na otoczenie.',
        blockagesAndDelays:
          'Procesy prawne, formalności, wypłaty i porozumienia mogą utknąć w biurokratycznym impasie, wracać z powodu błędów w dokumentach albo wymagać odwołania. Gdy decyzja zapada zbyt pochopnie lub w ukryciu, później pociąga za sobą konieczność kosztownej korekty.',
        internalVsExternal:
          'Na zewnątrz objawia się jako konflikt z nierzetelnym partnerem, krzywdząca opinia, brak przejrzystości w zasadach gry lub stronniczy autorytet. Wewnątrz bywa bolesnym dysonansem poznawczym: wiesz, że łamiesz własne wartości, albo karzesz się surowiej, niż wymaga sytuacja.',
        pathToBalance:
          'Droga do harmonii zaczyna się od brutalnie szczerego bilansu przed samym sobą. Zadbaj o dokumenty, fakty i świadków, ale nie mścij się tą samą bronią. Kiedy przyznasz się do błędu lub stanowczo wyznaczysz uczciwe granice bez nienawiści, odwrócona waga zaczyna powoli wracać do poziomu.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Dzisiaj stań po stronie faktów i przejrzystości. Zważ każdą decyzję spokojnie, dopnij zaległe formalności i powiedz prawdę — spokojnie, rzeczowo, bez oskarżeń. Pamiętaj, że uczciwość wobec samego siebie jest fundamentem spokoju.',
        reversedAdvice:
          'Nie podpisuj dziś nieprzeczytanych umów i nie wydawaj wyroku w afekcie. Sprawdź, gdzie przemilczasz istotny szczegół lub gdzie zbyt surowo oceniasz siebie albo innych. Najpierw przywróć wewnętrzną równowagę, a dopiero potem podejmuj kroki.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'W relacji partnerskiej karta mówi o równości praw i obowiązków, wzajemnym szacunku oraz szczerym rozliczeniu tego, co kto wnosi do związku. Często pojawia się w związku z decyzjami formalnymi — ślubem, intercyzą, wspólnym kredytem albo dojrzałym rozstaniem z zachowaniem klasy. Jeśli jedna ze stron daje znacznie więcej niż otrzymuje, nadchodzi pora na otwartą renegocjację zasad.',
        single:
          'Dla singli Sprawiedliwość zapowiada spotkanie osoby zrównoważonej, prawdomównej i wymagającej podobnej przejrzystości, albo moment, w którym sam domykasz karmiczny rozdział poprzedniego związku. Nie ma tu miejsca na gierki i iluzje: przyciągniesz relację odpowiadającą temu, na ile uczciwie traktujesz własne serce.',
        feelingsAndIntentions:
          'Uczucia drugiej osoby są trzeźwe, dojrzałe i oparte bardziej na szacunku niż ślepym zauroczeniu. Partner analizuje sytuację rozsądnie, waży za i przeciw oraz dąży do jasnego określenia statusu znajomości — chce postąpić uczciwie wobec Ciebie i wobec siebie.',
        reversed:
          'W odwróceniu pojawiają się podwójne standardy, wzajemne oskarżenia, ukrywane fakty albo przeciągająca się sprawa rozwodowa czy alimentacyjna. Związek może cierpieć z powodu bilansowania krzywd i braku wybaczenia, gdy obie strony wolą mieć rację niż bliskość.',
      },
      workAndCareer: {
        currentPath:
          'W życiu zawodowym Sprawiedliwość sygnalizuje rzetelną ocenę wyników, podpisanie przejrzystego kontraktu, awans zasłużony ciężką pracą lub rozwiązanie sporu pracowniczego. Ważne stają się procedury, etyka biznesowa, dokumentacja i terminowe wywiązywanie się ze zobowiązań. To sprzyjający czas na negocjacje warunków, pod warunkiem że opierasz się na twardych argumentach.',
        professionsAndRoles:
          'Karta szczególnie odpowiada zawodom prawniczym (sędzia, adwokat, radca prawny, notariusz, mediator), organom kontroli i audytu, księgowości, administracji publicznej, komisjom etyki, inspektoratom oraz doradztwu personalnemu i negocjacjom.',
        reversed:
          'Odwrócenie ostrzega przed mobbingiem, nepotyzmem, nieuczciwą konkurencją, manipulacją w umowach lub nierównym podziałem premii i obowiązków. Możliwe są spory w sądzie pracy, kary umowne lub konieczność zmierzenia się z konsekwencjami dawnych zaniedbań formalnych.',
      },
      finances: {
        upright:
          'W sferze materialnej zwiastuje zbilansowany budżet, zwrot długu, uregulowanie podatków lub sprawiedliwe rozliczenie spadku i majątku wspólnego. Pieniądze płyną proporcjonalnie do włożonego wysiłku i rzetelności. Karta zachęca do trzeźwego planowania wydatków i trzymania się umów na piśmie.',
        reversed:
          'Grozi strata wynikająca z niedopatrzeń prawnych, ukrytych opłat, nierównego podziału zysków albo zwlekania ze spłatą zobowiązań. Odwrócona Sprawiedliwość przypomina, by unikać szarej strefy, pożyczek „na słowo” i impulsywnego podpisywania zobowiązań bez konsultacji z ekspertem.',
      },
      spiritualDevelopment: {
        upright:
          'Na ścieżce duchowej Sprawiedliwość uczy prawa przyczyny i skutku rozumianego nie jako kara, lecz jako precyzyjna lekcja świadomości. Rozwijasz zdolność obiektywnego samoobserwowania bez samobiczowania i bez usprawiedliwiania cienia. To czas porządkowania intencji i integrowania osobistej etyki z codziennym życiem.',
        reversed:
          'Sygnalizuje pułapkę duchowego ego, które surowo osądza „mniej oświeconych”, albo karmiczny lęk przed popełnieniem najmniejszego błędu. Uzdrowienie przychodzi wraz z przyjęciem, że wszechświat dąży nie do zemsty, lecz do przywrócenia harmonii poprzez zrozumienie.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'W ujęciu symbolicznym karta wiąże się z równowagą homeostatyczną organizmu: gospodarką kwasowo-zasadową, pracą nerek (symbolicznie przypisanych Wadze), układem hormonalnym oraz symetrią postawy i kręgosłupa. Wskazuje na potrzebę umiarkowanego trybu życia, proporcji między pracą a odpoczynkiem i unikania skrajności. Jako karta symboliczna nie zastępuje konsultacji medycznej, lecz przypomina o wartości rzetelnych badań i spokojnej diagnozy.',
      },
      personAndPlaces: {
        personProfile:
          'Osoba o wysokim poczuciu przyzwoitości, elokwentna, analityczna, elegancka i opanowana. Nie znosi chaosu, hipokryzji ani nacisków emocjonalnych; ocenia ludzi po czynach. W cieniu bywa chłodna, pedantyczna, pamiętliwa i trudna do przekonania, jeśli raz straci do kogoś zaufanie.',
        placesAndSituations:
          'Sądy, kancelarie prawne, urzędy stanu cywilnego, biura notarialne, sale egzaminacyjne, działy kadr, miejsca mediacji oraz sytuacje wymagające oficjalnej decyzji, zawarcia ugody, podziału dóbr lub publicznego wyjaśnienia nieporozumienia.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Powietrze',
      elementDetail: {
        name: 'Powietrze',
        quality: 'Ciepłe i wilgotne (w tradycji klasycznej: jasność, osąd, relacyjność)',
        explanation:
          'Jako żywioł umysłu, prawa i obiektywnego słowa, Powietrze nadaje Sprawiedliwości zdolność zdystansowania się od burzliwych emocji i spojrzenia na sytuację z lotu ptaka. Miecz rozcina mgłę iluzji, umożliwiając precyzyjną komunikację i negocjacje.',
      },
      astrology: {
        correspondence: 'Waga',
        modalityOrSeason: 'Znak kardynalny, początek jesieni (równonoc jesienna)',
        explanation:
          'Równonoc jesienna to jedyny moment w roku, gdy dzień i noc stają się sobie równe — dlatego Waga, rządzona przez Wenus, ucieleśnia harmonię, prawo, partnerstwo i dążenie do estetycznej oraz etycznej symetrii. Wywyższony w Wadze Saturn dodaje surowości, odpowiedzialności i trwałości wyrokom.',
      },
      numerology: {
        numberLabel: '11 → 2 (oraz 8 w tradycji marsylskiej)',
        explanation:
          'W ujęciu Skye Alexander liczba mistrzowska 11 łączy intuicyjne olśnienie z wysoką odpowiedzialnością moralną i redukuje się do 2 (1 + 1 = 2) — liczby równowagi, dualizmu, mediacji i partnerstwa. W tradycji marsylskiej numer 8 podkreśla natomiast cykliczne prawo karmy, równowagę przeciwieństw i konsekwencje materialne.',
      },
      kabbalah: {
        pathOrSephira: 'Ścieżka 22 (łącząca Gewurę z Tiferet)',
        hebrewLetterOrWorld: 'Lamed (ל) — oścień wołu, nauczanie, równowaga',
        explanation:
          'Na Drzewie Życia ścieżka Lamed łączy surową dyscyplinę i osąd Gewury z harmonijnym sercem i pięknem Tiferet. To droga korygującego uczenia się: tak jak oścień kieruje ruchem wołu, tak konsekwencje czynów prowadzą duszę z powrotem ku środkowi.',
      },
      polarityAndTiming: {
        polarity: 'Równowaga Yin–Yang',
        divinatoryTiming:
          'Sezon Wagi (ok. 23 września – 22 października), terminy urzędowe, rozprawy i daty zapisane w umowach; szybkie lub opóźnione w zależności od procedury.',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Sędzia / Prawodawca',
          description:
            'Wewnętrzny trybunał etyczny, który odróżnia dojrzałe sumienie od neurotycznego poczucia winy i pozwala człowiekowi stanowić własne, uczciwe zasady.',
        },
        {
          name: 'Ego w konfrontacji z Cieniem',
          description:
            'Moment bezstronnego obejrzenia własnych pobudek, w którym przestajemy projektować winę na zewnątrz i integrujemy odpowiedzialność za własne wybory.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Maat',
          tradition: 'Mitologia egipska',
          connection:
            'Bogini prawdy, ładu kosmicznego i sprawiedliwości, która w zaświatach ważyła serce zmarłego przeciwko piórku prawdy — ten sam gest bezlitosnego, lecz harmonijnego bilansu.',
        },
        {
          figureOrMyth: 'Temida i Dike',
          tradition: 'Mitologia grecka',
          connection:
            'Uosobienie prawa boskiego i ludzkiego z atrybutami wagi oraz miecza. Choć wizerunek z opaską na oczach pojawił się później, idea bezstronnego wyroku pozostaje identyczna.',
        },
        {
          figureOrMyth: 'Atena jako założycielka Areopagu',
          tradition: 'Mitologia grecka',
          connection:
            'Zastąpienie ślepej zemsty rodowej publicznym sądem opartym na argumencie, świadectwie i roztropności — przejście od chaosu do prawa.',
        },
      ],
      culturalAndPsychologicalContext:
        'W kulturze europejskiej Sprawiedliwość należy do czterech cnót kardynalnych obok Męstwa, Umiarkowania i Roztropności. Psychologicznie odzwierciedla zdolność do odraczania impulsu, obiektywnego testowania rzeczywistości i budowania zaufania społecznego poprzez spójność reguł.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'Spisz na kartce jedną nierozwiązaną sytuację w dwóch kolumnach: „Fakty możliwe do udowodnienia” oraz „Moje lęki i interpretacje” — oddzielenie ich natychmiast przywraca jasność miecza.',
        'Uporządkuj zaległe dokumenty, rachunki lub drobne obietnice złożone sobie i innym, by odblokować swobodny przepływ energii karmy.',
        'Wykonaj krótki rytuał oddechowy w rytmie równym (4 sekundy wdechu, 4 zatrzymania, 4 wydechu, 4 zatrzymania), wyobrażając sobie, że obie szale Twojej wewnętrznej wagi osiadają na jednym poziomie.',
      ],
      readingInSpreadTip:
        'W rozkładzie zwróć szczególną uwagę na karty sąsiadujące ze Sprawiedliwością: po lewej często pokazują przyczynę, która uruchomiła rozliczenie, a po prawej — werdykt lub jego skutek. W pobliżu Denarów i Dwójki/Siódemki Buław wskazuje na umowy i negocjacje, przy Mieczach na procesy i ostrą prawdę, a przy Kielichach na dylemat między sercem a rozsądkiem.',
      reflectionQuestions: [
        'W której dziedzinie życia próbuję dziś uniknąć odpowiedzialności za wcześniejszy wybór?',
        'Czy traktuję samego siebie według równie sprawiedliwych kryteriów, jakich oczekuję od innych?',
        'Jaką jedną niejasną sprawę mogę uregulować spokojną, uczciwą rozmową lub pisemną umową?',
        'Czy za moim obecnym poczuciem krzywdy nie kryje się przywiązanie do nieaktualnej wersji wydarzeń?',
        'Gdzie potrzebuję dziś więcej jasnego rozgraniczenia, a gdzie odrobiny ludzkiego miłosierdzia?',
      ],
      affirmation:
        'Patrzę na prawdę spokojnie i bez lęku; moje uczciwe wybory tworzą trwałą harmonię w moim życiu.',
    },
  },

  {
    id: 'major-12',
    deckOrder: 12,
    slug: '12-wisielec',
    name: 'Wisielec',
    englishName: 'The Hanged Man',
    alternateNames: ['XII Wisielec', 'Powieszony'],
    searchAliases: [
      '12',
      'XII',
      'wisielec',
      'powieszony',
      'zawieszenie',
      'pauza',
      'poświęcenie',
      'perspektywa',
      'czekanie',
      'ofiara',
      'Odyn',
      'Neptun',
      'Hanged Man',
    ],
    arcana: 'major',
    suit: 'major',
    suitLabel: 'Wielkie Arkana',
    cardGroup: 'major',
    number: 12,
    numerologyBase: 3,
    romanNumeral: 'XII',
    image: '/cards/major-12.jpg',
    motto: 'Kiedy przestajesz walczyć z prądem i pozwalasz odwrócić się światu, zyskujesz wzrok widzący to, czego inni nie dostrzegają.',
    keywords: {
      upright: [
        'nowa perspektywa',
        'dobrowolna pauza',
        'poświęcenie',
        'poddanie się procesowi',
        'zawieszenie',
        'duchowe oświecenie',
        'cierpliwość',
      ],
      reversed: [
        'stagnacja',
        'opór przed zmianą',
        'męczeństwo bez sensu',
        'niezdecydowanie',
        'marnowanie czasu',
        'poświęcanie się na siłę',
        'brak efektów',
      ],
      coreEssence:
        'Oś karty rozciąga się między świadomym, twórczym zatrzymaniem otwierającym głęboki wgląd a bezsilnym utknięciem wynikającym z oporu i lęku przed utratą kontroli.',
    },
    visualSymbolism: {
      sceneOverview:
        'W wizji Pameli Colman Smith młody mężczyzna w niebieskiej tunice i czerwonych spodniach wisi głową w dół, przywiązany luźnym węzłem za prawą kostkę do żywego, wypuszczającego zielone liście drzewa w kształcie litery T (krzyża Tau). Jego lewa noga zgina się za prawą, tworząc wyraźną cyfrę cztery, a ręce splecione za plecami układają się wraz z ramionami w odwrócony trójkąt. Pomimo pozornie niewygodnej pozycji na jego twarzy maluje się niezwykły spokój, a wokół głowy rozbłyska promienna złota aureola. Całą scenę otacza chłodne, jasnoszare niebo pozbawione jakichkolwiek rozpraszaczy — liczy się wyłącznie wewnętrzna przemiana.',
      elements: [
        {
          name: 'Żywa szubienica w kształcie krzyża Tau',
          category: 'Przyroda i zwierzęta',
          meaning:
            'Belki są z surowego drewna, z którego wyrastają świeże zielone liście. Oznacza to, że doświadczenie zawieszenia nie jest martwą karą, lecz żywym procesem duchowego wzrostu i odnowy.',
        },
        {
          name: 'Złota aureola wokół głowy',
          category: 'Kolory i światło',
          meaning:
            'Najważniejszy klucz do zrozumienia karty w talii RWS: krew i światło świadomości spływają do umysłu. Wisielec nie cierpi, lecz przeżywa ciche oświecenie płynące ze zmiany punktu widzenia.',
        },
        {
          name: 'Nogi ułożone w cyfrę cztery',
          category: 'Postacie i gesty',
          meaning:
            'Składający się na czwórkę układ nóg symbolizuje materię, cztery żywioły i ziemską stabilność, którą bohater świadomie odwraca, by unieść się ponad przyziemne schematy.',
        },
        {
          name: 'Ręce schowane za plecami (odwrócony trójkąt)',
          category: 'Postacie i gesty',
          meaning:
            'Odzwierciedla chwilową rezygnację z forsownego działania oraz skierowanie energii z powrotem do wnętrza. Odwrócony trójkąt w symbolice ezoterycznej odpowiada też żywiołowi Wody.',
        },
        {
          name: 'Niebieska tunika i czerwone spodnie',
          category: 'Kolory i światło',
          meaning:
            'W ujęciu Skye Alexander czerwień nóg reprezentuje ziemskie pragnienia i impulsy, a błękit tułowia — wyższy spokój ducha i kontemplację. W pozycji odwróconej to właśnie duch schodzi głęboko w ciało.',
        },
        {
          name: 'Luźna pętla na prawej kostce',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Lina nie jest katowskim zaciskiem, lecz wyborem: Wisielec pozostaje na drzewie dobrowolnie, dopóki lekcja nie dojrzeje. Jego żółte trzewiki przypominają, że nawet odwrócone kroki są prowadzone przez intuicję.',
        },
      ],
      colorPaletteMeaning:
        'Zestawienie chłodnej szarości tła, czystego błękitu, soczystej czerwieni i świetlistego złota tworzy efekt zatrzymanej ciszy. Złoto aureoli i liściastej zieleni przełamuje surowość drewna i szarego nieba, podkreślając, że największy skarb karty rodzi się nie w pędzie, lecz w dobrowolnym bezruchu.',
    },
    generalMeaning: {
      upright: {
        summary:
          'Wisielec zwiastuje okres przymusowego albo świadomie wybranego spowolnienia, w którym stare sposoby działania przestają przynosić rezultaty. Im mocniej próbujesz przepchnąć sprawę siłą, tym większy napotkasz opór. Prawdziwa moc tej karty tkwi w paradoksie: gdy puszczasz kontrolę, rezygnujesz z części wygody lub dajesz sobie czas na przemyślenie, pojawia się zupełnie nieoczekiwane rozwiązanie.',
        lifeSituation:
          'Codzienność może przypominać poczekalnię: czekasz na ważny telefon, dojrzewanie partnera, decyzję instytucji albo na wyklarowanie własnych uczuć. Karta często mówi także o drobnym poświęceniu dziś (czasu, dumy, chwilowego zysku) w imię znacznie większej wartości w przyszłości. Nie jest to porażka, lecz inkubacja.',
        attitudesAndEnergy:
          'Energia Wisielca jest cicha, akceptująca i wolna od paniki. Prosi o pokorę, cierpliwość i zdolność spojrzenia na własny problem z oczu przeciwnika, dziecka albo obserwatora z zupełnie innej epoki. Czasem właśnie odwrócenie zwykłej logiki uwalnia najprostszy pomysł.',
        shadowOrWarning:
          'Nawet w pozycji prostej karta niesie ryzyko zbytniego przyzwyczajenia do roli obserwatora. Zawieszenie ma służyć dojrzewaniu świadomości, nie zaś ucieczce od decyzji na długie lata — w końcu każdy Wisielec musi zejść z drzewa i wdrożyć to, co zrozumiał.',
      },
      reversed: {
        summary:
          'Odwrócony Wisielec ujawnia bolesną szamotaninę z rzeczywistością, której nie można jeszcze zmienić, albo przedłużające się tkwienie w impasie, mimo że lekcja już się skończyła. Może wskazywać na pozorne poświęcenie podszyte manipulacją lub poczuciem winy („zobaczcie, jak dla was cierpię”) albo przeciwnie — na egocentryczne odmawianie jakiegokolwiek kompromisu.',
        blockagesAndDelays:
          'Projekty przeciągają się w nieskończoność, ponieważ brakuje odwagi do podjęcia konkretnego kroku albo kurczowo trzymasz się planu skazanego na niepowodzenie. Czas przecieka przez palce w poczuciu zmęczenia i rozczarowania.',
        internalVsExternal:
          'Zewnętrznie sytuacja objawia się jako nieskuteczne zabiegi, brak wdzięczności za wyrzeczenia lub utrata orientacji w priorytetach. Wewnętrznie rodzi frustrację, apatię, lęk przed stratą i uporczywe powtarzanie tego samego błędu w nadziei na inny rezultat.',
        pathToBalance:
          'Wyjściem z martwego punktu jest uczciwa diagnoza: czy jeszcze musisz czekać, czy po prostu boisz się odciąć linę? Odetnij bezsensowne poświęcenia, które niszczą Twoje zdrowie, a jeśli faktycznie nie masz wpływu na tempo zmian, przestań tracić energię na walkę i zajmij się tym, co pozostaje w Twoich rękach.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Zatrzymaj się i odłóż pochopne ruchy. Zamiast wymuszać odpowiedź, zadaj sobie pytanie, jak wygląda ta sytuacja z odwrotnej strony. Dzisiejsza cierpliwość zaoszczędzi Ci tygodni zbędnego wysiłku.',
        reversedAdvice:
          'Przestań odgrywać rolę ofiary i nie inwestuj więcej energii w coś, co nie daje żadnego ruchu zwrotnego. Wybierz jeden drobny, konkretny krok przywracający Ci sprawczość i zakończ czekanie, które dawno straciło sens.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'W związku Wisielec wskazuje na fazę zawieszenia, cichej refleksji lub potrzebę wzajemnego ustępstwa, by relacja mogła wejść na głębszy poziom. Jedna ze stron może teraz wymagać większego zrozumienia i przestrzeni bez presji. Karta bywa też znakiem, że warto porzucić stare oczekiwania wobec partnera i zobaczyć go takim, jaki naprawdę jest.',
        single:
          'Dla osób samotnych oznacza to przerwę od aktywnych poszukiwań — czas leczenia starych ran i przewartościowania tego, czym w ogóle jest dla Ciebie miłość. Czasem właśnie gdy przestajesz gonić za ideałem, w Twoim życiu pojawia się ktoś zupełnie spoza dotychczasowego „typu”.',
        feelingsAndIntentions:
          'Druga osoba nie podejmuje jeszcze jednoznacznych działań — jest w zawieszeniu, rozmyśla, może być uwikłana w inne zobowiązania albo obawia się zaryzykować. Jej uczucia mogą być głębokie i duchowe, ale chwilowo zablokowane przed wyrażeniem ich w czynach.',
        reversed:
          'W pozycji odwróconej pojawia się jednostronne poświęcanie się bez wzajemności, miłość oparta na litości lub poczuciu obowiązku oraz niechęć do jasnego zakończenia nieżywej relacji. Możliwe jest również manipulowanie partnerem poprzez podkreślanie własnych wyrzeczeń.',
      },
      workAndCareer: {
        currentPath:
          'W pracy Wisielec przynosi zastój, przesunięcie terminów, oczekiwanie na decyzję przełożonych lub konieczność zrobienia kroku w bok zamiast prostego awansu. To znakomity moment na naukę nowych umiejętności, urlop naukowy, zmianę branży lub zupełnie niekonwencjonalne podejście do projektu, który utknął.',
        professionsAndRoles:
          'Karta sprzyja zawodom wymagającym poświęcenia, empatii i głębokiej refleksji: badaczom, naukowcom, artystom awangardowym, pracownikom organizacji charytatywnych, psychoterapeutom, pielęgniarkom, opiekunom, mnichom, fotografom (dosłownie odwracającym obraz) oraz pracownikom działającym za kulisami.',
        reversed:
          'Oznacza nieproduktywne spotkania, wypalenie zawodowe wynikające z nadmiernego brania na siebie cudzych zadań, brak perspektyw rozwoju i uporczywe trwanie na stanowisku, które wysysa energię. Czas przestać liczyć, że ktoś sam zauważy Twoje wyrzeczenia.',
      },
      finances: {
        upright:
          'W finansach sugeruje zamrożenie środków, opóźnienia w przelewach lub świadome wstrzymanie dużych inwestycji do czasu uzyskania lepszych informacji. Karta uczy cierpliwego odkładania gratyfikacji — skromniejszy styl życia teraz pozwoli bezpiecznie przejść okres niepewności.',
        reversed:
          'Przestrzega przed bezowocnym pompowaniem pieniędzy w stratny interes, nieopłacalnymi pożyczkami udzielanymi z litości oraz finansowym impasem wywołanym brakiem realnego planu działania. Sprawdź, gdzie wycieka Twoja energia i gotówka bez żadnego zwrotu.',
      },
      spiritualDevelopment: {
        upright:
          'To jedna z najgłębszych kart duchowego przebudzenia w całym Tarocie. Symbolizuje kapitulację ego przed wyższą mądrością, medytację, sny profetyczne, pracę z ciszą i zdolność do współczującego oderwania. Przychodzi czas, w którym przestajesz zbierać informacje, a zaczynasz naprawdę doświadczać prawdy.',
        reversed:
          'Sygnalizuje duchowe lenistwo, ucieczkę w eskapizm, uzależnienia łagodzące ból zawieszenia albo fałszywą pokorę, za którą kryje się lęk przed życiem. Prawdziwa duchowość nie odcina człowieka od codziennej odpowiedzialności.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'Karta często zapowiada okres spowolnienia, rekonwalescencji, konieczność odpoczynku lub zmiany nawyków, gdy ciało wymusza przerwę. Symbolicznie wiąże się ze stopami, kostkami, układem limfatycznym i krążeniem oraz regeneracyjnym snem (odwrócone ułożenie odzwierciedla też praktyki takie jak pozycje odwrócone w jodze). Nie stanowi diagnozy medycznej, ale przypomina o wartości cierpliwego leczenia i słuchania sygnałów zmęczenia.',
      },
      personAndPlaces: {
        personProfile:
          'Indywidualista, marzyciel, mistyk lub filozof idący pod prąd modom i oczekiwaniom otoczenia. Potrafi znieść wiele dla idei, ma bogaty świat wewnętrzny i niecodzienne poczucie humoru. W cieniu bywa niezdecydowany, bierny, oderwany od ziemi lub skłonny do roli męczennika.',
        placesAndSituations:
          'Poczekalnie, klasztory, pracownie medytacyjne, szpitale w fazie rekonwalescencji, miejsca nad spokojną wodą, strychy i biblioteki, a także wszelkie sytuacje „pomiędzy” — oczekiwanie na wizę, werdykt, odpowiedź czy nowy etap życiowy.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Woda',
      elementDetail: {
        name: 'Woda',
        quality: 'Zimna i wilgotna (elastyczność, rozpuszczanie oporu, głębia podświadomości)',
        explanation:
          'Woda nie walczy ze skałą — opływa ją i powoli przemienia. Tak działa Wisielec: uczy płynięcia z nieuchronnym nurtem czasu, poddania się intuicji i rozpuszczenia sztywnych przekonań ego.',
      },
      astrology: {
        correspondence: 'Neptun (żywioł Wody)',
        modalityOrSeason: 'Energia transpersonalna i rozpuszczająca granice',
        explanation:
          'Neptun włada snami, mistyką, współczuciem, sztuką i dobrowolną ofiarą, lecz także iluzją i zawieszeniem. Pod jego wpływem twarde kontury codziennej logiki miękną, ustępując miejsca intuicyjnemu poznaniu i bezwarunkowemu zaufaniu.',
      },
      numerology: {
        numberLabel: '12 → 3',
        explanation:
          'Dwunastka symbolizuje pełnię cyklu (12 miesięcy, 12 znaków zodiaku) oraz moment przejścia w nowy poziom świadomości. Redukcja do trójki (1 + 2 = 3) ujawnia nieoczekiwany dar Wisielca: po fazie ciszy i poświęcenia przychodzi twórcza ekspresja, synteza i duchowa płodność.',
      },
      kabbalah: {
        pathOrSephira: 'Ścieżka 23 (łącząca Gewurę z Hod)',
        hebrewLetterOrWorld: 'Mem (מ) — woda, źródło, łono',
        explanation:
          'Litera matka Mem uosabia praocean wód, z których rodzi się wszelka forma. Na Drzewie Życia łączy surową dyscyplinę Gewury z analitycznym intelektem Hod, pokazując, jak umysł uczy się ciszy i ulega rozpuszczeniu w głębszej mądrości.',
      },
      polarityAndTiming: {
        polarity: 'Yin (receptywna)',
        divinatoryTiming:
          'Opóźnienie, zawieszenie lub czas oczekiwania (często 12 dni, tygodni albo miesięcy); wydarzenia dojrzewają powoli poza bezpośrednią kontrolą pytającego.',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Męczennik / Ofiarnik',
          description:
            'W zdrowej formie symbol zdolności do świadomej rezygnacji z tego, co mniejsze, na rzecz wyższej wartości; w cieniu — skłonność do czerpania poczucia wartości z własnego cierpienia.',
        },
        {
          name: 'Mistyk / Inicjowany',
          description:
            'Człowiek przechodzący próg odwrócenia wartości, który odkrywa, że prawdziwa wolność zaczyna się w chwili poddania ego.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Odyn na drzewie Yggdrasil',
          tradition: 'Mitologia nordycka',
          connection:
            'Najwyższy bóg wisiał dziewięć dni i nocy głową w dół na jesionie świata, poświęcając samego siebie sobie, by w głębi cierpienia i ciszy dostrzec tajemnicę run.',
        },
        {
          figureOrMyth: 'Święty Piotr i krzyż odwrócony',
          tradition: 'Tradycja chrześcijańska',
          connection:
            'Ikona pokory i odwróconego porządku ziemskiej pychy, gdzie wielkość nie polega na panowaniu nad innymi, lecz na dobrowolnej służbie.',
        },
        {
          figureOrMyth: 'Jonasz we wnętrzu wieloryba',
          tradition: 'Tradycja biblijna',
          connection:
            'Trzy dni zatrzymania w ciemnych wodach, bez możliwości ucieczki, prowadzące do zmiany nastawienia i przyjęcia własnego powołania.',
        },
      ],
      culturalAndPsychologicalContext:
        'W dawnych włoskich malowidłach renesansowych (pittura infamante) wieszano wizerunki zdrajców głową w dół — stąd w kulturze ludowej narosły wokół karty lęki. Tarot hermetyczny odwrócił jednak to znaczenie: w świecie, który nieustannie pędzi, dopiero człowiek zatrzymany na głowie potrafi zobaczyć absurd gonitwy i dostrzec niebo pod stopami.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'Przez dziesięć minut świadomie nic nie naprawiaj, nie sprawdzaj telefonu i nie planuj kolejnego zadania — obserwuj, jaki lęk lub jaka myśl wypływa pierwsza w ciszy.',
        'Wykonaj łagodną pozycję odwróconą (np. nogi oparte o ścianę w pozycji leżącej), aby symbolicznie zmienić obieg krwi i odwrócić sposób postrzegania trudnego dylematu.',
        'Zapisz problem, który Cię męczy, a następnie opisz go z perspektywy przeciwnej osoby lub samego siebie za pięć lat.',
      ],
      readingInSpreadTip:
        'Wisielec mówi nie tyle „nigdy”, co „nie teraz i nie tą metodą”. W połączeniu z Głupcem lub Wieżą oznacza radykalną zmianę kursu po okresie zastoju; obok Czwórki Mieczy pogłębia motyw rekonwalescencji; z Diabłem lub Siódemką Kielichów ostrzega przed uciekaniem w iluzję zamiast świadomej akceptacji.',
      reflectionQuestions: [
        'Czego najbardziej boję się puścić, mimo że od dawna przestało mi służyć?',
        'Co staje się widoczne, gdy na chwilę przestanę udowadniać swoją rację i słuchać tylko własnego pośpiechu?',
        'Czy moje obecne poświęcenie jest wolnym wyborem miłości, czy ukrytym żądaniem wdzięczności?',
        'W jakiej sprawie najrozsądniejszym działaniem na dziś jest cierpliwe powstrzymanie się od ruchu?',
        'Jaką nową jakość może przynieść ten pozornie pusty czas oczekiwania?',
      ],
      affirmation:
        'Z zaufaniem odpuszczam kontrolę i pozwalam, by cisza odsłoniła przede mną szerszą perspektywę.',
    },
  },

  {
    id: 'major-13',
    deckOrder: 13,
    slug: '13-smierc',
    name: 'Śmierć',
    englishName: 'Death',
    alternateNames: ['XIII Śmierć', 'Transformacja', 'Karta Bez Nazwy'],
    searchAliases: [
      '13',
      'XIII',
      'śmierć',
      'transformacja',
      'koniec',
      'odrodzenie',
      'przemiana',
      'pożegnanie',
      'karta bez nazwy',
      'szkielet',
      'Skorpion',
      'Death',
    ],
    arcana: 'major',
    suit: 'major',
    suitLabel: 'Wielkie Arkana',
    cardGroup: 'major',
    number: 13,
    numerologyBase: 4,
    romanNumeral: 'XIII',
    image: '/cards/major-13.jpg',
    motto: 'Żadne nowe życie nie zakwitnie na nieuprzątniętym polu wczorajszych przywiązań.',
    keywords: {
      upright: [
        'transformacja',
        'definitywne zakończenie',
        'odrodzenie',
        'oczyszczenie',
        'uwolnienie',
        'nieuchronna zmiana',
        'zamknięcie cyklu',
      ],
      reversed: [
        'opór przed końcem',
        'przedłużanie agonii',
        'lęk przed stratą',
        'zablokowana żałoba',
        'stagnacja',
        'powrót do przeszłości',
        'powolna przemiana',
      ],
      coreEssence:
        'Karta stanowi granicę między nieuchronnym końcem starej formy, który oczyszcza glebę pod nowe życie, a kurczowym lękiem próbującym zatrzymać wczorajszy dzień.',
    },
    visualSymbolism: {
      sceneOverview:
        'Na ilustracji Rider-Waite-Smith majestatyczny szkielet zakuty w czarną zbroję rycerską jedzie powolnym, niepowstrzymanym krokiem na białym koniu, trzymając czarną chorągiew z białą pięciopłatkową różą. Pod kopytami wierzchowca leży pokonany król z odrzuconą koroną, podczas gdy dostojnik kościelny w żółtych szatach składa dłonie do modlitwy, młoda kobieta odwraca wzrok, a niewinne dziecko ofiaruje jeźdźcowi kwiaty. W oddali płynie szeroka rzeka, a pomiędzy dwiema kamiennymi wieżami wschodzi (lub zachodzi) ogromne złote słońce — czytelna zapowiedź, że poza końcem zawsze istnieje świt kolejnego cyklu.',
      elements: [
        {
          name: 'Czarna zbroja i biały koń',
          category: 'Kolory i światło',
          meaning:
            'Czerń żelaza uosabia nieodwołalność i tajemnicę nieznanego, biel wierzchowca natomiast — czystość, oczyszczenie i duchowy wymiar przemiany. Jeździec nie sieje nienawiści; jest beznamiętnym wysłannikiem prawa natury.',
        },
        {
          name: 'Biała mistyczna róża na czarnej chorągwi',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Pięciopłatkowa róża symbolizuje życie, piękno i nieśmiertelnego ducha, który wykwita w samym środku końca. Dwa kolory chorągwi dowodzą, że zniszczenie formy nie oznacza zagłady esencji.',
        },
        {
          name: 'Król, duchowny, kobieta i dziecko',
          category: 'Postacie i gesty',
          meaning:
            'Cztery postaci reprezentują wszystkie warstwy społeczeństwa i cztery reakcje na zmianę: pychę oporu (król), pokorną akceptację (biskup), bolesną bezsilność (kobieta) oraz naturalną ufność pozbawioną lęku (dziecko).',
        },
        {
          name: 'Złote słońce między dwiema wieżami',
          category: 'Tło i architektura',
          meaning:
            'Wieże bramy (echo karty Księżyca) otwierają przejście ku nowemu etapowi świadomości. Słońce wschodzące na horyzoncie potwierdza obietnicę nieśmiertelnego cyklu odradzania.',
        },
        {
          name: 'Rzeka z płynącą łodzią',
          category: 'Tło i architektura',
          meaning:
            'Nawiązanie do mitycznego Styksu i nieprzerwanego nurtu czasu. Rzeka oddziela świat, który odchodzi, od nowego brzegu, do którego nie da się przenieść zbędnego bagażu.',
        },
        {
          name: 'Czerwone pióro na hełmie jeźdźca',
          category: 'Postacie i gesty',
          meaning:
            'Drobny akcent czerwieni na tle czerni przypomina o niezniszczalnej sile witalnej (pierwiastku życia i krwi), która nawet w chwili rozpadu przygotowuje materiał dla następnego początku.',
        },
      ],
      colorPaletteMeaning:
        'Dramatyczny kontrast czerni zbroi i bieli konia przełamany jest chłodnymi szarościami ziemi oraz ciepłą żółcią słońca i szat biskupich. W interpretacji Skye Alexander czerń nie jest tu barwą zła, lecz żyznej gleby i łona zimy, podczas gdy biel i złoto niosą nadzieję oraz świadomość przejścia na wyższy poziom.',
    },
    generalMeaning: {
      upright: {
        summary:
          'Wbrew przesądom Śmierć niezwykle rzadko zapowiada śmierć fizyczną — w niemal wszystkich rozkładach oznacza głęboką, nieodwracalną transformację oraz zakończenie etapu, który wyczerpał już swoją życiową energię. Coś odpada niczym jesienne liście, aby wkrótce zrobić miejsce na nowe. Choć proces pożegnania bywa bolesny i pozbawia poczucia bezpieczeństwa, jego owocem jest ogromna ulga i odrodzenie.',
        lifeSituation:
          'Karta pojawia się przy zmianie pracy, zakończeniu wieloletniej relacji, wyprowadzce, porzuceniu szkodliwego nałogu, wejściu w dorosłość albo przy pożegnaniu starej wersji siebie. Często wymaga zamknięcia drzwi tak szczelnie, by nie zostawiać sobie furtki do dawnego układu. Wyciszenie przeszłości to jedyna droga, by nie blokować jutra.',
        attitudesAndEnergy:
          'Energia karty jest czysta, stanowcza i pozbawiona półśrodków. Uczy szlachetnej żałoby, ale też odwagi w porzucaniu tego, co stało się za ciasne niczym skóra węża. Im szybciej uznasz, że pewien czas naprawdę minął, tym łagodniej przejdziesz przez bramę zmiany.',
        shadowOrWarning:
          'Niebezpieczeństwem tej karty jest bezwzględne „palenie mostów” w przypływie rozpaczy lub chłód, który niszczy również to, co wciąż ma wartość. Nie każda trudność wymaga całkowitej rozbiórki — sprawdź, czy ścinasz martwą gałąź, czy zdrowy pień.',
      },
      reversed: {
        summary:
          'Odwrócona Śmierć opisuje kurczowe trzymanie się rozpadającej się struktury, lęk przed stratą i bolesne przedłużanie tego, co powinno już odejść. Zmiana i tak jest w toku, lecz opór sprawia, że zamiast jednego czystego cięcia doświadcza się przeciągającego rozkładu, zmęczenia i poczucia, że czas stanął w martwym punkcie.',
        blockagesAndDelays:
          'Niedokończone rozstania, brak odwagi do złożenia wypowiedzenia, nieprzepracowana żałoba po stracie lub utknięcie w toksycznym nawyku. Stare problemy wracają w kółko, ponieważ nie zostały uczciwie pochowane.',
        internalVsExternal:
          'W sferze zewnętrznej świat wokół zmienia się bez Twojej zgody, pozostawiając wrażenie utraty gruntu. W środku rośnie napięcie, bezsenność i rozpaczliwa próba reanimowania przeszłości za pomocą wspomnień, iluzji lub drobnych kompromisów.',
        pathToBalance:
          'Kluczem jest przyzwolenie na łzy, złość i zwykłe pożegnanie — w jednym małym kroku dziennie. Zlikwiduj jedną rzecz symbolizującą martwy etap, powiedz otwarcie, co się skończyło, i pozwól sobie nie wiedzieć jeszcze, co przyjdzie następne.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Zrób miejsce na nowe: usuń jedną rzecz, nawyk albo sprawę, która dawno straciła żywotność. Przyjmij zmianę z godnością dziecka i spokojem biskupa — nie musisz walczyć z tym, co nieuchronne.',
        reversedAdvice:
          'Nie reanimuj wczorajszego dnia. Przyjrzyj się uczciwie, przed jakim pożegnaniem uciekasz, i podejmij choć jeden drobny krok, który pozwoli Ci zamknąć rozdział bez dalszego wyczerpywania sił.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'Karta oznacza albo głęboką przemianę dotychczasowej formuły związku (śmierć dawnych nawyków i narodziny nowej, dojrzalszej więzi), albo nieuchronny koniec relacji, w której wygasło wszystko oprócz przyzwyczajenia. Jeśli obie strony gotowe są zrzucić maski i zacząć zupełnie od nowa, związek może odrodzić się silniejszy — lecz powrót do „tego, co było dawniej”, nie wchodzi w grę.',
        single:
          'Dla singla Śmierć to warunek konieczny przed nową miłością: trzeba definitywnie zamknąć żałobę po byłym partnerze, porzucić wyidealizowane oczekiwania i pozwolić umrzeć staremu schematowi wybierania niewłaściwych osób. Dopiero pusta przestrzeń przyciąga prawdziwe spotkanie.',
        feelingsAndIntentions:
          'Druga osoba przechodzi przez wewnętrzne zamknięcie i wygaszanie dawnego obrazu relacji. Może czuć, że nie potrafi już kontynuować tej historii na starych zasadach — stoi przed wyborem między całkowitym rozstaniem a radykalną przebudową wszystkiego od fundamentów.',
        reversed:
          'Zdradza kurczowe trzymanie się martwego związku z lęku przed samotnością, nawracające „rozstania i powroty”, które nikogo nie uszczęśliwiają, albo niezdolność do pogodzenia się z decyzją byłego partnera.',
      },
      workAndCareer: {
        currentPath:
          'Zapowiada koniec etatu, reorganizację firmy, zamknięcie projektu lub radykalną zmianę specjalizacji. Choć pierwsze chwile bywają stresujące, Śmierć usuwa miejsca pozbawione przyszłości i otwiera przestrzeń dla zawodu znacznie lepiej odpowiadającego temu, kim jesteś teraz.',
        professionsAndRoles:
          'Archetyp ten obejmuje profesje związane z przemianą, końcem i odnową: lekarzy medycyny paliatywnej, chirurgów, terapeutów traumy i żałoby, pracowników branży pogrzebowej, patomorfologów, specjalistów od restrukturyzacji i upadłości, konserwatorów zabytków, ekologów recyklingu oraz archeologów.',
        reversed:
          'Opisuje tkwienie w pracy, która psychicznie niszczy, strach przed zwolnieniem paraliżujący poszukiwanie nowej ścieżki lub rozpaczliwe odwlekanie nieuniknionego zamknięcia nierentownej działalności.',
      },
      finances: {
        upright:
          'Finanse przechodzą gruntowne oczyszczenie: może to być zakończenie dotychczasowego źródła dochodu, zamknięcie długów, sprzedaż majątku obciążającego budżet lub całkowita zmiana sposobu zarządzania pieniędzmi. To czas pozbycia się stratnych zobowiązań.',
        reversed:
          'Ostrzega przed zamiataniem długów pod dywan, odkładaniem spłaty na później oraz panicznym trzymaniem się upadającej inwestycji. Zwlekanie powiększa straty — uczciwy bilans i zamknięcie dziurawego kanału ratują stabilność.',
      },
      spiritualDevelopment: {
        upright:
          'Śmierć to głęboka inicjacja mistyka: symboliczna śmierć fałszywego ego, po której znikają złudzenia i zostaje naga, żywa prawda. Karta wspiera pracę z cieniem, psychologią straty i zaufaniem w ciągłość życia poza kruchymi formami materialnymi.',
        reversed:
          'Ukazuje opór przed porzuceniem duchowej strefy komfortu, lęk przed pustką oraz ucieczkę przed głębszym pytaniem o przemijanie. Czasem dusza musi posiedzieć w ciszy po stracie, zanim pojawi się nowe zrozumienie.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'Symbolicznie Śmierć odnosi się do procesów regeneracji komórkowej, detoksykacji, eliminacji (korespondencja ze Skorpionem) i odrzucania szkodliwych nawyków wyniszczających organizm. Zapowiada moment przełomu — zakończenie wyniszczającego etapu i wejście w odnowę. W kwestiach fizycznego zdrowia karta nigdy nie służy jako prognoza zgonu ani diagnoza, lecz jako zachęta do uważnej profilaktyki i odwagi w zrywaniu z tym, co szkodzi ciału.',
      },
      personAndPlaces: {
        personProfile:
          'Człowiek przenikliwy, magnetyczny, odporny na powierzchowne gadanie i obdarzony niezwykłą siłą przetrwania. Często przeszedł już przez wielkie życiowe kryzysy i nie boi się trudnych tematów. W cieniu bywa bezwzględny, zamknięty, pamiętliwy i skłonny do destrukcyjnej surowości.',
        placesAndSituations:
          'Cmentarze, muzea historii naturalnej, ruiny, miejsca po przeprowadzce, puste mieszkania po wyprowadzce, punkty zwrotne losu, chwile ostatecznych pożegnań i momenty tuż przed wielką zmianą życiową.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Woda',
      elementDetail: {
        name: 'Woda',
        quality: 'Stała, głęboka, przekształcająca (jak ciemne jezioro lub jesienna mgła)',
        explanation:
          'Woda Skorpiona to nie radosny strumień, lecz nieruchoma głębia, w której rozpuszczają się dawne tożsamości. Pozwala przeżyć żałobę, opłakać stratę i w ciszy uformować nową strukturę.',
      },
      astrology: {
        correspondence: 'Skorpion',
        modalityOrSeason: 'Znak stały, środek jesieni',
        explanation:
          'Skorpion (współrządzony tradycyjnie przez Marsa i współcześnie przez Plutona) to pora zamierania przyrody przed zimą, kompostowania liści i tajemnicy ukrytego nasienia. Uczy bezkompromisowej uczciwości wobec cienia, seksualności, mocy i przemijania.',
      },
      numerology: {
        numberLabel: '13 → 4',
        explanation:
          'W kulturze masowej trzynastka budziła lęk, lecz ma też jaśniejszą stronę: Księżyc okrąża niebo na tle gwiazd około trzynastu razy w roku, dlatego trzynastka bywa znakiem naturalnego odnawiania czasu. Redukcja do czwórki (1 + 3 = 4) odsłania jej paradoksalny cel: przemiana nie wprowadza chaosu, lecz buduje trwalszy, prawdziwszy fundament.',
      },
      kabbalah: {
        pathOrSephira: 'Ścieżka 24 (łącząca Tiferet z Necach)',
        hebrewLetterOrWorld: 'Nun (נ) — ryba, życie w ciemnych wodach',
        explanation:
          'Litera Nun oznacza rybę płynącą w mrocznej głębi bez utonięcia — symbol nieśmiertelnego życia ukrytego w nocy przemiany. Łączy serce słonecznego Tiferet ze zmysłową witalnością Necach, pokazując, jak miłość musi przejść przez oczyszczenie pożądań.',
      },
      polarityAndTiming: {
        polarity: 'Yin (receptywna)',
        divinatoryTiming:
          'Sezon Skorpiona (ok. 23 października – 21 listopada), przełomy pór roku lub nieodwołalny moment dojrzałości procesu, którego nie da się już przyspieszyć ani zatrzymać.',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Niszczyciel / Transformator',
          description:
            'Siła psychiczna usuwająca przestarzałe konstrukcje ego, by osobowość nie skamieniała w fałszywej masce (Personie).',
        },
        {
          name: 'Cień i Podziemie',
          description:
            'Niezbędne zejście w ciemne obszary wypartych uczuć, straty i lęku, z którego wraca się z autentyczną mocą i wolnością.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Hades i Persefona',
          tradition: 'Mitologia grecka',
          connection:
            'Zejście do królestwa podziemi jako inicjacja dojrzałości: Persefona przestaje być naiwną córką i staje się władczynią przemian oraz pór roku.',
        },
        {
          figureOrMyth: 'Ozyrys',
          tradition: 'Mitologia egipska',
          connection:
            'Bóg rozczłonkowany i na nowo złożony przez Izydę, ucieleśniający obietnicę, że przez śmierć rodzi się wyższa forma życia.',
        },
        {
          figureOrMyth: 'Inanna schodząca do Kur',
          tradition: 'Mitologia sumeryjska',
          connection:
            'Przy kolejnych bramach bogini zrzuca wszystkie insygnia władzy i ozdoby, aż staje naga przed ciemnością — dokładnie tak, jak upada król pod kopytami białego konia.',
        },
      ],
      culturalAndPsychologicalContext:
        'W najstarszych taliach marsylskich karta XIII często nie miała wypisanego tytułu i była nazywana „Kartą Bez Nazwy” — nie tylko z przesądnej ostrożności, lecz także dlatego, że każda wielka przemiana wymyka się językowi. W psychologii żałoby i kryzysu ucieleśnia niezbędny moment akceptacji nieodwracalności, bez którego człowiek nie może wejść w dojrzałą przyszłość.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'Zrób symboliczne oczyszczenie przestrzeni: wyrzuć lub oddaj pięć przedmiotów należących do etapu życia, który już Cię nie definiuje.',
        'Napisz szczery list pożegnalny do starej roli, relacji lub nawyku (nie musisz go wysyłać) i bezpiecznie go podrzyj lub spal w myślach, zamykając cykl.',
        'Podczas spaceru obserwuj opadające liście, kompost lub zmianę światła o zmierzchu — pozwól sobie poczuć, że natura żegna bez paniki.',
      ],
      readingInSpreadTip:
        'Nie bój się wyciągać Śmierci w rozkładzie — sprawdź przede wszystkim, co stoi tuż obok niej. W połączeniu z Asami, Słońcem lub Głupcem zwiastuje błyskawiczne, wyzwalające narodziny nowego; przy Czwórce lub Piątce Kielichów podkreśla potrzebę domknięcia żałoby; przy Diable daje siłę do zerwania uzależnienia.',
      reflectionQuestions: [
        'Co w moim życiu już wyraźnie zakończyło swój czas, a ja nadal udaję, że żyje?',
        'Czego najbardziej boję się stracić wraz z odejściem starej tożsamości lub relacji?',
        'Jak wyglądałby mój dzień, gdybym przestał trzymać drzwi otwarte dla zamkniętej przeszłości?',
        'Jaką prawdę o własnej sile odkryłem podczas wcześniejszych bolesnych zakończeń?',
        'Co może zakwitnąć w wolnej przestrzeni, gdy odważę się na definitywne „żegnaj”?',
      ],
      affirmation:
        'Z godnością żegnam to, co przeminęło, i robię czyste miejsce dla nowego życia.',
    },
  },

  {
    id: 'major-14',
    deckOrder: 14,
    slug: '14-umiarkowanie',
    name: 'Umiarkowanie',
    englishName: 'Temperance',
    alternateNames: ['Umiarkowaność', 'Sztuka', 'XIV Umiarkowanie'],
    searchAliases: [
      '14',
      'XIV',
      'umiarkowanie',
      'umiarkowaność',
      'sztuka',
      'harmonia',
      'równowaga',
      'alkimia',
      'cierpliwość',
      'uzdrowienie',
      'kompromis',
      'złoty środek',
      'anioł',
      'Strzelec',
      'Temperance',
    ],
    arcana: 'major',
    suit: 'major',
    suitLabel: 'Wielkie Arkana',
    cardGroup: 'major',
    number: 14,
    numerologyBase: 5,
    romanNumeral: 'XIV',
    image: '/cards/major-14.jpg',
    motto: 'Prawdziwa alchemia życia dzieje się nie w gwałtownych wybuchach, lecz w cierpliwym łączeniu ognia z wodą.',
    keywords: {
      upright: [
        'harmonia',
        'cierpliwość',
        'alkimia przeciwieństw',
        'uzdrowienie',
        'złoty środek',
        'synteza',
        'współpraca',
      ],
      reversed: [
        'brak umiaru',
        'skrajności',
        'niecierpliwość',
        'dysharmonia',
        'nadmierne ustępstwa',
        'wewnętrzny konflikt',
        'roztrwoniona energia',
      ],
      coreEssence:
        'Oś karty biegnie między spokojną, świadomą integracją pozornie sprzecznych żywiołów a chaosem skrajności, pośpiechu i rozchwiania.',
    },
    visualSymbolism: {
      sceneOverview:
        'Na świetlistym płótnie Pameli Colman Smith potężny archanioł o wielkich szkarłatnych skrzydłach stoi na brzegu spokojnej sadzawki. Jedną bosą stopę zanurza w wodzie podświadomości, drugą opiera mocno na skalistym lądzie codziennej materii. Z niezwykłą gracją i skupieniem przelewa migotliwy strumień wody pomiędzy dwoma złotymi kielichami, łącząc niebo z ziemią ponad prawem grawitacji. Na białej szacie anioła widnieje złoty trójkąt wpisany w kwadrat, a czoło zdobi symbol słońca. W tle kwitną żółte irysy, zaś za ramieniem skrzydlatego posłańca wije się jasna ścieżka prowadząca ku odległym górskim szczytom zwieńczonym promienną koroną świtu.',
      elements: [
        {
          name: 'Dwa złote kielichy z płynącym strumieniem',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Płyn nie rozlewa się — porusza się płynnie w harmonijnej wymianie. Symbolizuje proces destylacji, dialogu, mieszania przeciwieństw i ciągłego uczenia się właściwej proporcji.',
        },
        {
          name: 'Jedna stopa w wodzie, druga na skale',
          category: 'Postacie i gesty',
          meaning:
            'Doskonała synteza ducha i materii, emocji i rozsądku, intuicji i praktycznego działania. Archanioł pozostaje w równowadze tylko dlatego, że jednocześnie dotyka obu światów.',
        },
        {
          name: 'Trójkąt wpisany w kwadrat na piersi',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Klasyczny emblemat alchemiczny: trójkąt ognia i ducha osadzony w czworoboku ziemskiej materii. Wskazuje na ucieleśnienie wyższej świadomości w zwykłych codziennych wyborach.',
        },
        {
          name: 'Kręta ścieżka ku słonecznym górom',
          category: 'Tło i architektura',
          meaning:
            'Wąska droga cierpliwości wiedzie powoli pod górę ku koronie oświecenia na horyzoncie. Uczy, że największa dojrzałość wymaga czasu i wytrwałego kroku, bez skrótów.',
        },
        {
          name: 'Kwitnące żółte irysy nad wodą',
          category: 'Przyroda i zwierzęta',
          meaning:
            'Irys (nazwa od greckiej bogini tęczy Iris, posłanki bogów) łączy ziemię z niebem niczym świetlisty most. Zapowiada dobrą nowinę, uzdrowienie i piękno płynące z równowagi.',
        },
        {
          name: 'Czerwone skrzydła i biała szata',
          category: 'Kolory i światło',
          meaning:
            'Czerwień skrzydeł wnosi ognistą żywotność Strzelca i anielską opiekę, biel sukni oczyszcza intencje, a złocisty blask nad szczytami zapowiada spełnienie powolnego dzieła alchemicznego.',
        },
      ],
      colorPaletteMeaning:
        'Biel, złoto, błękit wody i żywy szkarłat skrzydeł tworzą w oczach Skye Alexander paletę równoważącą skrajności. Brak przytłaczającej czerni świadczy o uzdrawiającej, ciepłej atmosferze karty — tu nic nie pęka gwałtownie, wszystko dojrzewa poprzez łagodną modulację tonów.',
    },
    generalMeaning: {
      upright: {
        summary:
          'Umiarkowanie to karta kojącego wytchnienia po gwałtownym wstrząsie Śmierci. Zwiastuje odnalezienie złotego środka, powolne uzdrowienie relacji lub ciała, owocną współpracę i harmonię osiąganą przez cierpliwe dopasowywanie szczegółów. Zamiast podejścia „wszystko albo nic”, karta podpowiada trzecią drogę — mądrą syntezę, która łączy zalety obu stron.',
        lifeSituation:
          'Codzienność nabiera spokojniejszego, bardziej zestrojonego rytmu. Może chodzić o udaną mediację, wypracowanie kompromisu w rodzinie, harmonizowanie pracy z odpoczynkiem albo ostrożne łączenie dwóch projektów czy kultur. Wyniki nie pojawiają się natychmiast, lecz okazują się wyjątkowo trwałe.',
        attitudesAndEnergy:
          'Aura Umiarkowania jest łagodna, wyrozumiała i głęboko skupiona. Jej siła przypomina rzemieślnika lub alchemika, który dokładnie wie, ile ciepła dodać do naczynia, by nie spalić mieszanki. Zachęca do dyplomacji, łagodnej samodyscypliny i zaufania do naturalnego tempa procesów.',
        shadowOrWarning:
          'W cieniu umiarkowana ostrożność może zamienić się w letniość, unikanie wyraźnego stanowiska lub zbytnie rozwodnienie własnej pasji w imię utrzymania spokoju za wszelką cenę. Prawdziwa równowaga nie jest nudą ani szarą przeciętnością — jest żywą sztuką równowagi w ruchu.',
      },
      reversed: {
        summary:
          'Odwrócone Umiarkowanie wskazuje na utratę miary, skrajności, pośpiech i chaos wewnętrzny. Trudno utrzymać emocje, budżet lub nawyki w zdrowych granicach; nastrój waha się od euforii po wyczerpanie. Sytuacje zgrzytają jak źle nastrojony instrument, a brak cierpliwości popycha do mieszania składników, które się wykluczają.',
        blockagesAndDelays:
          'Spory nie znajdują wspólnego gruntu, bo żadna strona nie chce zrobić pół kroku wstecz. Praca posuwa się nierówno: zrywy pracoholizmu przeplatają się z całkowitym brakiem motywacji i rozproszeniem uwagi.',
        internalVsExternal:
          'Na zewnątrz pojawiają się kłótnie wynikające z nieelastyczności, nadmiar bodźców, przesadne wydatki lub niezdrowe towarzystwo. Wewnątrz dominuje napięcie między tym, co chcesz zrobić natychmiast, a tym, co wymaga spokojnego dojrzewania.',
        pathToBalance:
          'Zacznij od redukcji nadmiaru: odłóż jeden projekt, wycisz bodźce, wypij szklankę wody, prześpij trudną decyzję. Powrót do równowagi dokonuje się przez drobne, codzienne korekty proporcji, nie przez dramatyczną rewolucję.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Szukaj dziś złotego środka i nie przyspieszaj niczego na siłę. Połącz dwie pozornie sprzeczne potrzeby w twórczy kompromis — Twoja cierpliwość zadziała jak lek.',
        reversedAdvice:
          'Wciśnij hamulec wszędzie tam, gdzie działasz w skrajnościach. Zrezygnuj z pośpiechu i skoryguj proporcje między pracą, emocjami i odpoczynkiem, zanim nadmiar zamieni się w zmęczenie.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'W relacji Umiarkowanie mówi o ciepłym porozumieniu, dojrzałym kompromisie i spokojnej, uzdrawiającej miłości, w której partnerzy nie rywalizują, lecz nawzajem się uzupełniają. Po wcześniejszych kryzysach przychodzi etap wybaczenia, spokojnej rozmowy i odbudowy zaufania.',
        single:
          'Zapowiada spotkanie kogoś o harmonijnym usposobieniu, kto wniesie spokój i naturalną zgodność dusz — często poprzez wspólne pasje, naukę lub podróż. Najpierw jednak uczy bycia w równowadze z samym sobą, by związek nie był rozpaczliwą łatką na pustkę.',
        feelingsAndIntentions:
          'Uczucia są czyste, stałe i pozbawione toksycznej huśtawki. Druga osoba szuka porozumienia, chce poznawać Cię stopniowo, bez pośpiechu i presji, budując więź opartą na wzajemnym dopasowaniu i życzliwości.',
        reversed:
          'Ostrzega przed nierówną wymianą uczuć, kłótniami o drobiazgi, niecierpliwością w tempie rozwoju związku lub popadaniem w skrajności (raz zaborczość, raz nagłe oddalenie). Karta sugeruje też nadmierne dopasowywanie się kosztem własnej tożsamości.',
      },
      workAndCareer: {
        currentPath:
          'W sferze zawodowej karta zapowiada sprawną pracę zespołową, mediacje, stopniowe łączenie kompetencji i zrównoważony rozwój projektu bez gwałtownego ryzyka. Doskonały czas na budowanie mostów między działami, rozwijanie długofalowych kontraktów i spokojne doskonalenie warsztatu.',
        professionsAndRoles:
          'Pasuje do zawodów łączących wiedzę z empatią i precyzją: lekarzy medycyny integracyjnej, dietetyków, farmaceutów, alchemików i chemików, mediatorów, dyplomatów, psychologów, sommelierów, barmanów, artystów plastyków, tłumaczy, nauczycieli jogi oraz menedżerów zarządzających różnorodnymi zespołami.',
        reversed:
          'Wskazuje na złą atmosferę w zespole, brak komunikacji między działami, niestabilne tempo pracy (nadgodziny kończące się wypaleniem) albo pochopne mieszanie zadań bez strategii.',
      },
      finances: {
        upright:
          'Wskazuje na spokojną stabilizację dzięki mądremu gospodarowaniu: proporcja między wydatkami a oszczędnościami przynosi poczucie bezpieczeństwa. Karta sprzyja dywersyfikacji portfela, powolnym lokatom i długoterminowemu budowaniu wartości zamiast spekulacji.',
        reversed:
          'Przestrzega przed finansową huśtawką: kompulsywnym wydawaniem przeplatanym przesadnym skąpstwem, brakiem budżetu lub pokusą szybkich, ryzykownych zysków. Czas na spokojny przegląd rachunków i odcięcie nadmiarowych kosztów.',
      },
      spiritualDevelopment: {
        upright:
          'To karta wewnętrznej alchemii, w której łączysz światło i cień, wiedzę umysłu i głos serca, codzienne obowiązki z praktyką duchową. Wskazuje na opiekę anioła stróża lub subtelne prowadzenie intuicji oraz potrzebę harmonii w ciele i umyśle.',
        reversed:
          'Sygnalizuje brak uziemienia (duchowy eskapizm kosztem codzienności) albo zbytnie uwięzienie w materializmie bez kontaktu z duszą. Może też ostrzegać przed fanatyzmem i mieszaniem zbyt wielu sprzecznych praktyk naraz.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'Jedna z najlepszych kart uzdrawiania i rekonwalescencji — symbolizuje odzyskiwanie homeostazy, prawidłowe nawodnienie, równowagę płynów ustrojowych, zdrową dietę i regenerujący sen. Zachęca do umiarkowanej aktywności fizycznej i profilaktyki łączącej ciało z psychiką. W ujęciu odwróconym ostrzega przed używkami i przepracowaniem. Nie zastępuje opieki medycznej, lecz uwydatnia moc spokojnego, regularnego dbania o siebie.',
      },
      personAndPlaces: {
        personProfile:
          'Osoba taktowna, cierpliwa, życzliwa i pełna wewnętrznego spokoju. Świetnie łagodzi spory, potrafi połączyć ludzi o różnych poglądach i ceni wysoką kulturę dialogu. W cieniu bywa zbyt ugodowa, niezdecydowana lub skłonna do przesadnej kontroli własnych emocji.',
        placesAndSituations:
          'Sanatoria, ogrody nad wodą, pracownie chemiczne i malarskie, gabinety terapii naturalnych, kuchnie, gdzie miesza się smaki, miejsca dialogu i mediacji oraz sytuacje wymagające cierpliwej negocjacji i zestrojenia.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Ogień',
      elementDetail: {
        name: 'Ogień',
        quality: 'Zmienny Ogień Strzelca spotykający Wodę kielichów (alchemiczna para)',
        explanation:
          'W astrologii tarotowej Umiarkowanie należy do ognistego znaku Strzelca, choć na obrazie przelewa się woda. To właśnie stanowi tajemnicę karty: twórczy dialog Ognia inspiracji i Wody uczuć, dzięki któremu powstaje uzdrawiająca energia syntezy.',
      },
      astrology: {
        correspondence: 'Strzelec',
        modalityOrSeason: 'Znak zmienny, późna jesień',
        explanation:
          'Strzelec, rządzony przez Jowisza, jest łucznikiem celującym wysoko ku prawdzie, filozofii i dalekim horyzontom. W karcie Umiarkowania uczy, jak kierować entuzjazm i ogień w stronę trwałego, etycznego celu bez rozpraszania strzał.',
      },
      numerology: {
        numberLabel: '14 → 5',
        explanation:
          'Czternastka redukuje się do piątki (1 + 4 = 5) — liczby ruchu, adaptacji, nauki przez doświadczenie i wolności. Podczas gdy inne piątki bywają burzliwe, Umiarkowanie pokazuje wyższą oktawę piątki: elastyczność, która nie gubi własnego środka.',
      },
      kabbalah: {
        pathOrSephira: 'Ścieżka 25 (łącząca Tiferet z Jesod)',
        hebrewLetterOrWorld: 'Samech (ס) — podpora, krąg ochrony, namiot',
        explanation:
          'Na Drzewie Życia ścieżka Samech jest nazywana „Inteligencją Próby”. Łączy słoneczną harmonię wyższej jaźni (Tiferet) z podświadomością i snami (Jesod) — uczy utrzymywania równowagi i czystości intencji w obliczu pokus i iluzji.',
      },
      polarityAndTiming: {
        polarity: 'Równowaga Yin–Yang',
        divinatoryTiming:
          'Sezon Strzelca (ok. 22 listopada – 21 grudnia); proces powolny, lecz stabilny, rozwijający się w miarę cierpliwego dostosowywania proporcji (tygodnie lub miesiące).',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Alchemik / Uzdrowiciel',
          description:
            'Wewnętrzna funkcja transcendentna opisana przez Junga — zdolność psychiki do godzenia dwóch skrajnych postaw i rodzenia trzeciej, twórczej jakości.',
        },
        {
          name: 'Anioł Stróż / Przewodnik',
          description:
            'Głos spokojnej mądrości ponad afektem, który towarzyszy duszy na wąskiej drodze ku samorealizacji.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Iris',
          tradition: 'Mitologia grecka',
          connection:
            'Posłanka bogów i uosobienie tęczy łączącej niebo z ziemią — tak jak archanioł Umiarkowania łączy ducha z materią (jej imię noszą irysy przy sadzawce).',
        },
        {
          figureOrMyth: 'Chiron (Centaur)',
          tradition: 'Mitologia grecka',
          connection:
            'Mądry uzdrowiciel i nauczyciel kojarzony ze Strzelcem, łączący zwierzęcą naturę z boskim umysłem, który własną ranę przekuł w dar leczenia innych.',
        },
        {
          figureOrMyth: 'Archanioł Michał lub Rafael',
          tradition: 'Tradycja judeochrześcijańska',
          connection:
            'Michał niesie symbol słonecznego ognia i ochrony, a Rafael („Bóg uzdrawia”) — kojącą moc łączenia elementów w procesie leczenia.',
        },
      ],
      culturalAndPsychologicalContext:
        'W dawnych traktatach moralnych Temperance oznaczała dosłownie hartowanie stali (łac. temperare — mieszać we właściwej proporcji, stroić instrument). W psychologii współczesnej odpowiada samoregulacji emocjonalnej, zdolności do znoszenia ambiwalencji i budowania dojrzałej równowagi między pracą, przyjemnością i odpoczynkiem.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'Przez cały dzień świadomie reguluj tempo: jedz wolniej, oddychaj głębiej i przed każdą reakcją w rozmowie daj sobie trzy spokojne sekundy.',
        'Wypij szklankę wody w ciszy, wyobrażając sobie, jak łączy się w Tobie jasny ogień działania z łagodną wodą spokoju — tworząc czystą energię.',
        'Wybierz jedną skrajność w swoim tygodniu (np. nadmiar ekranu, perfekcjonizm, pośpiech) i zmniejsz ją dokładnie o połowę, obserwując natychmiastową ulgę.',
      ],
      readingInSpreadTip:
        'Umiarkowanie często łagodzi trudne karty w swoim pobliżu — przy Wieży lub Piątce Mieczy zapowiada odbudowę i mediację, przy Diable daje klucz do wyjścia z uzależnienia poprzez stopniowe ograniczanie, a przy Kielichach wzmacnia motyw uzdrawiającej miłości i przebaczenia.',
      reflectionQuestions: [
        'Gdzie w moim życiu popadam teraz w skrajność „wszystko albo nic”?',
        'Jakie dwie pozornie sprzeczne potrzeby domagają się dziś twórczego połączenia?',
        'Co muszę odrobinę ostudzić, a co wymaga dodania iskry zaangażowania?',
        'Czy daję procesowi uzdrowienia lub relacji wystarczająco dużo czasu, zamiast ciągnąć kiełek z ziemi?',
        'Jak brzmi dla mnie dzisiaj definicja spokojnej, żywej równowagi?',
      ],
      affirmation:
        'Łączę swoje sprzeczności w spokojną harmonię; ufam cierpliwemu tempu mojego uzdrowienia.',
    },
  },

  {
    id: 'major-15',
    deckOrder: 15,
    slug: '15-diabel',
    name: 'Diabeł',
    englishName: 'The Devil',
    alternateNames: ['XV Diabeł', 'Bafomet'],
    searchAliases: [
      '15',
      'XV',
      'diabeł',
      'bafomet',
      'pokusa',
      'nałóg',
      'uzależnienie',
      'cień',
      'namiętność',
      'łańcuchy',
      'manipulacja',
      'Koziorożec',
      'Devil',
    ],
    arcana: 'major',
    suit: 'major',
    suitLabel: 'Wielkie Arkana',
    cardGroup: 'major',
    number: 15,
    numerologyBase: 6,
    romanNumeral: 'XV',
    image: '/cards/major-15.jpg',
    motto: 'Najsilniejsze łańcuchy wykuwamy z własnych lęków, a klucz do nich od zawsze spoczywa w zasięgu dłoni.',
    keywords: {
      upright: [
        'przywiązanie',
        'pokusa',
        'cień',
        'uzależnienie',
        'namiętność',
        'iluzja niewoli',
        'materialna obsesja',
      ],
      reversed: [
        'wyzwolenie',
        'zerwanie łańcuchów',
        'odzyskanie władzy',
        'detoks',
        'uświadomienie manipulacji',
        'odrzucenie wstydu',
        'przełom',
      ],
      coreEssence:
        'Oś karty rozciąga się między nieświadomym zniewoleniem przez lęk, popęd i materialną iluzję a wyzwalającym śmiechem, który zdejmuje luźną pętlę z szyi.',
    },
    visualSymbolism: {
      sceneOverview:
        'W mrocznej, niemal bezpowietrznej przestrzeni czarnego tła potężna skrzydlata postać o koziej głowie i rogach (nawiązująca do Bafometa) kuca na czarnym pół-sześcianie. Na czole postaci żarzy się odwrócony pentagram, prawa dłoń unosi się w szyderczym odwróceniu gestu błogosławieństwa z karty Arcykapłana, a lewa kieruje ku dołowi płonącą pochodnię. Poniżej stoją nadzy mężczyzna i kobieta — mroczne lustro pary z karty Kochanków — wyposażeni w małe różki i ogony zakończone płomieniem oraz kiścią winogron. Choć do piedestału przykuwają ich żelazne łańcuchy, pętle wokół szyi są zaskakująco luźne i w każdej chwili mogłyby zostać zdjęte. W tej talii para nosi proste lniane szaty.',
      elements: [
        {
          name: 'Luźne łańcuchy na szyjach pary',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Kluczowa tajemnica karty w interpretacji Waite’a i Skye Alexander: pętle są na tyle szerokie, by para mogła je zdjąć własnymi rękami. Niewola jest przede wszystkim nawykiem umysłu, wstydem lub lękiem przed wolnością.',
        },
        {
          name: 'Odwrócony pentagram na czole Bafometa',
          category: 'Kolory i światło',
          meaning:
            'Kiedy pięcioramienna gwiazda kieruje czubek w dół, symbolizuje dominację popędów i materii nad świadomością ducha — życie zredukowane wyłącznie do zysku, przyjemności i przetrwania.',
        },
        {
          name: 'Płonąca pochodnia skierowana w dół',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Ogień zamiast oświetlać niebo, podpala instynkty i ogon mężczyzny. Oznacza energię twórczą i życiową zamienioną w kompulsję, gniew lub destrukcyjną żądzę.',
        },
        {
          name: 'Czarny pół-sześcian (piedestał)',
          category: 'Tło i architektura',
          meaning:
            'W przeciwieństwie do pełnej kostki tronu Cesarza czy Arcykapłana, ten sześcian jest niepełny. Iluzja materializmu obiecuje solidny fundament, lecz daje jedynie połowę rzeczywistości.',
        },
        {
          name: 'Ogon płonący i ogon z winogronami',
          category: 'Postacie i gesty',
          meaning:
            'Wyraźne symbole dwóch najczęstszych pokus: niszczycielskich namiętności i gniewu (ogień) oraz nałogowego szukania przyjemności i znieczulenia (winogrona Dionizosa).',
        },
        {
          name: 'Smoliste skrzydła nietoperza i czarne tło',
          category: 'Przyroda i zwierzęta',
          meaning:
            'Brak horyzontu i światła dziennego oddaje zawężoną perspektywę uzależnienia — człowiek przestaje widzieć świat poza obiektem swojej obsesji, choć wystarczyłoby odwrócić wzrok.',
        },
      ],
      colorPaletteMeaning:
        'Bezlitośnie głęboka czerń pochłania niemal całe tło, z którego wyskakują jedynie ostrzegawcza czerwień ognia, chłodna szarość kamienia i cieliste sylwetki uwięzionych ludzi. Czerwień ognia podkreśla potężny ładunek energii życiowej i seksualnej — siła ta nie jest zła sama w sobie, staje się groźna dopiero wtedy, gdy pozbawiona jest światła świadomości.',
    },
    generalMeaning: {
      upright: {
        summary:
          'Diabeł jest wielkim zwierciadłem naszego Cienia — obnaża to, od czego jesteśmy uzależnieni, co nami steruje z ukrycia i gdzie oddaliśmy swoją wolną wolę za iluzję wygody, władzy, pieniędzy lub namiętności. Karta mówi o nałogach, toksycznych relacjach, pracoholizmie, zazdrości, obsesjach oraz o niezdrowych umowach, w których tkwimy z lęku przed zmianą. Ale pokazuje też niesamowitą witalność, magnetyzm i ambicję materialną.',
        lifeSituation:
          'Możesz czuć się schwytany w sytuację „bez wyjścia”: kredyt zmuszający do znienawidzonej pracy, fascynacja kimś destrukcyjnym, kompulsywne zakupy, uzależnienie od uwagi lub pochlebstw. Kiedy jednak przyjrzysz się uważniej, dostrzeżesz, że wiele rzekomych przeszkód podtrzymuje własna niechęć do chwilowego dyskomfortu.',
        attitudesAndEnergy:
          'Energia Diabła jest gęsta, zmysłowa, hipnotyczna i brutalnie szczera. Zdejmuje lukier z pozornej cnoty i pyta wprost: czego naprawdę pragniesz, nawet jeśli się tego wstydzisz? W zdrowym wykorzystaniu pozwala odzyskać apetyt na życie, siłę przebicia, charyzmę i zdrową asertywność.',
        shadowOrWarning:
          'Największym niebezpieczeństwem jest samozadowolenie w niewoli lub usprawiedliwianie własnych słabości hasłem „taki już jestem, nic się nie da zrobić”. Manipulacja — zarówno wobec innych, jak i wobec siebie — szybko odwraca się przeciwko temu, kto pociąga za sznurki.',
      },
      reversed: {
        summary:
          'Wbrew intuicji odwrócony Diabeł bywa jedną z najbardziej wyzwalających kart talii! Sygnalizuje moment przebudzenia, w którym zdejmujesz luźny łańcuch z szyi, wychodzisz z nałogu, kończysz toksyczny układ albo wreszcie uświadamiasz sobie, kto i jak próbował Cię kontrolować. Cień traci władzę w chwili, gdy zostaje nazwany po imieniu.',
        blockagesAndDelays:
          'Proces odrywania się od złych nawyków bywa bolesny i narażony na chwile pokusy nawrotu. Często pojawiają się objawy „odstawienia”: niepokój, złość lub nagłe zwątpienie, czy poradzisz sobie bez starego oparcia.',
        internalVsExternal:
          'Na zewnątrz zrywasz kontakty z manipulantami, spłacasz krępujące długi lub mówisz „nie” nieuczciwej propozycji. Wewnątrz kończy się era wstydu — przestajesz bać się własnej ciemnej strony i odzyskujesz wewnętrzny ster.',
        pathToBalance:
          'Nie walcz ze swoją ciemnością nienawiścią, bo walka tylko ją karmi. Poproś o realne wsparcie (terapia, grupa, zaufany przyjaciel), usuń bezpośrednie wyzwalacze pokusy i skieruj ogromną energię Diabła w sport, twórczość albo uczciwą niezależność finansową.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Przyznaj się przed samym sobą, gdzie dziś oddajesz swoją wolność za tanią obietnicę ulgi. Nazwij nałóg, lęk lub manipulację bez usprawiedliwień — światło świadomości osłabia łańcuchy. Ciesz się zmysłami, ale zachowaj rolę pana, nie sługi.',
        reversedAdvice:
          'To idealny dzień na pierwsze stanowcze „dosyć”. Wykorzystaj moment przebudzenia, by wyjść z krępującej rutyny, odciąć toksyczny kontakt lub rozpocząć oczyszczającą zmianę. Pętla naprawdę jest luźniejsza, niż myślisz.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'W relacji Diabeł oznacza potężne przyciąganie fizyczne i namiętność, ale bardzo często również współuzależnienie, chorobliwą zazdrość, manipulację lub strach przed odejściem. Partnerzy mogą trwać razem nie z wolnej miłości, lecz z lęku przed samotnością, nawyku, dla pieniędzy albo z powodu intensywnego seksu maskującego brak szacunku.',
        single:
          'Przyciąga relacje gorące, magnetyczne, czasem zakazane lub obarczone dużym ładunkiem dramatu. Upewnij się, czy naprawdę poznajesz drugiego człowieka, czy tylko zaspokajasz głód uwagi i ekscytacji albo karmisz dawne rany.',
        feelingsAndIntentions:
          'Druga osoba odczuwa silne pożądanie, przywiązanie i chęć zatrzymania Cię przy sobie, lecz jej intencje mogą być posesywne lub czysto zmysłowe. Może brakować jej emocjonalnej wolności, by kochać bez kontroli i gierek.',
        reversed:
          'Przynosi przełomowe uwolnienie z toksycznej relacji, porzucenie roli ofiary lub tyrana, szczerą rozmowę przerywającą manipulację, a czasem uzdrowienie związku poprzez zrzucenie tabu i wstydliwych sekretów.',
      },
      workAndCareer: {
        currentPath:
          'Diabeł mówi o wysokich ambicjach, świetnych zarobkach, korporacyjnej walce o wpływy i charyzmie, ale także o „złotej klatce”, pracoholizmie, mobbingu i etycznych kompromisach. Czasem pozostajesz w znienawidzonej pracy tylko dlatego, że boisz się stracić przywileje i styl życia.',
        professionsAndRoles:
          'Związany ze światem wielkiego biznesu, bankowości, sprzedaży, lobbingu, polityki, branży rozrywkowej i nocnej, przemysłu luksusowego, ale także z psychologią cienia, seksuologią, kryminologią, terapią uzależnień oraz pracą z trudnymi tabu społecznymi.',
        reversed:
          'Zwiastuje wyjście ze szkodliwego środowiska pracy, rezygnację z nieuczciwych układów, uwolnienie od pracoholizmu i odzyskanie równowagi między karierą a zdrowiem psychicznym.',
      },
      finances: {
        upright:
          'Karta wskazuje na możliwość szybkiego wzbogacenia i silną orientację materialną, lecz ostrzega przed chciwością, życiem ponad stan, kredytami zaciąganymi dla prestiżu, hazardem lub szemranymi układami, które odbierają sen.',
        reversed:
          'Oznacza początek spłacania długów, wyjście z obsesji na punkcie statusu, rezygnację z impulsywnych zakupów i odzyskanie panowania nad własnym portfelem.',
      },
      spiritualDevelopment: {
        upright:
          'Diabeł jest surowym nauczycielem integracji Cienia: dopóki nie zaakceptujesz własnego gniewu, pożądania, egoizmu i pragnienia mocy, będą one rządzić Tobą z piwnicy podświadomości. Przypomina również, by nie ufać charyzmatycznym guru żądającym ślepego posłuszeństwa.',
        reversed:
          'Wyznacza głębokie duchowe oczyszczenie — porzucenie iluzji, kultu powierzchownego sukcesu i winy wpajanej przez surowe dogmaty. Prawdziwa duchowość integruje ciało i instynkt w świetle świadomości.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'W ujęciu symbolicznym karta dotyczy nawyków i obciążeń: uzależnień chemicznych i behawioralnych, kompulsywnego jedzenia lub głodzenia, przewlekłego stresu, problemów skórnych oraz symboliki Koziorożca (kości, zęby, stawy, kolana). Nie stanowi diagnozy medycznej, ale wyraźnie zapala lampkę ostrzegawczą: ciało prosi o detoks, sen i szczere przyjrzenie się temu, czym zagłuszasz napięcie.',
      },
      personAndPlaces: {
        personProfile:
          'Osoba niezwykle charyzmatyczna, magnetyczna, zmysłowa, ambitna i pewna siebie, potrafiąca jednym spojrzeniem wyczuć słabości innych. W najlepszym wydaniu to skuteczny strateg i realistyczny lider; w cieniu — manipulant, oportunista, narcyz lub człowiek uwikłany w nałogi.',
        placesAndSituations:
          'Kasyna, kluby nocne, wielkie korporacje i giełdy, centra handlowe, miejsca związane z hazardem i pokusami, a także sytuacje szantażu emocjonalnego, tajemnych układów, uzależniających romansów i pułapek konsumpcjonizmu.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Ziemia',
      elementDetail: {
        name: 'Ziemia',
        quality: 'Kardynalna, ciężka, zmysłowa i materialna',
        explanation:
          'Ziemia Diabła objawia się jako grawitacja materii — apetyt, status, własność i trwałość. Gdy zapominamy, że materia jest jedynie narzędziem, ciężar Ziemi zamienia się w więzienie.',
      },
      astrology: {
        correspondence: 'Koziorożec',
        modalityOrSeason: 'Znak kardynalny, początek zimy (przesilenie zimowe)',
        explanation:
          'Koziorożec, rządzony przez Saturna, to koza górska wspinająca się po stromych skałach ambicji i przetrwania. Podczas przesilenia zimowego noc jest najdłuższa — stąd symbolika ciemności, twardych struktur, autorytetu, dyscypliny i lęku przed brakiem, które łatwo przeradzają się w żądzę kontroli.',
      },
      numerology: {
        numberLabel: '15 → 6',
        explanation:
          'Piętnastka redukuje się do szóstki (1 + 5 = 6) — liczby Kochanków! Ta matematyczna więź dowodzi, że Diabeł jest cieniem miłości i wyboru: gdy harmonijną relację szóstki zawładnie lęk, zazdrość albo pożądanie władzy, zamienia się w pęta piętnastki.',
      },
      kabbalah: {
        pathOrSephira: 'Ścieżka 26 (łącząca Tiferet z Hod)',
        hebrewLetterOrWorld: 'Ajin (ע) — oko, źródło',
        explanation:
          'Litera Ajin oznacza oko — przypomnienie, jak łatwo ulegamy pozorom i jak wielka moc kryje się w zmianie sposobu patrzenia. Na Drzewie Życia łączy słoneczne centrum Tiferet z analitycznym intelektem Hod, ostrzegając przed racjonalizacją egoizmu, lecz dając dar widzenia iluzji na wylot.',
      },
      polarityAndTiming: {
        polarity: 'Yin (receptywna)',
        divinatoryTiming:
          'Sezon Koziorożca (ok. 22 grudnia – 19 stycznia); sytuacje długo narastające, cykliczne, trudne do przerwania bez wyraźnego impulsu świadomości.',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Cień',
          description:
            'Wszystko, co wyparliśmy ze świadomego obrazu siebie — żądza, zazdrość, chciwość, wściekłość i zwierzęca siła przetrwania. Dopiero rozpoznany Cień przestaje działać w ukryciu.',
        },
        {
          name: 'Kuszący Trickster',
          description:
            'Złośliwy, błyskotliwy głos podpowiadający drogę na skróty i ośmieszający świętości, zmuszający jednak człowieka do prawdziwej dorosłości.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Pan',
          tradition: 'Mitologia grecka',
          connection:
            'Kozionogi bóg dzikiej przyrody, muzyki i nagle ogarniającego strachu („paniki”). Jego postać i rogi dały ikonografii późniejszego Diabła większość pierwotnych rysów.',
        },
        {
          figureOrMyth: 'Prometeusz w okowach i Faust',
          tradition: 'Tradycja grecka i europejska',
          connection:
            'Motyw paktu, ambicji bez umiaru i ognia skierowanego w świat materii — pytanie o cenę, jaką płaci dusza za władzę i przyjemność.',
        },
        {
          figureOrMyth: 'Mara kuszący Buddę',
          tradition: 'Tradycja buddyjska',
          connection:
            'Władca iluzji i pożądania wysyłający armie lęku i rozkoszy, które znikają w chwili, gdy Budda dotyka ziemi w niezachwianej obecności.',
        },
      ],
      culturalAndPsychologicalContext:
        'Nowoczesna psychologia i tarot ezoteryczny odeszły od straszenia piekłem: Diabeł uosabia siłę życiową, popęd i materialne zakorzenienie pozbawione światła współczucia. Humorystyczna samoświadomość — umiejętność zaśmiania się z własnej słabości — bywa najskuteczniejszym antidotum na powagę tej karty.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'Przez 24 godziny zrezygnuj z jednego drobnego nawyku kompulsywnego (np. bezmyślnego przewijania sieci, cukru, plotek) i zapisz dokładnie, jakie uczucie pojawia się pod spodem.',
        'Wykonaj ćwiczenie z lustrem lub dziennikiem: dokończ zdanie „Najbardziej wstydzę się przyznać, że pragnę…” bez cenzury i bez oceniania.',
        'Zadbaj o ciało w sposób uziemiony — intensywny spacer, zimny prysznic lub trening siłowy pomagają rozładować gęstą energię ognia bez autodestrukcji.',
      ],
      readingInSpreadTip:
        'W rozkładzie zestaw Diabła z kartami wokół: przy Kochankach ujawnia toksyczną namiętność lub zdradę, przy Siódemce i Dziewiątce Denarów obsesję materialną, przy Ósemce Mieczy samospełniającą się klatkę umysłu, natomiast przy Wieży lub Sądzie — gwałtowne, lecz uzdrawiające rozbicie niewoli.',
      reflectionQuestions: [
        'W której sprawie powtarzam sobie „nie mam wyjścia”, choć łańcuch jest w istocie luźny?',
        'Jaką potrzebę emocjonalną próbuję uciszyć przez swój nawyk, pracę lub przywiązanie?',
        'Gdzie oddałem swoją władzę innym w zamian za poczucie bezpieczeństwa lub aprobatę?',
        'Co przeraża mnie najbardziej w wizji stania się naprawdę wolnym?',
        'Jak mogę dziś wykorzystać moją ambicję i namiętność twórczo, nie raniąc siebie ani innych?',
      ],
      affirmation:
        'Widzę własny cień bez wstydu; zdejmuję iluzję przymusu i wybieram świadomą wolność.',
    },
  },

  {
    id: 'major-16',
    deckOrder: 16,
    slug: '16-wieza',
    name: 'Wieża',
    englishName: 'The Tower',
    alternateNames: ['Wieża Boga', 'Dom Boży', 'XVI Wieża'],
    searchAliases: [
      '16',
      'XVI',
      'wieża',
      'wieża boga',
      'dom boży',
      'piorun',
      'kryzys',
      'przełom',
      'katastrofa',
      'upadek',
      'szok',
      'olśnienie',
      'Mars',
      'Tower',
    ],
    arcana: 'major',
    suit: 'major',
    suitLabel: 'Wielkie Arkana',
    cardGroup: 'major',
    number: 16,
    numerologyBase: 7,
    romanNumeral: 'XVI',
    image: '/cards/major-16.jpg',
    motto: 'Piorun nie burzy tego, co prawdziwe — strąca jedynie koronę ze złudzeń, byśmy mogli znów dotknąć nieba.',
    keywords: {
      upright: [
        'nagły wstrząs',
        'upadek iluzji',
        'przełomowe olśnienie',
        'burzenie starych struktur',
        'prawda',
        'wyzwolenie przez kryzys',
        'reorganizacja',
      ],
      reversed: [
        'wewnętrzne trzęsienie',
        'lęk przed katastrofą',
        'uniknięcie ciosu',
        'odwlekanie nieuniknionego',
        'cichy rozpad',
        'opór przed prawdą',
        'strach przed zmianą',
      ],
      coreEssence:
        'Karta stanowi oś między bolesnym, lecz wyzwalającym wstrząsem prawdy burzącym fałszywe mury a wyczerpującym napięciem odwlekanego rozpadu.',
    },
    visualSymbolism: {
      sceneOverview:
        'Na szczycie stromej, nagiej skały wznosi się wysoka szara kamienna wieża odcięta od świata. W mrocznym nocnym niebie błyska potężny złoty piorun, który z ogłuszającą siłą uderza w blanki i zrzuca wielką złotą koronę z dachu budowli. Z trzech rozświetlonych okien buchają płomienie, a w ciemnym powietrzu widać dwadzieścia dwa złote płomyki w kształcie hebrajskiej litery jod. Z murów lecą głową w dół dwie bezradne postaci — kobieta i mężczyzna w bogatych szatach — spadając obok oderwanych bloków kamiennych ku twardej rzeczywistości.',
      elements: [
        {
          name: 'Złoty piorun roztrzaskujący szczyt',
          category: 'Kolory i światło',
          meaning:
            'Uosabia nagły błysk nieodpartej prawdy, interwencję losu albo szokujące odkrycie, które w jednej sekundzie unieważnia lata samooszukiwania.',
        },
        {
          name: 'Spadająca korona',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Symbol fałszywego ego, pychy, tytułu i poczucia nieomylności. Strącenie korony uczy pokory i przypomina, że ludzkie konstrukcje nie dorównują siłom natury ani ducha.',
        },
        {
          name: 'Dwie spadające postaci',
          category: 'Postacie i gesty',
          meaning:
            'To ta sama para, która wcześniej siedziała w pętach pod tronem Diabła. Kiedy nie zdjęli łańcuchów dobrowolnie, siła wyższa wysadziła więzienie w powietrze, wyrzucając ich ku wolności.',
        },
        {
          name: 'Dwadzieścia dwa złote płomyki (jod)',
          category: 'Kolory i światło',
          meaning:
            'Liczba dwadzieścia dwa odpowiada dwudziestu dwóm literom alfabetu hebrajskiego i Wielkim Arkanom. Nawet w środku pożaru spada deszcz duchowego światła i ukrytej łaski.',
        },
        {
          name: 'Szara wieża na nagiej skale',
          category: 'Tło i architektura',
          meaning:
            'Chłodna, wąska forteca zbudowana na kruchym fundamencie izolacji, kontroli i nieufności. Im wyżej została wzniesiona w oderwaniu od serca, tym głośniejszy jest jej upadek.',
        },
        {
          name: 'Ogień w trzech oknach na czarnym niebie',
          category: 'Kolory i światło',
          meaning:
            'Czerń tła potęguje grozę nocy, jednak płomienie oczyszczają wnętrze z zastarzałych kłamstw. Trzy okna nawiązują do jedności ciała, umysłu i ducha, przez które przechodzi prawda.',
        },
      ],
      colorPaletteMeaning:
        'Ostra opozycja głębokiej czerni, kamiennej szarości i gorejącej czerwieni oraz złota piorunów tworzy w analizie Skye Alexander najbardziej elektryzujący kontrast w całej talii. Czerwień ognia i niebiesko-czerwone szaty spadających postaci mówią o gwałtownej mobilizacji adrenaliny i o tym, że energia uwięziona zbyt długo w murach szuka gwałtownego ujścia.',
    },
    generalMeaning: {
      upright: {
        summary:
          'Wieża jest kartą nagłego, szokującego wstrząsu, który w jednej chwili przewraca pozornie stabilny porządek. Może przyjść jako bolesna wiadomość, zdrada wychodząca na jaw, nagłe rozstanie, utrata pracy, awaria albo gwałtowne przebudzenie świadomości. Choć pierwsze chwile budzą przerażenie i poczucie chaosu, Wieża zawsze niszczy wyłącznie to, co od dawna stało na kruchych fundamentach kłamstwa lub iluzji.',
        lifeSituation:
          'Plan, który wydawał się pewny, rozpada się z dnia na dzień. Ukrywana tajemnica wypływa na powierzchnię, zmieniając układ sił. Czasem sam uderzasz w stół po latach milczenia, mówiąc słowa, których nie da się już cofnąć. Z gruzów wyłania się jednak bezcenny dar: po raz pierwszy od dawna stoisz na twardym gruncie prawdy.',
        attitudesAndEnergy:
          'Energia Wieży jest szybka, niecierpliwa i bezlitosna dla półprawd. Nie pozwala na stopniową naprawę — przypomina operację chirurgiczną albo burzę letnią, po której powietrze staje się krystalicznie czyste. W chwili kryzysu najważniejsza jest obecność tu i teraz zamiast rozpaczliwego łapania spadających cegieł.',
        shadowOrWarning:
          'Gdy ból zaskoczenia odbiera trzeźwość, łatwo ulec panice lub destrukcyjnej złości i rozbić także te relacje czy zasoby, które ocalały. Z drugiej strony próba natychmiastowego odbudowania identycznej wieży na tym samym błędzie sprawi tylko, że piorun uderzy ponownie.',
      },
      reversed: {
        summary:
          'Odwrócona Wieża przyjmuje dwojakie oblicze: albo zapowiada uniknięcie najgorszej katastrofy w ostatniej chwili (i zamianę głośnego wybuchu w serię drobniejszych korekt), albo opisuje cichą, wewnętrzną implozję, w której człowiek ze strachu tłumi prawdę i żyje w ciągłym poczuciu zagrożenia. Czasem najcięższy dramat rozgrywa się w środku, bez śladu na zewnątrz.',
        blockagesAndDelays:
          'Kryzys wisi w powietrzu i nie daje spać, ale wszyscy udają, że nie widzą pęknięć w ścianie. Zamiast raz oczyścić atmosferę, napięcie przeciąga się tygodniami, drenując zdrowie i nerwy.',
        internalVsExternal:
          'Na zewnątrz straty mogą okazać się mniejsze, niż w twoich obawach, lub ograniczyć do opóźnień i usterek. Wewnątrz jednak wali się dotychczasowy światopogląd, rośnie lęk przed stratą kontroli albo poczucie, że nie możesz nikomu zaufać.',
        pathToBalance:
          'Nie czekaj na uderzenie pioruna — sam wykonaj kontrolowany demontaż tego, co niezdrowe. Powiedz niewygodną prawdę, zabezpiecz dokumenty i finanse, zadbaj o spokój układu nerwowego i przyjmij, że czasem jedyną stałą rzeczą jest Twoja zdolność wstawania z kolan.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Gdy grunt usuwa się spod nóg, przestań trzymać się sypiących się murów. Oddychaj spokojnie, chroń to, co naprawdę żywe, i pozwól kłamstwom opaść — niedługo zobaczysz, jak wiele masz teraz powietrza.',
        reversedAdvice:
          'Nie zamiataj pęknięć pod dywan. Jeśli wyczuwasz nadchodzącą burzę, wprowadź dziś uczciwe, odważne zmiany na własnych warunkach, zamiast czekać, aż życie wymusi je krzykiem.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'Karta często zapowiada gwałtowną kłótnię, ujawnienie zdrady lub tajemnicy, nagłe zerwanie albo przełomowy kryzys, który rozbija wygodną iluzję „szczęśliwego związku”. Bywa jednak, że po takiej szczerej burzy opadają wszystkie maski i para buduje relację po raz pierwszy na prawdzie — o ile fundament okaże się tego wart.',
        single:
          'Dla singli Wieża oznacza piorunujące spotkanie wywracające cały dotychczasowy porządek (czasem namiętne i niestabilne) albo nagłe uświadomienie sobie bolesnej prawdy o własnych schematach miłosnych, które nagle przestają działać.',
        feelingsAndIntentions:
          'Druga osoba przeżywa wstrząs, silne wzburzenie, gniew lub nagłe otrzeźwienie. Jej wyobrażenia o Tobie lub o samej sobie właśnie się rozsypały, dlatego reakcje mogą być gwałtowne, nieprzewidywalne lub zaskakująco bezpośrednie.',
        reversed:
          'Opisuje duszny związek pełen niewypowiedzianych pretensji wiszących jak bomba z opóźnionym zapłonem, ciągły lęk przed porzuceniem albo bolesne trwanie razem po kryzysie bez realnego naprawienia zaufania.',
      },
      workAndCareer: {
        currentPath:
          'W pracy grozi nagłe zwolnienie, upadek firmy, zmiana zarządu, awaria sprzętu, konflikt z szefem albo rewolucyjny pomysł, który unieważnia dotychczasową strategię. Jeśli budujesz karierę na miejscu sprzecznym z Twoją naturą, Wieża gwałtownie wypycha Cię ku właściwej ścieżce.',
        professionsAndRoles:
          'Karta odpowiada zawodom operującym w kryzysie i burzeniu starego: strażakom, ratownikom medycznym, saperom, inżynierom rozbiórek, chirurgom urazowym, specjalistom ds. zarządzania kryzysowego, kontrolerom bezpieczeństwa, programistom usuwającym krytyczne awarie oraz demaskatorskim dziennikarzom śledczym.',
        reversed:
          'Zwiastuje cichą destabilizację w firmie, przeciekanie plotek o restrukturyzacji, strach przed utratą stanowiska i powolny rozpad morale zespołu, gdy wszyscy boją się zadać otwarte pytanie.',
      },
      finances: {
        upright:
          'Przestrzega przed nieoczekiwanymi stratami, pęknięciem bańki inwestycyjnej, kosztowną awarią domu czy samochodu lub nagłym załamaniem niepewnego źródła dochodu. Uczy posiadania poduszki finansowej i niebudowania majątku na spekulacji.',
        reversed:
          'Sygnał, że udało się w porę uniknąć bankructwa lub wielkiego błędu, choć skutki napięcia nadal są odczuwalne. Zachęca do natychmiastowej restrukturyzacji wydatków i ubezpieczenia najważniejszych aktywów.',
      },
      spiritualDevelopment: {
        upright:
          'Wieża jest błyskawicą przebudzenia (satori), która w ułamku sekundy niszczy fałszywy obraz samego siebie i przestarzałe dogmaty. To bolesne, ale absolutnie wyzwalające zrzucenie duchowej pychy: człowiek po raz pierwszy czuje kruchość i wielkość istnienia.',
        reversed:
          'Opisuje kryzys wiary, głębokie zagubienie światopoglądowe oraz strach przed odpuszczeniem bezpiecznych schematów myślenia, które już nie wyjaśniają rzeczywistości. Prawdziwe światło wchodzi właśnie przez szczeliny.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'W ujęciu energetycznym wiąże się z nagłym wyładowaniem napięcia: skokami ciśnienia, bólami głowy i migrenami, stanami zapalnymi, nagłym wyczerpaniem lub przeciążeniem układu nerwowego (wpływ Marsa). Przypomina też o ostrożności w ruchu i pracy fizycznej. Jako karta symboliczna nie stawia diagnozy, lecz wskazuje na konieczność szybkiego zatrzymania stresu i dbania o bezpieczeństwo organizmu.',
      },
      personAndPlaces: {
        personProfile:
          'Osoba wybuchowa, charyzmatyczna, bezkompromisowa i całkowicie nieprzewidywalna. Potrafi jednym zdaniem rozbić iluzję i przyspieszyć konieczne zmiany; bywa genialnym reformatorem. W cieniu — choleryk, niszczyciel, fanatyk albo człowiek pogrążony w ciągłym kryzysie.',
        placesAndSituations:
          'Wieże, drapacze chmur, place rozbiórek, miejsca dotknięte burzą lub awarią, pogotowia ratunkowe, strefy gwałtownych konfliktów oraz każda sytuacja nagłego olśnienia, szoku lub nieodwracalnej zmiany planu.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Ogień',
      elementDetail: {
        name: 'Ogień',
        quality: 'Gwałtowny, oczyszczający ogień błyskawicy i Marsa',
        explanation:
          'To najbardziej nieokiełznana forma Ognia w Wielkich Arkanach: elektryczny impuls rozrywający zamknięte struktury. Nie grzeje łagodnie jak kominek — oczyszcza teren jednym błyskiem, aby nowa ziemia mogła przyjąć światło.',
      },
      astrology: {
        correspondence: 'Mars',
        modalityOrSeason: 'Energia działania, konfliktu, gwałtownego przerwania i odwagi',
        explanation:
          'Czerwona planeta włada żelazem, ogniem, impulsem bojowym i chirurgicznym cięciem. W Wieży energia Marsa nie pozwala dłużej znosić nieprawdy — niszczy skorupę, nawet kosztem chwilowych ran, by uwolnić zablokowaną witalność.',
      },
      numerology: {
        numberLabel: '16 → 7',
        explanation:
          'Szesnastka bywa w numerologii karmicznej liczbą upadku pychy i koniecznego przebudzenia. Redukuje się do siódemki (1 + 6 = 7) — liczby wnikliwego umysłu, wiary i duchowej prawdy: kryzys Wieży odsyła człowieka do pytań o sens, którego nie zniszczy żadna burza.',
      },
      kabbalah: {
        pathOrSephira: 'Ścieżka 27 (łącząca Necach z Hod)',
        hebrewLetterOrWorld: 'Pe (פ) — usta, słowo, krzyk',
        explanation:
          'Litera Pe symbolizuje otwarte usta — wypowiedzianą wreszcie prawdę, która rozbija milczenie i fałsz. Łączy namiętność emocji (Necach) z logiczną strukturą rozumu (Hod), pokazując, że ich rozstrojenie prowadzi do wybuchu, ale także do uwolnienia głosu.',
      },
      polarityAndTiming: {
        polarity: 'Yang (aktywna)',
        divinatoryTiming:
          'Nagłe, natychmiastowe, bez zapowiedzi — moment przełomu, który zmienia obraz sytuacji z godziny na godzinę lub w ciągu kilku dni.',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Niszczyciel Złudzeń / Przebudzenie',
          description:
            'Gwałtowny impuls nieświadomości, który burzy zbyt sztywną i nieszczerą Personę, gdy człowiek zbyt długo ignorował subtelniejsze ostrzeżenia losu.',
        },
        {
          name: 'Pycha (Hybris)',
          description:
            'Archetypowa przestroga przed przekonaniem, że ego jest ponad prawami natury, czasu i innych ludzi.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Wieża Babel',
          tradition: 'Tradycja biblijna',
          connection:
            'Ludzka ambicja sięgnięcia nieba za wszelką cenę kończy się pomieszaniem języków i rozpadem budowli, rozpraszając ludzi na nowo po świecie.',
        },
        {
          figureOrMyth: 'Piorun Zeusa i upadek Faetona',
          tradition: 'Mitologia grecka',
          connection:
            'Królewski grom strącający zbyt pewnych siebie śmiertelników, którzy sięgają po rydwan słońca bez pokory i umiaru.',
        },
        {
          figureOrMyth: 'Ragnarök (zmierzch bogów)',
          tradition: 'Mitologia nordycka',
          connection:
            'Ogień i rozpad starego świata nie są absolutnym końcem, lecz niezbędnym oczyszczeniem poprzedzającym pojawienie się nowej, zielonej ziemi.',
        },
      ],
      culturalAndPsychologicalContext:
        'Choć Wieża budzi najwięcej lęku spośród kart Tarota, w psychoterapii i tradycji wschodniej odpowiada momentowi katarsis i zburzenia „fałszywego ja”. Często po miesiącach od uderzenia ludzie przyznają, że właśnie ten przerażający dzień był początkiem ich pierwszego naprawdę uczciwego życia — prowadzącego wprost ku ciszy karty Gwiazdy.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'Zrób bezlitosny przegląd „pęknięć”: w której relacji, umowie lub nawyku od miesięcy udajesz, że wszystko jest w porządku? Nazwij to jednym zdaniem na głos lub w dzienniku.',
        'W sytuacji szoku lub gniewu wykonaj natychmiastowe uziemienie: stań boso lub mocno dociśnij stopy do podłogi, ochlap twarz zimną wodą i skup się wyłącznie na trzech najbliższych faktach.',
        'Po emocjonalnej burzy świadomie odpuść chęć natychmiastowego naprawiania wszystkiego — najpierw uprzątnij teren i policz, co naprawdę ocalało.',
      ],
      readingInSpreadTip:
        'Sprawdź zawsze, co pojawia się po Wieży: karta Gwiazdy, Słońca lub Świata dowodzi, że szok przynosi szybkie i piękne uzdrowienie; Piątka lub Dziesiątka Mieczy wskazuje na bolesny konflikt i konieczność wyjścia ze sporu; Asy obiecują natychmiastowy, czysty start na pustej ziemi.',
      reflectionQuestions: [
        'Jakie wcześniejsze, cichsze ostrzeżenia zignorowałem w tej sytuacji?',
        'Co budowałem na fundamencie pozorów, obawiając się przyznać do prawdy?',
        'Jeśli wszystko, co kruche, miałoby teraz runąć — co ze mnie pozostanie nietknięte?',
        'Jaką jedną odważną prawdę mogę wypowiedzieć dzisiaj, zanim napięcie wybuchnie samo?',
        'W jaki sposób ten kryzys wypycha mnie wreszcie ku większej autentyczności?',
      ],
      affirmation:
        'Nawet w środku burzy pozostaję bezpieczny; to, co odpada, uwalnia miejsce na moją prawdę.',
    },
  },

  {
    id: 'major-17',
    deckOrder: 17,
    slug: '17-gwiazda',
    name: 'Gwiazda',
    englishName: 'The Star',
    alternateNames: ['XVII Gwiazda', 'Gwiazdy'],
    searchAliases: [
      '17',
      'XVII',
      'gwiazda',
      'gwiazdy',
      'nadzieja',
      'inspiracja',
      'uzdrowienie',
      'spokój',
      'wiara',
      'natchnienie',
      'ibis',
      'Wodnik',
      'Star',
    ],
    arcana: 'major',
    suit: 'major',
    suitLabel: 'Wielkie Arkana',
    cardGroup: 'major',
    number: 17,
    numerologyBase: 8,
    romanNumeral: 'XVII',
    image: '/cards/major-17.jpg',
    motto: 'Po najgłośniejszej burzy niebo zawsze odzyskuje swoją ciszę, a w człowieku rodzi się cicha pewność, że jest prowadzony.',
    keywords: {
      upright: [
        'nadzieja',
        'uzdrowienie',
        'inspiracja',
        'spokój ducha',
        'odnowa',
        'autentyczność',
        'zaufanie przyszłości',
      ],
      reversed: [
        'zwątpienie',
        'zniechęcenie',
        'pesymizm',
        'utrata weny',
        'brak wiary w siebie',
        'puste marzenia',
        'dystans emocjonalny',
      ],
      coreEssence:
        'Oś karty rozciąga się między świetlistą ufnością, która czerpie inspirację wprost ze źródła po trudnej nocy, a znużonym zwątpieniem przesłaniającym widok gwiazd.',
    },
    visualSymbolism: {
      sceneOverview:
        'W cichą, przejrzystą noc na oryginalnej ilustracji z 1909 roku naga młoda kobieta klęczy na jednym kolanie na zielonym brzegu czystej sadzawki, drugą stopę opierając lekko na powierzchni wody, jakby nie miała ciężaru. Z dwóch czerwonych glinianych dzbanów wylewa nieustannie lśniące strumienie: jeden dzban zasila taflę wody, tworząc spokojne kręgi, drugi rozlewa się na suchą ziemię pięcioma drobnymi strużkami. Nad jej głową na bladoniebieskim niebie płonie potężna złota ośmioramienna gwiazda otoczona siedmioma mniejszymi białymi gwiazdami. W oddali wznoszą się łagodne fioletowo-błękitne góry, a na samotnym drzewie po prawej stronie siedzi ciemny ptak — święty ibis. W tej talii postać okrywa jasna lniana szata.',
      elements: [
        {
          name: 'Wielka ośmioramienna gwiazda i siedem mniejszych gwiazd',
          category: 'Kolory i światło',
          meaning:
            'Centralna gwiazda (kojarzona z Syriuszem lub Wenus jako Gwiazdą Zaranną) symbolizuje jedność kosmicznego przewodnictwa i intuicji. Siedem mniejszych gwiazd odzwierciedla siedem czakr, siedem klasycznych planet oraz harmonię między niebem a ciałem.',
        },
        {
          name: 'Ptak ibis siedzący na drzewie',
          category: 'Przyroda i zwierzęta',
          meaning:
            'Święty ibis egipskiego boga Thota reprezentuje mądrość umysłu, pamięć, uważność i zdolność wzniesienia się ponad ciężar ziemi. Jego obecność przypomina o darze pisania, nauki i duchowej przenikliwości.',
        },
        {
          name: 'Dwie gliniane wazy przelewające wodę',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Woda wracająca do sadzawki odżywia niewyczerpane źródło podświadomości, natomiast strumień wylany na ziemię rozdziela się na pięć strużek odpowiadających pięciu zmysłom człowieka — inspiracja musi nawadniać codzienny świat.',
        },
        {
          name: 'Nagość i postawa kobiety nad brzegiem',
          category: 'Postacie i gesty',
          meaning:
            'Po zburzeniu murów Wieży nie ma już czego ukrywać. Nagość oznacza czystą autentyczność, bezbronność i zgodę na bycie sobą; stopa niezatopiona w wodzie wskazuje na lekkość wiary i harmonię ze światem uczuć.',
        },
        {
          name: 'Zielone wzgórza i odległe góry',
          category: 'Tło i architektura',
          meaning:
            'Łagodny krajobraz stanowi kojący kontrast dla nagich skał z karty Wieży. Żyzna zieleń obiecuje powolny, naturalny wzrost oraz spokojną regenerację po przejściach.',
        },
        {
          name: 'Bladobłękitne niebo i złocista poświata',
          category: 'Kolory i światło',
          meaning:
            'Zamiast gęstej czerni nocy niebo ma przejrzysty, chłodny odcień błękitu — to chwila tuż przed świtem. Złoto gwiazd wnosi ciepło nadziei, która nie oślepia, lecz delikatnie wskazuje kierunek.',
        },
      ],
      colorPaletteMeaning:
        'Chłodny błękit nieba i wody łączy się tutaj ze spokojną zielenią łąk, ziemistą czerwienią glinianych dzbanów oraz ciepłym złotem gwiazd. W wykładni Skye Alexander paleta ta uosabia uzdrowienie serca, jasność umysłu Wodnika i ciche błogosławieństwo dla dalszej drogi.',
    },
    generalMeaning: {
      upright: {
        summary:
          'Gwiazda jest jednym z najpiękniejszych znaków pocieszenia, nadziei i odnowy w całym Tarocie. Pojawia się po burzy, by szepnąć: „najgorsze już za tobą, teraz możesz spokojnie oddychać”. Przynosi uzdrowienie duszy i ciała, przypływ natchnienia, wiarę w sens przyszłości oraz głębokie poczucie, że wszechświat sprzyja Twoim szczerym marzeniom.',
        lifeSituation:
          'W codzienności karta zapowiada spokojny okres rekonwalescencji, pojednania, twórczego rozkwitu lub pojawienie się szansy, na którą długo się czekało. To idealny czas na formułowanie dalekosiężnych planów, dzielenie się talentem ze światem, pracę w internecie i mediach oraz wychodzenie do ludzi bez udawania.',
        attitudesAndEnergy:
          'Energia Gwiazdy jest lekka, hojna i pozbawiona gorączkowego przymusu. Kobieta przelewa wodę nie po to, by coś na siłę gromadzić, lecz z ufnością, że źródło nigdy nie wyschnie. Taka sama postawa przyciąga teraz właściwych ludzi i sprzyjające okoliczności.',
        shadowOrWarning:
          'Jedynym cieniem prostej Gwiazdy bywa zbytnie bujanie w obłokach lub naiwność wobec osób, które nie dzielą Twojej czystości intencji. Nadzieja powinna nawadniać realną ziemię — jak drugi dzban — nie zaś rozmywać się w samych marzeniach.',
      },
      reversed: {
        summary:
          'Odwrócona Gwiazda mówi o chwilowym wygaśnięciu nadziei, wypaleniu twórczym, pesymizmie i utracie połączenia z własną intuicją. Człowiek patrzy w ziemię zamiast w niebo i odnosi wrażenie, że wysiłek nie ma sensu, a szczęście jest zarezerwowane dla innych. Czasem sygnalizuje również chłód emocjonalny i zamykanie się przed bliskością ze strachu przed kolejnym rozczarowaniem.',
        blockagesAndDelays:
          'Projekty twórcze i marzenia stają w miejscu, ponieważ brakuje wiary w siebie lub odwagi do pokazania się światu. Możliwe jest również nadmierne rozpamiętywanie niedawnych strat z etapu Wieży.',
        internalVsExternal:
          'Na zewnątrz świat bywa chłodny lub niewdzięczny wobec Twojej szczerości, co wzmacnia poczucie osamotnienia. Wewnątrz dominuje krytyk podpowiadający, że nie zasługujesz na spokój, a każda dobra chwila szybko się skończy.',
        pathToBalance:
          'Nie zmuszaj się na siłę do sztucznego optymizmu — po prostu daj sobie czułe wsparcie i wróć do małych źródeł radości: muzyki, natury, wody, pisania. Gdy zaczniesz podlewać własną ziemię drobnymi gestami życzliwości, gwiazdy na nowo staną się widoczne.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Otwórz się dzisiaj na dobrą wiadomość, inspirację i pomoc. Bądź sobą, podziel się swoją wizją z innymi i zaufaj, że nawet jeśli jeszcze nie widzisz całego planu, idziesz pod szczęśliwą gwiazdą.',
        reversedAdvice:
          'Nie pozwól, by chwilowe zmęczenie przekonało Cię do porzucenia marzeń. Zrób dziś coś małego, co odżywia duszę i przypomina o Twojej wartości — nadzieja wraca krok po kroku.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'Zwiastuje spokojną, czystą i uzdrawiającą bliskość. Po trudniejszym czasie para wraca do łagodności, szczerej rozmowy i wspólnego snucia marzeń o przyszłości. Relacja opiera się na wzajemnym zaufaniu, przestrzeni dla indywidualności oraz poczuciu bycia akceptowanym bez masek.',
        single:
          'Dla singli Gwiazda jest wspaniałym omenem spotkania kogoś wyjątkowego, kto pojawia się naturalnie — często w internecie, na warsztatach rozwojowych, w grupie przyjaciół o podobnych ideałach lub w podróży. To miłość przynosząca spokój, nie burzę.',
        feelingsAndIntentions:
          'Druga osoba darzy Cię ciepłym podziwem, czystą sympatią i nadzieją na piękną przyszłość. Widzi w Tobie kogoś wyjątkowego i inspirującego; jej intencje są szczere, przyjazne i otwarte na stopniowe pogłębianie więzi.',
        reversed:
          'Sygnalizuje emocjonalny chłód, rozczarowanie ideałem, poczucie dystansu albo związek utrzymywany bardziej w sferze wyobrażeń (np. znajomość na odległość bez realnych spotkań) niż w żywej codzienności.',
      },
      workAndCareer: {
        currentPath:
          'Zapowiada powrót inspiracji, rozgłos, uznanie dla kreatywnych pomysłów oraz płynny rozwój projektów związanych z komunikacją, nowoczesnymi technologiami i pracą dla szerszej społeczności. To idealna karta dla osób poszukujących pracy zgodnej z powołaniem — droga zaczyna się przejaśniać.',
        professionsAndRoles:
          'Wodnikowa energia Gwiazdy wspiera astronomów, astrologów, artystów, projektantów, twórców internetowych, programistów, dziennikarzy, ekologów, specjalistów od PR, działaczy humanitarnych, terapeutów holistycznych, hydroterapeutów oraz wizjonerskich innowatorów.',
        reversed:
          'Ostrzega przed brakiem weny, wypaleniem, rozminięciem się z oczekiwaniami odbiorców, nieumiejętnością wypromowania własnych talentów albo nierealistycznym biznesplanem bez praktycznych fundamentów.',
      },
      finances: {
        upright:
          'Przynosi poprawę nastroju finansowego, powolną stabilizację po trudnościach, wsparcie z zewnątrz lub pojawienie się obiecującego pomysłu na przyszłe dochody. To nie natychmiastowa wygrana w loterii, lecz spokojne budowanie dobrobytu zgodnego z własnymi wartościami.',
        reversed:
          'Zwraca uwagę na zbyt optymistyczne kalkulacje, odkładanie konkretnych działań na „kiedyś” albo frustrację z powodu wolniejszego napływu gotówki. Postaw na urealnienie planu i cierpliwe oszczędzanie.',
      },
      spiritualDevelopment: {
        upright:
          'Otwiera czysty kanał intuicji, natchnienia, kontaktu z wyższym przewodnictwem i głębokiego wyciszenia umysłu. Gwiazda pomaga odnaleźć osobiste powołanie, uczy bezinteresownego dzielenia się światłem oraz wspiera pracę z czakrami i wizualizacją.',
        reversed:
          'Mówi o kryzysie wiary, chwilowym poczuciu „ciszy z góry” lub oddzieleniu od własnej boskości. Gdy przestajesz słyszeć intuicję, nie oznacza to, że Cię opuściła — czasem po prostu prosi o odpoczynek i ciszę.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'To znakomita karta powrotu do sił i regeneracji: sprzyja łagodnemu leczeniu, terapii wodą, relaksacji, dobremu nawodnieniu i oczyszczeniu organizmu. Symbolicznie wiąże się z układem nerwowym, krążeniem w kończynach dolnych (kostki i łydki Wodnika) oraz skórą. W ujęciu symbolicznym nie zastępuje konsultacji lekarskiej, ale niesie silne przesłanie ufności w zdolność organizmu do samonaprawy.',
      },
      personAndPlaces: {
        personProfile:
          'Osoba szczera, serdeczna, idealistyczna i niezależna; potrafi wlać nadzieję jednym uśmiechem. Ceni wolność, przyjaźń, autentyczność i oryginalne myślenie. W cieniu bywa zdystansowana emocjonalnie, bujająca w obłokach lub nadmiernie wrażliwa na krytykę.',
        placesAndSituations:
          'Miejsca nad czystą wodą, źródła, uzdrowiska, obserwatoria astronomiczne, otwarte przestrzenie pod nocnym niebem, pracownie artystyczne i spotkania społeczności internetowych oraz sytuacje pojednania, olśnienia i odzyskiwania nadziei.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Powietrze',
      elementDetail: {
        name: 'Powietrze',
        quality: 'Stałe, klarowne, niosące wizję przyszłości i ideały wspólnoty',
        explanation:
          'Choć na obrazie dominuje woda, w astrologii tarotowej Gwiazda przynależy do powietrznego znaku Wodnika (Nosiciela Wody). Powietrze rozprasza mgłę lęku po Wieży i zamienia emocje w czystą inspirację, ideę i przesłanie przekazywane ludzkości.',
      },
      astrology: {
        correspondence: 'Wodnik',
        modalityOrSeason: 'Znak stały, środek zimy',
        explanation:
          'Wodnik, współrządzony przez Urana i Saturna, spogląda daleko poza horyzont teraźniejszości. Symbolizuje postęp, przyjaźń, równość, niezależność ducha oraz pragnienie, by własny talent służył nie tylko ego, lecz także całemu światu.',
      },
      numerology: {
        numberLabel: '17 → 8',
        explanation:
          'Siedemnastka jest liczbą obietnicy i duchowego szczęścia po próbie. Redukuje się do ósemki (1 + 7 = 8) — liczby nieskończonego przepływu, równowagi dawania i brania oraz siły regeneracji, co pięknie oddaje nieprzerwany nurt przelewany z dzbanów.',
      },
      kabbalah: {
        pathOrSephira: 'Ścieżka 28 (łącząca Necach z Jesod)',
        hebrewLetterOrWorld: 'Cade (צ) — haczyk na ryby, medytacja, sprawiedliwy',
        explanation:
          'Na Drzewie Życia ścieżka Cade łączy sferę emocji i witalności (Necach) ze zwierciadłem podświadomości i wyobraźni (Jesod). Jest nazywana „Inteligencją Naturalną” — jak haczyk wydobywający mądrość z głębi, tak medytacja pod gwiazdami wyławia czystą wizję.',
      },
      polarityAndTiming: {
        polarity: 'Yang (aktywna)',
        divinatoryTiming:
          'Sezon Wodnika (ok. 20 stycznia – 18 lutego), pora nocna i świt; nadzieja i uzdrowienie rozwijają się spokojnie, lecz pewnie w nadchodzących tygodniach i miesiącach.',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Anima / Muza Inspiracji',
          description:
            'Czysta kobieca zasada intuicji i wdzięku, która łączy świadome ego ze źródłem nieświadomej twórczości bez przemocy i lęku.',
        },
        {
          name: 'Uzdrowiciel / Wizjoner',
          description:
            'Archetyp odnowy i perspektywy przyszłości, potrafiący dostrzec sens oraz piękno również po bolesnym doświadczeniu straty.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Nut i Thot',
          tradition: 'Mitologia egipska',
          connection:
            'Bogini nieba Nut usypana gwiazdami otaczała świat ochronnym sklepieniem, a ibis Thota (widoczny na drzewie) strzegł świętej wiedzy, astronomii i uzdrawiających słów.',
        },
        {
          figureOrMyth: 'Nadzieja (Elpis) na dnie puszki Pandory',
          tradition: 'Mitologia grecka',
          connection:
            'Kiedy wszystkie nieszczęścia Wieży rozleciały się po świecie, na samym dnie została cicha, niezniszczalna nadzieja pozwalająca ludziom zaczynać od nowa.',
        },
        {
          figureOrMyth: 'Gwiazda Betlejemska / Gwiazda Zaranna',
          tradition: 'Tradycja biblijna i bliskowschodnia',
          connection:
            'Światło przewodnie w najciemniejszą porę roku, zwiastujące narodziny nowego początku i prowadzące wędrowców z dalekich krain do celu.',
        },
      ],
      culturalAndPsychologicalContext:
        'W psychologii odporności psychicznej (rezyliencji) Gwiazda odpowiada momentowi odzyskania sensu i zaufania po traumie. Kiedy człowiek przestaje zakładać zbroję i wstydzić się własnej kruchości, pojawia się autentyczne połączenie z życiem — nie naiwne, lecz wywalczone świadomością.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'Wieczorem wyjdź na chwilę pod otwarte niebo lub stań przy oknie, weź pięć spokojnych oddechów i wypowiedz jedno ciche życzenie płynące z serca, nie z lęku.',
        'Stwórz własną „mapę gwiazd” na kartce: zapisz trzy rzeczy, które dają Ci dzisiaj nadzieję, i jeden talent, którym możesz bezinteresownie podzielić się w tym tygodniu.',
        'Zadbaj o kontakt z czystą wodą — ciepła kąpiel z solą, spokojny prysznic lub spacer nad rzeką symbolicznie oczyszczają pole po burzach.',
      ],
      readingInSpreadTip:
        'Gwiazda niezwykle silnie łagodzi sąsiedztwo trudnych kart (np. Dziewiątki Mieczy czy Wieży), obiecując, że rana się zagoi. Z Słońcem i Światem tworzy konstelację wielkiego spełnienia, przy Księżycu pogłębia dar intuicji i snów, a przy Ósemce Denarów zamienia marzenie w konkretne dzieło.',
      reflectionQuestions: [
        'W jakiej sprawie najbardziej potrzebuję dziś odzyskać wiarę, że może być dobrze?',
        'Gdzie wciąż chowam się za zbroją, choć niebezpieczeństwo już minęło?',
        'W jaki sposób mogę wylać trochę mojej inspiracji na konkretną, codzienną ziemię?',
        'Jaką prawdę o sobie pokazuję innym bez strachu — i jak się z tym czuję?',
        'Które marzenie przetrwało wszystkie moje dotychczasowe burze?',
      ],
      affirmation:
        'Oddycham spokojnie pod życzliwym niebem; ufam mojej intuicji i pozwalam sobie na uzdrowienie.',
    },
  },

  {
    id: 'major-18',
    deckOrder: 18,
    slug: '18-ksiezyc',
    name: 'Księżyc',
    englishName: 'The Moon',
    alternateNames: ['XVIII Księżyc'],
    searchAliases: [
      '18',
      'XVIII',
      'księżyc',
      'iluzja',
      'lęk',
      'intuicja',
      'sny',
      'podświadomość',
      'niepewność',
      'tajemnica',
      'wilk',
      'rak',
      'Ryby',
      'Moon',
    ],
    arcana: 'major',
    suit: 'major',
    suitLabel: 'Wielkie Arkana',
    cardGroup: 'major',
    number: 18,
    numerologyBase: 9,
    romanNumeral: 'XVIII',
    image: '/cards/major-18.jpg',
    motto: 'W blasku księżyca cienie rosną ponad miarę, lecz to w tej samej nocy śpią najgłębsze odpowiedzi intuicji.',
    keywords: {
      upright: [
        'intuicja',
        'iluzja',
        'podświadomość',
        'niepewność',
        'sny i przeczucia',
        'ukryte lęki',
        'nocna droga',
      ],
      reversed: [
        'rozproszenie mgły',
        'ujawnienie prawdy',
        'ustąpienie lęku',
        'dezorientacja',
        'tłumienie emocji',
        'koszmary i urojenia',
        'wyjście z chaosu',
      ],
      coreEssence:
        'Oś karty rozgrywa się między mądrym wsłuchaniem się w tajemniczy głos snów i intuicji a zagubieniem w labiryncie lęków, złudzeń i półprawd.',
    },
    visualSymbolism: {
      sceneOverview:
        'Na jednej z najbardziej hipnotycznych ilustracji Pameli Colman Smith z 1909 roku wielka złocista tarcza Księżyca łączy w sobie pełnię, półksiężyc i spokojne, zamyślone oblicze spoglądające w dół na nocny krajobraz. Z nieba opada piętnaście złotych kropel w kształcie hebrajskiej litery jod, nasycając mroczne powietrze tajemniczą rosą. Z błękitnej sadzawki na pierwszym planie wypełza czerwonawy rak (lub homar), kierując się ku wąskiej żółto-zielonej drodze wijącej się pomiędzy wyjącym psem a dzikim wilkiem. Dalej ścieżka przechodzi między dwiema szarymi prostokątnymi wieżami strażniczymi i ginie w błękitno-fioletowych górach na horyzoncie.',
      elements: [
        {
          name: 'Księżyc z obliczem łączącym pełnię i półksiężyc',
          category: 'Kolory i światło',
          meaning:
            'Podwójna faza przypomina o zmienności nastrojów, rytmie przypływów i odpływów oraz o tym, że w świetle odbitym nigdy nie widzimy wszystkich barw rzeczywistości. Zamknięte oczy twarzy patrzą w głąb podświadomości.',
        },
        {
          name: 'Wyjący pies i dziki wilk',
          category: 'Przyroda i zwierzęta',
          meaning:
            'Dwa psy stojące po przeciwnych stronach drogi uosabiają oswojoną i dziką naturę człowieka — nawyki cywilizacji oraz pierwotny instynkt. Obie strony reagują niespokojnie na nieznane, nawołując duszę ku tajemnicy nocy.',
        },
        {
          name: 'Rak (homar) wychodzący z sadzawki',
          category: 'Przyroda i zwierzęta',
          meaning:
            'Dawny mieszkaniec głębin symbolizuje wyparte wspomnienia, najgłębsze instynkty oraz ewolucyjną wędrówkę świadomości z wód nieświadomości ku suchej ziemi — twardy pancerz chroni wrażliwe wnętrze.',
        },
        {
          name: 'Dwie szare wieże po obu stronach ścieżki',
          category: 'Tło i architektura',
          meaning:
            'Brama przejścia między znanym a nieznanym, strzeżąca granicy świadomości (echo kolumn Arcykapłanki i bramy z karty Śmierci). Ostrzegają przed zagubieniem między skrajnościami.',
        },
        {
          name: 'Kręta droga zmierzająca ku odległym górom',
          category: 'Tło i architektura',
          meaning:
            'Nie jest to prosta autostrada, lecz wijąca się ścieżka inicjacji w półmroku. Symbolizuje długą podróż psyche ku duchowemu wglądowi, na której każdy krok podejmuje się w niepełnym świetle.',
        },
        {
          name: 'Piętnaście złotych kropel jod',
          category: 'Kolory i światło',
          meaning:
            'Delikatny deszcz złotych iskierek spływający między niebem a ziemią to duchowa rosa (liczba 15 łączy się też z cieniem Diabła i cyklem faz księżyca). Zapewnia, że nawet w ciemnej nocy dusza otrzymuje subtelne światło.',
        },
      ],
      colorPaletteMeaning:
        'Nasycony granat nieba i wody przeplata się z bladą szarością wież, przygaszoną żółcią ścieżki i czerwienią skorupiaka. W ujęciu Skye Alexander chłodne odcienie nocy wyostrzają emocje i fantazję, a złocista poświata Księżyca ostrzega, by nie mylić srebrzystego odbicia z pełną prawdą dziennego światła.',
    },
    generalMeaning: {
      upright: {
        summary:
          'Księżyc wprowadza w strefę półmroku, tajemnicy, wzmożonej intuicji i niejasności. Fakty wymykają się logice, informacje bywają niepełne lub zniekształcone plotkami, a wyobraźnia łatwo wyolbrzymia zarówno lęki, jak i nadzieje. Zamiast forsować decyzje po omacku, karta prosi, byś zatrzymał się w nocy, słuchał snów, ciała oraz subtelnych przeczuć i poczekał na świt Słońca.',
        lifeSituation:
          'Możesz odnosić wrażenie, że ktoś nie mówi Ci całej prawdy, że sytuacja zmienia się z dnia na dzień niczym przypływ albo że dawne wspomnienia wracają niespodziewanie przed snem. To znakomity czas na twórczość, psychoterapię, pracę z podświadomością i medytację — natomiast trudniejszy na podpisywanie ryzykownych umów czy wydawanie nieodwołalnych wyroków.',
        attitudesAndEnergy:
          'Aura Księżyca jest hipnotyczna, zmienna i bardzo wrażliwa na nastroje otoczenia. Jak zwierciadło wody potrafi odbić piękno gwiazd, lecz najmniejszy podmuch zniekształca obraz. Wymaga ostrożnego rozróżniania: co jest głosem spokojnej intuicji, a co — głośną projekcją lęku.',
        shadowOrWarning:
          'Najgłębszym cieniem karty są paranoja, samooszukiwanie, plotki, manipulacja i uleganie lękom niemającym oparcia w faktach. Jeśli wpatrujesz się w mgłę zbyt długo, zaczynasz widzieć w zwykłych krzakach potwory.',
      },
      reversed: {
        summary:
          'Odwrócony Księżyc przynosi stopniowe przejaśnienie mgły — ukryta prawda wychodzi na światło dzienne, męczące niepokoje słabną i zaczynasz rozumieć, co naprawdę budziło lęk. W drugim wariancie (gdy napięcie długo było tłumione) może oznaczać gwałtowne nasilenie lęków, bezsenność, oszukiwanie samego siebie albo celowe zatajanie prawdy.',
        blockagesAndDelays:
          'Niejasne komunikaty, niedopowiedzenia lub niechęć do otwartej rozmowy przedłużają atmosferę podejrzliwości. Prawda powoli przebija się jednak przez zasłonę milczenia.',
        internalVsExternal:
          'Na zewnątrz maski opadają i nieporozumienia zaczynają się wyjaśniać. Wewnątrz człowiek uczy się odróżniać własne emocjonalne rany od tego, co faktycznie dzieje się w teraźniejszości.',
        pathToBalance:
          'Weryfikuj fakty za dnia, zamiast wierzyć nocnym scenariuszom. Zapisuj sny i lęki na papierze, rozmawiaj z zaufaną, trzeźwo myślącą osobą i unikaj podejmowania życiowych decyzji w środku nocy lub pod wpływem silnych wahań nastroju.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Ufaj swojej intuicji, ale sprawdzaj fakty dwukrotnie. Nie naciskaj dziś na natychmiastową jasność — zapisz sny i emocje, a wielkie rozstrzygnięcia odłóż, aż opadnie mgła.',
        reversedAdvice:
          'Nazwij swój lęk po imieniu i sprawdź, czy naprawdę ma oparcie w rzeczywistości. Korzystaj z pierwszych promieni jasności, by wyjaśnić niedomówienia i porzucić niepotrzebne domysły.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'Księżyc sygnalizuje czas emocjonalnej wrażliwości, niedopowiedzeń, sekretów lub nieuzasadnionej zazdrości. Partnerzy mogą projektować na siebie dawne lęki z poprzednich związków albo bać się pokazać prawdziwe uczucia. Czasem karta zapowiada jednak piękną, niemal telepatyczną więź romantyczną, o ile panuje szczerość.',
        single:
          'Uwaga na idealizowanie nowo poznanej osoby! Pod wpływem uroku księżycowej nocy łatwo zakochać się we własnym wyobrażeniu zamiast w realnym człowieku. Karta bywa też znakiem tajemnego zauroczenia albo powrotu wspomnień dawnej miłości.',
        feelingsAndIntentions:
          'Uczucia drugiej osoby są silne, złożone, pełne wahań i niepewności — może sama do końca nie rozumieć, czego chce, albo ukrywać swoje prawdziwe motywy za zasłoną niejasnych sygnałów i zmiennego zachowania.',
        reversed:
          'Oznacza wyjście na jaw tajemnic lub kłamstw, rozwianie bezpodstawnych podejrzeń, koniec gry w niedomówienia albo potrzebę uwolnienia się z toksycznej iluzji i zobaczenia partnera takim, jaki jest naprawdę.',
      },
      workAndCareer: {
        currentPath:
          'W pracy panuje niepewność, brak jasnych wytycznych, kuluarowe rozmowy albo zmienne obietnice przełożonych. Nie jest to najlepszy moment na podpisywanie umów bez dokładnego sprawdzenia drobnego druku — ale wyśmienity dla branż twórczych, filmowych, psychologicznych i artystycznych.',
        professionsAndRoles:
          'Karta odpowiada zawodom operującym w świecie symboli, nocy i głębokiej psychiki: psychologom głębi, psychoterapeutom, hipnoterapeutom, artystom, reżyserom, poetom, muzykom, iluzjonistom, detektywom, nocnym zmianom, farmaceutom, a także marynarzom i oceanografom.',
        reversed:
          'Zwiastuje wykrycie błędu lub intrygi w zespole, wyklarowanie niejasnej polityki firmy, ustąpienie chaosu informacyjnego, a w cieniu — nieuczciwe praktyki i kradzież pomysłów.',
      },
      finances: {
        upright:
          'Karta ostrzega przed niejasnymi inwestycjami, ukrytymi kosztami, oszustwami i podejmowaniem decyzji finansowych na podstawie obietnic bez pokrycia. Pieniądze wydają się znikać jak woda — zachowaj ostrożność i wszystko dokumentuj.',
        reversed:
          'Pomaga odkryć błąd w rozliczeniach lub nierzetelnego doradcę, zanim dojdzie do dużej straty. Po okresie finansowej mgły zaczynasz widzieć realny stan konta i odzyskujesz trzeźwy ogląd sytuacji.',
      },
      spiritualDevelopment: {
        upright:
          'To potężna karta pracy ze snami, jasnowidzenia, intuicji, cyklu księżycowego oraz terapii głębinowej. Uczy schodzenia do własnej podświadomości z szacunkiem i odwagą — jak rak wychodzący z głębin na brzeg.',
        reversed:
          'Przestrzega przed zagubieniem w ezoterycznych fantazjach, nadmiernym lękiem przed „złą energią” i uleganiem fałszywym prorokom. Z drugiej strony otwiera moment przebudzenia z duchowej iluzji.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'W ujęciu symbolicznym Księżyc wiąże się z cyklicznością (w tym cyklem hormonalnym i miesięcznym), jakością snu i marzeniami sennymi, gospodarką wodną, wrażliwością limfatyczną oraz kondycją emocjonalno-psychiczną (lęki, wahania nastroju, stopy przypisane Rybom). Nie zastępuje diagnozy medycznej, ale podpowiada, by nie bagatelizować psychosomatyki i zadbać o higienę snu.',
      },
      personAndPlaces: {
        personProfile:
          'Osoba niezwykle wrażliwa, empatyczna, obdarzona bujną wyobraźnią i magnetyczną tajemniczością. Często skrywa własne intencje lub sama gubi się w natłoku emocji; bywa genialnym artystą albo marzycielem. W cieniu — zmienna, manipulatorska, lękliwa lub skłonna do półprawd.',
        placesAndSituations:
          'Brzegi morza i jezior nocą, mgliste drogi, sypialnie, gabinety psychoanalityczne, kina, teatry, miejsca cichego odosobnienia oraz sytuacje niedopowiedzeń, plotek, silnych snów i niejasnych przeczuć.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Woda',
      elementDetail: {
        name: 'Woda',
        quality: 'Zmienna, nocna, wrażliwa, odbijająca obrazy podświadomości',
        explanation:
          'Woda Ryb jest jak bezbrzeżny ocean w świetle pełni: rozpuszcza ostre granice między jawą a snem, między „ja” a światem, potęgując intuicję, lecz także niepewność i falowanie uczuć.',
      },
      astrology: {
        correspondence: 'Ryby',
        modalityOrSeason: 'Znak zmienny, koniec zimy i przedwiośnie',
        explanation:
          'Ostatni znak zodiaku, rządzony przez Neptuna i dawniej Jowisza, gromadzi doświadczenia wszystkich poprzednich znaków przed narodzinami wiosny. Łączy mistycyzm, empatię, sztukę i pamięć zbiorowej nieświadomości z pokusą iluzji i rozproszenia granic.',
      },
      numerology: {
        numberLabel: '18 → 9',
        explanation:
          'Osiemnastka redukuje się do dziewiątki (1 + 8 = 9) — liczby pustelniczego wglądu, dopełnienia doświadczeń duszy i mądrego podsumowania. Wskazuje, że nawet nocny lęk jest ostatnim progiem przed wyjściem w jasność nowej jedynki (karty Słońca, 19 → 1).',
      },
      kabbalah: {
        pathOrSephira: 'Ścieżka 29 (łącząca Necach z Malchut)',
        hebrewLetterOrWorld: 'Kof (ק) — ucho igielne, tył głowy',
        explanation:
          'Litera Kof oznacza potylicę — obszar pierwotnego mózgu, snów i ewolucyjnego instynktu przetrwania — oraz wąskie ucho igielne, przez które można przejść wyłącznie bez balastu pychy. Na Drzewie Życia łączy świat emocji (Necach) z materią codzienności (Malchut).',
      },
      polarityAndTiming: {
        polarity: 'Yin (receptywna)',
        divinatoryTiming:
          'Sezon Ryb (ok. 19 lutego – 20 marca), pełnia lub nów księżyca, pora nocna, cykl miesięczny (ok. 28 dni); sprawy wyjaśniają się stopniowo wraz ze zmianą fazy.',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Nieświadomość Zbiorowa i Anima',
          description:
            'Księżyc jest kartą głębokiego spotkania z symbolami, snami i ukrytymi warstwami psychiki, których nie obejmuje światło świadomego ego.',
        },
        {
          name: 'Dziki i Oswojony Instynkt',
          description:
            'Duet wilka i psa obrazuje wewnętrzny dialog między kulturą a pierwotną naturą człowieka — dopiero usłyszenie obu głosów chroni przed nocnym obłędem.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Hekate i Selene',
          tradition: 'Mitologia grecka',
          connection:
            'Potrójna bogini nocy, rozstajów dróg, czarów i snów, niosąca pochodnię przez ciemność i towarzysząca wędrowcom na niepewnych ścieżkach (jej świętym zwierzęciem był pies).',
        },
        {
          figureOrMyth: 'Anubis',
          tradition: 'Mitologia egipska',
          connection:
            'Bóg o głowie szakala strzegący progu między światem żywych a zaświatami — bezpośredni przodek psich strażników stojących u bram dwóch wież.',
        },
        {
          figureOrMyth: 'Skarabeusz i Chepri',
          tradition: 'Mitologia egipska',
          connection:
            'Idea ukrytego życia wyłaniającego się z mrocznych wód nocy, by popychać słońce ku kolejnemu świtowi — podobnie jak rak symbolizuje prapoczątek w głębi.',
        },
      ],
      culturalAndPsychologicalContext:
        'Od starożytności pełnia księżyca symbolizowała niepokój wyobraźni, natchnienie poetów i zmienność ludzkiej psychiki. W ujęciu psychologii głębi Księżyc uczy, że nie każdą ciemność trzeba natychmiast rozganiać — czasem najpierw trzeba pozwolić oczom przywyknąć do półmroku, by dostrzec kształty ukrytych skarbów.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'Połóż przy łóżku notatnik i tuż po przebudzeniu zapisz każdy okruch snu lub pierwszego porannego uczucia — bez interpretacji, jedynie jako czystą wiadomość z głębi.',
        'Wieczorem wykonaj test rzeczywistości: oddziel na kartce to, co widać na własne oczy, od tego, co dopowiedziała Twoja wyobraźnia w zmęczeniu.',
        'Sprawdź obecną fazę księżyca i dopasuj do niej rytm dnia: w nowiu sadź ciche intencje, w pełni kończ i uwalniaj to, co obciąża emocje.',
      ],
      readingInSpreadTip:
        'Księżyc każe zachować ostrożność wobec dosłownego brania słów za dobrą monetę. W połączeniu z Siódemką Kielichów lub Diabłem ostrzega przed iluzją i oszustwem; obok Słońca lub Sprawiedliwości zapewnia, że prawda wyjdzie na jaw; z Arcykapłanką i Gwiazdą wzmacnia niezwykle silny dar intuicji.',
      reflectionQuestions: [
        'Czy mój dzisiejszy niepokój opiera się na faktach, czy na wyolbrzymieniu starych lęków?',
        'Co próbuje mi powiedzieć powtarzający się sen, napięcie w ciele lub dziwne przeczucie?',
        'W jakiej sprawie wciąż unikam zadania bezpośredniego pytania, bo boję się usłyszeć odpowiedź?',
        'Gdzie nieświadomie pokazuję światu tylko jedną stronę siebie niczym odbicie w wodzie?',
        'Co stanie się spokojniejsze, jeśli pozwolę sobie nie wiedzieć wszystkiego jeszcze dziś?',
      ],
      affirmation:
        'Słucham spokojnego głosu intuicji i łagodnie oddzielam prawdę od nocnych cieni.',
    },
  },

  {
    id: 'major-19',
    deckOrder: 19,
    slug: '19-slonce',
    name: 'Słońce',
    englishName: 'The Sun',
    alternateNames: ['XIX Słońce'],
    searchAliases: [
      '19',
      'XIX',
      'słońce',
      'radość',
      'sukces',
      'szczęście',
      'witalność',
      'optymizm',
      'dziecko',
      'światło',
      'słoneczniki',
      'jasność',
      'Sun',
    ],
    arcana: 'major',
    suit: 'major',
    suitLabel: 'Wielkie Arkana',
    cardGroup: 'major',
    number: 19,
    numerologyBase: 1,
    romanNumeral: 'XIX',
    image: '/cards/major-19.jpg',
    motto: 'Kiedy stajesz w pełnym świetle bez maski i bez lęku, samo życie zaczyna Ci sprzyjać z dziecięcą prostotą.',
    keywords: {
      upright: [
        'radość',
        'sukces',
        'witalność',
        'jasność prawdy',
        'optymizm',
        'autentyczność',
        'obfitość',
      ],
      reversed: [
        'chwilowe zachmurzenie',
        'przemęczenie',
        'nadmierny optymizm',
        'opóźniony sukces',
        'brak pewności siebie',
        'wypalenie',
        'przesadna duma',
      ],
      coreEssence:
        'Oś karty rozpościera się między promienną, szczerą radością i pewnością siebie płynącą z pełnej jasności a chwilowym przygaszeniem lub pychą przypalającą własne skrzydła.',
    },
    visualSymbolism: {
      sceneOverview:
        'Na najradośniejszej karcie talii Rider-Waite-Smith ogromne złote Słońce o spokojnym, dobrotliwym ludzkim obliczu rozlewa dwadzieścia jeden naprzemiennie prostych i falistych promieni na czystym, bladobłękitnym niebie. Poniżej nagie, uśmiechnięte dziecko z wiankiem z kwiatów i czerwonym piórem we włosach jedzie na spokojnym białym koniu bez siodła, szeroko rozkładając ramiona i powiewając długą czerwoną chorągwią. Za jego plecami biegnie niski szary murek ogrodowy, ponad którym cztery rozkwitłe żółte słoneczniki zwracają swe ciężkie tarcze w stronę światła i małego jeźdźca. W tej talii dziecko ma na sobie lnianą tunikę.',
      elements: [
        {
          name: 'Ogromne Słońce z ludzką twarzą i 21 promieniami',
          category: 'Kolory i światło',
          meaning:
            'Proste promienie symbolizują ciepło i światło, faliste — wibrację energii życiowej. Dwadzieścia jeden promieni odpowiada wszystkim pozostałym Wielkim Arkanom — Słońce oświetla i scala całą świadomość.',
        },
        {
          name: 'Nagie dziecko z czerwonym piórem we włosach',
          category: 'Postacie i gesty',
          meaning:
            'Po nocnych lękach Księżyca rodzi się niewinność, prostota i brak wstydu. Czerwone pióro przypomina pióro Głupca — to ten sam czysty duch, ale wzbogacony o doświadczenie i pewny swojej wartości.',
        },
        {
          name: 'Biały koń bez siodła i uprzęży',
          category: 'Przyroda i zwierzęta',
          meaning:
            'Czysta, ujarzmiona siła życiowa i instynkt współpracujący z radością bez przymusu. Brak wodzy pokazuje, że w pełnym świetle nie trzeba kontrolować życia siłą, bo zaufanie samo niesie do przodu.',
        },
        {
          name: 'Długa pomarańczowo-czerwona chorągiew',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Sztandar zwycięstwa, entuzjazmu i twórczego ognia — świadome obwieszczenie światu: „jestem tutaj i nie wstydzę się własnego blasku”.',
        },
        {
          name: 'Cztery wysokie słoneczniki',
          category: 'Przyroda i zwierzęta',
          meaning:
            'Symbol czterech żywiołów, owocności i naturalnego zwrotu ku temu, co życiodajne. Uśmiechają się ponad murem jak świadkowie obfitości i wzrostu.',
        },
        {
          name: 'Niski szary murek ogrodowy',
          category: 'Tło i architektura',
          meaning:
            'W przeciwieństwie do potężnych murów Wieży czy bram Księżyca ten mur nie więzi — stanowi jedynie łagodną granicę za sobą, znak wyjścia ze starego ograniczenia ku otwartemu światu.',
        },
      ],
      colorPaletteMeaning:
        'Karta płonie jasną, słoneczną żółcią i ciepłym złotem, otulonymi kojącym błękitem nieba, zielenią słoneczników oraz czystą bielą konia i szlachetną czerwienią chorągwi. Według Skye Alexander to najsilniej energetyzująca paleta w całej talii — usuwa chłód zwątpienia, pobudza czakrę splotu słonecznego i budzi apetyt na życie.',
    },
    generalMeaning: {
      upright: {
        summary:
          'Słońce jest bezsprzecznie jedną z najbardziej pozytywnych i krzepiących kart całego Tarota. Zwiastuje sukces, radość, klarowność sytuacji, zdrowie, ciepło w relacjach i odzyskanie dziecięcej pewności siebie. Wszystko, co było ukryte w mgle Księżyca, wychodzi teraz na czyste światło dzienne — bez niedopowiedzeń i półcieni. To czas świętowania, widoczności i zbierania zasłużonych owoców.',
        lifeSituation:
          'W codzienności Słońce przynosi udane egzaminy, pochwały, pomyślne rozwiązania spraw urzędowych, radosne uroczystości rodzinne, wakacje, narodziny dziecka albo po prostu poczucie głębokiej wdzięczności i lekkości. Twoja energia jest teraz zaraźliwa — ludzie lgną do Ciebie jak słoneczniki do blasku.',
        attitudesAndEnergy:
          'Aura Słońca jest bezpośrednia, serdeczna, szczera i hojna. Nie ma tu miejsca na ironię ani zawiść; radość dziecka na koniu wynika z samej obecności tu i teraz. Karta uczy, że skromność polegająca na chowaniu własnych talentów pod stół nie służy nikomu.',
        shadowOrWarning:
          'Rzadko pojawiającym się cieniem prostej karty jest nadmiar światła — pycha, przekonanie o własnej nieomylności lub spalenie siebie i bliskich nadmiarem entuzjazmu bez chwili cienia i odpoczynku.',
      },
      reversed: {
        summary:
          'Odwrócone Słońce rzadko oznacza prawdziwe nieszczęście — przypomina raczej dzień z lekkim zachmurzeniem. Sukces może być nieco opóźniony, radość przytłumiona zmęczeniem lub nadmiarem oczekiwań, albo brakuje Ci odwagi, by w pełni uwierzyć w swój blask. W innym ujęciu ostrzega przed sztucznym optymizmem i udawaniem, że wszystko jest wspaniałe, gdy wewnątrz rośnie wyczerpanie.',
        blockagesAndDelays:
          'Wypalenie, kłopoty z dokończeniem świetnie zapowiadającego się projektu, chwilowy spadek motywacji albo konieczność dopracowania szczegółów przed publicznym debiutem.',
        internalVsExternal:
          'Na zewnątrz okoliczności są w gruncie rzeczy sprzyjające, ale Ty możesz nie dostrzegać własnych osiągnięć, skupiając się na drobnych chmurach. W innych przypadkach przesadna pewność siebie zasłania drobny błąd w obliczeniach.',
        pathToBalance:
          'Zatrzymaj się na chwilę w cieniu, odpocznij, zejdź z podium perfekcjonizmu i ciesz się tym, co już działa. Nawet za chmurami słońce nie przestało świecić.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Wyjdź dzisiaj z cienia i pozwól sobie zabłysnąć! Bądź szczery, serdeczny i pełen entuzjazmu, powiedz „tak” radości oraz prostym przyjemnościom — masz dziś wyjątkowo dobry wiatr w żagle.',
        reversedAdvice:
          'Nie udawaj promiennego uśmiechu kosztem własnych sił. Zrób przerwę na odpoczynek, zweryfikuj zbyt hurraoptymistyczne założenia i doceń nawet mały postęp dnia.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'W związku Słońce oznacza harmonię, ciepło, wspólny śmiech, szczerość i brak tajemnic. Partnerzy czują się ze sobą bezpiecznie, swobodnie i pięknie się uzupełniają. Często zwiastuje zaręczyny, ślub, wspólny wyjazd lub narodziny dziecka.',
        single:
          'Dla singli to doskonały omen — promieniujesz naturalną pewnością siebie i lekkością, która przyciąga otwartą, ciepłą i życzliwą osobę. Nowa znajomość zaczyna się jasno, bez gierek i niejasnych sygnałów.',
        feelingsAndIntentions:
          'Uczucia są proste, jasne, gorące i bezwarunkowe. Druga osoba jest z Ciebie dumna, lubi spędzać z Tobą czas, nie ma nic do ukrycia i ma bardzo szczere, optymistyczne zamiary.',
        reversed:
          'Wskazuje na drobne nieporozumienia wynikające z egoizmu, brak czasu na wspólną radość, chwilowe przygaszenie namiętności przez rutynę albo oczekiwanie, by partner był nieustającym źródłem rozrywki.',
      },
      workAndCareer: {
        currentPath:
          'Zapowiada sukces zawodowy, awans, świetne wyniki projektu, publiczne uznanie, udane wystąpienia lub rozpoczęcie działalności, która daje ogromną satysfakcję. Twoja energia liderska i kreatywność naturalnie wysuwają Cię na pierwszy plan.',
        professionsAndRoles:
          'Pasuje do osób pracujących w świetle reflektorów i z dziećmi: aktorów, mówców, liderów, nauczycieli, wychowawców, organizatorów wydarzeń, przedsiębiorców, trenerów rozwoju, pracowników branży turystycznej i rozrywkowej, a także specjalistów od energii słonecznej i architektury wnętrz.',
        reversed:
          'Mówi o przesunięciu sukcesu, przepracowaniu, niedocenieniu zasług albo o zbyt pewnej siebie postawie, która lekceważy detale i współpracowników. Możliwa jest także niepewność na scenie lub chwilowy spadek pewności zawodowej.',
      },
      finances: {
        upright:
          'Świetny czas dla finansów: wzrost dochodów, udane inwestycje, premia, rozkwit firmy lub radosne wydatki na dom, bliskich i przyjemności. Obfitość płynie łatwo, gdy dzielisz się swoją pracą z pasją.',
        reversed:
          'Ostrzega przed wydawaniem pieniędzy na pokaz, zbyt lekkomyślnym optymizmem przy podpisywaniu umów albo opóźnieniem w spodziewanej wypłacie. Wystarczy ostrożna korekta kursu.',
      },
      spiritualDevelopment: {
        upright:
          'Słońce jest kartą oświeconej prostoty: duchowość przestaje być mrocznym trudem i staje się wdzięcznością za samo istnienie. Oznacza harmonizację czakry splotu słonecznego, zdrową miłość własną i życie w świetle prawdy.',
        reversed:
          'Przypomina o pokorze w obliczu sukcesu duchowego („duchowy narcyzm”) lub o potrzebie wyjścia z chwilowego zniechęcenia i przypomnienia sobie o własnym wewnętrznym świetle.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'Znakomity symbol wysokiej witalności, energii życiowej, dobrego nastroju, regeneracji po chorobie, kontaktu z ruchem i światłem słonecznym (witamina D). Symbolicznie łączy się z sercem, krążeniem, plecami i wzrokiem. W odwróceniu przypomina o ryzyku przegrzania, wypalenia lub przeciążenia przez brak odpoczynku. Nie zastępuje opieki medycznej, lecz podkreśla siłę optymizmu i higieny życia.',
      },
      personAndPlaces: {
        personProfile:
          'Osoba ciepła, otwarta, charyzmatyczna, hojna i pełna optymizmu; jej obecność rozjaśnia pokój. Ceni prostotę, szczerość, zabawę i sukces dzielony z bliskimi. W cieniu bywa próżna, głośna, dziecinnie egocentryczna lub niezdolna do znoszenia smutku.',
        placesAndSituations:
          'Słoneczne kraje, plaże, place zabaw, ogrody pełne kwiatów, sceny i studia, uroczystości rodzinne, śluby, wakacje oraz każda sytuacja pełnej jasności, szczerego wyznania i triumfu.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Ogień',
      elementDetail: {
        name: 'Ogień',
        quality: 'Twórczy, życiodajny, ciepły Ogień gwiazdy centralnej',
        explanation:
          'To najczystsza, niegroźna forma Ognia w Wielkich Arkanach: nie niszczy jak piorun Wieży, lecz ogrzewa, oświetla i umożliwia wzrost każdej żywej istoty na Ziemi.',
      },
      astrology: {
        correspondence: 'Słońce',
        modalityOrSeason: 'Centrum Układu Słonecznego, lato, serce świadomości',
        explanation:
          'W astrologii Słońce symbolizuje życiodajną esencję człowieka, świadomą tożsamość, wolę twórczą, witalność, radość i wewnętrzne dziecko (władając znakiem Lwa). Odsłania prawdę bez masek i pozwala świecić własnym światłem.',
      },
      numerology: {
        numberLabel: '19 → 10 → 1',
        explanation:
          'Dziewiętnastka łączy początek (1) i pełnię doświadczeń (9), by poprzez dziesiątkę nowego koła powrócić do czystej jedynki (1 + 9 = 10 → 1). Słońce jest zatem narodzinami świadomego „ja” na wyższym poziomie rozwoju.',
      },
      kabbalah: {
        pathOrSephira: 'Ścieżka 30 (łącząca Hod z Jesod)',
        hebrewLetterOrWorld: 'Resz (ר) — głowa, twarz, słońce',
        explanation:
          'Ścieżka Resz nazywana jest „Inteligencją Zbiorczą” — zbiera promienie światła i porządkuje intelektualny plan (Hod) w żywej wyobraźni i instynkcie (Jesod). Symbolizuje jasny, zintegrowany umysł niebojący się własnego serca.',
      },
      polarityAndTiming: {
        polarity: 'Yang (aktywna)',
        divinatoryTiming:
          'Lato, pełnia dnia, niedziela, sezon Lwa (ok. 23 lipca – 22 sierpnia); szybki, wyraźny rozwój spraw w jasnych okolicznościach.',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Boskie Dziecko',
          description:
            'Symbol niezbrukanej przyszłości, spontanicznej kreatywności i zdolności do rozpoczęcia od nowa z pełnym zaufaniem do świata.',
        },
        {
          name: 'Jaźń w świetle świadomości',
          description:
            'Moment integracji doświadczeń, w którym ego nie musi już walczyć z podświadomością, lecz promienieje autentyczną obecnością.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Apollo i Helios',
          tradition: 'Mitologia grecka',
          connection:
            'Świetliści bogowie słońca, muzyki, poezji, prawdy i uzdrowienia, których rydwan rozpraszał ciemności nocy i ukazywał świat w pełnych barwach.',
        },
        {
          figureOrMyth: 'Ra',
          tradition: 'Mitologia egipska',
          connection:
            'Codzienny zwycięzca mroku, przepływający nocne podziemia, by o świcie odrodzić się jako promienny bóg nieba i życia.',
        },
        {
          figureOrMyth: 'Swarożyc / Dadźbóg',
          tradition: 'Mitologia słowiańska',
          connection:
            'Dawca ognia, słońca, urodzaju i pomyślności — symbol życiodajnej opieki światła nad ziemią i ludzką rodziną.',
        },
      ],
      culturalAndPsychologicalContext:
        'Przez wszystkie epoki Słońce było znakiem prawdy, zdrowia i nadziei. W psychologii rozwojowej karta odzwierciedla odzyskanie „zdrowego narcyzmu” — naturalnego prawa do zajmowania miejsca na ziemi, przeżywania sukcesu bez poczucia winy i radosnego dzielenia się ciepłem z innymi.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'Spędź co najmniej piętnaście minut na naturalnym świetle dziennym bez okularów przeciwsłonecznych (patrząc w jasność krajobrazu, nie prosto w słońce), by zestroić rytm dobowy.',
        'Zrób dziś jedną rzecz wyłącznie z dziecięcej radości i zabawy — bez mierzenia wyników, pieniędzy ani produktywności.',
        'Zapisz trzy własne sukcesy lub zalety i głośno je sobie pogratuluj; ćwicz przyjmowanie komplementów bez umniejszania swojej wartości.',
      ],
      readingInSpreadTip:
        'Słońce rozjaśnia każdy rozkład — nawet obok trudnych kart (jak Dziewiątka Mieczy czy Wieża) zapowiada szczęśliwe zakończenie i wyjście na prostą. Przy Kochankach albo Dwójce Kielichów tworzy zapowiedź głębokiego szczęścia w miłości, a przy Asach i Trójce Denarów — znakomitego startu i sukcesu.',
      reflectionQuestions: [
        'Kiedy ostatnio czułem naprawdę bezwarunkową, prostą radość bycia sobą?',
        'Gdzie niepotrzebnie przygaszam własne światło, by nikogo nie urazić?',
        'Jaka sprawa z ostatnich miesięcy staje się dziś wreszcie całkowicie jasna?',
        'Komu mogę dzisiaj ofiarować ciepłe słowo, uwagę lub uśmiech bez oczekiwania rewanżu?',
        'Czy potrafię świętować swoje osiągnięcia równie uważnie, jak analizuję błędy?',
      ],
      affirmation:
        'Przyjmuję światło, radość i sukces z wdzięcznym sercem; świecę swoją prawdziwą naturą.',
    },
  },

  {
    id: 'major-20',
    deckOrder: 20,
    slug: '20-sad-ostateczny',
    name: 'Sąd Ostateczny',
    englishName: 'Judgement',
    alternateNames: ['Sąd', 'Zmartwychwstanie', 'XX Sąd', 'Eon'],
    searchAliases: [
      '20',
      'XX',
      'sąd ostateczny',
      'sąd',
      'zmartwychwstanie',
      'przebudzenie',
      'powołanie',
      'odrodzenie',
      'wybaczenie',
      'eon',
      'Gabriel',
      'Pluton',
      'Judgement',
    ],
    arcana: 'major',
    suit: 'major',
    suitLabel: 'Wielkie Arkana',
    cardGroup: 'major',
    number: 20,
    numerologyBase: 2,
    romanNumeral: 'XX',
    image: '/cards/major-20.jpg',
    motto: 'Nadchodzi chwila, w której dźwięk trąby budzi duszę z długiego snu i woła ją po prawdziwym imieniu.',
    keywords: {
      upright: [
        'przebudzenie',
        'powołanie',
        'odrodzenie',
        'rozliczenie z przeszłością',
        'wybaczenie',
        'ważna decyzja',
        'przełomowy awans',
      ],
      reversed: [
        'zwątpienie w siebie',
        'odrzucenie powołania',
        'samokrytyka',
        'niezdolność do wybaczenia',
        'lęk przed oceną',
        'tkwienie w przeszłości',
        'opóźnione przebudzenie',
      ],
      coreEssence:
        'Oś karty rozciąga się między radosnym powstaniem na zew wyższej prawdy po zamknięciu rachunków z przeszłością a głuchym lękiem przed oceną zatrzymującym duszę w grobie dawnych błędów.',
    },
    visualSymbolism: {
      sceneOverview:
        'Na przejmującej ilustracji z 1909 roku potężny skrzydlaty Archanioł Gabriel wyłania się ze złotych obłoków i dmie z ogromną mocą w długą złotą trąbę, na której wisi biała chorągiew z czerwonym równoramiennym krzyżem. Z dźwiękiem z nieba rozchodzi się jasność, a poniżej, z pływających na spokojnym szaro-niebieskim morzu kamiennych trumien, powstają nagie postaci o popielatym odcieniu skóry — mężczyzna, kobieta i dziecko na pierwszym planie oraz kolejni ludzie w tle. Z szeroko otwartymi ramionami i twarzami zwróconymi ku niebu odpowiadają na zew zmartwychwstania. Na dalekim horyzoncie rysują się ośnieżone błękitne szczyty górskie. W tej talii postacie na pierwszym planie są przepasane lnianym płótnem.',
      elements: [
        {
          name: 'Archanioł Gabriel i złota trąba',
          category: 'Postacie i gesty',
          meaning:
            'Gabriel (posłaniec zwiastowania) przynosi głos nieodwołalnego przebudzenia. Trąba symbolizuje wibrację prawdy, słowo, które przechodzi przez wszystkie wymiary i dociera do uśpionej świadomości.',
        },
        {
          name: 'Biała chorągiew z czerwonym krzyżem',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Równoramienny krzyż Solarny oznacza idealną równowagę ducha i materii oraz uzdrowienie czterech żywiołów. Wskazuje na wybaczenie, łaskę i oczyszczoną moc działania.',
        },
        {
          name: 'Mężczyzna, kobieta i dziecko powstający z grobów',
          category: 'Postacie i gesty',
          meaning:
            'Archetypowa rodzina psyche: świadomy rozum (mężczyzna), intuicyjna emocja (kobieta) i nowe życie narodzone z ich połączenia (dziecko). Wszyscy wstają równi i nadzy — bez fałszywych ról.',
        },
        {
          name: 'Kamienne trumny unoszące się na morzu',
          category: 'Tło i architektura',
          meaning:
            'Trumny oznaczają ograniczone przekonania, stare rany i nawyki, w których żyliśmy dotychczas. Morze pod nimi to zbiorowa nieświadomość niosąca pamięć pokoleń i oczyszczenie.',
        },
        {
          name: 'Szaroniebieska skóra zmartwychwstałych',
          category: 'Kolory i światło',
          meaning:
            'Chłodny odcień ciał oddaje chwilę przejścia: dusze dopiero opuszczają stary sen i nabierają rumieńców nowego życia w blasku słonecznych obłoków nad nimi.',
        },
        {
          name: 'Ośnieżone szczyty górskie na horyzoncie',
          category: 'Tło i architektura',
          meaning:
            'Puste, czyste i majestatyczne góry wyznaczają horyzont wyższej świadomości oraz przypominają o wielkości powołania, ku któremu wzywa karta.',
        },
      ],
      colorPaletteMeaning:
        'Chłód błękitów i szarości morza, trumien oraz gór spotyka się tutaj z gorącym złotem chmur, trąby i anielskich włosów oraz szkarłatem krzyża i skrzydeł. W ujęciu Skye Alexander ten dramatyczny dialog chłodnej przeszłości i ciepłego światła nieba oddaje właśnie sam akt przebudzenia: z odrętwienia ku żywemu duchowi.',
    },
    generalMeaning: {
      upright: {
        summary:
          'Sąd Ostateczny to karta wielkiego przebudzenia, drugiej szansy, rozliczenia z przeszłością oraz usłyszenia swojego prawdziwego życiowego powołania. W przeciwieństwie do Sprawiedliwości (chłodny osąd umysłu), tutaj działa wyższa łaska i szczere wybaczenie sobie samemu: widzisz całe swoje dotychczasowe życie z lotu ptaka, wyciągasz lekcję i wstajesz do zupełnie nowego etapu — wolny od starego ciężaru.',
        lifeSituation:
          'Często pojawia się przy przełomowych zmianach życiowych, powrotach spraw z przeszłości (dawnymi ludźmi lub projektami, które teraz dojrzały), awansach, rozprawach przynoszących oczyszczenie, przeprowadzkach, decyzjach o zmianie zawodu albo w chwilach nagłego zrozumienia: „już wiem, po co tu jestem”.',
        attitudesAndEnergy:
          'Energia karty jest podniosła, oczyszczająca i bezkompromisowo autentyczna. Nie możesz już dłużej udawać, że nie słyszysz wezwania — im szybciej odpowiesz uczciwym „tak” na własną zmianę, tym potężniejsze wsparcie dostaniesz.',
        shadowOrWarning:
          'Ryzykiem jest przesadna pewność własnego „zbawienia” albo surowy sędzia wewnątrz głowy, który rozlicza siebie i innych z dawnych błędów zamiast pozwolić na autentyczne rozgrzeszenie.',
      },
      reversed: {
        summary:
          'Odwrócony Sąd Ostateczny mówi o ignorowaniu głosu powołania, paraliżującym zwątpieniu w siebie, nadmiernej samokrytyce i niezdolności do wybaczenia przeszłości. Człowiek zatyka uszy na dźwięk trąby ze strachu przed zmianą i odpowiedzialnością, woląc pozostać w ciasnej, lecz znanej trumnie rutyny.',
        blockagesAndDelays:
          'Ważne decyzje i awanse są odwlekane, ponieważ brakuje odwagi do zamknięcia rachunków. Niedokończone sprawy z przeszłości wracają wciąż w nowych przebraniach.',
        internalVsExternal:
          'Na zewnątrz grozi pochopna ocena otoczenia lub plotki, z których trzeba się otrząsnąć. Wewnątrz dominuje srogi krytyk niepozwalający uwierzyć, że zasługujesz na drugą szansę.',
        pathToBalance:
          'Zacznij od aktu łaski wobec siebie: oddziel błąd od swojej wartości jako człowieka. Zapisz lekcję wyniesioną z minionych lat, wybacz to, czego nie da się cofnąć, i odpowiedz dziś na wezwanie jednym małym, odważnym krokiem.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Wsłuchaj się w to, co dziś wyraźnie Cię woła. Zamknij starą sprawę z wybaczeniem, wyjdź ze skorupy starych przekonań i podejmij decyzję godną człowieka, którym naprawdę jesteś.',
        reversedAdvice:
          'Przestań się sądzić bezlitosnym wyrokiem za dawne pomyłki. Nie uciekaj przed szansą tylko dlatego, że wymaga odwagi — druga szansa właśnie puka do drzwi.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'Karta zwiastuje wielką odnowę związku poprzez szczere wybaczenie i wejście na wyższy poziom zaangażowania — albo dojrzałe, wyzwalające zakończenie z poszanowaniem wspólnej historii. Często wraca temat z przeszłości, który trzeba ostatecznie wyjaśnić, by znów oddychać lekko.',
        single:
          'Dla singli bardzo często oznacza spotkanie „przeznaczeniowe”, powrót ważnej osoby z przeszłości w zupełnie nowej energii albo moment całkowitego uzdrowienia starych ran, po którym wreszcie jest w tobie gotowość na dojrzałą miłość.',
        feelingsAndIntentions:
          'Druga osoba przechodzi głębokie otrzeźwienie i rewizję własnych uczuć. Dojrzewa w niej ważna decyzja o przyszłości waszej relacji — może poczuć nieodparty impuls, by się odezwać, przeprosić i powiedzieć całą prawdę.',
        reversed:
          'Ostrzega przed wiecznym wypominaniem starych błędów, życiem w cieniu byłego partnera, unikaniem przełomowej rozmowy lub powrotem do relacji, w której żadna strona niczego się nie nauczyła.',
      },
      workAndCareer: {
        currentPath:
          'Sąd Ostateczny to znakomity sygnał odkrycia prawdziwego powołania, przełomowego awansu, korzystnej oceny pracy, nagrody za lata wysiłku lub radykalnego przekwalifikowania się w stronę zajęcia z sensem. Możliwy jest też powrót dawnej propozycji zawodowej.',
        professionsAndRoles:
          'Obejmuje zawody „głosu, przebudzenia i drugiej szansy”: mówców, dziennikarzy, muzyków (trąba!), nauczycieli akademickich, kaznodziejów, terapeutów, doradców zawodowych, kuratorów, pracowników służb ratowniczych, arbitrów oraz liderów przemian społecznych.',
        reversed:
          'Wskazuje na ignorowanie swojego talentu z lęku przed opinią innych, strach przed złożeniem wypowiedzenia, niezdolność do wyciągnięcia wniosków z zawodowej porażki albo niesprawiedliwą samoocenę paraliżującą rozwój.',
      },
      finances: {
        upright:
          'Zapowiada pomyślne rozstrzygnięcie dawnych spraw finansowych, odzyskanie należności, przełomowy kontrakt, korzystny wynik odwołania lub nagły zastrzyk środków po okresie cierpliwej pracy. Czas mądrego rozliczenia budżetu.',
        reversed:
          'Zwraca uwagę na unikanie konfrontacji z długami, paraliż finansowy spowodowany lękiem przed błędem albo powtórzenie dawnych stratnych decyzji bez wyciągnięcia lekcji.',
      },
      spiritualDevelopment: {
        upright:
          'Karta autentycznego przebudzenia duszy, karma oczyszczająca się przez świadomość oraz usłyszenie osobistej misji życiowej. Wybaczenie uwalnia ogromną ilość zablokowanej energii życiowej i przygotowuje do pełni karty Świata.',
        reversed:
          'Opisuje duchowy opór, tkwienie w starym poczuciu grzechu i winy albo głuchotę na znaki losu. Świadomość prosi o wyjście z roli oskarżonego i przyjęcie łaski odrodzenia.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'Symbolizuje potężne odrodzenie sił, wyjście z długotrwałej stagnacji lub przewlekłego zmęczenia, oczyszczenie i regenerację komórek (rezonans Plutona). W tradycyjnych skojarzeniach odnosi się także do słuchu (dźwięk trąby), głosu oraz głębokiego oczyszczania organizmu. Karta symboliczna nie zastępuje opieki lekarza, ale zapowiada motywację do zadbania o siebie na zupełnie nowym poziomie.',
      },
      personAndPlaces: {
        personProfile:
          'Osoba charyzmatyczna, bezpośrednia, o silnym poczuciu misji i ogromnym wpływie na innych — potrafi obudzić w rozmówcy odwagę jednym zdaniem. Przeszła wiele prób i mówi z głębi doświadczenia. W cieniu bywa osądzająca, uparta lub nadmiernie skupiona na przeszłości.',
        placesAndSituations:
          'Sale sądowe i koncertowe, lotniska, świątynie, zjazdy rodzinne i klasowe, ceremonie wręczenia nagród, miejsca powrotów po latach oraz przełomowe momenty decyzji „teraz albo nigdy”.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Ogień',
      elementDetail: {
        name: 'Ogień',
        quality: 'Ogień Ducha (przemieniający, oczyszczający płomień świadomości)',
        explanation:
          'To najwyższa, duchowa oktawa Ognia — w tradycji Złotego Brzasku przypisana literze matce Szin. Nie jest ogniem namiętności ani pożaru, lecz świętym płomieniem przebudzenia, który spala martwe łuski i ożywia istotę.',
      },
      astrology: {
        correspondence: 'Pluton (żywioł Ognia Ducha)',
        modalityOrSeason: 'Energia odrodzenia, karmicznego oczyszczenia i ostatecznej transformacji',
        explanation:
          'Pluton rządzi nieodwracalnymi cyklami śmierci i zmartwychwstania, zbiorową przemianą pokoleń oraz odsłanianiem głęboko pogrzebanych prawd. Wzywa do całkowitej uczciwości i rezygnacji z tego, co powierzchowne.',
      },
      numerology: {
        numberLabel: '20 → 2',
        explanation:
          'Dwudziestka to podwojona dziesiątka — wyższy obrót koła świadomości. Redukcja do dwójki (2 + 0 = 2) przywołuje harmonijną syntezę przeciwieństw, intuicję i pojednanie między tym, co było, a tym, co nadchodzi (dialog starego i nowego „ja”).',
      },
      kabbalah: {
        pathOrSephira: 'Ścieżka 31 (łącząca Hod z Malchut)',
        hebrewLetterOrWorld: 'Szin (ש) — ząb, trzy języki ognia Ducha',
        explanation:
          'Litera matka Szin przypomina trzy płomienie ognia wiecznego. Na Drzewie Życia łączy analityczny umysł (Hod) ze światem materii (Malchut) — pozwala wlać przebudzoną świadomość w konkretne ciało, działanie i historię ziemską.',
      },
      polarityAndTiming: {
        polarity: 'Yang (aktywna)',
        divinatoryTiming:
          'Moment kulminacji i ostatecznego rozstrzygnięcia (często powrót dawnej sprawy po cyklu 20 dni, tygodni lub miesięcy); chwila nagłej jasności wymagająca odpowiedzi.',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Indywiduacja / Zew Jaźni',
          description:
            'Kluczowy moment opisany przez Junga, gdy ego przestaje żyć dla cudzych oczekiwań i odpowiada na wezwanie głębokiej, własnej natury.',
        },
        {
          name: 'Zbawca / Przebudzenie',
          description:
            'Wewnętrzna siła odkupienia i przebaczenia, która pozwala zintegrować dawne porażki jako cenny nawóz dla nowego życia.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Feniks odradzający się z popiołów',
          tradition: 'Mitologia antyczna i egipska',
          connection:
            'Niemal doskonały symbol Ognia Ducha: spalenie przestarzałej formy prowadzi nie do zagłady, lecz do powstania nowej, potężniejszej istoty.',
        },
        {
          figureOrMyth: 'Archanioł Gabriel i Sąd Ostateczny',
          tradition: 'Tradycja judeochrześcijańska',
          connection:
            'Wizja zmartwychwstania na głos trąby niebios, kiedy każda dusza staje nago przed prawdą własnych uczynków i otrzymuje szansę na odnowienie.',
        },
        {
          figureOrMyth: 'Horus mszczący i wskrzeszający Ozyrysa (oraz nowy Eon)',
          tradition: 'Mitologia egipska i hermetyczna',
          connection:
            'W tarocie Thota karta nosi nazwę „Eon” — narodziny nowej epoki świadomości, w której dziecko (nowy porządek) przejmuje dziedzictwo od przodków.',
        },
      ],
      culturalAndPsychologicalContext:
        'Psychologicznie Sąd Ostateczny odpowiada głębokiemu przeglądowi życiowemu (life review) — chwili, w której przestajemy oskarżać rodziców, los czy dawne błędy i bierzemy z godnością autorstwo reszty swojej historii. Wybaczenie jest tutaj nie słabością, lecz największą formą wyzwolenia.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'Napisz krótki bilans ostatnich pięciu lat: za co sobie wybaczam, za co dziękuję i co dziś ostatecznie zostawiam w zamkniętej trumnie przeszłości.',
        'Wykonaj ćwiczenie „trąba powołania”: przez minutę zastanów się bez cenzury — gdyby nikt mnie nie oceniał, co robiłbym z mojego życia począwszy od jutra?',
        'Jeśli nosisz w sobie niewypowiedziane „przepraszam” lub „wybaczam”, zrób dziś krok ku jego wyrażeniu (w liście lub rozmowie) i poczuj natychmiastowy ciężar znikający z ramion.',
      ],
      readingInSpreadTip:
        'Obecność Sądu Ostatecznego podnosi wagę całego rozkładu — sprawa jest karmiczna i ma dalekosiężny wpływ. Przy Śmierci wzmacnia absolutne odrodzenie, przy Sprawiedliwości wskazuje na kluczowy wyrok lub rozliczenie, a przy Świecie zapowiada spektakularne uwieńczenie całego etapu życiowego.',
      reflectionQuestions: [
        'Jakie powołanie lub zmiana od dawna stuka do moich drzwi, a ja wciąż udaję, że nie słyszę?',
        'Komu — włączając w to samego siebie — muszę wybaczyć, by naprawdę wstać z przeszłości?',
        'Która dawna sprawa lub relacja wraca dziś nie po to, by mnie ranić, lecz by się ostatecznie domknąć?',
        'Co powiedziałoby o moim obecnym życiu dziecko stojące przed niebem bez lęku?',
        'Na jaką jedną ważną decyzję jestem dziś naprawdę gotowy?',
      ],
      affirmation:
        'Wybaczam sobie i przeszłości; z radością i odwagą odpowiadam na głos mojego prawdziwego powołania.',
    },
  },

  {
    id: 'major-21',
    deckOrder: 21,
    slug: '21-swiat',
    name: 'Świat',
    englishName: 'The World',
    alternateNames: ['XXI Świat', 'Wszechświat'],
    searchAliases: [
      '21',
      'XXI',
      'świat',
      'wszechświat',
      'spełnienie',
      'zakończenie',
      'całość',
      'sukces',
      'podróż',
      'integracja',
      'wieniec',
      'Saturn',
      'World',
    ],
    arcana: 'major',
    suit: 'major',
    suitLabel: 'Wielkie Arkana',
    cardGroup: 'major',
    number: 21,
    numerologyBase: 3,
    romanNumeral: 'XXI',
    image: '/cards/major-21.jpg',
    motto: 'Koniec wielkiej podróży jest tańcem jedności, w którym wszystkie cztery żywioły śpiewają jedną pieśń — a Głupiec staje się Mędrcem.',
    keywords: {
      upright: [
        'spełnienie',
        'całość',
        'triumfalne zakończenie',
        'integracja',
        'wolność',
        'podróż',
        'harmonia ze światem',
      ],
      reversed: [
        'niedomknięty cykl',
        'opóźnienie finału',
        'poczucie pustki po celu',
        'brak domknięcia',
        'rozproszenie',
        'lęk przed kolejnym krokiem',
        'stagnacja u mety',
      ],
      coreEssence:
        'Oś karty rozciąga się między świetlistym spełnieniem wszystkich etapów drogi i tańcem jedności ze światem a utknięciem o krok przed metą w poczuciu niedokończenia.',
    },
    visualSymbolism: {
      sceneOverview:
        'W koronie całej talii Rider-Waite-Smith z 1909 roku w centrum wielkiego owalnego wieńca laurowego unosi się lekko naga postać tancerki (symbolizująca harmonijną duszę ponad podziałem na płeć). Wieniec związany jest u góry i u dołu czerwonymi wstęgami ułożonymi w kształt nieskończonej ósemki (lemniskaty). Wokół postaci faluje luźna fioletowa szarfa, w obu dłoniach trzyma krótkie białe różdżki, a lewa noga zgięta za prawą tworzy znak czwórki — subtelne echo Wisielca. W czterech narożnikach karty na jasnych obłokach pojawiają się cztery żywe istoty stałych znaków zodiaku: człowiek/anioł, orzeł, byk i lew, czuwające nad równowagą całego kosmosu na tle przejrzystego błękitu. W tej talii pod szarfą widać lnianą szatę.',
      elements: [
        {
          name: 'Owalny zielony wieniec laurowy',
          category: 'Przyroda i zwierzęta',
          meaning:
            'Kształt wieńca przypomina zarówno mandalę kosmiczną, wieniec zwycięzcy, jak i mandorlę narodzin (bramę między światami). Świadczy o ukoronowaniu długiej pracy i pełnym sukcesie.',
        },
        {
          name: 'Tancerka z fioletową szarfą',
          category: 'Postacie i gesty',
          meaning:
            'Szarfa koloru duchowej godności zakrywa tylko symbolicznie, nie krępując swobody. Taniec bez wysiłku dowodzi, że prawdziwe mistrzostwo polega na płynnym ruchu w rytm wszechświata.',
        },
        {
          name: 'Dwie białe różdżki w dłoniach',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'W rękach Maga była jedna różdżka ściągająca moc z nieba na ziemię; na karcie Świata obie dłonie są pełne światła — wola, twórczość i receptywność osiągnęły doskonałą symetrię.',
        },
        {
          name: 'Czerwone wstęgi w kształcie nieskończoności',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Podwójny znak nieskończoności (lemniskata) u szczytu i podstawy wieńca potwierdza, że zakończenie jednego wielkiego cyklu jest jednocześnie bramą do kolejnej oktawy podróży Głupca.',
        },
        {
          name: 'Cztery istoty w narożnikach (anioł, orzeł, byk, lew)',
          category: 'Przyroda i zwierzęta',
          meaning:
            'Znane także z Koła Fortuny cztery stałe znaki zodiaku (Wodnik, Skorpion, Byk, Lew), cztery żywioły (Powietrze, Woda, Ziemia, Ogień) oraz czterej ewangeliści. W przeciwieństwie do Koła tutaj nie ma już zgiełku — żywioły osiągnęły zgodę.',
        },
        {
          name: 'Układ nóg przypominający Wisielca',
          category: 'Postacie i gesty',
          meaning:
            'Tancerka powtarza znak czwórki z karty XII, lecz teraz nie wisi spętana głową w dół — unosi się lekko wyprostowana. Dawne poświęcenie i cierpliwość wydały słodki owoc wolności.',
        },
      ],
      colorPaletteMeaning:
        'Soczysta zieleń wieńca, szlachetny fiolet szarfy, zwycięska czerwień wstęg i czysty błękit nieba harmonizują w ocenie Skye Alexander ze złotym akcentem duchowej świadomości. Wszystkie cztery barwy żywiołów spotykają się tutaj bez walki, tworząc wrażenie świeżości, oddechu i kosmicznej równowagi.',
    },
    generalMeaning: {
      upright: {
        summary:
          'Świat jest najpiękniejszym ukoronowaniem podróży przez Wielkie Arkana — kartą pełnego spełnienia, integracji, sukcesu i zasłużonego świętowania. Zamykasz ważny rozdział życia z poczuciem, że każda wcześniejsza lekcja, nawet bolesna, miała swój sens. Stoisz w punkcie, w którym Twoje wnętrze, praca i otoczenie tworzą harmonijną całość, a cały świat stoi przed Tobą otworem.',
        lifeSituation:
          'W codzienności karta zwiastuje ukończenie studiów, duży sukces projektu, szczęśliwe zakończenie długich starań, ślub, przeprowadzkę za granicę, wielką podróż lub wejście na zupełnie nowy poziom dojrzałości. Wszystko spina się w logiczny, satysfakcjonujący obraz.',
        attitudesAndEnergy:
          'Aura Świata jest szeroka, kosmopolityczna, spokojna i głęboko wdzięczna. Nie musisz już nikomu niczego udowadniać ani walczyć o miejsce na ziemi — poruszasz się lekko, ponieważ wiesz, kim jesteś. Twoją postawą jest świętowanie całości z gotowością, by niedługo ruszyć w nową przygodę.',
        shadowOrWarning:
          'Jedynym dyskretnym ostrzeżeniem jest pokusa spoczęcia na laurach na wieczność lub lęk przed zejściem ze szczytu, by znów zostać uczniem. Nawet najpiękniejszy taniec ma swoją kolejną figurę.',
      },
      reversed: {
        summary:
          'Odwrócony Świat mówi o projekcie zatrzymanym na 95 procentach drogi, braku poczucia domknięcia, opóźnieniu upragnionego finału albo o dziwnym smutku i pustce pojawiających się, gdy cel jest już niemal w rękach. Czasem trzeba jeszcze wrócić do jednego zaniedbanego szczegółu z poprzednich etapów, aby wieniec mógł się naprawdę zamknąć.',
        blockagesAndDelays:
          'Brakuje ostatniego podpisu, egzaminu, szczerej rozmowy pożegnalnej lub drobnej korekty; podróż lub wyjazd zagraniczny ulegają przesunięciu. Łatwo ulec zniechęceniu tuż przed metą.',
        internalVsExternal:
          'Na zewnątrz świat czeka na Twój ostatni krok, ale wewnątrz możesz bać się zamknąć znany etap i stanąć wobec otwartego pytania: „co dalej?”. Innym razem przeszkadza perfekcjonizm odbierający prawo do świętowania.',
        pathToBalance:
          'Zidentyfikuj ten jeden niedokończony element i domknij go bez odkładania. Zatrzymaj się na prawdziwe świętowanie — uznaj, jak długa droga jest za tobą — i dopiero potem otwórz mapę na następną podróż.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Świętuj dziś swoje osiągnięcia z pełnym sercem i podziękuj za drogę, która jest za tobą. Otwórz się na świat — podróż, współpracę międzynarodową lub nowy, wielki etap, który już woła zza horyzontu.',
        reversedAdvice:
          'Nie zostawiaj spraw otwartych na pół kroku przed metą. Domknij dziś jedno zaległe zakończenie, porzuć zbędny perfekcjonizm i pozwól sobie naprawdę odetchnąć po długim biegu.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'W relacji Świat oznacza głęboką, spełnioną harmonię, partnerstwo dojrzałe, pełne szacunku i radości ze wspólnego istnienia. Para ma poczucie, że jest „swoim własnym domem i światem”. Często zapowiada ślub, wspólną przeprowadzkę, wielką podróż lub rozpoczęcie wspaniałego nowego rozdziału razem.',
        single:
          'Jest w tobie pełna gotowość na miłość, bo czujesz się całością także bez drugiej osoby. Karta często zapowiada poznanie partnera podczas podróży, przez internet, z innego kręgu kulturowego lub kraju — relację dającą poczucie wolności i przynależności zarazem.',
        feelingsAndIntentions:
          'Druga osoba uważa Cię za kogoś wyjątkowo kompletnego, inspirującego i cennego — jesteś dla niej „całym światem”. Jej intencje są szczere, poważne i zmierzają do trwałego, spełnionego połączenia lub pięknego zamknięcia wspólnego cyklu.',
        reversed:
          'Wskazuje na relację na odległość bez perspektywy połączenia, niedomkniętą historię z przeszłości przeszkadzającą nowej miłości albo brak poczucia satysfakcji mimo spełnienia pozornych wymogów „idealnego związku”.',
      },
      workAndCareer: {
        currentPath:
          'Ukoronowanie wieloletniego trudu: ukończenie projektu, doktoratu lub certyfikacji, objęcie wymarzonego stanowiska, globalny zasięg marki, współpraca międzynarodowa, praca zdalna dla zagranicznych klientów albo pomyślne zakończenie jednego etapu kariery przed kolejnym awansem.',
        professionsAndRoles:
          'Doskonale oddaje zawody o zasięgu globalnym i integrującym: dyplomatów, pilotów i stewardesy, specjalistów od handlu międzynarodowego i logistyki, tłumaczy, podróżników, tancerzy, reżyserów, naukowców, architektów systemów, ekspertów ds. globalnych sieci cyfrowych oraz koordynatorów dużych projektów.',
        reversed:
          'Mówi o przeciągającym się finiszu projektu, poczuciu braku uznania mimo wielkiej pracy, strachu przed wyjściem na szerszy rynek albo o tkwieniu w firmie, która dawno zrobiła się za ciasna.',
      },
      finances: {
        upright:
          'Pełna stabilizacja, zbieranie zasłużonych owoców długotrwałych inwestycji, sukces finansowy wynikający z ekspansji (również na rynki zagraniczne) oraz mądre korzystanie z dobrobytu w podróży, nauce i rozwoju.',
        reversed:
          'Ostrzega przed zatrzymaniem płatności w końcowej fazie umowy, zbytnim rozrzuceniem środków lub lękiem przed wydaniem pieniędzy na zamknięcie ważnego przedsięwzięcia. Dopnij formalności do końca.',
      },
      spiritualDevelopment: {
        upright:
          'Karta kosmicznej świadomości, jedności z naturą i integracji wszystkich archetypów: od Głupca po Sąd. Odkrywasz, że duch i materia nie są wrogami, lecz partnerami w tym samym tańcu; czujesz się obywatelem całego wszechświata.',
        reversed:
          'Sugeruje, że jedna z duchowych lekcji wciąż domaga się ucieleśnienia w codzienności — łatwo mówić o jedności w medytacji, trudniej praktykować ją w relacji z sąsiadem czy z własnym ciałem.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'Oznacza poczucie pełni, harmonii wszystkich układów organizmu, równowagę między ciałem, umysłem i duchem oraz doskonałe zwieńczenie długiej rekonwalescencji. W tradycji przypisania Saturnowi symbolicznie nawiązuje do struktury kostnej, skóry i naturalnego dojrzewania w rytmie czasu. Nie zastępuje opieki medycznej, lecz podkreśla siłę holistycznego dbania o siebie i radości z ruchu.',
      },
      personAndPlaces: {
        personProfile:
          'Człowiek światowy, dojrzały, wykształcony, tolerancyjny i wewnętrznie wolny; swobodnie czuje się w różnych kulturach i środowiskach. Łączy pragmatyzm z szeroką wizją. W cieniu bywa nieco oderwany od codziennych drobiazgów lub niechętny do ponownego zaczynania od zera.',
        placesAndSituations:
          'Lotniska, stolice świata, uczelnie, hale koncertowe i konferencyjne, miejsca na styku kultur i kontynentów, przestrzenie otwarte oraz sytuacje wielkich finałów, ukończeń, celebracji i dalekich podróży.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Ziemia',
      elementDetail: {
        name: 'Ziemia',
        quality: 'Ukoronowana, spełniona Ziemia jednocząca wszystkie cztery żywioły',
        explanation:
          'Jako końcowa karta cyklu, Świat ucieleśnia doskonałe ugruntowanie ducha w materii: nie odrzuca Ziemi, lecz nadaje jej taneczny rytm i pełnię sensu. Wszystkie cztery żywioły z rogów karty znajdują tutaj swoją równowagę.',
      },
      astrology: {
        correspondence: 'Saturn (żywioł Ziemi)',
        modalityOrSeason: 'Zasada granic, czasu, dojrzałości i mistrzostwa',
        explanation:
          'Saturn — dawny władca granic znanego świata — w karcie Świata objawia swoje najwyższe, łaskawe oblicze: nie więzi, lecz wieńczy dzieło cierpliwego czasu. Tylko to, co przeszło próbę wytrwałości, staje się prawdziwie wolne.',
      },
      numerology: {
        numberLabel: '21 → 3',
        explanation:
          'Liczba dwadzieścia jeden stanowi sumę wszystkich etapów rozwoju (1 + 2 + 3 + 4 + 5 + 6 = 21) i redukuje się do trójki (2 + 1 = 3) — liczby spełnionej ekspresji, twórczości, radości i narodzin nowego życia z harmonii jedności i dwoistości.',
      },
      kabbalah: {
        pathOrSephira: 'Ścieżka 32 (łącząca Jesod z Malchut)',
        hebrewLetterOrWorld: 'Taw (ת) — znak, krzyż, pieczęć wypełnienia',
        explanation:
          'Taw to ostatnia litera alfabetu hebrajskiego, pieczęć prawdy zamykająca całe stworzenie. Na Drzewie Życia łączy świat subtelnej wyobraźni i snów (Jesod) z fizycznym królestwem ziemi (Malchut) — czyniąc z ducha żywą rzeczywistość.',
      },
      polarityAndTiming: {
        polarity: 'Równowaga Yin–Yang',
        divinatoryTiming:
          'Zakończenie całego cyklu (np. po 21 dniach, tygodniach, miesiącach lub wraz z końcem roku); czas długotrwałego spełnienia i dojrzałej gotowości do następnego początku.',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Jaźń (Mandala Całości)',
          description:
            'Karta Świata jest niemal dosłowną mandalą Junga: centrum w wieńcu otoczone czwórcą żywiołów symbolizuje zintegrowaną psychikę, w której świadomość i nieświadomość tańczą razem.',
        },
        {
          name: 'Kosmiczny Tancerz / Mistrz',
          description:
            'Postać, która ukończyła podróż bohatera i odnalazła w sobie jednocześnie niewinność dziecka oraz mądrość starca.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Śiwa Nataradża (Władca Tańca)',
          tradition: 'Tradycja hinduistyczna',
          connection:
            'Taniec boga wewnątrz kręgu ognia podtrzymuje rytm narodzin, trwania i rozpadu kosmosu — dokładnie tak jak tancerka Świata unosi się w owalu laurowego wieńca.',
        },
        {
          figureOrMyth: 'Uroboros i Anima Mundi (Dusza Świata)',
          tradition: 'Tradycja alchemiczna i neoplatońska',
          connection:
            'Krąg zamykający początek w końcu i żywa dusza przenikająca cały wszechświat, łącząca ducha i materię w jedną harmonijną całość.',
        },
        {
          figureOrMyth: 'Cztery Istoty z wizji Ezechiela i Apokalipsy',
          tradition: 'Tradycja biblijna',
          connection:
            'Człowiek, orzeł, wół i lew strzegące czterech stron boskiego porządku jako filary trwania i harmonii stworzenia.',
        },
      ],
      culturalAndPsychologicalContext:
        'W narracji podróży bohatera Josepha Campbella Świat to „Powrót z Eliksirem”: wędrowiec nie zostaje na szczycie góry, lecz wraca do ludzkiej społeczności z darem integracji i życzliwości. A ponieważ koniec XXI spotyka się z zerem Głupca, koło znów zaczyna swój taniec na jeszcze wyższym poziomie wolności.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'Stwórz własną prostą mandalę wdzięczności: narysuj koło i w jego czterech ćwiartkach wpisz po jednym sukcesie lub lekcji w sferach ciała (Ziemia), emocji (Woda), umysłu (Powietrze) i pasji (Ogień).',
        'Zaznacz koniec ważnego etapu drobnym rytuałem świętowania — kolacją, spacerem albo zapaleniem świecy bez natychmiastowego uciekania w kolejną listę zadań.',
        'Zrób jedną rzecz poszerzającą horyzonty: posłuchaj muzyki z odległej kultury, ucz się nowego języka albo zaplanuj podróż (choćby jednodniową) w nieznane miejsce.',
      ],
      readingInSpreadTip:
        'Świat wieńczy i wzmacnia pozytywne znaczenia wszystkich kart obok siebie. Przy Głupcu zapowiada wielką zmianę życiową i podróż w nieznane; przy Sądzie Ostatecznym oznacza definitywne zamknięcie karmicznej epoki; przy Dziesiątce Kielichów lub Denarów — trwałe szczęście rodzinne i materialne.',
      reflectionQuestions: [
        'Który wielki rozdział mojego życia zasługuje dziś na pełne uznanie i godne świętowanie?',
        'W jaki sposób trudne doświadczenia minionych lat ułożyły się dziś w mądrą całość?',
        'Czy nie zostawiam tuż przed metą jednego małego niedomkniętego szczegółu?',
        'Czym wyjątkowym mogę podzielić się teraz z szerszym światem?',
        'Kiedy ten taniec się skończy — jaką pierwszą nutę chciałbym usłyszeć w kolejnym rozdziale?',
      ],
      affirmation:
        'Jestem całością; z wdzięcznością świętuję spełnienie drogi i z lekkością tańczę ku nowym horyzontom.',
    },
  },
];

