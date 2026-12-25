import type { TarotCard } from '../../types/tarot';

export const SWORDS_CARDS: TarotCard[] = [
  {
    id: 'swords-01',
    deckOrder: 50,
    slug: 'as-mieczy',
    name: 'As Mieczy',
    englishName: 'Ace of Swords',
    alternateNames: [
      '1 Mieczy',
      'Jedynka Mieczy',
      'As Szpad',
      'Korzeń Mocy Powietrza',
    ],
    searchAliases: [
      'miecz prawdy',
      'przełom mentalny',
      'jasność umysłu',
      'decyzja',
      'zwycięstwo intelektu',
      'as pik',
      'nowa idea',
      'korona na mieczu',
      'prawda',
    ],
    arcana: 'minor',
    suit: 'swords',
    suitLabel: 'Dwór Mieczy',
    cardGroup: 'ace',
    number: 1,
    numerologyBase: 1,
    romanNumeral: 'As',
    image: '/cards/swords-01.jpg',
    motto:
      'Pierwsza błyskawica świadomości rozcina zasłonę złudzeń, oddając w twoje dłonie obosieczne ostrze prawdy i wolnej woli.',
    keywords: {
      upright: [
        'jasność umysłu',
        'przełom',
        'prawda',
        'zwycięstwo',
        'nowa idea',
        'zdecydowanie',
        'sprawiedliwość',
      ],
      reversed: [
        'chaos mentalny',
        'brutalność',
        'nieuczciwość',
        'błędna ocena',
        'zastój myśli',
        'nadużycie władzy',
        'niejasność',
      ],
      coreEssence:
        'As Mieczy uosabia surową, przenikliwą moc intelektu zdolną zarówno do wyzwalającego poznania i sprawiedliwego rozstrzygnięcia, jak i do bolesnego zranienia, gdy zostaje pozbawiona współczucia.',
    },
    visualSymbolism: {
      sceneOverview:
        'Z gęstego, spiralnie zwiniętego szarego obłoku po lewej stronie wyłania się potężna dłoń otoczona świetlistą aurą, która pewnie zaciska rękojeść pionowo wzniesionego miecza. Ostrze ze stali przeszywa złotą koronę zdobioną kwiatami, z której spływają dwie symboliczne gałązki: oliwno-laurowa z czerwonymi owocami oraz liść palmy. Wokół klingi unosi się sześć złotych kropel światła przypominających hebrajską literę jod, a pod całym obrazem rozciąga się surowe, nagie pasmo niebieskoszarych gór pod neutralnym, jasnym niebem.',
      elements: [
        {
          name: 'Dłoń wyłaniająca się z obłoku',
          category: 'Postacie i gesty',
          meaning:
            'Symbolizuje dar boskiego intelektu i nagłe olśnienie spływające ze sfery ponadświadomości do codziennego życia człowieka.',
        },
        {
          name: 'Obosieczny miecz uniesiony pionowo',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Podwójne ostrze przypomina, że myśl, słowo i władza mogą równie łatwo leczyć i wyzwalać, co ranić i niszczyć.',
        },
        {
          name: 'Złota korona na czubku ostrza',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Znak najwyższego zwycięstwa duchowego i umysłowego, panowania nad chaosem emocji oraz nagrody za odwagę w poszukiwaniu prawdy.',
        },
        {
          name: 'Gałązka z owocami i liść palmy',
          category: 'Przyroda i zwierzęta',
          meaning:
            'Dwie zwisające z korony rośliny oznaczają równowagę między miłosierdziem i pokojem (gałązka oliwna lub wawrzynowa) a surowym triumfem i wytrwałością (palma).',
        },
        {
          name: 'Sześć złotych kropel (jodów)',
          category: 'Kolory i światło',
          meaning:
            'Trzy krople po lewej i trzy po prawej stronie klingi odzwierciedlają boską iskrę twórczej myśli zstępującą w świat materii oraz harmonię między biegunami.',
        },
        {
          name: 'Nagie, skaliste szczyty górskie',
          category: 'Tło i architektura',
          meaning:
            'Surowy krajobraz bez roślinności obrazuje chłodną, trzeźwą rzeczywistość i wymagającą drogę ku obiektywnej prawdzie, na której nie ma miejsca na sentymentalne złudzenia.',
        },
      ],
      colorPaletteMeaning:
        'Chłodne szarości obłoku, jasnoniebieski połysk stali i neutralne tło budują atmosferę bezstronnego, analitycznego spokoju. Kontrastująca z nimi złocista żółć korony i sześciu kropel oraz zieleń z czerwonymi jagodami wprowadzają życiową energię olśnienia, dzięki której idea nabiera sprawczej mocy.',
    },
    generalMeaning: {
      upright: {
        summary:
          'As Mieczy zwiastuje potężny przełom intelektualny, chwilę olśnienia oraz odważne przecięcie węzła gordyjskiego, który od dawna blokował rozwój. W klasycznym odczytaniu zapowiada zwycięstwo osiągnięte dzięki jasnemu myśleniu, prawdomówności i konsekwencji, nawet jeśli droga do niego wymaga podjęcia trudnej, jednoznacznej decyzji. To narodziny projektu, argumentu lub przekonania, które ma siłę zmienić dotychczasowy układ sił.',
        lifeSituation:
          'W codzienności karta sygnalizuje moment podpisania ważnej umowy, wygrania sporu, zdemaskowania kłamstwa lub rozpoczęcia ambitnego przedsięwzięcia naukowego i twórczego. Sprawy dotychczas mętne nabierają ostrości; otrzymujesz konkretną informację, diagnozę albo propozycję wymagającą szybkiej, trzeźwej odpowiedzi.',
        attitudesAndEnergy:
          'Energia Asa jest ostra, bezkompromisowa i głęboko racjonalna. Sprzyja koncentracji, ciętemu językowi, obiektywnej ocenie faktów oraz wytyczaniu wyraźnych granic bez uciekania w półśrodki czy uprzejme przemilczenia.',
        shadowOrWarning:
          'Uważaj, aby pragnienie absolutnej słuszności nie przemieniło się w zimny dogmatyzm, okrutną szczerość lub poczucie wyższości. Ostrze pozbawione empatii przecina również żywe więzi, dlatego klarowność myśli powinna iść w parze z odpowiedzialnością za słowa.',
      },
      reversed: {
        summary:
          'W pozycji odwróconej siła Powietrza ulega zniekształceniu: zamiast światła rozumu pojawia się mgła informacyjna, błędna kalkulacja, złośliwe użycie języka lub bolesny impas. Może to oznaczać przegraną sprawę, fałszywe oskarżenia, manipulację faktami albo poczucie, że własne myśli obracają się przeciwko tobie.',
        blockagesAndDelays:
          'Realizację planów hamują niejasne warunki, błędy formalne, brak rzetelnych danych oraz odwlekanie nieuchronnej rozmowy. Decyzje podejmowane pod wpływem gniewu lub pychy prowadzą do strat i konieczności cofnięcia się do punktu wyjścia.',
        internalVsExternal:
          'Na planie wewnętrznym odwrócony As odzwierciedla paraliż analityczny, natłok sprzecznych myśli lub samokrytykę tnącą poczucie własnej wartości. Zewnętrznie manifestuje się jako kłótnia, nieuczciwa krytyka, biurokratyczny opór lub ktoś wykorzystujący swoją przewagę słowną do dominacji.',
        pathToBalance:
          'Aby odwrócić destrukcyjny nurt karty, wycisz mentalny szum i odłóż ostre osądy do czasu zebrania pełnych dowodów. Powróć do podstawowych faktów, ogranicz nadmiar bodźców i zamień walkę o rację na uważne słuchanie oraz precyzyjne zadawanie pytań.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Nazwij rzecz po imieniu i odetnij to, co dawno straciło sens – dziś szczera, dobrze uargumentowana decyzja otworzy drogę przed tobą.',
        reversedAdvice:
          'Wstrzymaj ostre słowa i pochopne wyroki; najpierw uporządkuj własne myśli i sprawdź, czy nie walczysz z własnym wyobrażeniem zamiast z faktami.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'Relacja wchodzi w fazę szczerych rozmów wyjaśniających niedomówienia i porządkujących wspólne zasady. Karta może zapowiadać ważną deklarację, ustalenie granic albo odważne zakończenie tematu, który zatruwał codzienność – pod warunkiem zachowania wzajemnego szacunku.',
        single:
          'Pojawia się szansa na spotkanie kogoś błyskotliwego, bezpośredniego i stymulującego intelektualnie. As Mieczy pomaga też najpierw rozstać się z iluzjami na temat poprzednich związków, aby wejść w nową relację z otwartymi oczami.',
        feelingsAndIntentions:
          'Uczucia drugiej strony są przepuszczane przez filtr rozumu: to klarowne, zdecydowane intencje, chęć powiedzenia prawdy i postawienia sprawy jasno, choć brakuje w nich jeszcze miękkiego romantyzmu.',
        reversed:
          'W miłości grożą bolesne, wypowiedziane w złości słowa, milczące oskarżenia, manipulacja lub nieporozumienie wynikające z domysłów. Karta ostrzega przed rozstaniem pod wpływem impulsu albo tkwieniem w toksycznej grze na racje.',
      },
      workAndCareer: {
        currentPath:
          'Doskonały moment na start projektu wymagającego logiki, strategii, negocjacji lub precyzyjnego planu. Zapowiada przełomową decyzję zawodową, awans oparty na kompetencjach, obronę tezy, zdany egzamin albo skuteczne rozwiązanie kryzysu.',
        professionsAndRoles:
          'Prawnik, sędzia, dziennikarz śledczy, chirurg, programista, analityk, strateg, redaktor, wykładowca, mediator oraz twórca systemów i procedur.',
        reversed:
          'Ryzyko niekorzystnego wyroku, błędów w dokumentacji, mobbingu słownego, przegranych negocjacji albo wypalenia spowodowanego nadmiarem zadań umysłowych i brakiem przejrzystych reguł.',
      },
      finances: {
        upright:
          'Sprzyja porządkowaniu budżetu, renegocjacji umów, dochodzeniu należności na drodze prawnej oraz podejmowaniu chłodnych, skalkulowanych inwestycji. Zysk wynika z trafnej informacji i ucięcia zbędnych kosztów.',
        reversed:
          'Ostrzega przed podpisywaniem nieczytelnych dokumentów, ukrytymi klauzulami, stratą wynikającą z pochopnej decyzji lub kłótnią o pieniądze, która pochłonie więcej zasobów niż sama sporna kwota.',
      },
      spiritualDevelopment: {
        upright:
          'Moment duchowego przebudzenia przez prawdę: odrzucenie fałszywych autorytetów, dogmatów i iluzji ego na rzecz czystej świadomości obserwatora. Sprzyja studiowaniu filozofii, medytacji uważności i precyzyjnej autoanalizie.',
        reversed:
          'Pułapka intelektualnego cynizmu, duchowej pychy lub zagubienia w abstrakcyjnych teoriach oderwanych od serca i codziennej praktyki.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'W ujęciu cielesnym As Mieczy akcentuje układ nerwowy, głowę, ostrość zmysłów oraz gotowość do konkretnej diagnozy. W cieniu zwraca uwagę na napięciowe bóle głowy, bezsenność od natłoku myśli, przemęczenie oczu i potrzebę stanowczego zadbania o higienę stresu; niekiedy symbolicznie wskazuje na konieczność precyzyjnej konsultacji lekarskiej lub zabiegu.',
      },
      personAndPlaces: {
        personProfile:
          'Osoba bezpośrednia, bystra, logiczna i niezależna, mówiąca dokładnie to, co myśli. Ceni uczciwość, kompetencje i klarowność; w cieniu bywa oschła, ironiczna lub bezlitosna w dyskusji.',
        placesAndSituations:
          'Sądy, kancelarie prawne, uczelnie, laboratoria, redakcje, gabinety lekarskie i sale konferencyjne; przełomowe debaty, egzaminy, konferencje oraz sytuacje wymagające natychmiastowego rozstrzygnięcia.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Powietrze',
      elementDetail: {
        name: 'Korzeń Mocy Powietrza',
        quality: 'Ciepłe i wilgotne w czystej potencjalności intelektu',
        explanation:
          'As skupia w sobie niepodzielne ziarno całego żywiołu Powietrza: abstrakcyjną myśl, słowo jako narzędzie kreacji, zdolność rozróżniania oraz oddech uruchamiający świadomość.',
      },
      astrology: {
        correspondence: 'Znaki powietrzne: Bliźnięta, Waga i Wodnik (cały żywioł Powietrza)',
        modalityOrSeason: 'Pora chłodnych początków – rześki wiatr jesieni i poranek nowego cyklu',
        explanation:
          'Jako As żywiołu nie jest przypisany do pojedynczego dekanatu; rządzi biegunem niebieskim nad znakami powietrznymi, zasilając lotność Bliźniąt, osąd Wagi i dalekowzroczność Wodnika.',
      },
      numerology: {
        numberLabel: '1 – Jedność, początek, impuls',
        explanation:
          'Jedynka symbolizuje punkt wyjścia, wolę, indywidualność i nierozdzieloną iskrę myśli, z której później wyłonią się dylematy Dwójki i konflikty kolejnych kart Dworu.',
      },
      kabbalah: {
        pathOrSephira: '1. Sefira Keter (Korona)',
        hebrewLetterOrWorld: 'Świat Jecirah (Formowania)',
        explanation:
          'Keter w Świecie Jecirah reprezentuje najczystsze źródło formy mentalnej – boską ideę zanim jeszcze ulegnie ona podziałowi na przeciwstawne opinie i sądy ludzkiego umysłu.',
      },
      polarityAndTiming: {
        polarity: 'Yang (aktywna)',
        divinatoryTiming:
          'Szybko i stanowczo – dni, tygodnie lub moment gwałtownej zmiany jesienią oraz w dni zdominowane przez znaki powietrzne.',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Logos (Zasada Rozumu i Słowa)',
          description:
            'Archetyp porządkującej, różnicującej świadomości, która oddziela światło od ciemności, nazywa zjawiska i wydobywa sens z pierwotnego chaosu psychicznego.',
        },
        {
          name: 'Wojownik Prawdy',
          description:
            'Postawa wewnętrznej prawości, która przedkłada uczciwość i jasność ponad wygodny kompromis, chroniąc integralność własnego sumienia.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Ekskalibur wyłoniony z jeziora',
          tradition: 'Legendy arturiańskie',
          connection:
            'Tak jak ręka Pani Jeziora podaje Arturowi miecz prawowitego panowania, tak dłoń z obłoku wręcza człowiekowi narzędzie sprawiedliwych rządów nad samym sobą i losem.',
        },
        {
          figureOrMyth: 'Miecz Damoklesa i miecz Ateny',
          tradition: 'Mitologia grecka',
          connection:
            'Atena uosabia przenikliwą mądrość i strategię, podczas gdy miecz Damoklesa przypomina o ciężarze odpowiedzialności towarzyszącym najwyższej koronie władzy i prawdy.',
        },
        {
          figureOrMyth: 'Węzeł gordyjski przecięty przez Aleksandra',
          tradition: 'Antyczna tradycja macedońsko-grecka',
          connection:
            'Jedno zdecydowane cięcie kończy jałowe wikłanie się w nierozwiązywalny problem, obrazując kwintesencję przełomowej energii Asa Mieczy.',
        },
      ],
      culturalAndPsychologicalContext:
        'W historii symboli miecz stanowił emblemat suwerenności, inicjacji rycerskiej i rozróżnienia moralnego. Psychologicznie As Mieczy opisuje chwilę wglądu terapeutycznego lub poznawczego, w której dawne racjonalizacje pękają, dając człowiekowi bolesną, lecz uwalniającą przejrzystość widzenia samego siebie.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'Zapisz na kartce jedną sprawę, którą od miesięcy odkładasz, i sformułuj ją w jednym prostym, bezlitosnym zdaniu bez usprawiedliwień.',
        'Wykonaj pięć minut świadomego oddechu pudełkowego (4–4–4–4), wyobrażając sobie, jak chłodne powietrze oczyszcza umysł z natrętnych myśli.',
        'Przed każdą ważną rozmową zadaj sobie trzy pytania: czy to jest prawda, czy jest potrzebne i jak mogę powiedzieć to czysto bez złośliwości?',
        'Przeprowadź porządki w dokumentach, skrzynce mailowej lub notatkach, odrzucając nieaktualne zobowiązania.',
      ],
      readingInSpreadTip:
        'W rozkładzie As Mieczy zaostrza wydźwięk sąsiednich kart: przy Kielichach pomaga mówić o uczuciach wprost, przy Denarach zwiastuje podpisanie korzystnej umowy, a obok Wieży lub Dziesiątki Mieczy wskazuje na ostateczne, nieodwracalne rozstrzygnięcie kończące iluzje.',
      reflectionQuestions: [
        'Jaką niewygodną prawdę próbuję dziś zagłuszyć nadmiarem zajęć lub uprzejmych wymówek?',
        'W jakiej dziedzinie mojego życia potrzebuję jasnego „tak” albo stanowczego „nie”?',
        'Czy używam swoich słów i inteligencji do budowania przejrzystości, czy do obrony własnego ego?',
        'Które przekonanie o sobie samym przestało mi służyć i zasługuje na odcięcie?',
        'Jak mogę połączyć chłodną logikę z życzliwością, gdy przyjdzie mi podjąć trudną decyzję?',
      ],
      affirmation:
        'Mój umysł jest jasny, spokojny i przenikliwy; mówię prawdę z odwagą, sprawiedliwością i szacunkiem.',
    },
  },

  {
    id: 'swords-02',
    deckOrder: 51,
    slug: 'dwojka-mieczy',
    name: 'Dwójka Mieczy',
    englishName: 'Two of Swords',
    alternateNames: [
      '2 Mieczy',
      'Dwójka Szpad',
      'Władca Przywróconego Pokoju',
    ],
    searchAliases: [
      'pat',
      'wahanie',
      'zawieszenie broni',
      'trudny wybór',
      'opaska na oczach',
      '2 pik',
      'zamknięte serce',
      'dylemat',
      'rozejm',
    ],
    arcana: 'minor',
    suit: 'swords',
    suitLabel: 'Dwór Mieczy',
    cardGroup: 'pip',
    number: 2,
    numerologyBase: 2,
    romanNumeral: 'II',
    image: '/cards/swords-02.jpg',
    motto:
      'W ciszy między dwoma ostrzami umysł utrzymuje kruchy rozejm, lecz prawda czeka, aż zdejmiesz opaskę z oczu.',
    keywords: {
      upright: [
        'pat',
        'trudny wybór',
        'zawieszenie broni',
        'niezdecydowanie',
        'równowaga pozorna',
        'wyparcie',
        'ochrona serca',
      ],
      reversed: [
        'przeładowanie informacjami',
        'decyzja wymuszona',
        'przełamanie blokady',
        'zamęt',
        'fałszywy spokój pęka',
        'ujawnienie prawdy',
        'stres',
      ],
      coreEssence:
        'Dwójka Mieczy przedstawia napięty spokój zrodzony z odcięcia od faktów i emocji: chroni przed natychmiastowym bólem, ale jednocześnie zatrzymuje niezbędny ruch i dojrzewanie decyzji.',
    },
    visualSymbolism: {
      sceneOverview:
        'Na gładkiej, szarej kamiennej ławie siedzi sztywno kobieta w jasnoszarej, długiej szacie i żółtych pantofelkach. Jej oczy szczelnie zasłania biała opaska, a skrzyżowane przed klatką piersiową ramiona podtrzymują dwa wysokie, idealnie zrównoważone miecze rozchylone ku górnym narożnikom karty. Za jej plecami rozciąga się chłodne, lekko pomarszczone morze z ostrymi skałami i odległym żółtawym brzegiem, ponad którym na bladoniebieskim niebie wisi młody, przybywający sierp księżyca.',
      elements: [
        {
          name: 'Biała opaska na oczach',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Symbolizuje odmowę spojrzenia na niewygodną prawdę, zawieszenie osądu lub konieczność wsłuchania się w intuicję zamiast polegania na powierzchownym wzroku.',
        },
        {
          name: 'Dwa skrzyżowane miecze na piersi',
          category: 'Postacie i gesty',
          meaning:
            'Ochronna postawa blokuje dostęp do serca i utrzymuje równe napięcie między dwoma sprzecznymi argumentami, które nawzajem się znoszą.',
        },
        {
          name: 'Kamienna ława bez oparcia',
          category: 'Tło i architektura',
          meaning:
            'Surowa, twarda podstawa podkreśla sztywność rozejmu, chłód emocjonalny i wyczerpujący wysiłek potrzebny do trwania w nieruchomej pozycji.',
        },
        {
          name: 'Wzburzone skały w chłodnym morzu',
          category: 'Przyroda i zwierzęta',
          meaning:
            'Woda reprezentuje emocje i podświadomość, od których kobieta się odwróciła plecami; wystające głazy zwiastują ukryte przeszkody, jeśli ruszy bez rozpoznania sytuacji.',
        },
        {
          name: 'Przybywający sierp księżyca',
          category: 'Kolory i światło',
          meaning:
            'Bezpośrednio koresponduje z astrologicznym patronatem Księżyca w Wadze, podkreślając intuicję, wahanie nastrojów oraz powolny proces dojrzewania decyzji.',
        },
        {
          name: 'Jasnoszara szata i żółte pantofelki',
          category: 'Kolory i światło',
          meaning:
            'Neutralna szarość oznacza bezstronność, zamrożenie i dystans, podczas gdy drobny akcent żółci przy stopach wskazuje na tlącą się gotowość do podjęcia świadomego kroku.',
        },
      ],
      colorPaletteMeaning:
        'Zgaszona paleta błękitów, srebrzystych szarości i czerni skał tworzy nastrój nocnego bezruchu, chłodu i emocjonalnego dystansu. Jedynie ciepły sierp księżyca, skóra dłoni i żółtawy pas odległego lądu przypominają, że poza tym impasem istnieje żywy świat i możliwość świtu.',
    },
    generalMeaning: {
      upright: {
        summary:
          'Dwójka Mieczy opisuje stan impasu, w którym dwie równoważne siły, potrzeby lub lojalności blokują się nawzajem. Z zewnątrz wszystko wygląda na opanowane i poprawne, ponieważ udało się wynegocjować kruche zawieszenie broni, jednak ceną jest emocjonalne znieczulenie i udawanie, że problem sam zniknie. Karta wzywa do odważnego zdjęcia opaski i uznania faktów, które już stoją przed tobą.',
        lifeSituation:
          'W życiu codziennym pojawia się w obliczu trudnego wyboru między dwiema równie nieidealnymi opcjami, w sporze, gdzie żadna strona nie chce ustąpić, albo w okresie celowego „przeczekiwania” napięcia w pracy lub rodzinie. Czasem oznacza też odroczenie rozmowy z lęku przed jej skutkami.',
        attitudesAndEnergy:
          'Energia jest powściągliwa, defensywna i skrajnie dyplomatyczna. Pomaga nie wybuchnąć w kryzysie i dać sobie noc na ochłonięcie, ale przeciągana zbyt długo zamienia się w apatię, chłód i chowanie głowy w piasek.',
        shadowOrWarning:
          'Nie wolno mylić braku otwartej kłótni z prawdziwym pokojem. Ukryte za plecami emocje (morze) wciąż pracują i prędzej czy później domagają się głosu; odwlekany wybór w końcu dokona się sam – zwykle na mniej korzystnych warunkach.',
      },
      reversed: {
        summary:
          'Odwrócona Dwójka Mieczy oznacza pęknięcie muru milczenia i koniec patowego zastoju. Napięcie narasta tak bardzo, że dłużej nie da się udawać neutralności – opaska spada z oczu, lecz konfrontacja z prawdą bywa gwałtowna, chaotyczna lub bolesna. Może również sygnalizować przytłoczenie sprzecznymi poradami i paraliż decyzyjny.',
        blockagesAndDelays:
          'Sytuację komplikują plotki, półprawdy, niejednoznaczne sygnały z otoczenia albo brak zaufania do własnej intuicji. Osoba kręci się w kółko między skrajnościami, zmieniając zdanie co kilka godzin i tracąc energię na analizę scenariuszy „co by było, gdyby”.',
        internalVsExternal:
          'Wewnętrznie to stan lęku przed błędem i przeciążenia umysłowego; zewnętrznie – niespodziewane ujawnienie przemilczanego konfliktu, zerwanie umowy o nieagresji lub sytuacja, w której otoczenie wymusza natychmiastowe opowiedzenie się po jednej ze stron.',
        pathToBalance:
          'Wyłącz zbędne opinie z zewnątrz, uznaj, że absolutna pewność nie istnieje, i zaakceptuj niedoskonałość każdej decyzji. Kiedy dopuścisz do głosu uczucia, zamiast walczyć z nimi za pomocą logiki, napięcie zacznie opadać.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Zatrzymaj się na krótką chwilę, by wyciszyć emocje, ale jeszcze dziś określ termin, kiedy zdejmiesz opaskę i podejmiesz decyzję.',
        reversedAdvice:
          'Przestań zbierać kolejne opinie i staw czoła faktowi, który już wyszedł na jaw – nawet trudna prawda jest zdrowsza od zgniłego kompromisu.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'W związku panuje pozorny spokój zbudowany na unikaniu trudnych tematów, cichych dniach lub lęku przed otwartą rozmową. Partnerzy chronią własne zranione serca i trwają w dystansie, czekając, kto pierwszy wyciągnie rękę.',
        single:
          'Sygnał emocjonalnej blokady po dawnych rozczarowaniach albo rozdarcia między dwiema osobami lub między pragnieniem bliskości a potrzebą niezależności. Nie chcesz teraz ryzykować kolejnego zranienia.',
        feelingsAndIntentions:
          'Uczucia są głęboko schowane i kontrolowane rozumem. Druga osoba waha się, nie wie, czego naprawdę chce, i celowo nie pokazuje kart z obawy przed odrzuceniem lub konfliktem.',
        reversed:
          'Maski opadają: tłumione żale wychodzą na powierzchnię albo ujawnia się długo ukrywana niezgodność. Karta może przynieść przełomową szczerość lub kryzys, po którym nie ma już powrotu do udawania.',
      },
      workAndCareer: {
        currentPath:
          'Sytuacja zawodowa utknęła w martwym punkcie – czekasz na odpowiedź, wahasz się między dwiema ofertami lub unikasz sporu z przełożonym. Karta radzi zachować neutralność tylko na czas zebrania faktów, a nie uciekać od odpowiedzialności.',
        professionsAndRoles:
          'Dyplomata, arbiter, mediator, analityk ryzyka, negocjator, sędzia w zawieszeniu, specjalista ds. kompromisów i równoważenia interesów.',
        reversed:
          'Koniec odwlekania decyzji, gwałtowny konflikt w zespole, przeładowanie mailami i sprzecznymi poleceniami albo ujawnienie nieuczciwej gry, która wcześniej toczyła się za kulisami.',
      },
      finances: {
        upright:
          'Pat finansowy lub okres wstrzymania większych wydatków. Dwie opcje wydają się równie ryzykowne; warto poczekać na rzetelne dane i nie ulegać presji, lecz nie można odkładać płatności i rozmów w nieskończoność.',
        reversed:
          'Zamieszanie w rachunkach, konsekwencje ignorowania wyciągów lub konieczność natychmiastowego wyboru, który budżetowy obszar trzeba ograniczyć.',
      },
      spiritualDevelopment: {
        upright:
          'Zaproszenie do cichej medytacji w ciemności, gdzie wyłącza się zewnętrzny zgiełk, by usłyszeć wewnętrzny głos intuicji. Uwaga jednak na duchową ucieczkę i odcięcie od emocji pod pozorem stoickiego spokoju.',
        reversed:
          'Gwałtowne uświadomienie sobie wypartych prawd i lęków; bolesny, ale konieczny koniec samooszukiwania się w kwestiach wartości.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'Somatycznie karta wskazuje na blokadę w okolicy klatki piersiowej, płytki oddech, napięcie ramion i karku wynikające z ciągłej samoobrony. Symbolizuje także potrzebę zbadania spraw wcześniej ignorowanych lub zadbania o wzrok i równowagę układu nerwowego.',
      },
      personAndPlaces: {
        personProfile:
          'Człowiek ostrożny, dyplomatyczny i zamknięty w sobie, który unika konfrontacji oraz skrywa emocje za maską chłodnej uprzejmości. Trudno go nakłonić do szybkiego zajęcia stanowiska.',
        placesAndSituations:
          'Miejsca neutralne i strefy oczekiwania: poczekalnie, sale negocjacyjne, spokojne wybrzeża o zmierzchu; chwile ciszy przed burzą, zawieszenie broni i nierozstrzygnięte głosowania.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Powietrze',
      elementDetail: {
        name: 'Księżycowa równowaga Powietrza',
        quality: 'Chłodna, powstrzymana i dualistyczna',
        explanation:
          'Żywioł Powietrza dzieli się na dwa równe ramiona, które równoważąc się, zamierają w bezruchu, odzwierciedlając psychiczne zawieszenie między myślą a uczuciem.',
      },
      astrology: {
        correspondence: 'Księżyc w Wadze (I dekada, 0°–10°)',
        modalityOrSeason: 'Znak kardynalny powietrza – początek jesieni',
        explanation:
          'Waga pragnie bezstronnego balansu i uniknięcia konfliktu, podczas gdy zmienny Księżyc potęguje wahania, wrażliwość i skłonność do ukrywania własnych pragnień w imię pokoju.',
      },
      numerology: {
        numberLabel: '2 – Dwoistość, wybór, napięcie biegunów',
        explanation:
          'Dwójka rozszczepia jedność Asa na dwie równorzędne siły. W świecie myśli daje to dialektykę „za” i „przeciw”, która wymaga syntezy zamiast wiecznego paraliżu.',
      },
      kabbalah: {
        pathOrSephira: '2. Sefira Chochma (Mądrość)',
        hebrewLetterOrWorld: 'Świat Jecirah (Formowania)',
        explanation:
          'W sferze Chochmy surowa siła Powietrza z Keter zyskuje refleksyjną dwoistość; mądrość polega tu na wyważeniu przeciwstawnych racji bez popadania w ślepy upór.',
      },
      polarityAndTiming: {
        polarity: 'Yin (receptywna)',
        divinatoryTiming:
          'Opóźnione i wstrzymane – około dwóch dni, tygodni lub miesięcy, często do następnego nowiu albo pierwszej kwadry Księżyca.',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Sędzia w zawieszeniu (Sprawiedliwość bez wagi)',
          description:
            'Wewnętrzna instancja, która wstrzymuje wydanie wyroku z lęku przed skrzywdzeniem którejkolwiek strony, zamieniając obiektywizm w bezruch.',
        },
        {
          name: 'Twierdza obronna ego',
          description:
            'Mechanizm wyparcia i intelektualizacji chroniący wrażliwe serce przed zranieniem poprzez odcięcie się od faktów i emocji.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Osioł Buridana',
          tradition: 'Średniowieczna tradycja filozoficzna',
          connection:
            'Słynna przypowieść o wyborze między dwoma identycznymi stogami siana doskonale obrazuje absurdalny impas umysłu, który paraliżuje się dążeniem do idealnego rozwiązania.',
        },
        {
          figureOrMyth: 'Ślepa Temida w chwili wahania',
          tradition: 'Mitologia grecka',
          connection:
            'Opaska na oczach bogini sprawiedliwości miała gwarantować bezstronność; w Dwójce Mieczy przybiera jednak dwuznaczny sens odmowy zobaczenia rzeczywistości.',
        },
      ],
      culturalAndPsychologicalContext:
        'Psychologia określa ten stan jako dysonans poznawczy połączony z unikaniem decyzyjnym: człowiek woli pozostać w niewygodnym, lecz znanym zawieszeniu niż ponieść koszty straty jednej z możliwości. Odsłonięcie oczu jest tu symbolem psychologicznego dojrzewania i akceptacji nieuniknionej niepewności życia.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'Narysuj pionową linię dzielącą kartkę na dwie kolumny i zapisz rzeczywiste straty wynikające z dalszego odwlekania decyzji.',
        'Przez pięć minut siedź z zamkniętymi oczami i połóż dłonie na sercu zamiast je krzyżować – sprawdź, co naprawdę czujesz w ciele na myśl o każdej z opcji.',
        'Wyznacz jedno małe, bezpieczne pytanie, które zadasz dziś wprost, przerywając spiralę domysłów.',
        'Zrób rzut monetą nie po to, by ślepo go posłuchać, lecz by obserwować swoją pierwszą emocjonalną reakcję na wynik.',
      ],
      readingInSpreadTip:
        'Zwróć uwagę na karty leżące po obu stronach Dwójki Mieczy – często wprost pokazują one dwie siły lub osoby, między którymi trwa impas. Z kolei obecność Kapłanki wzmacnia aspekt intuicyjnego wyczekiwania, podczas gdy Wieża lub Rydwan zwiastują natychmiastowe przełamanie patu.',
      reflectionQuestions: [
        'Przed jaką informacją lub uczuciem celowo zasłaniam dziś oczy?',
        'Co naprawdę chroni mój „rozejm” – mój spokój czy mój lęk przed stratą i konfliktem?',
        'Jaką cenę płacę każdego tygodnia za pozostawanie w zawieszeniu?',
        'Gdybym miał pewność, że poradzę sobie z konsekwencjami, co wybrałbym bez wahania?',
        'Z którą emocją z przeszłości odwróciłem się plecami, jak kobieta na karcie od morza?',
      ],
      affirmation:
        'Mam odwagę zdjąć opaskę z oczu, przyjąć prawdę z otwartym sercem i wybrać drogę zgodną z moim wnętrzem.',
    },
  },

  {
    id: 'swords-03',
    deckOrder: 52,
    slug: 'trojka-mieczy',
    name: 'Trójka Mieczy',
    englishName: 'Three of Swords',
    alternateNames: [
      '3 Mieczy',
      'Trójka Szpad',
      'Władca Smutku',
    ],
    searchAliases: [
      'złamane serce',
      'smutek',
      'żal',
      'rozstanie',
      'zdrada',
      '3 pik',
      'cierpienie',
      'przeszyte serce',
      'deszcz i chmury',
    ],
    arcana: 'minor',
    suit: 'swords',
    suitLabel: 'Dwór Mieczy',
    cardGroup: 'pip',
    number: 3,
    numerologyBase: 3,
    romanNumeral: 'III',
    image: '/cards/swords-03.jpg',
    motto:
      'Burza i trzy ostrza przeszywają złudzenie, lecz nawet najgłębsza rana serca oczyszcza przestrzeń pod narodziny dojrzałej prawdy.',
    keywords: {
      upright: [
        'złamane serce',
        'smutek',
        'rozstanie',
        'zdrada',
        'gorzka prawda',
        'żałoba',
        'oczyszczający ból',
      ],
      reversed: [
        'gojenie ran',
        'przebaczenie',
        'tłumienie bólu',
        'wyjście z żałoby',
        'rozpamiętywanie',
        'ulga',
        'wewnętrzny płacz',
      ],
      coreEssence:
        'Trójka Mieczy to konfrontacja umysłu i serca z bolesną stratą lub nagim faktem, który nie pozwala już na złudzenia – rana przynosi oczyszczenie tylko wtedy, gdy pozwalamy sobie ją w pełni przeżyć.',
    },
    visualSymbolism: {
      sceneOverview:
        'Jeden z najbardziej rozpoznawalnych i przejmujących obrazów talii: na tle ciężkich, kłębiących się szarych chmur burzowych i ukośnie zacinającego deszczu unosi się duże, jaskrawoczerwone serce. Przeszywają je na wylot trzy stalowe miecze o jasnoniebieskich rękojeściach – środkowy wbity pionowo, a dwa boczne ukośnie, krzyżując swoje ostrza w samym centrum rany. Na ilustracji nie ma żadnej postaci ludzkiej ani krajobrazu, co podkreśla czystą, uniwersalną naturę doświadczanego bólu.',
      elements: [
        {
          name: 'Czerwone serce zawieszone w pustce',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Uosabia żywą wrażliwość, zdolność do miłości i ludzką kruchość wystawioną na nieuchronne rany prawdy oraz straty.',
        },
        {
          name: 'Trzy przeszywające miecze',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Symbolizują bolesne słowa, zdradę, trójkąt uczuciowy lub ostrą konfrontację rozumu z uczuciami, która przerywa dotychczasowe przywiązanie.',
        },
        {
          name: 'Ciężkie szare chmury burzowe',
          category: 'Tło i architektura',
          meaning:
            'Zwiastują przejściową ciemność, żal i nagromadzenie emocji, których nie da się dłużej powstrzymywać – chmury jednak zawsze w końcu się rozstępują.',
        },
        {
          name: 'Ukośne strugi deszczu',
          category: 'Przyroda i zwierzęta',
          meaning:
            'Wyrażają łzy i oczyszczające uwolnienie nagromadzonego cierpienia; deszcz zmywa stare iluzje i umożliwia późniejsze odrodzenie.',
        },
        {
          name: 'Brak ludzkich sylwetek',
          category: 'Postacie i gesty',
          meaning:
            'Pozbawiając scenę twarzy konkretnego bohatera, Pamela Colman Smith ukazuje doświadczenie straty jako powszechny etap ludzkiej inicjacji duchowej.',
        },
        {
          name: 'Kontrast czerwieni i chłodnej szarości',
          category: 'Kolory i światło',
          meaning:
            'Żywa czerwień serca nie gaśnie mimo szarej ulewy, dowodząc, że siła życia i zdolność odczuwania przetrwają nawet najbardziej dotkliwy cios.',
        },
      ],
      colorPaletteMeaning:
        'Surowa, niemal ascetyczna dominacja szarości i przytłumionego błękitu stali oddaje chłód rozczarowania, samotności i słoty. W tym pozbawionym światła krajobrazie jedynym pulsującym ogniskiem życia pozostaje krwista czerwień serca – przypomnienie, że boli nas tylko to, co naprawdę kochaliśmy.',
    },
    generalMeaning: {
      upright: {
        summary:
          'Trójka Mieczy jest kartą bezpośredniego, dotkliwego bólu emocjonalnego – zawodu, rozstania, bolesnej straty lub nagłego ujawnienia prawdy, która rozrywa iluzje. Zgodnie z duchem żywiołu Powietrza nie chodzi jednak o bezsensowne okrucieństwo losu, lecz o bolesne cięcie chirurgiczne: dopiero po nazwaniu prawdy i opłakaniu tego, co umarło, serce może zacząć naprawdę zdrowieć.',
        lifeSituation:
          'W realiach codzienności może oznaczać rozpad związku, bolesną rozmowę, odkrycie zdrady lub nielojalności, żałobę po bliskiej osobie albo gorzkie rozczarowanie przyjacielem czy pracodawcą. Czasami sygnalizuje też trudny kompromis, w którym trzecia osoba lub okoliczność burzy dotychczasowy układ.',
        attitudesAndEnergy:
          'Energia karty jest ciężka, szczera do kości i oczyszczająca. Wzywa do przyznania się do smutku zamiast udawania twardości – łzy pełnią tu rolę terapeutyczną, rozładowując napięcie, które w przeciwnym razie zamieniłoby się w gorycz.',
        shadowOrWarning:
          'Zagrożeniem nie jest sam smutek, lecz zafiksowanie się na roli ofiary, pielęgnowanie zemsty albo budowanie muru z nieufności na resztę życia. Miecze ranią najmocniej wtedy, gdy każdego dnia samemu się je w ranie obraca.',
      },
      reversed: {
        summary:
          'Odwrócona Trójka Mieczy niesie podwójne przesłanie zależne od kontekstu. Często oznacza moment przesilenia: najgorsza burza już minęła, ból zaczyna słabnąć, a serce ostrożnie otwiera się na przebaczenie i odbudowę. W trudniejszym wariancie wskazuje jednak na ból stłumiony, wyparty i nieopłakany, który trwa w ukryciu jako cicha gorycz.',
        blockagesAndDelays:
          'Proces zdrowienia blokuje kurczowe trzymanie się dawnych urazów, obsesyjne odtwarzanie bolesnych scen w myślach lub przedwczesne udawanie, że „już wszystko w porządku”.',
        internalVsExternal:
          'Na zewnątrz sytuacja mogła już ucichnąć lub zakończyć się dawno temu, lecz wewnętrzny monolog wciąż odświeża stratę i blokuje zaufanie do nowych ludzi. Czasem też otoczenie oczekuje zbyt szybkiego powrotu do formy.',
        pathToBalance:
          'Wyjmij miecze z serca po jednym: najpierw uznaj stratę i gniew, później oddziel swoją wartość od błędu innych ludzi, a na końcu podejmij świadomą decyzję o przebaczeniu – nie dla sprawcy, lecz dla własnej wolności.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Nie uciekaj dziś przed smutkiem ani nie zaklinaj rzeczywistości – daj sobie prawo do łez, nazwij prawdę i przyjmij, że burza oczyści powietrze.',
        reversedAdvice:
          'Zacznij wypuszczać żal z ciała i pamięci; jeśli rana wciąż krwawi w ciszy, podziel się nią z zaufaną osobą lub terapeutą zamiast dźwigać ją samotnie.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'Okres głębokiego zranienia, rozczarowania, bolesnej kłótni, zdrady lub ingerencji osób trzecich (tzw. trójkąta). Karta bywa zapowiedzią rozstania, ale czasem oznacza bolesny przełom, po którym para decyduje się wreszcie skonfrontować z prawdą.',
        single:
          'Dawne złamane serce lub wspomnienie odrzucenia wciąż rzuca cień na otwartość wobec nowych znajomości. Najpierw potrzebny jest pełny okres żałoby po poprzedniej historii.',
        feelingsAndIntentions:
          'Poczucie głębokiego zawodu, żalu, odrzucenia lub strachu przed ponownym zranieniem. Druga strona może cierpieć równie mocno albo świadomie się dystansować.',
        reversed:
          'Czas stopniowego gojenia ran, pojednania po trudnej rozmowie lub spokojnego zamknięcia rozdziału bez nienawiści. Uwaga jednak na powracające widmo nieprzepracowanej urazy.',
      },
      workAndCareer: {
        currentPath:
          'Bolesne rozczarowanie zawodowe: utrata stanowiska, odrzucenie ważnego projektu, krytyka ze strony przełożonego, konflikt w zespole albo uświadomienie sobie, że obecna praca rani twoje wartości.',
        professionsAndRoles:
          'Kardiolog, psychoterapeuta żałoby, mediator rozwodowy, pracownik interwencji kryzysowej, a także artysta przekuwający ból w muzykę lub literaturę.',
        reversed:
          'Odbudowa pewności siebie po porażce, odejście od toksycznego szefa, wyjście z kryzysu w firmie albo cicha frustracja ukrywana pod maską profesjonalizmu.',
      },
      finances: {
        upright:
          'Strata finansowa wywołująca silny stres, niekorzystne rozliczenie po rozstaniu lub konieczność poniesienia bolesnego, lecz nieuniknionego kosztu (np. kary umownej czy podziału majątku).',
        reversed:
          'Powolne odrabianie strat i odzyskiwanie stabilności budżetowej po trudnym okresie; przestroga przed dalszym rozpamiętywaniem błędnych decyzji.',
      },
      spiritualDevelopment: {
        upright:
          'Ciemna noc serca, w której rozpadają się iluzoryczne przywiązania, otwierając drogę do głębszej mądrości i współczucia dla cierpienia innych istot.',
        reversed:
          'Duchowe przebaczenie, akceptacja przemijania oraz przemiana bolesnej blizny w źródło siły, autentyczności i wrażliwości.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'Karta tradycyjnie koresponduje z emocjonalnym przeciążeniem serca, uciskiem w klatce piersiowej, spadkiem odporności w wyniku długiego smutku oraz płaczem jako fizjologicznym wentylem stresu. Zachęca do czułej troski o serce, odpoczynku i nielekceważenia niepokojących objawów somatycznych.',
      },
      personAndPlaces: {
        personProfile:
          'Osoba głęboko zraniona, przeżywająca stratę lub rozczarowanie; bywa zamknięta w bólu albo – w obronie – mówi ostre, gorzkie słowa, które mają odepchnąć innych zanim ją skrzywdzą.',
        placesAndSituations:
          'Gabinety terapeutyczne, deszczowe ulice, opustoszałe pokoje, uroczystości pożegnalne; trudne rozstania, konfrontacje prawdy i momenty głębokiego wzruszenia.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Powietrze',
      elementDetail: {
        name: 'Przeszywające, burzowe Powietrze',
        quality: 'Chłodna i bolesna ostrość rozróżnienia',
        explanation:
          'Kiedy myśl spotyka się ze sferą uczuć w warunkach surowego Saturna, iluzja pęka – umysł widzi rzeczywistość nagą i bolesną, nie pozostawiając miejsca na pocieszające bajki.',
      },
      astrology: {
        correspondence: 'Saturn w Wadze (II dekada, 10°–20°)',
        modalityOrSeason: 'Znak kardynalny powietrza – wyostrzenie jesiennych chłodów',
        explanation:
          'Saturn, choć wywyższony w Wadze, przynosi nieubłaganą odpowiedzialność, ograniczenie i ciężkie lekcje w relacjach; bezlitosny realizm spotyka tu potrzebę harmonii i bliskości.',
      },
      numerology: {
        numberLabel: '3 – Rozwój, ekspresja, przełamanie dwoistości',
        explanation:
          'Trójka kończy pat Dwójki, ale w trudnym żywiole Mieczy oznacza konfrontację z faktem, który wyłania się ze zderzenia dwóch sił: często ujawnienie trzeciego czynnika lub bolesną ekspresję prawdy.',
      },
      kabbalah: {
        pathOrSephira: '3. Sefira Bina (Zrozumienie)',
        hebrewLetterOrWorld: 'Świat Jecirah (Formowania)',
        explanation:
          'Bina – Wielka Matka i domena Saturna – nadaje czystej idei skończoną formę. Narodziny w materii wiążą się z bólem ograniczenia, rozłąki i żałoby, ale właśnie z niego rodzi się dojrzałe zrozumienie.',
      },
      polarityAndTiming: {
        polarity: 'Yin (receptywna)',
        divinatoryTiming:
          'Wyraźny, przełomowy moment bólu – około trzech dni, tygodni lub miesięcy, często w deszczową pogodę lub w trudnych aspektach Saturna.',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Cierpiąca Dusza (Mater Dolorosa)',
          description:
            'Archetyp bezwarunkowego przeżywania żałoby i miłości, która nie zamyka się na stratę, lecz przyjmuje ją jako część ludzkiego losu.',
        },
        {
          name: 'Zraniony Uzdrowiciel',
          description:
            'Doświadczenie głębokiego bólu emocjonalnego, które z czasem przekształca się w niezwykłą empatię i zdolność towarzyszenia innym w kryzysie.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Mater Dolorosa (Matka Boska Bolesna)',
          tradition: 'Ikonografia chrześcijańska',
          connection:
            'Tradycyjne wizerunki serca przeszytego mieczami boleści stały się bezpośrednią inspiracją wizualną i duchową dla karty Trójki Mieczy.',
        },
        {
          figureOrMyth: 'Demeter opłakująca porwaną Persefonę',
          tradition: 'Mitologia grecka',
          connection:
            'Smutek matki zamraża ziemię w jesienno-zimową żałobę – dopóki strata nie zostanie przyjęta w cyklu pór roku, nie może nadejść wiosenne odrodzenie.',
        },
      ],
      culturalAndPsychologicalContext:
        'Współczesna kultura często każe szybko „wziąć się w garść” i maskować cierpienie. Trójka Mieczy przypomina mądrość dawnych rytuałów żałobnych i psychologii głębi: stłumiony ból niszczy od środka, podczas gdy ból uznany i opłakany pozwala zamknąć przeszłość i zachować czyste serce.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'Pozwól sobie na niecenzurowany list o tym, co cię zraniło – nie wysyłaj go, lecz przeczytaj na głos i symbolicznie pożegnaj.',
        'Wyjdź na krótki spacer na świeżym powietrzu (nawet w chłodny lub pochmurny dzień), aby zsynchronizować oddech z rytmem kroków.',
        'Wypowiedz nazwy trzech uczuć kryjących się pod twoim bólem (np. zawód, bezradność, złość) – nazwanie obniża natężenie cierpienia.',
        'Ogranicz kontakt z rzeczami i profilami, które co chwilę na nowo rozdrapują ranę.',
      ],
      readingInSpreadTip:
        'Trójka Mieczy w pozycji „przeszłość” mówi o starej bliźnie wyjaśniającej dzisiejszą ostrożność. W towarzystwie Czwórki Mieczy wzywa do rekonwalescencji, z Gwiazdą zwiastuje głębokie uzdrowienie, a obok Kochanków lub Dwójki Kielichów podkreśla kryzys wymagający radykalnej szczerości.',
      reflectionQuestions: [
        'Czy daję sobie pełne prawo do przeżycia smutku, czy próbuję go zagłuszyć pracą i racjonalizacją?',
        'Która prawda boli mnie najbardziej dlatego, że obnaża iluzję, w którą długo wierzyłem?',
        'Czy wciąż karmię dawną ranę powtarzaniem tych samych myśli i scenariuszy?',
        'Czego ta strata nauczyła mnie o moich granicach i prawdziwych potrzebach serca?',
        'Jaki drobny akt życzliwości mogę dziś podarować samemu sobie?',
      ],
      affirmation:
        'Pozwalam sobie czuć mój ból bez osądzania; z każdym oddechem burza cichnie, a moje serce wraca do pokoju i siły.',
    },
  },

  {
    id: 'swords-04',
    deckOrder: 53,
    slug: 'czworka-mieczy',
    name: 'Czwórka Mieczy',
    englishName: 'Four of Swords',
    alternateNames: [
      '4 Mieczy',
      'Czwórka Szpad',
      'Władca Odpoczynku po Walce',
    ],
    searchAliases: [
      'odpoczynek',
      'rekonwalescencja',
      'wyciszenie',
      'medytacja',
      'sanktuarium',
      '4 pik',
      'przerwa',
      'regeneracja',
      'witraż',
    ],
    arcana: 'minor',
    suit: 'swords',
    suitLabel: 'Dwór Mieczy',
    cardGroup: 'pip',
    number: 4,
    numerologyBase: 4,
    romanNumeral: 'IV',
    image: '/cards/swords-04.jpg',
    motto:
      'Złóż oręż w ciszy sanktuarium, bo tylko umysł, który odpoczął od bitwy, potrafi usłyszeć głos mądrości.',
    keywords: {
      upright: [
        'odpoczynek',
        'rekonwalescencja',
        'wyciszenie',
        'regeneracja',
        'medytacja',
        'rozejm',
        'samotność uzdrawiająca',
      ],
      reversed: [
        'wypalenie',
        'powrót do działania',
        'niepokój',
        'stagnacja',
        'bezsenność',
        'wymuszona przerwa',
        'niecierpliwość',
      ],
      coreEssence:
        'Czwórka Mieczy wyznacza święty czas pauzy między przeszłą burzą a przyszłym działaniem – to świadome wycofanie się z walki, które przywraca siły umysłowi i ciału.',
    },
    visualSymbolism: {
      sceneOverview:
        'We wnętrzu cichego kościoła lub kaplicy na żółtym kamiennym nagrobku spoczywa wyrzeźbiona postać rycerza z dłońmi złożonymi do modlitwy i głową opartą na poduszce. Na ścianie tuż ponad jego ciałem wiszą pionowo trzy miecze skierowane ostrzami w dół, podczas gdy czwarty miecz spoczywa poziomo u jego boku, wyryty na frontowej płycie grobowca. Po lewej stronie wpada barwne światło przez kolorowy witraż przedstawiający błogosławiącą postać pochyloną nad klęczącym wiernym lub rycerzem.',
      elements: [
        {
          name: 'Rycerz z rękami złożonymi do modlitwy',
          category: 'Postacie i gesty',
          meaning:
            'Podkreśla stan głębokiej kontemplacji, zawieszenia broni i poddania trosk wyższej sile po wyczerpującej walce.',
        },
        {
          name: 'Trzy miecze na ścianie nad ciałem',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Odwołują się do bólu i konfliktów Trójki Mieczy, które zostały zawieszone i unieruchomione, aby nie raniły w chwili odpoczynku.',
        },
        {
          name: 'Czwarty miecz na boku nagrobka',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Symbolizuje narzędzie ducha wciąż spoczywające pod ręką – rycerz nie porzucił swojej drogi, lecz odłożył ostrze na czas regeneracji.',
        },
        {
          name: 'Kolorowy witraż w kaplicy',
          category: 'Tło i architektura',
          meaning:
            'Scena błogosławieństwa i pojednania wnosi do surowej, szaro-żółtej przestrzeni światło nadziei, łaski i duchowego uzdrowienia.',
        },
        {
          name: 'Kamienny grobowiec i poduszka',
          category: 'Tło i architektura',
          meaning:
            'Oznacza nie dosłowną śmierć, lecz głębokie odcięcie od zewnętrznego hałasu oraz bezpieczeństwo niezbędne do spokojnej odbudowy.',
        },
        {
          name: 'Zgaszona żółć i kościelna szarość',
          category: 'Kolory i światło',
          meaning:
            'Połączenie koloru spokoju i kamiennej ciszy ze złocistym tonem kamienia tworzy kojącą przestrzeń dla zmęczonego układu nerwowego.',
        },
      ],
      colorPaletteMeaning:
        'Kojące, zgaszone szarości ścian i ciepłe odcienie ochry na grobowcu wyciszają zmysły i zatrzymują pośpiech. Jedyny żywy wybuch czerwieni, błękitu, zieleni i złota skupia się w witrażu, jakby duchowe ukojenie i barwy świata czekały tuż za progiem chwili milczenia.',
    },
    generalMeaning: {
      upright: {
        summary:
          'Czwórka Mieczy jest błogosławionym wytchnieniem po bólu Trójki Mieczy. Informuje, że najcięższa część walki została zawieszona i teraz najważniejszym zadaniem nie jest działanie, lecz odpoczynek, regeneracja i uporządkowanie myśli w ciszy. Karta wzywa do zejścia z pola bitwy, zanim przemęczenie doprowadzi do błędów lub choroby.',
        lifeSituation:
          'Wskazuje na urlop zdrowotny, okres po trudnym rozstaniu lub dużym projekcie, samotny wyjazd, medytacyjne odosobnienie, pobyt w sanatorium albo chwilowe zawieszenie sporu. W sprawach prawnych lub urzędowych może oznaczać odroczenie terminu, dające cenny czas na zebranie sił.',
        attitudesAndEnergy:
          'To aktywna regeneracja, nie lenistwo. Umysł wycisza alarmowy tryb przetrwania, a cisza pozwala wreszcie poukładać doświadczenia ostatnich tygodni i odzyskać perspektywę.',
        shadowOrWarning:
          'Zbyt długie trwanie w kaplicy izolacji zamienia ochronę w unikanie życia i lęk przed powrotem do codziennych wyzwań. Odpoczynek ma przygotować cię do wstania, a nie stać się stałą ucieczką.',
      },
      reversed: {
        summary:
          'Odwrócona Czwórka Mieczy pokazuje dwa bieguny nierównowagi. Pierwszy to skrajne wyczerpanie, bezsenność i odmowa zrobienia przerwy mimo krzyczących sygnałów organizmu. Drugi – pozytywny – zwiastuje koniec okresu rekonwalescencji: siły wracają i czas ostrożnie wyjść z cienia z powrotem w rytm życia.',
        blockagesAndDelays:
          'Plany hamuje chroniczny stres, nieumiejętność odpoczywania lub wymuszone zatrzymanie przez nagłą chorobę, awarię czy impas, kiedy człowiek nie chciał zwolnić dobrowolnie.',
        internalVsExternal:
          'Na zewnątrz świat naciska, byś przyspieszył, tymczasem wewnątrz rośnie wyczerpanie i gonitwa myśli niepozwalająca zasnąć. Albo przeciwnie: otoczenie chce cię zatrzymać, lecz ty czujesz już wewnętrzną gotowość do działania.',
        pathToBalance:
          'Wsłuchaj się uczciwie w sygnały ciała: jeśli czujesz pustkę i irytację, natychmiast wyłącz bodźce i prześpij zmęczenie; jeśli czujesz świeży impuls i niecierpliwość, wróć do aktywności stopniowo, nie rzucając się od razu w środek burzy.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Wyłącz powiadomienia, odwołaj zbędne spotkania i podaruj dziś umysłowi pełną ciszę – bezczynność jest teraz najmądrzejszym działaniem.',
        reversedAdvice:
          'Nie ignoruj zmęczenia, bo wymusi ono postój siłą; jeśli jednak odpocząłeś już wystarczająco, wykonaj pierwszy spokojny krok z powrotem do świata.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'Para potrzebuje przerwy od kłótni, cichego wieczoru albo kilku dni przestrzeni, aby ochłonąć i nabrać dystansu. Czasem karta oznacza rutynę lub tymczasowe oddalenie emocjonalne, ale przede wszystkim radzi zawiesić wzajemne oskarżenia.',
        single:
          'Świadoma przerwa od randkowania po dawnych zawodach. Potrzebujesz teraz spokoju we własnym towarzystwie, by odbudować wewnętrzną stabilność przed kolejną relacją.',
        feelingsAndIntentions:
          'Wycofanie, ostrożność i potrzeba spokoju. Druga strona nie odrzuca cię ze złością, lecz zwyczajnie nie ma dziś energii na intensywne emocje ani poważne deklaracje.',
        reversed:
          'Napięcie między potrzebą spokoju a lękiem przed samotnością; powrót do dialogu po okresie milczenia lub przeciwnie – przeciążenie związkiem i brak chwili dla siebie.',
      },
      workAndCareer: {
        currentPath:
          'Konieczność wzięcia urlopu, zwolnienia tempa lub odłożenia ważnej decyzji do czasu odzyskania świeżości. Może sygnalizować przerwę w zatrudnieniu, delegowanie obowiązków lub spokojny okres między dwoma intensywnymi projektami.',
        professionsAndRoles:
          'Mnich, archiwista, terapeuta oddechu, instruktor medytacji, personel ośrodków odnowy i sanatoriów, opiekun biblioteki, badacz pracujący w ciszy.',
        reversed:
          'Przepracowanie grożące błędami i wypaleniem albo sygnał, że po przerwie, urlopie czy zwolnieniu nadszedł moment stopniowego powrotu do obowiązków.',
      },
      finances: {
        upright:
          'Czas stabilizacji i unikania ryzykownych posunięć finansowych. Nie uruchamiaj teraz wielkich inwestycji; zamiast tego odpocznij od niepokoju, uporządkuj rachunki i pozwól środkom bezpiecznie leżeć.',
        reversed:
          'Zastój w dochodach przedłużający się zbyt długo lub niepokój o pieniądze odbierający sen – trzeba stopniowo wznowić działania zamiast tylko czekać.',
      },
      spiritualDevelopment: {
        upright:
          'Idealna karta do rekolekcji, ciszy vipassany, modlitwy kontemplacyjnej i snu regenerującego psychikę. Duchowy wzrost dokonuje się dziś nie przez książki, lecz przez milczenie.',
        reversed:
          'Niespokojny umysł niepotrafiący usiedzieć w miejscu, rezygnacja z codziennej praktyki albo zakończenie odosobnienia i powrót do służby wśród ludzi.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'Jedna z najwyraźniejszych kart rekonwalescencji, snu, odpoczynku i regeneracji układu nerwowego. Kładzie nacisk na sen jako lekarstwo, odciążenie przeciążonego umysłu i nieprzyspieszanie powrotu do pełnej aktywności; w cieniu ostrzega przed wyczerpaniem i zaburzeniami snu.',
      },
      personAndPlaces: {
        personProfile:
          'Ktoś zmęczony, spokojny, wycofany w ciszę lub pogrążony w medytacji; człowiek potrzebujący teraz samotności i bezpieczeństwa bez zbędnych pytań.',
        placesAndSituations:
          'Kaplice, biblioteki, sypialnie, sanatoria, pokoje ciszy, górskie pustelnie, szpitale w okresie zdrowienia oraz urlopy bez telefonu.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Powietrze',
      elementDetail: {
        name: 'Ustatkowane, ciche Powietrze',
        quality: 'Uspokojony powiew, równowaga bezruchu',
        explanation:
          'Burza poprzedniej karty cichnie i osiada w czterech ścianach bezpiecznej formy: myśli przestają pędzić, pozwalając energii wrócić do centrum.',
      },
      astrology: {
        correspondence: 'Jowisz w Wadze (III dekada, 20°–30°)',
        modalityOrSeason: 'Znak kardynalny powietrza – schyłek pierwszego etapu jesieni',
        explanation:
          'Jowisz łagodzi bolesny wpływ Saturna z Trójki Mieczy, wnosząc duchową opiekę, uzdrawiającą mądrość i sprawiedliwe wytchnienie w harmonijnej Wagowej przestrzeni.',
      },
      numerology: {
        numberLabel: '4 – Stabilność, schronienie, porządek',
        explanation:
          'Czwórka daje czterem ścianom bezpiecznej przestrzeni kształt: w żywiole myśli symbolizuje przerwę, ugruntowanie i czas na przyswojenie trudnej lekcji.',
      },
      kabbalah: {
        pathOrSephira: '4. Sefira Chesed (Miłosierdzie)',
        hebrewLetterOrWorld: 'Świat Jecirah (Formowania)',
        explanation:
          'Chesed zsyła łagodzącą łaskę po surowości Biny – nawet surowy Świat Mieczy otrzymuje tu chwile opieki, ukojenia i uzdrawiającego odpoczynku.',
      },
      polarityAndTiming: {
        polarity: 'Yin (receptywna)',
        divinatoryTiming:
          'Spowolnienie i przerwa – około czterech dni, tygodni lub miesięcy ciszy przed powrotem aktywności.',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Pustelnik Sanktuarium',
          description:
            'Wewnętrzna potrzeba wycofania się ze zgiełku społecznych oczekiwań, aby w samotności zintegrować rany i odzyskać spójność jaźni.',
        },
        {
          name: 'Śpiący Rycerz',
          description:
            'Archetyp bohatera w stanie uśpienia między dwoma czynami – gromadzącego siłę na chwilę, gdy ponownie zostanie wezwany.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Rycerz Artur spoczywający na wyspie Avalon',
          tradition: 'Legendy arturiańskie',
          connection:
            'Ranny król nie znika na zawsze – zostaje przeniesiony na cichą wyspę jabłoni, aby jego rany się zabliźniły aż do czasu ponownego przebudzenia.',
        },
        {
          figureOrMyth: 'Święty Jakub lub templariusze w milczącej kaplicy',
          tradition: 'Europejska tradycja rycersko-klasztorna',
          connection:
            'Nocne czuwanie i spoczynek wojownika przed ołtarzem obrazują równowagę między orężem czynu a ciszą modlitwy.',
        },
      ],
      culturalAndPsychologicalContext:
        'Psychologia stresu i neurobiologia potwierdzają to, co Czwórka Mieczy obrazuje od wieków: kreatywność, pamięć emocjonalna i zdolność podejmowania mądrych decyzji nie powstają w nieustannym pędzie, lecz w fazie głębokiego odpoczynku i tzw. sieci trybu domyślnego mózgu.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'Zaplanuj dziś dwudziestominutową drzemkę lub leżenie bez ekranu, słuchając wyłącznie naturalnego rytmu swojego oddechu.',
        'Stwórz w domu jeden spokojny kąt wolny od pracy i telefonu, który kojarzy się wyłącznie z wyciszeniem.',
        'Zastosuj zasadę cyfrowego postu po zmroku – wyłącz wiadomości i dyskusje co najmniej godzinę przed snem.',
        'Wypisz trzy sprawy, które mogą poczekać do przyszłego tygodnia, i świadomie daj sobie zgodę na ich odłożenie.',
      ],
      readingInSpreadTip:
        'Jeśli Czwórka Mieczy pojawia się po burzliwych kartach (Trójka, Piątka, Wieża), podkreśla niezbędny okres regeneracji. Przed kartami działania (Rydwan, Rycerz Mieczy, Ósemka Buław) doradza zebranie sił przed intensywnym sprintem.',
      reflectionQuestions: [
        'Po jakiej wewnętrznej lub zewnętrznej walce mój organizm najbardziej błaga dziś o odpoczynek?',
        'Czy potrafię odłożyć broń i nie myśleć przez godzinę o rozwiązywaniu problemów?',
        'Co powstrzymuje mnie przed poproszeniem o przerwę lub pomoc?',
        'Czym różni się zdrowa samotność, która mnie karmi, od ucieczki, która mnie zamyka?',
        'Jak będzie wyglądał mój pierwszy spokojny krok, gdy wstanę w pełni sił?',
      ],
      affirmation:
        'Daję sobie pełne prawo do ciszy i regeneracji; kiedy odpoczywam, wracają do mnie jasność, zdrowie i spokojna siła.',
    },
  },

  {
    id: 'swords-05',
    deckOrder: 54,
    slug: 'piatka-mieczy',
    name: 'Piątka Mieczy',
    englishName: 'Five of Swords',
    alternateNames: [
      '5 Mieczy',
      'Piątka Szpad',
      'Władca Klęski',
    ],
    searchAliases: [
      'pyrrusowe zwycięstwo',
      'kłótnia',
      'konflikt',
      'manipulacja',
      'egoizm',
      '5 pik',
      'upokorzenie',
      'walka bez zasad',
      'pusty triumf',
    ],
    arcana: 'minor',
    suit: 'swords',
    suitLabel: 'Dwór Mieczy',
    cardGroup: 'pip',
    number: 5,
    numerologyBase: 5,
    romanNumeral: 'V',
    image: '/cards/swords-05.jpg',
    motto:
      'Możesz zgarnąć wszystkie ostrza i wygrać spór, ale w chłodzie burzowych chmur zostaniesz z tym zwycięstwem zupełnie sam.',
    keywords: {
      upright: [
        'pyrrusowe zwycięstwo',
        'konflikt',
        'zraniona duma',
        'nieuczciwa gra',
        'wrogość',
        'kłótnia',
        'samotny triumf',
      ],
      reversed: [
        'pojednanie',
        'odpuszczenie walki',
        'skrucha',
        'rozwiązanie sporu',
        'eskalacja ukryta',
        'lekcja z porażki',
        'zakończenie wojny',
      ],
      coreEssence:
        'Piątka Mieczy obnaża jałowość wygranej opartej na upokorzeniu innych i własnej pysze – prawdziwa strata kryje się tu w zniszczonym zaufaniu i pustce, jaka pozostaje po bitwie.',
    },
    visualSymbolism: {
      sceneOverview:
        'Na surowym brzegu nad niespokojnym morzem stoi młody mężczyzna w zielonej tunice, czerwonych rękawach i spodniach oraz jasnobrązowych butach. Z ironiczno-triumfującym uśmiechem patrzy przez ramię na dwie oddalające się w stronę wody, przygarbione postacie – jedną w żółtej szacie z czerwoną narzutą, drugą mniejszą, ze spuszczoną głową. Zwycięzca dzierży trzy miecze (dwa wsparte o lewe ramię, jeden oparty ostrzem o ziemię), a dwa kolejne leżą porzucone u jego stóp. Ponad nimi rozciągają się poszarpane, dramatyczne szare chmury na bladym niebie.',
      elements: [
        {
          name: 'Uśmiech zwycięzcy zbierającego miecze',
          category: 'Postacie i gesty',
          meaning:
            'Wyraża aroganckie zadowolenie z cudzego upokorzenia, egoistyczną potrzebę wygranej za wszelką cenę oraz ślepotę na cenę własnego czynu.',
        },
        {
          name: 'Dwie odchodzące, przygarbione postacie',
          category: 'Postacie i gesty',
          meaning:
            'Symbolizują przegranych, którzy tracą zaufanie lub odchodzą ze związku i projektu, zostawiając zwycięzcę bez sojuszników.',
        },
        {
          name: 'Pięć mieczy (trzy w dłoniach, dwa na ziemi)',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Zbieranie broni po przegranych oznacza zagarnięcie korzyści kosztem uczciwości; porzucone ostrza ostrzegają przed długotrwałą urazą.',
        },
        {
          name: 'Poszarpane, pędzące szare chmury',
          category: 'Tło i architektura',
          meaning:
            'Postrzępiony kształt chmur oddaje nerwową, zatrutą atmosferę po kłótni – choć bitwa ucichła, powietrze wciąż jest ciężkie od wrogości.',
        },
        {
          name: 'Chłodna, pomarszczona woda w tle',
          category: 'Przyroda i zwierzęta',
          meaning:
            'Niespokojne morze wskazuje na tłumiony gniew, wstyd i urazę, które nie rozpłynęły się wraz z zakończeniem dyskusji.',
        },
        {
          name: 'Zieleń i czerwień stroju zwycięzcy',
          category: 'Kolory i światło',
          meaning:
            'Zestawienie żywej czerwieni (ambicja, gniew, walka) z zielenią tuniki (zazdrość, zaborczość) ujawnia prawdziwe motywacje kryjące się pod pozorami logiki.',
        },
      ],
      colorPaletteMeaning:
        'Chłodne niebo i poszarpane szare chmury podkreślają lodowatą samotność i brak prawdziwej radości mimo pozornie jasnej sceny. Czerwień na rękawach, nogawkach i narzucie pokonanej postaci tworzy ostry akcent gniewu, wstydu i krwawiącej ambicji.',
    },
    generalMeaning: {
      upright: {
        summary:
          'Piątka Mieczy to karta bolesnego konfliktu, złośliwej krytyki i zwycięstwa, które smakuje jak popiół. Pokazuje sytuację, w której ktoś udowadnia swoją rację lub osiąga przewagę dzięki manipulacji, złośliwości albo bezwzględności, lecz ceną są zerwane więzi i utrata szacunku. Niezależnie od tego, czy jesteś po stronie zbierającego miecze, czy odchodzących w dół plaży, karta pyta: czy ta bitwa naprawdę jest warta takiej ceny?',
        lifeSituation:
          'W codzienności zwiastuje zaognioną kłótnię, mobbing, nieuczciwą konkurencję, podstępne obrócenie słów przeciwko tobie albo sytuację, w której trzeba mądrze wycofać się ze sporu z kimś, kto nie gra fair. Może oznaczać też poczucie upokorzenia i konieczność przełknięcia porażki.',
        attitudesAndEnergy:
          'Dominuje atmosfera rywalizacji typu „wygrany bierze wszystko”, złośliwej satysfakcji, zawiści i obwiniania. Emocje są ostre, ale za maską siły często kryje się głęboki lęk przed własną słabością.',
        shadowOrWarning:
          'Największa pułapka to wciągnięcie się w grę na złośliwości i odgrywanie cudzej nieuczciwości własną brutalnością. Z czasem zapomina się, o co właściwie poszło, a jedynym celem staje się zadanie bólu przeciwnikowi.',
      },
      reversed: {
        summary:
          'Odwrócona Piątka Mieczy otwiera drzwi do zakończenia wrogiej gry: chęci pogodzenia się, przyznania do błędu i odłożenia broni. Niekiedy jednak wskazuje na odwrotną stronę tego samego medalu – długotrwałą, duszącą urazę, która zamiast otwartej kłótni przybiera formę pasywnej agresji, obmowy za plecami albo lęku przed konfrontacją.',
        blockagesAndDelays:
          'Rozwiązanie sporu blokuje uparta duma i oczekiwanie, że to druga strona pierwsza padnie na kolana. W ukrytym wariancie szkodzą nieujawnione żale i brak odwagi do szczerego postawienia granic.',
        internalVsExternal:
          'Na zewnątrz napięcie powoli opada lub trwa cicha wojna podjazdowa; wewnętrznie pojawia się zmęczenie ciągłym udowadnianiem racji albo przeciwnie – samobiczowanie i nieustanne odtwarzanie dawnego upokorzenia.',
        pathToBalance:
          'Wybierz spokój zamiast racji, przyznaj się do swojej części odpowiedzialności bez samoponiżenia i zamknij cykl rewanżu. Jeśli ktoś wciąż gra nieuczciwie, odejdź z godnością, nie zostawiając mu pola do manipulacji.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Zanim odpowiesz ciosem na cios, zastanów się, czy wygrana w tej kłótni nie zostawi cię w gorszym miejscu niż spokojne odejście.',
        reversedAdvice:
          'Wyciągnij rękę do zgody tam, gdzie jeszcze żyje wzajemny szacunek, lub po cichu odpuść toksyczny spór i zamknij temat.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'Bolesna wojna na słowa, złośliwe przytyki, walka o kontrolę i wzajemne ranienie dumy. Partnerzy traktują się jak przeciwnicy zamiast jak sojusznicy; nawet jeśli jedno wygrywa kłótnię, przegrywa cały związek.',
        single:
          'Uważaj na manipulację, nieuczciwe gry uwodzenia albo znajomość, w której druga osoba czerpie satysfakcję z umniejszania twojej wartości. Karta przypomina też o potrzebie odpuszczenia urazy z przeszłości.',
        feelingsAndIntentions:
          'Wrogość, zawiść, zraniona ambicja albo chłód i chęć odegrania się. Intencje bywają egoistyczne – skupione na dominacji i udowodnieniu wyższości.',
        reversed:
          'Pragnienie naprawienia wyrządzonych krzywd, szczere przeprosiny lub zakończenie wyniszczających przepychanek. W cieniu – ciche dni, obraza i pasywna agresja.',
      },
      workAndCareer: {
        currentPath:
          'Toksyczna atmosfera w miejscu pracy: wyścig szczurów, przypisywanie sobie cudzych zasług, konflikty z szefem lub nieuczciwe zwolnienie. To czas na chłodną ochronę swoich dokumentów, interesów i reputacji.',
        professionsAndRoles:
          'Adwokat procesowy, negocjator kryzysowy, krytyk, kontroler, strateg konkurencji – a w cieniu intrygant, oszust lub agresywny przełożony.',
        reversed:
          'Wyciszenie konfliktu w zespole, zmiana pracy na zdrowsze środowisko albo wyciągnięcie gorzkiej lekcji z porażki, która chroni przed podobnym błędem w przyszłości.',
      },
      finances: {
        upright:
          'Ryzyko nieuczciwej transakcji, ukrytej straty, kłótni o pieniądze lub przegranej wynikającej z cudzej chciwości. Nie wchodź w podejrzane układy i uważnie pilnuj umów.',
        reversed:
          'Odzyskanie części strat, zawarcie ugody finansowej lub bolesna, lecz cenna lekcja ostrożności przy zarządzaniu wspólnymi środkami.',
      },
      spiritualDevelopment: {
        upright:
          'Konfrontacja z własnym cieniem: zazdrością, potrzebą racji i pychą. Karta uczy, że duchowa dojrzałość zaczyna się tam, gdzie przestajemy potrzebować czyjejś przegranej, by poczuć własną wartość.',
        reversed:
          'Głęboka pokora, przebaczenie sobie oraz wyjście ze spirali urazy i mentalnej walki z życiem.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'Silne napięcie psychiczne spowodowane kłótnią i długotrwałą wrogością odbija się na ciśnieniu, skurczach mięśni, żołądku i ogólnym spadku energii. Karta wzywa do stanowczego wyjścia z otoczenia, które zatruwa cię stresem.',
      },
      personAndPlaces: {
        personProfile:
          'Człowiek złośliwy, przebiegły i skupiony na własnym interesie, potrafiący zręcznie odwracać kota ogonem i grać na poczuciu winy innych; w drugiej roli – ktoś przytłoczony upokorzeniem.',
        placesAndSituations:
          'Spory sądowe, napięte biura, miejsca otwartego konfliktu, opustoszałe plaże pod zachmurzonym niebem; sytuacje, w których trzeba wybierać między godnością a zemstą.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Powietrze',
      elementDetail: {
        name: 'Rozbite, skłócone Powietrze',
        quality: 'Ostra i nerwowa destabilizacja komunikacji',
        explanation:
          'W Piątce równowaga Czwórki rozpada się pod wpływem ego: słowa przestają szukać prawdy i stają się pociskami służącymi dominacji.',
      },
      astrology: {
        correspondence: 'Wenus w Wodniku (I dekada, 0°–10°)',
        modalityOrSeason: 'Znak stały powietrza – mroźny środek zimy',
        explanation:
          'Ciepła, pragnąca harmonii Wenus zderza się w chłodnym, zdystansowanym Wodniku z ideologicznym uporem i emocjonalnym oderwaniem, rodząc egoistyczne rozgrywki zamiast prawdziwej bliskości.',
      },
      numerology: {
        numberLabel: '5 – Kryzys, tarcie, zmiana przez konflikt',
        explanation:
          'Piątka zawsze rozbija zastany porządek Czwórki. W Mieczach przejawia się to jako rozpad iluzji pokoju, walka o władzę i bolesna konfrontacja z ograniczeniami własnego ego.',
      },
      kabbalah: {
        pathOrSephira: '5. Sefira Gewura (Surowość, Siła)',
        hebrewLetterOrWorld: 'Świat Jecirah (Formowania)',
        explanation:
          'Gewura bez równowagi Chesed staje się surową, niszczącą siłą. W sferze myśli tworzy okrutną krytykę, bezwzględną rywalizację i porażkę przez nadmiar agresji.',
      },
      polarityAndTiming: {
        polarity: 'Yang (aktywna)',
        divinatoryTiming:
          'Nagły wybuch konfliktu z przeciągającym się echem – dni lub tygodnie napięcia, często zimą lub przy trudnych układach Wenus.',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Cień (Nieuznana Ambicja i Zawiść)',
          description:
            'Ta część psychiki, która pragnie wygrywać nawet kosztem uczciwości i projekcyjnie oskarża innych o manipulację, do której sama bywa zdolna.',
        },
        {
          name: 'Antybohater / Oszust',
          description:
            'Figura łamiąca reguły honoru dla chwilowej przewagi, odkrywająca na końcu pustkę własnego triumfu.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Król Pyrrus z Epiru',
          tradition: 'Historia starożytnej Grecji i Rzymu',
          connection:
            'Po krwawych zwycięstwach pod Herakleą i Ausculum powiedział: „Jeszcze jedno takie zwycięstwo, a zginiemy” – to najczystsza kwintesencja Piątki Mieczy.',
        },
        {
          figureOrMyth: 'Eris i jabłko niezgody',
          tradition: 'Mitologia grecka',
          connection:
            'Rzucone przez boginię kłótni jabłko rozbudza próżność i rywalizację bogiń, rozpoczynając długą wojnę pozbawioną prawdziwych zwycięzców.',
        },
      ],
      culturalAndPsychologicalContext:
        'W teorii gier Piątka Mieczy ilustruje tzw. dylemat więźnia rozegrany destrukcyjnie: gdy obie strony stawiają na krótkowzroczne zwycięstwo kosztem drugiej, długofalowo tracą wszyscy. Psychologicznie uczy odróżniania asertywnej obrony granic od toksycznego odwetu.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'W chwili narastającej kłótni zastosuj dwudziestoczterogodzinną pauzę przed wysłaniem ostrej wiadomości lub maila.',
        'Zapisz sytuację, w której najbardziej pragniesz „wygrać”, i dopisz poniżej, co stracisz w relacji lub swoim spokoju, jeśli to osiągniesz.',
        'Odmów udziału w plotkach, trójkątach komunikacyjnych i ocenianiu osób nieobecnych w rozmowie.',
        'Po napiętym kontakcie umyj dłonie chłodną wodą i świadomie strzepnij napięcie z ramion.',
      ],
      readingInSpreadTip:
        'W rozkładzie sprawdź, czy Piątka Mieczy wskazuje na ciebie (ostrzeżenie przed pychą i złośliwością), czy na sytuację zewnętrzną (konieczność obrony lub odejścia). Z Dwójką Kielichów zapowiada bolesne nieporozumienie; z Szóstką Mieczy – słuszną decyzję o opuszczeniu toksycznego pola bitwy.',
      reflectionQuestions: [
        'Czy walczę dziś o ważną wartość, czy jedynie o zaspokojenie urażonej dumy?',
        'W jakiej sytuacji warto przegrać dyskusję, aby uratować swój spokój i godność?',
        'Czy w moim otoczeniu jest ktoś, kto systematycznie przekracza zasady uczciwej gry?',
        'Jaką rolę odgrywam na tej karcie: uśmiechającego się zwycięzcy czy odchodzącego ze spuszczoną głową?',
        'Co pozwoli mi naprawdę zakończyć tę walkę zamiast tylko przenieść ją na inny dzień?',
      ],
      affirmation:
        'Nie muszę nikogo upokarzać, by znać swoją wartość; wybieram mądry pokój, godność i jasne granice.',
    },
  },

  {
    id: 'swords-06',
    deckOrder: 55,
    slug: 'szostka-mieczy',
    name: 'Szóstka Mieczy',
    englishName: 'Six of Swords',
    alternateNames: [
      '6 Mieczy',
      'Szóstka Szpad',
      'Władca Zasłużonego Sukcesu',
    ],
    searchAliases: [
      'przeprawa',
      'łódź',
      'spokojniejsze wody',
      'podróż',
      'zmiana środowiska',
      '6 pik',
      'przejście',
      'ucieczka od burzy',
      'przewoźnik',
    ],
    arcana: 'minor',
    suit: 'swords',
    suitLabel: 'Dwór Mieczy',
    cardGroup: 'pip',
    number: 6,
    numerologyBase: 6,
    romanNumeral: 'VI',
    image: '/cards/swords-06.jpg',
    motto:
      'Choć zabierasz na pokład ciężar dawnych myśli, każdy ruch wiosła oddala cię od burzy i zbliża do spokojnego brzegu.',
    keywords: {
      upright: [
        'przeprawa',
        'spokojniejsze wody',
        'przejście',
        'podróż',
        'ulga stopniowa',
        'zmiana perspektywy',
        'pozostawienie przeszłości',
      ],
      reversed: [
        'opór przed zmianą',
        'utknięcie w miejscu',
        'bagaż emocjonalny',
        'odłożona podróż',
        'powrót do starego',
        'trudne przejście',
        'brak wyjścia',
      ],
      coreEssence:
        'Szóstka Mieczy oznacza cichą, stopniową drogę od kryzysu ku równowadze: nie obiecuje jeszcze pełnej radości, lecz przynosi zbawienne oddalenie od pola bitwy i pierwszy oddech nadziei.',
    },
    visualSymbolism: {
      sceneOverview:
        'Widziany od tyłu przewoźnik w żółtobrązowym kubraku, szarych rękawach, zielonych spodniach i brązowych butach odpycha się długą ciemną żerdzią, prowadząc płaskodenną drewnianą łódź ku odległemu brzegowi porośniętemu drzewami. W przedniej części łodzi siedzą przytulone dwie postacie zwrócone również ku celowi podróży: okryta żółtoochrowym płaszczem z kapturem kobieta i skulone przy niej dziecko w szarym ubraniu. Przed nimi w dno łodzi wbitych jest sześć prostych, pionowych mieczy zwróconych rękojeściami ku górze. Woda po prawej stronie burty jest wzburzona i falująca, natomiast po lewej gładka i spokojna.',
      elements: [
        {
          name: 'Przewoźnik sterujący długą żerdzią',
          category: 'Postacie i gesty',
          meaning:
            'Uosabia siłę woli, wsparcie z zewnątrz lub przewodnika duchowego, który cierpliwym wysiłkiem pomaga przejść przez trudny odcinek drogi.',
        },
        {
          name: 'Zakapturzona kobieta i dziecko',
          category: 'Postacie i gesty',
          meaning:
            'Pasażerowie odwróceni plecami do przeszłości oznaczają zmęczenie burzą, żal i bezbronność, ale także ochronę tego, co najcenniejsze i nowe.',
        },
        {
          name: 'Sześć pionowych mieczy na dziobie łodzi',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Trudne wspomnienia, myśli i lekcje, których nie da się wyrzucić do rzeki – zabieramy je ze sobą, lecz stoją teraz nieruchomo i nie ranią.',
        },
        {
          name: 'Kontrast fal po prawej i gładkiej wody po lewej',
          category: 'Przyroda i zwierzęta',
          meaning:
            'Klasyczny symbol przejścia z emocjonalnego sztormu (Piątka Mieczy) ku wyciszeniu, rozsądkowi i odzyskaniu gruntu pod nogami.',
        },
        {
          name: 'Odległy brzeg z kępami drzew',
          category: 'Tło i architektura',
          meaning:
            'Obietnica żyznego, stabilniejszego lądu oraz przyszłości, która dopiero się wyłania, lecz jest już w zasięgu wzroku.',
        },
        {
          name: 'Pochmurne, jasnoszare niebo',
          category: 'Kolory i światło',
          meaning:
            'Nie świeci tu jeszcze pełne słońce triumfu, co podkreśla realistyczny ton karty: najgorsze minęło, jednak podróż wymaga skupienia i pokory.',
        },
      ],
      colorPaletteMeaning:
        'Przygaszone błękity wody, kremowe szarości nieba oraz ciepłe ochry i brązy łodzi tworzą nastrój cichej melancholii i wytchnienia. Chłodna równowaga barw zapowiada uspokojenie emocji i stopniowe odzyskiwanie jasności po niedawnej burzy.',
    },
    generalMeaning: {
      upright: {
        summary:
          'Szóstka Mieczy to karta zbawiennego przejścia na spokojniejsze wody. Po konfliktach i stratach podejmujesz dojrzałą decyzję, by zostawić za sobą destrukcyjny spór, zmienić otoczenie albo spojrzeć na całą sytuację z dystansu. Nie jest to euforyczny triumf, lecz ciche poczucie ulgi płynące ze świadomości, że każdy dzień oddala cię od bólu.',
        lifeSituation:
          'Bardzo często zwiastuje dosłowną podróż, przeprowadzkę, zmianę pracy lub szkoły, wyjazd za granicę albo niezbędną zmianę strategii życiowej. W sferze psychicznej opisuje proces godzenia się ze zmianą, terapię lub życzliwą pomoc osoby, która pomaga przepłynąć przez trudniejszy czas.',
        attitudesAndEnergy:
          'Energia karty jest spokojna, metodyczna i zorientowana na przyszłość. Zamiast wyrywać się w panice, wymaga równomiernych ruchów naprzód i zgody na to, że pewien etap dobiegł końca.',
        shadowOrWarning:
          'Przewoźnik płynie dalej, zabierając na łódź sześć mieczy – pamiętaj, że sama zmiana adresu nie wymazuje nawyków myślowych. Jeśli nie przepracujesz dawnych przekonań, mogą one po cichu zejść z tobą na nowy brzeg.',
      },
      reversed: {
        summary:
          'Odwrócona Szóstka Mieczy ukazuje trudność w pozostawieniu przeszłości za sobą. Czujesz, że dotychczasowe miejsce lub relacja już cię nie wspierają, lecz lęk, brak zasobów lub przywiązanie zatrzymują łódź przy wzburzonym brzegu. Karta bywa też zapowiedzią odwołanej podróży, opóźnionej przeprowadzki albo powrotu nierozwiązanych problemów.',
        blockagesAndDelays:
          'Przeprawę blokuje przeciążenie emocjonalnym bagażem, próba zabrania wszystkiego naraz lub tkwienie w dawnym żalu, który wciąż wyznacza kierunek twoich decyzji.',
        internalVsExternal:
          'Zewnętrznie mogą piętrzyć się przeszkody logistyczne, finansowe lub formalne; wewnętrznie – lęk przed nieznanym lądem podpowiada, by trzymać się znajomej burzy zamiast zaufać drodze.',
        pathToBalance:
          'Zidentyfikuj jeden konkretny ciężar, którego nie musisz zabierać do nowej fazy życia, i przyjmij pomoc od kogoś z zewnątrz. Nawet najmniejszy krok od brzegu przełamuje bezruch.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Nie oglądaj się bez końca na wzburzoną wodę za sobą – zaufaj spokojnym ruchom naprzód i przyjmij pomoc, która prowadzi cię ku lepszemu brzegowi.',
        reversedAdvice:
          'Sprawdź, co kotwiczy twoją łódź przy trudnym brzegu, i wyrzuć zbędny balast, zanim spróbujesz popłynąć dalej.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'Po trudnym okresie kłótni lub kryzysu para decyduje się zostawić spór za sobą i powoli odbudować równowagę – czasem dosłownie przez wspólny wyjazd lub zmianę miejsca zamieszkania. W niektórych rozkładach sygnalizuje spokojne, pozbawione dramatu rozstanie.',
        single:
          'Otwierasz nowy rozdział po bolesnych doświadczeniach; zamiast gwałtownych uniesień potrzebujesz teraz łagodnego poznawania świata i ludzi bez pośpiechu.',
        feelingsAndIntentions:
          'Chęć oddalenia się od napięcia, wyciszenia i poszukania stabilniejszego gruntu. Uczucia są raczej łagodne, troskliwe i opiekuńcze niż namiętne.',
        reversed:
          'Trudność w definitywnym odejściu z niesłużącego związku, wracanie do byłego partnera mimo starych ran albo brak zgody na zamknięcie trudnego rozdziału.',
      },
      workAndCareer: {
        currentPath:
          'Płynne przejście do spokojniejszej pracy, nowego działu, firmy w innym mieście lub na zupełnie nową ścieżkę zawodową. Po okresie presji napięcie spada, a ty odzyskujesz rytm i pewność siebie.',
        professionsAndRoles:
          'Przewodnik, kapitan, kierowca, pracownik logistyki i transportu, terapeuta przeprowadzający przez zmianę, doradca relokacyjny, mediator.',
        reversed:
          'Przeszkody w zmianie pracy, ugrzęźnięcie w wypalającym projekcie, chaos w planach podróży służbowych lub przenoszenie starych konfliktów do nowego zespołu.',
      },
      finances: {
        upright:
          'Stopniowa poprawa sytuacji materialnej po trudnym okresie, wychodzenie z długów i przechodzenie ku bezpieczniejszym finansom. Karta sprzyja też rozsądnym wydatkom na podróże lub przeprowadzkę.',
        reversed:
          'Nieoczekiwane koszty związane z transportem albo poczucie, że mimo wysiłku budżet wciąż nie może ruszyć z miejsca.',
      },
      spiritualDevelopment: {
        upright:
          'Symboliczna podróż duszy na drugi brzeg – zmiana paradygmatu myślenia, terapia, medytacyjna wędrówka lub spotkanie nauczyciela, który bezpiecznie przeprowadza przez próg nowej świadomości.',
        reversed:
          'Duchowy opór przed puszczeniem starych dogmatów i tożsamości, mimo że dawno już przestały chronić i karmić duszę.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'Bardzo korzystny znak stopniowego zdrowienia, wyjazdu na rekonwalescencję, zmiany klimatu na łagodniejszy oraz poprawy samopoczucia psychicznego dzięki odcięciu od źródła stresu. Czasem sugeruje zmianę lekarza lub metody terapii na bardziej dopasowaną.',
      },
      personAndPlaces: {
        personProfile:
          'Osoba opiekuńcza, spokojna i praktyczna, która woli wyprowadzić bliskich z zagrożenia niż toczyć bezsensowną bitwę; także ktoś w trakcie życiowej migracji lub zmiany.',
        placesAndSituations:
          'Przystanie, promy, mosty, dworce, lotniska, nadbrzeża i spokojne jeziora; wyjazdy, przeprowadzki, emigracja i okresy przejściowe.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Powietrze',
      elementDetail: {
        name: 'Harmonia Powietrza w ruchu',
        quality: 'Płynne i uporządkowane ukierunkowanie myśli',
        explanation:
          'Po rozdarciu Piątki Mieczy żywioł Powietrza odnajduje cel i kierunek: umysł nie walczy już z rzeczywistością, lecz prowadzi człowieka przez przejście.',
      },
      astrology: {
        correspondence: 'Merkury w Wodniku (II dekada, 10°–20°)',
        modalityOrSeason: 'Znak stały powietrza – klarowna, rześka faza zimy',
        explanation:
          'Merkury w swoim powietrznym wywyższeniu łączy logiczną sprawność z postępowym spojrzeniem Wodnika, przynosząc błyskotliwy plan wyjścia, podróże i obiektywny dystans.',
      },
      numerology: {
        numberLabel: '6 – Równowaga, uzdrowienie, przejście ku harmonii',
        explanation:
          'Szóstka przywraca symetrię i łagodzi napięcie Piątki; w Mieczach realizuje się to przez spokojne porozumienie, wsparcie i drogę ku lepszemu rozwiązaniu.',
      },
      kabbalah: {
        pathOrSephira: '6. Sefira Tiferet (Piękno, Harmonia)',
        hebrewLetterOrWorld: 'Świat Jecirah (Formowania)',
        explanation:
          'Tiferet jest sercem Drzewa Życia, godzącym surowość Gewury z łaską Chesed. W Świecie Formowania przemienia ból intelektualnego konfliktu w świadomy ruch ku równowadze.',
      },
      polarityAndTiming: {
        polarity: 'Równowaga Yin–Yang',
        divinatoryTiming:
          'Równomierne tempo bez pośpiechu – około sześciu dni, tygodni lub miesięcy spokojnego oddalania się od problemu.',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Psychopomp (Przewodnik Dusz)',
          description:
            'Archetyp mądrego przewoźnika towarzyszącego psychice w przekraczaniu progów – od starego „ja” ku nieznanej jeszcze pełni.',
        },
        {
          name: 'Wędrowiec w Drodze',
          description:
            'Postawa zaufania do procesu przejścia nawet wtedy, gdy cel ukryty jest jeszcze we mgle na drugim brzegu.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Przeprawa przez Styks z Charonem',
          tradition: 'Mitologia grecka',
          connection:
            'Rzeka oddziela świat, który się zakończył, od nowej rzeczywistości – w Szóstce Mieczy przeprawa ma jednak uzdrawiający wymiar pożegnania dawnych walk.',
        },
        {
          figureOrMyth: 'Ucieczka do Egiptu',
          tradition: 'Tradycja biblijna',
          connection:
            'Podróż pod osłoną ciszy, chroniąca dziecko i matkę przed gniewem króla, odpowiada cichemu wyprowadzeniu tego, co kruche i żywe, poza zasięg konfliktu.',
        },
      ],
      culturalAndPsychologicalContext:
        'Psychologia zmiany określa tę fazę jako „strefę neutralną” między zakończeniem starego etapu a wyraźnym początkiem nowego. Choć kusi nas, by przeskoczyć ją jednym susem, właśnie w cichym płynięciu przez środek rzeki umysł układa przeszłość w spójną opowieść.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'Zmień dziś jedną codzienną trasę lub miejsce pracy, aby ciało poczuło świeżą perspektywę.',
        'Wykonaj ćwiczenie „pakowania łodzi”: zapisz sześć lekcji z ostatniego trudnego czasu, które naprawdę warto zabrać ze sobą, a resztę żalu pozostaw na papierze.',
        'Wyjdź nad wodę albo posłuchaj przez dziesięć minut szumu fal, wizualizując, jak wzburzenie zostaje za plecami.',
        'Poproś zaufaną osobę o proste wsparcie logistyczne lub wysłuchanie zamiast próbować wiosłować samemu.',
      ],
      readingInSpreadTip:
        'Szóstka Mieczy obok Rydwanu lub Ósemki Buław niemal zawsze potwierdza realną podróż lub szybką przeprowadzkę. Z Czwórką Kielichów ostrzega przed nostalgią za tym, co zostawiasz; ze Słońcem zapowiada bardzo pomyślne lądowanie na nowym brzegu.',
      reflectionQuestions: [
        'Jaką sytuację albo sposób myślenia czas już spokojnie zostawić po wzburzonej stronie rzeki?',
        'Kto może dziś pełnić w moim życiu rolę życzliwego przewoźnika?',
        'Które „miecze” – dawne obawy lub przekonania – wciąż zabieram ze sobą na pokład?',
        'Jak wyglądałby mój „spokojniejszy brzeg” za pół roku, gdybym nie musiał już walczyć?',
        'Czy daję sobie prawo do ulgi, nawet jeśli nie wszystkie sprawy są już idealnie poukładane?',
      ],
      affirmation:
        'Każdy dzień oddala mnie od dawnej burzy; płynę spokojnie ku jasności, równowadze i nowemu początkowi.',
    },
  },

  {
    id: 'swords-07',
    deckOrder: 56,
    slug: 'siodemka-mieczy',
    name: 'Siódemka Mieczy',
    englishName: 'Seven of Swords',
    alternateNames: [
      '7 Mieczy',
      'Siódemka Szpad',
      'Władca Chwiejnego Wysiłku',
    ],
    searchAliases: [
      'spryt',
      'podstęp',
      'kradzież',
      'unikanie',
      'strategia',
      '7 pik',
      'nieszczerość',
      'samodzielna akcja',
      'obóz wojskowy',
    ],
    arcana: 'minor',
    suit: 'swords',
    suitLabel: 'Dwór Mieczy',
    cardGroup: 'pip',
    number: 7,
    numerologyBase: 7,
    romanNumeral: 'VII',
    image: '/cards/swords-07.jpg',
    motto:
      'Nie każdą bitwę wygrywa się otwartą szarżą, lecz spryt bez uczciwości prędzej czy później zdradzi cię w samym środku własnej ucieczki.',
    keywords: {
      upright: [
        'spryt',
        'podstęp',
        'strategia',
        'unikanie konfrontacji',
        'nieszczerość',
        'kradzież',
        'działanie w pojedynkę',
      ],
      reversed: [
        'ujawnienie prawdy',
        'przyznanie się',
        'syndrom oszusta',
        'powrót skradzionego',
        'poczucie winy',
        'zmiana taktyki',
        'nieudany fortel',
      ],
      coreEssence:
        'Siódemka Mieczy bada cienką granicę między błyskotliwą strategią i samoobroną a tchórzliwym unikiem, kłamstwem czy przywłaszczeniem cudzej pracy.',
    },
    visualSymbolism: {
      sceneOverview:
        'Pod intensywnym, jaskrawożółtym niebem mężczyzna w beżowej tunice, bladoniebieskich spodniach, czerwonej czapce z ciemnym kędzierzawym obszyciem i czerwonych butach wymyka się na palcach w lewą stronę, jednocześnie zerkając niespokojnie za siebie. W dłoniach ściska niezręcznie za ostrza aż pięć mieczy, podczas gdy dwa pozostałe stoją wbite pionowo w ziemię tuż za jego plecami. W prawym tle rozciąga się obóz wojskowy złożony z kolorowych, wzorzystych namiotów w paski i czerwone koła z powiewającymi proporcami, a daleko po lewej majaczy grupa żołnierzy i kłąb dymu.',
      elements: [
        {
          name: 'Postać wymykająca się na palcach i zerkająca wstecz',
          category: 'Postacie i gesty',
          meaning:
            'Uosabia skradanie się, działanie poza zasięgiem wzroku, czujność, ale też niepokój sumienia i strach przed przyłapaniem na gorącym uczynku.',
        },
        {
          name: 'Pięć mieczy trzymanych za ostrza',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Niedbały, ryzykowny uchwyt wskazuje, że nieprzemyślany fortel lub chciwe zagarnięcie więcej niż można unieść łatwo zrani samego sprawcę.',
        },
        {
          name: 'Dwa miecze wbite w ziemię za plecami',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Symbolizują coś niedokończonego, ślad pozostawiony na miejscu czynu lub świadomość, że nie sposób zabrać wszystkiego bez narażenia się na stratę.',
        },
        {
          name: 'Kolorowe namioty obozu i proporce',
          category: 'Tło i architektura',
          meaning:
            'Przedstawiają grupę, instytucję lub rodzinę, której zasady postać omija; powiewające flagi przypominają o życiu w świetle dnia i zbiorowej lojalności.',
        },
        {
          name: 'Intensywne żółte niebo',
          category: 'Kolory i światło',
          meaning:
            'Barwa czystego intelektu i przebiegłości paradoksalnie eksponuje postać jak na scenie – sugerując, że tajemnica może nie pozostać długo ukryta.',
        },
        {
          name: 'Czerwona czapka i buty z futrzanym brzegiem',
          category: 'Kolory i światło',
          meaning:
            'Czerwień zdradza gorące pragnienie, brawurę i ryzyko; charakterystyczny strój kuglarza lub wędrownego szpiega akcentuje archetyp sprytnego trickstera.',
        },
      ],
      colorPaletteMeaning:
        'Zaskakująco jaskrawa, wręcz teatralna żółć całego nieba nadaje karcie ironiczny wydźwięk: bohater wierzy, że wymyka się niepostrzeżenie, podczas gdy wszystko odbywa się w pełnym świetle świadomości. Czerwień jego nakrycia głowy, butów i namiotów dynamizuje scenę motywem ryzyka i adrenaliny.',
    },
    generalMeaning: {
      upright: {
        summary:
          'Siódemka Mieczy opowiada o działaniu bokiem, zamiast prosto przez drzwi. W jasnym wydaniu przedstawia błyskotliwy plan, dyplomatyczny unik, dyskretną samoobronę lub samodzielne obejście absurdalnego systemu. W cieniu – i w klasycznych polskich czytaniach – ostrzega jednak przed nieszczerością, kłamstwem, zdradą, kradzieżą pomysłu albo tchórzliwą ucieczką od odpowiedzialności.',
        lifeSituation:
          'Może oznaczać wykrycie nieuczciwej gry w pracy lub związku, plagiat, zatajenie istotnego faktu, wymigiwanie się od zobowiązań, ale też sytuację, w której rozsądek nakazuje działać po cichu i nie zdradzać swoich planów przed czasem.',
        attitudesAndEnergy:
          'Dominuje ostrożność, improwizacja, indywidualizm oraz chęć przechytrzenia innych mniejszym wysiłkiem. Brakuje tu otwartej konfrontacji i pełnej przejrzystości.',
        shadowOrWarning:
          'Kłamstwa i półprawdy wymagają coraz większej czujności – jak bohater karty, który co chwilę ogląda się za siebie, tracisz spokój ducha. Pamiętaj również, że trzymanie mieczy za gołe ostrza zawsze rani ręce.',
      },
      reversed: {
        summary:
          'Odwrócona Siódemka Mieczy sygnalizuje moment, gdy sekret wychodzi na światło dzienne, kłamstwo upada albo ktoś sam przyznaje się do błędu i zwraca to, co przywłaszczył. Na poziomie psychicznym często ukazuje głęboki wstyd, samooszukiwanie się („okłamuję samego siebie”) lub paraliżujący syndrom oszusta.',
        blockagesAndDelays:
          'Przeszkodą staje się nieufność do własnej uczciwości albo nieumiejętność powiedzenia pełnej prawdy z obawy przed kompromitacją. Plan oparty na skrótach rozpada się pod ciężarem faktów.',
        internalVsExternal:
          'Zewnętrznie prawda może zostać ujawniona przez przypadek lub odwagę świadka; wewnętrznie toczy się walka między chęcią dalszego ukrywania się a ulgą płynącą ze zdjęcia maski.',
        pathToBalance:
          'Zamiast dopisywać kolejną wymówkę, zatrzymaj się, odłóż cudze miecze i przywróć przejrzystość. Szczere przyznanie się do pomyłki boli krócej niż ciągłe uciekanie.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Dzisiaj nie odkrywaj wszystkich kart przed każdym i działaj z wyczuciem strategii, ale pilnuj, by twój spryt nie przekroczył granicy uczciwości.',
        reversedAdvice:
          'Wyjdź z ukrycia i postaw sprawę jasno – zarówno przed innymi, jak i przed samym sobą; czas przestać okłamywać własne sumienie.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'Karta niepokoi przemilczeniami, tajemnicami, drobnymi kłamstwami lub podwójnym życiem. Jedna ze stron może unikać szczerej rozmowy o uczuciach albo po cichu planować wycofanie się ze związku zamiast powiedzieć prawdę.',
        single:
          'Zachowaj czujność wobec osób zbyt czarujących, które unikają konkretnych odpowiedzi na temat swojego życia. Możliwe też, że sam uciekasz przed bliskością pod pozorem niezależności.',
        feelingsAndIntentions:
          'Niejasne, wymijające intencje; lęk przed zaangażowaniem, chęć uniknięcia odpowiedzialności albo ukrywanie prawdziwego stanu rzeczy.',
        reversed:
          'Wyjście tajemnic na jaw, szczera spowiedź, chęć odbudowy zaufania po zdradzie lub porzucenie gier pozorów i manipulacji.',
      },
      workAndCareer: {
        currentPath:
          'W sferze zawodowej to przestroga przed kradzieżą pomysłów, podkopywaniem reputacji, unikaniem procedur lub ludźmi mówiącymi jedno w oczy, a drugie za plecami. W konstruktywnym wariancie radzi sprytnie zaplanować własną niezależność i nie zdradzać projektu konkurencji.',
        professionsAndRoles:
          'Strateg, specjalista ds. cyberbezpieczeństwa, detektyw, analityk wywiadu, iluzjonista, negocjator pracujący za kulisami, niezależny konsultant.',
        reversed:
          'Ujawienie nieuczciwego pracownika, fiasko intrygi, przyznanie się do błędu w raporcie lub silne poczucie, że nie zasługujesz na zajmowane stanowisko (syndrom oszusta).',
      },
      finances: {
        upright:
          'Ostrzeżenie przed oszustwem, kradzieżą, ukrytymi opłatami, nielegalnym skrótem podatkowym lub próbą przechytrzenia systemu. Zabezpiecz hasła, dokumenty i umowy.',
        reversed:
          'Odzyskanie zaginionych środków, wykrycie nadużycia na czas lub konieczność uregulowania zaległych zobowiązań z przeszłości.',
      },
      spiritualDevelopment: {
        upright:
          'Wezwanie do przyłapania samego siebie na subtelnych formach duchowego samooszukiwania – np. udawania spokoju tam, gdzie kipi gniew, albo wybierania łatwej drogi zamiast rzetelnej pracy nad sobą.',
        reversed:
          'Uzdrowienie przez radykalną szczerość wobec własnej duszy; koniec podwójnego życia i udawania kogoś innego.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'Karta wskazuje na skłonność do ukrywania objawów, lekceważenia zaleceń lekarskich albo uciekania od diagnostyki z lęku. Stres związany z utrzymywaniem tajemnic może obciążać sen i układ nerwowy.',
      },
      personAndPlaces: {
        personProfile:
          'Osoba bystra, niezależna, nieuchwytna i skryta, potrafiąca wyjść obronną ręką z każdej opresji; w cieniu kłamca, kombinator lub ktoś niezdolny do otwartej rozmowy.',
        placesAndSituations:
          'Kulisy, tajne spotkania, fora anonimowe, miejsca zatłoczone i podatne na kradzież; sytuacje, w których ktoś wybiera okrężną ścieżkę.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Powietrze',
      elementDetail: {
        name: 'Przebiegłe, zmienne Powietrze',
        quality: 'Ruchliwość myśli wymykającej się prostym regułom',
        explanation:
          'Gdy intelekt traci kontakt z moralnym kręgosłupem, zaczyna krążyć wokół problemu bocznymi ścieżkami, tworząc błyskotliwe, lecz niestabilne konstrukcje.',
      },
      astrology: {
        correspondence: 'Księżyc w Wodniku (III dekada, 20°–30°)',
        modalityOrSeason: 'Znak stały powietrza – późna zima',
        explanation:
          'Nieuchwytny, kapryśny Księżyc w niezależnym i niekonwencjonalnym Wodniku pobudza nieufność wobec zasad grupy, sprytne improwizacje oraz emocjonalny dystans maskowany racjonalizacją.',
      },
      numerology: {
        numberLabel: '7 – Indywidualizm, tajemnica, strategia',
        explanation:
          'Siódemka wycofuje się ze wspólnoty Szóstki w stronę samotnej analizy i sprytu; w świecie Mieczy pyta, czy samotna droga służy mądrości, czy unikowi.',
      },
      kabbalah: {
        pathOrSephira: '7. Sefira Necach (Zwycięstwo, Wytrwałość)',
        hebrewLetterOrWorld: 'Świat Jecirah (Formowania)',
        explanation:
          'W surowym świecie intelektu emocjonalny pęd Necach skłania się ku osiąganiu celu boczną drogą, bez frontalnego starcia – co bywa chwiejne, jak głosi dawny tytuł karty.',
      },
      polarityAndTiming: {
        polarity: 'Yang (aktywna)',
        divinatoryTiming:
          'Nagłe, chyłkiem przeprowadzone działanie – około siedmiu dni lub tygodni, zwykle zanim inni zorientują się w zmianie.',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Trickster (Szelma / Kuglarz)',
          description:
            'Archetyp łamiący sztywne normy sprytem i humorem – ujawnia słabe punkty systemu, ale sam może wpaść we własne sidła.',
        },
        {
          name: 'Uciekinier przed Cieniem',
          description:
            'Część psychiki, która woli przemilczeć niewygodną prawdę lub uciec z pola widzenia niż zmierzyć się z oceną i odpowiedzialnością.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Hermes kradnący stado Apolla',
          tradition: 'Mitologia grecka',
          connection:
            'Młody bóg handlu i posłańców sprytnie uprowadza bydło, zacierając ślady i wykręcając się z kłopotów dowcipem – klasyczna energia przebiegłej Siódemki Mieczy.',
        },
        {
          figureOrMyth: 'Odyseusz i koń trojański',
          tradition: 'Mitologia grecka',
          connection:
            'Podstęp okazuje się skuteczniejszy od dziesięcioletniego oblężenia, przypominając strategiczny i inteligentny wymiar karty.',
        },
        {
          figureOrMyth: 'Loki w świecie Asów',
          tradition: 'Mitologia nordycka',
          connection:
            'Dwuznaczny bóg fortelu nieraz ratuje bogów dzięki sprytowi, lecz jego brak lojalności ostatecznie obraca się przeciwko niemu i całej wspólnocie.',
        },
      ],
      culturalAndPsychologicalContext:
        'Kultury całego świata przechowują opowieści o przebiegłym bohaterze, bo intelekt często służył słabszym do przetrwania wobec przewagi silniejszego. Siódemka Mieczy przypomina jednak o granicy moralnej: prawdziwa wolność nie wymaga uciekania chyłkiem ani życia w strachu, że prawda wyjdzie na jaw.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'Sprawdź hasła, kopie zapasowe oraz drobne ustalenia w dokumentach – zrób dziś jeden krok wzmacniający twoje bezpieczeństwo.',
        'Przyjrzyj się jednej wymówce, której ostatnio używasz, i zapisz surową prawdę, którą ta wymówka zasłania.',
        'Zanim podejmiesz sprytne obejście problemu, sprawdź, czy mógłbyś spokojnie opisać swój ruch ludziom, których szanujesz.',
        'Nie opowiadaj dziś obcym o swoich nieukończonych planach i pomysłach – chroń je jak dojrzały strateg.',
      ],
      readingInSpreadTip:
        'Z kartami takimi jak Diabeł lub Księżyc ostrzega przed poważnym oszustwem i iluzją. Z Pustelnikiem lub Kapłanką oznacza raczej rozsądne działanie w ciszy i dyskrecji, a ze Sprawiedliwością – rychłe ujawnienie ukrytych faktów i konsekwencje.',
      reflectionQuestions: [
        'W jakiej sprawie wybieram dziś chyłkową ucieczkę zamiast uczciwej rozmowy?',
        'Co zostawiłem za sobą – jakie dwa niedokończone „miecze” wciąż czekają na moją decyzję?',
        'Czy nie trzymam zbyt wielu spraw naraz tak niezdarnie, że sam siebie ranię?',
        'Gdzie w moim życiu potrzebuję dziś więcej strategicznej dyskrecji, a gdzie więcej odwagi i przejrzystości?',
        'Czy sam przed sobą jestem całkowicie szczery co do moich prawdziwych intencji?',
      ],
      affirmation:
        'Łączę błyskotliwość umysłu z uczciwością; działam mądrze i bezpiecznie, nie musząc ukrywać się przed prawdą.',
    },
  },

  {
    id: 'swords-08',
    deckOrder: 57,
    slug: 'osemka-mieczy',
    name: 'Ósemka Mieczy',
    englishName: 'Eight of Swords',
    alternateNames: [
      '8 Mieczy',
      'Ósemka Szpad',
      'Władca Osłabionej Siły',
    ],
    searchAliases: [
      'uwięzienie',
      'bezradność',
      'ograniczenia',
      'strach',
      'autoograniczenie',
      '8 pik',
      'więzienie umysłu',
      'związane ręce',
      'opaska',
    ],
    arcana: 'minor',
    suit: 'swords',
    suitLabel: 'Dwór Mieczy',
    cardGroup: 'pip',
    number: 8,
    numerologyBase: 8,
    romanNumeral: 'VIII',
    image: '/cards/swords-08.jpg',
    motto:
      'Krata z ośmiu mieczy nie zamyka się przed tobą – to lęk i własne przekonania wiążą ci oczy, choć droga na wprost pozostaje otwarta.',
    keywords: {
      upright: [
        'uwięzienie mentalne',
        'bezradność',
        'ograniczenia',
        'lęk przed ruchem',
        'rola ofiary',
        'paraliż',
        'samokrytyka',
      ],
      reversed: [
        'wyzwolenie',
        'odzyskanie sprawczości',
        'nowa perspektywa',
        'zrzucenie więzów',
        'lęk przed wolnością',
        'odwaga',
        'przełamanie blokady',
      ],
      coreEssence:
        'Ósemka Mieczy pokazuje pułapkę skonstruowaną niemal w całości w głowie: zewnętrzna sytuacja bywa trudna, lecz prawdziwe zniewolenie wynika z przekonania, że nie masz żadnego wyjścia.',
    },
    visualSymbolism: {
      sceneOverview:
        'Na grząskim, podmokłym terenie poprzecinanym niebieskimi kałużami stoi bosa kobieta w długiej, ceglastoczerwonej sukni. Jej oczy przesłania jasnoszara opaska, a ramiona i tułów są luźno owinięte szerokimi szarymi pasami tkaniny – stopy pozostają jednak całkowicie wolne. Za jej plecami i po bokach w ziemię wbito osiem pionowych mieczy tworzących półotwarty płot (pięć po jej lewej stronie, dwa tuż za prawym bokiem i jeden na pierwszym planie po lewej), przy czym droga na wprost jest zupełnie pusta. Nad płaskim, szarawym niebem po prawej stronie na wysokiej skale majaczy daleki szary zamek z czerwonymi dachami.',
      elements: [
        {
          name: 'Kobieta z opaską i luźnymi więzami',
          category: 'Postacie i gesty',
          meaning:
            'Uosabia poczucie bezsilności i zniechęcenia, choć luźne paski oraz nieskrępowane stopy zdradzają, że wystarczy zdecydowany ruch, aby się oswobodzić.',
        },
        {
          name: 'Osiem mieczy tworzących otwartą palisadę',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Osiem ograniczających przekonań i scenariuszy katastrofy tworzy iluzję klatki – miecze nie otaczają jej jednak z przodu.',
        },
        {
          name: 'Czerwona, pognieciona suknia',
          category: 'Kolory i światło',
          meaning:
            'Barwa stłumionej pasji, woli życia i emocjonalnej żywotności – energia kobiety wciąż płonie, lecz została uwięziona w szarych pasach strachu.',
        },
        {
          name: 'Podmokły grunt i niebieskie kałuże',
          category: 'Przyroda i zwierzęta',
          meaning:
            'Rozmiękła ziemia oddaje grzęźnięcie w zamartwianiu się, niepewność i lęk przed pobrudzeniem lub poślizgnięciem przy pierwszym kroku.',
        },
        {
          name: 'Odległy zamek na skale',
          category: 'Tło i architektura',
          meaning:
            'Bezpieczne schronienie, wolność lub dawny autorytet znajdują się w zasięgu marszu – wystarczy odzyskać wzrok i ruszyć przed siebie.',
        },
        {
          name: 'Bladoszare, płaskie niebo',
          category: 'Kolory i światło',
          meaning:
            'Monotonna, pozbawiona słońca barwa odzwierciedla przygnębienie i tunelowe widzenie, w którym wszystko wydaje się szare i beznadziejne.',
        },
      ],
      colorPaletteMeaning:
        'Chłodne szarości więzów, nieba i zamku zamykają sylwetkę w ponurym bezruchu, podczas gdy ceglasta czerwień sukni krzyczy o ukrytej witalności czekającej na wyzwolenie. Błękitne kałuże u stóp przypominają, że to właśnie emocje, z którymi boimy się zmierzyć, czynią grunt tak śliskim.',
    },
    generalMeaning: {
      upright: {
        summary:
          'Ósemka Mieczy przedstawia stan głębokiego poczucia uwięzienia, bezradności i mentalnego paraliżu. Czujesz się osaczony przez okoliczności, oczekiwania rodziny lub własne błędy tak mocno, że wydaje ci się, iż każdy ruch sprowadzi katastrofę. Tymczasem symbolika RWS mówi jasno: pętla jest luźniejsza, niż sądzisz, i nawet mały krok naprzód burzy iluzję braku wyjścia.',
        lifeSituation:
          'Karta pojawia się w sytuacjach nadmiernej zależności finansowej lub emocjonalnej, w toksycznej pracy, w poczuciu winy czy po serii drobnych porażek, które odebrały wiarę w sprawczość. Czasami opisuje faktyczne ograniczenia formalne (np. chorobę, opiekę nad bliskim, umowę), lecz podkreśla, że największą klatką pozostaje narracja „nie mogę nic zrobić”.',
        attitudesAndEnergy:
          'Dominuje samokrytyka, katastrofizowanie, tunelowe widzenie oraz oczekiwanie na zewnętrznego wybawcę, który zdejmie opaskę i rozetnie sznury.',
        shadowOrWarning:
          'Najgroźniejszą pułapką jest nieświadome przywiązanie do roli ofiary – bycie „bezradnym” zwalnia bowiem z ryzyka zmiany i odpowiedzialności za potencjalną porażkę. Wolność wymaga akceptacji, że wyjście może być niewygodne.',
      },
      reversed: {
        summary:
          'Odwrócona Ósemka Mieczy niesie potężną ulgę i powrót sprawczości. Opaska opada, zaczynasz dostrzegać luki między mieczami i rozumiesz, że nikt nie może cię więzić bez twojej zgody. W rzadszym, trudniejszym znaczeniu karta wskazuje na jeszcze głębszy strach przed wolnością – moment, gdy lęk przed odpowiedzialnością nakazuje cofnąć się z powrotem do klatki.',
        blockagesAndDelays:
          'Wyjście hamują dawne nawyki myślowe, wstyd przed oceną otoczenia oraz złudna potrzeba posiadania stuprocentowej gwarancji sukcesu przed wykonaniem pierwszego kroku.',
        internalVsExternal:
          'Na zewnątrz ograniczenia słabną lub pojawia się realna szansa pomocy; wewnątrz budzi się gniew, który – mądrze ukierunkowany – daje paliwo do przerwania bierności.',
        pathToBalance:
          'Sprawdź każdy argument z cyklu „nie mogę” jak bezwzględny sędzia: czy to prawo fizyki, czy lęk przed dyskomfortem? Zrób jedno drobne, odważne działanie jeszcze dziś, aby udowodnić układowi nerwowemu, że nogi masz wolne.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Przestań czekać na idealny ratunek – sprawdź, czy więzy są naprawdę ciasne, i wykonaj jeden mały krok po niepewnym gruncie.',
        reversedAdvice:
          'Przyjmij odzyskaną wolność bez poczucia winy i nie cofaj się w stare schematy tylko dlatego, że dobrze je znasz.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'Poczucie duszenia się w związku, chodzenia na palcach lub utknięcia w relacji z lęku przed samotnością, oceną rodziny czy finansami. Karta zachęca do przyjrzenia się, czy naprawdę nie ma wyboru, czy tylko zmiana wydaje się przerażająca.',
        single:
          'Głęboko zakorzenione przekonania („nikt mnie nie pokocha”, „zawsze źle trafiam”) działają jak samospełniająca się przepowiednia i zamykają cię na ludzi.',
        feelingsAndIntentions:
          'Bezsilność, lęk przed odrzuceniem, nieśmiałość i poczucie skrępowania. Druga osoba może chcieć kontaktu, lecz czuje się zablokowana okolicznościami lub własnymi obawami.',
        reversed:
          'Odwaga do szczerego postawienia granic, uwolnienia się z toksycznej zależności albo odrzucenia samokrytycznych przekonań blokujących bliskość.',
      },
      workAndCareer: {
        currentPath:
          'Praca przypominająca klatkę: brak rozwoju, nadmierna kontrola, sztywne procedury lub przekonanie, że nie znajdziesz niczego innego. Często to efekt wyuczonej bezradności – na rynku istnieje więcej wyjść, niż widzisz z wnętrza stresu.',
        professionsAndRoles:
          'Praca w sztywnym korporacyjnym reżimie, kontrola jakości, archiwistyka ograniczona przepisami; w pozytywnym wyjściu – terapeuta uwalniający od blokad, coach kariery.',
        reversed:
          'Rezygnacja z wypalającej posady, wyjście z mikrozarządzania, znalezienie nowej drogi zawodowej lub odzyskanie pewności swoich kompetencji.',
      },
      finances: {
        upright:
          'Poczucie finansowej pułapki, zadłużenia lub paraliżującego strachu przed utratą pieniędzy. Ograniczenie wynika często z braku planu i unikania spojrzenia na liczby.',
        reversed:
          'Stopniowe wychodzenie z długów, znalezienie dodatkowego źródła dochodu lub odwaga do sięgnięcia po profesjonalne doradztwo finansowe.',
      },
      spiritualDevelopment: {
        upright:
          'Duchowe uśpienie spowodowane nadmierną wiarą w dogmaty, poczucie winy albo opinię autorytetów. Karta przypomina, że prawda ma wyzwalać, a nie pętać.',
        reversed:
          'Przebudzenie osobistej suwerenności i porzucenie fałszywych ograniczeń na rzecz autentycznej wolności ducha.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'Silny ładunek psychosomatyczny: ataki paniki, agorafobia, sztywność karku i stawów, spłycony oddech, zablokowana energia nóg i poczucie ciężaru w całym ciele. Ruch fizyczny, praca z ciałem i terapia lęku przynoszą tu wymierną ulgę.',
      },
      personAndPlaces: {
        personProfile:
          'Ktoś przytłoczony lękiem, niezdecydowany, łatwo ulegający presji innych i powtarzający „nie dam rady”; jednocześnie obdarzony dużym, lecz zablokowanym potencjałem.',
        placesAndSituations:
          'Sztywne instytucje, ciasne pokoje, mgliste mokradła, sytuacje zależności formalnej i impasy wynikające z niedostrzegania alternatyw.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Powietrze',
      elementDetail: {
        name: 'Osaczone, zapętlone Powietrze',
        quality: 'Uwięzienie w nadmiarze analiz i lękowych scenariuszy',
        explanation:
          'Umysł tworzy tak gęstą sieć obaw i zastrzeżeń, że sam sobie odcina dostęp do świeżego powiewu działania.',
      },
      astrology: {
        correspondence: 'Jowisz w Bliźniętach (I dekada, 0°–10°)',
        modalityOrSeason: 'Znak zmienny powietrza – rozkwit późnej wiosny',
        explanation:
          'Jowisz (ekspansja, wielość opcji) w Bliźniętach (dziesiątki scenariuszy) paradoksalnie wywołuje nadmiar możliwości i rozproszenie: umysł mnoży warianty zagrożeń tak długo, aż całkowicie się paraliżuje.',
      },
      numerology: {
        numberLabel: '8 – Siła, karma, konstrukcja powtarzalnych wzorców',
        explanation:
          'Ósemka w Mieczach pokazuje potęgę nawyków myślowych – ta sama nieskończona pętla, która potrafi budować mistrzostwo, tutaj krąży w kółko jako autosabotaż.',
      },
      kabbalah: {
        pathOrSephira: '8. Sefira Hod (Chwała, Intelekt)',
        hebrewLetterOrWorld: 'Świat Jecirah (Formowania)',
        explanation:
          'Hod rządzi logiką, językiem i racjonalnym porządkiem. Przeciążona i pozbawiona równowagi uczuć zamienia się w biurokrację własnej psychiki, tłumiącą żywy impuls działania.',
      },
      polarityAndTiming: {
        polarity: 'Yin (receptywna)',
        divinatoryTiming:
          'Przedłużający się zastój do chwili przełamania – często osiem dni, tygodni lub miesięcy, aż opadnie mentalna mgła.',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Więzień (Ofiara Umysłu)',
          description:
            'Część osobowości oddająca własną moc w ręce lęku i zewnętrznych okoliczności, przekonana o braku jakiegokolwiek wpływu.',
        },
        {
          name: 'Uśpiona Heroina / Wyzwoliciel',
          description:
            'Ukryty potencjał buntu i odwagi, który budzi się w momencie zrozumienia, że klucz od klatki spoczywa we własnej kieszeni.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Andromeda przykuta do skały',
          tradition: 'Mitologia grecka',
          connection:
            'Uwięziona w oczekiwaniu na potwora i wybawcę – w przeciwieństwie do mitu, Ósemka Mieczy podpowiada, że możesz zostać własnym Perseuszem.',
        },
        {
          figureOrMyth: 'Jaskinia Platona',
          tradition: 'Filozofia starożytnej Grecji',
          connection:
            'Więźniowie biorą cienie rzucane na ścianę za jedyną rzeczywistość, boją się odwrócić głowę i oślepnąć od prawdziwego światła na zewnątrz.',
        },
      ],
      culturalAndPsychologicalContext:
        'Psycholog Martin Seligman nazwał ten mechanizm „wyuczoną bezradnością”: po kilku doświadczeniach braku wpływu człowiek przestaje szukać wyjścia nawet wtedy, gdy drzwi zostają otwarte. Ósemka Mieczy jest wizualną definicją tego odkrycia – i zaproszeniem do odzyskania osobistej wolności.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'Zapisz zdanie zaczynające się od „Nie mogę…”, a następnie przepisz je w formie „Nie chcę ryzykować, że…” – zobaczysz rzeczywisty wybór.',
        'Wykonaj krótki, energiczny spacer lub ćwiczenia rozciągające nogi i barki, by wysłać ciału sygnał wolnego ruchu.',
        'Zapytaj zaufanego przyjaciela: „Gdybyś był mną i nie bał się opinii innych, jakie trzy wyjścia byś tu zobaczył?”.',
        'Zrób dziś jedną rzecz nieco inaczej niż zwykle (np. zmień porządek poranka), by rozbić automatyzm umysłu.',
      ],
      readingInSpreadTip:
        'W sąsiedztwie Siły, Głupca lub Maga karta zwiastuje szybkie i brawurowe uwolnienie. Przy Dziewiątce Mieczy potęguje spiralę lęków i bezsenności, a przy Diable ujawnia konkretne uzależnienie lub toksyczną zależność wymagającą pomocy z zewnątrz.',
      reflectionQuestions: [
        'Które z moich obecnych ograniczeń są twardym faktem, a które istnieją wyłącznie w mojej wyobraźni?',
        'Co takiego wydarzyłoby się naprawdę, gdybym dziś zdjął opaskę i zrobił jeden krok naprzód?',
        'Czyje dawne słowa lub krytyczne opinie wciąż wiążą mi ręce?',
        'Jaką wygodę lub pozorną ochronę daje mi trwanie w poczuciu bezradności?',
        'Jaki najmniejszy możliwy krok mogę wykonać dziś, nie potrzebując niczyjej zgody?',
      ],
      affirmation:
        'Zdejmuję opaskę strachu i widzę wyjście; mam moc, by uwolnić się od ograniczających myśli i iść własną drogą.',
    },
  },

  {
    id: 'swords-09',
    deckOrder: 58,
    slug: 'dziewiatka-mieczy',
    name: 'Dziewiątka Mieczy',
    englishName: 'Nine of Swords',
    alternateNames: [
      '9 Mieczy',
      'Dziewiątka Szpad',
      'Władca Rozpaczy i Okrucieństwa',
    ],
    searchAliases: [
      'koszmary',
      'bezsenność',
      'lęk',
      'niepokój',
      'zamartwianie się',
      '9 pik',
      'wyrzuty sumienia',
      'czarne myśli',
      'stres nocny',
    ],
    arcana: 'minor',
    suit: 'swords',
    suitLabel: 'Dwór Mieczy',
    cardGroup: 'pip',
    number: 9,
    numerologyBase: 9,
    romanNumeral: 'IX',
    image: '/cards/swords-09.jpg',
    motto:
      'O trzeciej nad ranem umysł wyostrza najgorsze lęki w dziewięć czarnych ostrzy, ale żaden z tych mieczy jeszcze cię nie dotknął.',
    keywords: {
      upright: [
        'lęk i zamartwianie się',
        'bezsenność',
        'koszmary',
        'wyrzuty sumienia',
        'rozpacz mentalna',
        'czarnowidztwo',
        'wyczerpanie nerwowe',
      ],
      reversed: [
        'wyjście z ciemności',
        'nadzieja',
        'ulga',
        'wewnętrzne udręczenie',
        'przebaczenie sobie',
        'prośba o pomoc',
        'koniec koszmaru',
      ],
      coreEssence:
        'Dziewiątka Mieczy to karta udręki rozgrywającej się niemal w całości w nocy i w głowie – ukazuje cierpienie lęku, poczucia winy i katastroficznych wyobrażeń, które rosną w ciemności ponad realny rozmiar.',
    },
    visualSymbolism: {
      sceneOverview:
        'Na tle absolutnie czarnego, bezgwiezdnego mroku nocy na łóżku w białej koszuli nocnej siedzi gwałtownie przebudzona postać, ukrywając twarz w dłoniach w geście rozpaczy i płaczu. Za jej plecami leży żółta poduszka, a tuż nad nią w idealnie równym pionowym szeregu wisi poziomo dziewięć stalowych mieczy skierowanych rękojeściami w lewo i ostrzami w prawo – żaden z nich nie dotyka ciała. Nogi postaci przykrywa barwna kołdra w niebiesko-żółtą szachownicę ozdobiona czerwono-pomarańczowymi różami i kropkowanymi symbolami znaków zodiaku. Na bocznej drewnianej płycie ramy łóżka wyrzeźbiono płaskorzeźbę przedstawiającą scenę walki i pokonania jednej postaci przez drugą.',
      elements: [
        {
          name: 'Postać siedząca z twarzą w dłoniach',
          category: 'Postacie i gesty',
          meaning:
            'Uosabia nocną bezsilność, wstyd, rozpacz i przytłoczenie myślami, których nie sposób wyłączyć w ciemności sypialni.',
        },
        {
          name: 'Dziewięć poziomych mieczy nad łóżkiem',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Ciężar dręczących wyobrażeń zawieszonych w powietrzu – żaden miecz nie rani fizycznie, ponieważ prawdziwym wrogiem jest lęk przed tym, co może się zdarzyć.',
        },
        {
          name: 'Kołdra w szachownicę z różami i znakami zodiaku',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Jedyny barwny element sceny: róże symbolizują miłość, współczucie i cykliczną odnowę, a znaki zodiaku przypominają o kosmicznym porządku i przemijaniu każdej nocy.',
        },
        {
          name: 'Płaskorzeźba walki na ramie łóżka',
          category: 'Tło i architektura',
          meaning:
            'Scena przemocy lub pojedynku wyrzeźbiona u podstawy łoża zdradza dawne traumy, poczucie winy albo konflikt z przeszłości nawiedzający sny.',
        },
        {
          name: 'Smolista czerń tła',
          category: 'Kolory i światło',
          meaning:
            'Noc pozbawiona okien i gwiazd obrazuje lęk przed nieznanym, osamotnienie oraz depresyjne zawężenie perspektywy.',
        },
        {
          name: 'Biała koszula i żółta poduszka',
          category: 'Kolory i światło',
          meaning:
            'Niewinna biel i ciepły akcent poduszki wskazują na wrażliwość i bezbronność psychiki – i przypominają, że światło rozumu wciąż istnieje pod powierzchnią koszmaru.',
        },
      ],
      colorPaletteMeaning:
        'Przytłaczająca, niemal aksamitna czerń dominuje nad całą górną częścią karty, kontrastując z zimną stalą dziewięciu mieczy i bezbronną bielą koszuli. Dopiero u dołu, w żółto-błękitno-czerwonym wzorze kołdry, kryje się żywa energia porządku, piękna i opieki, która czeka, aż opadną dłonie z twarzy.',
    },
    generalMeaning: {
      upright: {
        summary:
          'Dziewiątka Mieczy nazywana jest kartą „nocnych demonów” lub koszmaru o trzeciej nad ranem. Wskazuje na ogromny ciężar lęku, zamartwiania się, bezsenności, wyrzutów sumienia i czarnych myśli, które zniekształcają rzeczywistość. Choć sytuacja wyjściowa może być trudna, karta wyraźnie oddziela realne zagrożenie od męczącego terroru wyobraźni – większość katastrof, przed którymi płaczesz, nigdy się nie wydarzy.',
        lifeSituation:
          'W codzienności pojawia się w okresie przewlekłego stresu, lęku o bliskich, zdrowia lub finanse, po bolesnym błędzie czy traumie albo podczas kryzysu nerwowego wymagającego profesjonalnego wsparcia. Może oznaczać też nocne rozmowy z samym sobą, bezradny żal i paraliżujące poczucie winy.',
        attitudesAndEnergy:
          'Umysł pracuje jak uszkodzony reflektor powiększający najdrobniejszy błąd do rozmiarów końca świata. Towarzyszy temu wstyd, który każe cierpieć w samotności i ukrywać prawdę przed bliskimi.',
        shadowOrWarning:
          'Nie zostawaj sam w ciemnym pokoju własnych myśli. Milczenie i izolacja karmią miecze – to, co powiedziane na głos w świetle dnia i podzielone z drugą osobą, niemal natychmiast traci połowę swojej grozy.',
      },
      reversed: {
        summary:
          'Odwrócona Dziewiątka Mieczy najczęściej zwiastuje przełamanie ciemności: lęk opada, wraca spokojniejszy sen, pojawia się odwaga, by poprosić o pomoc, i ulga płynąca z wyjścia z pętli czarnowidztwa. W bardziej napiętym ujęciu ostrzega przed wstydem i skrywaniem wewnętrznej paniki tak głęboko, że nie dopuszcza się nikogo do prawdy o swoim stanie.',
        blockagesAndDelays:
          'Zdrowienie blokuje surowy sędzia wewnętrzny odmawiający przebaczenia, lęk przed okazaniem słabości lub fizyczne wyczerpanie wynikające z długiego niedosypiania.',
        internalVsExternal:
          'Zewnętrznie sytuacja zaczyna się poprawiać albo okazuje się mniej groźna, niż rysowały to sny; wewnętrznie nadal mogą trwać echa wstydu i przyzwyczajenie do ciągłej czujności.',
        pathToBalance:
          'Zapal światło – dosłownie i symbolicznie. Porozmawiaj z terapeutą, lekarzem lub zaufanym przyjacielem, ureguluj rytm snu i przenieś zmartwienia z głowy na papier, oddzielając fakty od hipotez.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Nie podejmuj żadnych życiowych wniosków po zmroku – pamiętaj, że lęk kłamie, i jeszcze dziś podziel się ciężarem z kimś życzliwym.',
        reversedAdvice:
          'Wyjdź z cienia wstydu i przyjmij pomoc, która już stoi blisko ciebie; każda noc kończy się świtem.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'Głęboki niepokój o przyszłość związku, bolesne niedomówienia, zazdrość, obawa przed porzuceniem lub ciche cierpienie po zdradzie. Czasem jedna osoba leży obok drugiej i czuje się zupełnie samotna ze swoim bólem.',
        single:
          'Paraliżujący lęk przed kolejnym rozczarowaniem, obwinianie siebie za rozpad poprzednich relacji lub uporczywe wspomnienia, które nie pozwalają spokojnie zasnąć i otworzyć się na miłość.',
        feelingsAndIntentions:
          'Udręka, poczucie winy, strach przed stratą i nadmierna samokrytyka; ktoś może nie mieć odwagi odezwać się ze wstydu lub lęku przed odrzuceniem.',
        reversed:
          'Szczera rozmowa przerywająca nocne domysły, ulga po wyjaśnieniu nieporozumień, przebaczenie dawnych błędów i stopniowe odzyskiwanie poczucia bezpieczeństwa.',
      },
      workAndCareer: {
        currentPath:
          'Przytłaczający stres zawodowy, lęk przed zwolnieniem, porażką lub oceną szefa, który zabiera sen i niszczy radość życia. Może to być również sygnał wypalenia albo konsekwencji błędu, które urosły w głowie ponad miarę.',
        professionsAndRoles:
          'Praca pod skrajną presją czasu, dyżury nocne, interwencja kryzysowa, psychiatria i psychoterapia zaburzeń lękowych, kontrola bezpieczeństwa.',
        reversed:
          'Odzyskanie równowagi po ciężkim projekcie, rozwiązanie stresującego kryzysu, zmiana pracy niszczącej nerwy lub przyznanie się do pomyłki i naprawienie jej bez katastrofy.',
      },
      finances: {
        upright:
          'Nocny lęk przed długami, brakiem pieniędzy i przyszłością materialną. Warto przekuć panikę w konkretny arkusz liczb – rzeczywistość bywa zwykle bardziej naprawialna niż strach przed nią.',
        reversed:
          'Uspokojenie sytuacji, znalezienie planu spłaty lub pomocy, dzięki której ciężar zmartwień zaczyna realnie maleć.',
      },
      spiritualDevelopment: {
        upright:
          'Duchowe zmaganie z poczuciem winy i lękiem egzystencjalnym. Karta przypomina, że modlitwa lub medytacja nie mają dziś polegać na perfekcji, lecz na zaufaniu i proszeniu o pocieszenie.',
        reversed:
          'Rozproszenie mroku przez akt samowspółczucia, przebaczenie sobie oraz otwarcie na światło łaski i opieki.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'Klasyczna karta bezsenności, koszmarów, stanów lękowych, depresji, migren oraz somatycznych skutków przewlekłego kortyzolu (kołatanie serca, napięcie szczęk i brzucha). Jeśli ten stan trwa dłużej, karta zdecydowanie wspiera sięgnięcie po pomoc lekarza lub psychoterapeuty.',
      },
      personAndPlaces: {
        personProfile:
          'Osoba skrajnie przejęta, wrażliwa i przeciążona nerwowo, nieustannie analizująca najgorsze scenariusze oraz biorąca na siebie winę za cały świat.',
        placesAndSituations:
          'Ciemne sypialnie nad ranem, dyżury nocne, poczekalnie przed trudnymi wiadomościami, momenty silnego wstydu, żałoby i bezsenności.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Powietrze',
      elementDetail: {
        name: 'Przegrzane, rozgorączkowane Powietrze',
        quality: 'Gorączka wyobraźni bez ugruntowania w materii',
        explanation:
          'Kiedy umysł kręci się w ciemności bez bodźców z zewnątrz, sama myśl zaczyna palić się jak płomień i zadawać rany niemal tak realne jak fizyczny cios.',
      },
      astrology: {
        correspondence: 'Mars w Bliźniętach (II dekada, 10°–20°)',
        modalityOrSeason: 'Znak zmienny powietrza – szczyt późnej wiosny',
        explanation:
          'Ognisty, agresywny Mars w ruchliwych Bliźniętach tworzy burzę słów i wyobrażeń skierowaną do wewnątrz: umysł staje się polem nieustannego ostrzału i nerwowego napięcia.',
      },
      numerology: {
        numberLabel: '9 – Kulminacja cyklu, samotne przejście przez próbę',
        explanation:
          'Dziewiątka doprowadza napięcie całego koloru do granicy wytrzymałości – po tej nocy może nastąpić już tylko finał i świt Dziesiątki Mieczy.',
      },
      kabbalah: {
        pathOrSephira: '9. Sefira Jesod (Fundament, Podświadomość)',
        hebrewLetterOrWorld: 'Świat Jecirah (Formowania)',
        explanation:
          'Jesod jest zwierciadłem snów, lęków i podświadomych obrazów. W surowym żywiole Mieczy odbija ono nieprzepracowane traumy jako nocne koszmary, domagające się światła świadomości.',
      },
      polarityAndTiming: {
        polarity: 'Yin (receptywna)',
        divinatoryTiming:
          'Pora nocna, kulminacja stresu trwająca około dziewięciu dni lub tygodni przed przełomem ku uldze.',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Cień Winy i Katastrofy',
          description:
            'Wewnętrzny głos prześladowcy karzący człowieka za dawne błędy i kreujący wizje kary surowszej niż jakakolwiek rzeczywistość.',
        },
        {
          name: 'Dziecko w Ciemności',
          description:
            'Bezbronna, przerażona część psychiki wołająca o obecność, ukojenie i zapewnienie, że potwory pod łóżkiem nie są prawdziwe.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Erynie (Furie) ścigające Orestesa',
          tradition: 'Mitologia grecka',
          connection:
            'Boginie wyrzutów sumienia odbierają sen i spokój, dopóki winy nie rozstrzygnie światło dnia i sprawiedliwy sąd Ateny.',
        },
        {
          figureOrMyth: 'Ciemna noc duszy',
          tradition: 'Mistyka św. Jana od Krzyża',
          connection:
            'Bolesna faza duchowej pustki i lęku, po której znikają fałszywe podpory ego i rodzi się autentyczne zaufanie do świtu.',
        },
      ],
      culturalAndPsychologicalContext:
        'Badania nad snem i lękiem wyjaśniają zjawisko tzw. nocnego wyolbrzymienia: między godziną 2:00 a 4:00 spada aktywność kory przedczołowej odpowiedzialnej za logiczną korektę obaw, a ciało migdałowate reaguje ze zdwojoną siłą. Dziewiątka Mieczy od stuleci trafnie ostrzega: nigdy nie wierz własnym ocenom o trzeciej nad ranem.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'Trzymaj przy łóżku notatnik: gdy obudzisz się w nocy, zapisz lękową myśl jednym zdaniem i odłóż analizę na godzinę 10:00 rano.',
        'Uziem ciało metodą 5–4–3–2–1 (pięć rzeczy widzianych, cztery dotknięte, trzy słyszane…), aby przerwać pętlę wyobraźni.',
        'Ogranicz wieczorne wiadomości i intensywne rozmowy; zamiast tego wprowadź stały, kojący rytuał przed snem.',
        'Jeśli niepokojące myśli wracają od tygodni, umów rozmowę z zaufanym przyjacielem, terapeutą lub lekarzem – nie dźwigaj tego samotnie.',
      ],
      readingInSpreadTip:
        'Dziewiątka Mieczy mówi o cierpieniu psychicznym bardziej niż o faktycznej katastrofie – sprawdź karty obok, aby odróżnić lęk od rzeczywistości. Z Gwiazdą lub Słońcem szybko zapowiada ulgę i rozwiązanie problemu; obok Ósemki lub Dziesiątki Mieczy wskazuje na skrajne przeciążenie wymagające pilnego wsparcia.',
      reflectionQuestions: [
        'Jaką najgorszą myślą katuję się nocą i ile z tego opiera się na sprawdzonych faktach?',
        'Czego sam sobie nie potrafię jeszcze wybaczyć?',
        'Komu mógłbym jeszcze dziś powiedzieć wprost: „jest mi naprawdę ciężko i potrzebuję porozmawiać”?',
        'Czy poduszka i różana kołdra nie przypominają mi o czymś dobrym, co nadal jest blisko mnie?',
        'Jak wyglądałby mój dzień, gdybym pozwolił sobie odłożyć jedną niepotrzebną obawę?',
      ],
      affirmation:
        'Jestem bezpieczny tu i teraz; oddzielam spokojnie fakty od lęku i pozwalam mojej głowie odpocząć aż do jasnego świtu.',
    },
  },

  {
    id: 'swords-10',
    deckOrder: 59,
    slug: 'dziesiatka-mieczy',
    name: 'Dziesiątka Mieczy',
    englishName: 'Ten of Swords',
    alternateNames: [
      '10 Mieczy',
      'Dziesiątka Szpad',
      'Władca Ruiny',
    ],
    searchAliases: [
      'koniec cyklu',
      'dno',
      'zdrada ostateczna',
      'upadek',
      'świt po nocy',
      '10 pik',
      'zakończenie',
      'wyczerpanie',
      'nowy początek',
    ],
    arcana: 'minor',
    suit: 'swords',
    suitLabel: 'Dwór Mieczy',
    cardGroup: 'pip',
    number: 10,
    numerologyBase: 1,
    romanNumeral: 'X',
    image: '/cards/swords-10.jpg',
    motto:
      'Kiedy dotykasz samego dna i dziesiąte ostrze zamyka dawną historię, na horyzoncie pod czarną chmurą nieuchronnie zaczyna jaśnieć świt.',
    keywords: {
      upright: [
        'ostateczne zakończenie',
        'bolesny finał',
        'osiągnięcie dna',
        'zdrada',
        'wyczerpanie',
        'zamknięcie rozdziału',
        'nadchodzący świt',
      ],
      reversed: [
        'odrodzenie',
        'powrót do życia',
        'przetrwanie kryzysu',
        'opór przed końcem',
        'najgorsze minęło',
        'odbudowa',
        'nieuchronna lekcja',
      ],
      coreEssence:
        'Dziesiątka Mieczy to brutalnie szczery koniec pewnej epoki, iluzji lub bólu: sytuacja osiąga absolutny punkt zwrotny, z którego nie można już spaść niżej – można się już tylko podnieść.',
    },
    visualSymbolism: {
      sceneOverview:
        'Na płaskiej, szarobeżowej ziemi nad spokojnym niebieskoszarym morzem leży twarzą w dół mężczyzna okryty od pasa w dół ceglastoczerwoną peleryną, z białym rękawem na ramieniu. W jego plecy, kark i nogi wbito pionowo aż dziesięć stalowych mieczy. Mimo dramatycznej sceny i drobnych śladów krwi przy twarzy prawa dłoń leżącego układa się w klasyczny znak błogosławieństwa z dwoma wyprostowanymi palcami. Całe górne niebo jest smoliście czarne, lecz tuż nad pasmem odległych wzgórz na horyzoncie rozlewa się wyraźny, świetlisty pas złotego świtu.',
      elements: [
        {
          name: 'Ciało przebite dziesięcioma mieczami',
          category: 'Postacie i gesty',
          meaning:
            'Uosabia całkowitą kapitulację, bolesne zakończenie, poczucie zdrady lub „ciosu w plecy” oraz wyczerpanie wszelkiej dawnej energii.',
        },
        {
          name: 'Dłoń ułożona w gest błogosławieństwa',
          category: 'Postacie i gesty',
          meaning:
            'Subtelny gest (benedictio) przypomina o duchowym przyjęciu nieuniknionego końca i ukrytym błogosławieństwie zawartym w uwolnieniu od starego bólu.',
        },
        {
          name: 'Złoty świt nad horyzontem',
          category: 'Kolory i światło',
          meaning:
            'Najważniejszy promień nadziei na karcie: noc właśnie ustępuje, dowodząc, że po osiągnięciu dna rozpoczyna się nieuchronne odrodzenie.',
        },
        {
          name: 'Czarne niebo i cicha, gładka woda',
          category: 'Tło i architektura',
          meaning:
            'Kontrast między smolistym mrokiem a spokojnym morzem podkreśla, że burza już przestała szaleć – pozostała cisza po ostatecznym rozstrzygnięciu.',
        },
        {
          name: 'Czerwona peleryna na biodrach',
          category: 'Kolory i światło',
          meaning:
            'Barwa poświęcenia, cierpienia i dawnej dumy spoczywa wraz z ciałem, uwalniając miejsce na czystą świadomość i nowy strój ducha.',
        },
        {
          name: 'Odległe błękitne góry',
          category: 'Przyroda i zwierzęta',
          meaning:
            'Niewzruszony horyzont symbolizuje wieczność i przyszły świat czekający po drugiej stronie tego kryzysu.',
        },
      ],
      colorPaletteMeaning:
        'Ciężka, bezgwiezdna czerń i czerwień płaszcza początkowo przytłaczają dramatyzmem, lecz natychmiast równoważy je pas czystego, promiennego żółtego światła i chłodny spokój błękitnej wody. To plastyczna obietnica przejścia z całkowitej ciemności w pierwsze sekundy poranka.',
    },
    generalMeaning: {
      upright: {
        summary:
          'Dziesiątka Mieczy budzi lęk swoim dramatycznym wyglądem, ale w praktyce niesie niezwykłą ulgę: to kropka na końcu zdania, po której nic gorszego w tej sprawie nie może już nastąpić. Symbolizuje definitywny upadek dawnego układu, bolesną zdradę, skrajne wypalenie albo bolesną prawdę, której dłużej nie można reanimować. Kiedy puszczasz to, co martwe, otwierasz przestrzeń pod nowy wschód słońca.',
        lifeSituation:
          'Karta oznacza bezpowrotne zakończenie związku, zwolnienie lub zamknięcie firmy, bolesną porażkę projektu, dotkliwą niewdzięczność albo moment całkowitego poddania się po latach walki o coś skazanego na rozpad. Czasami – zgodnie z nutą czarnego humoru tarota – wskazuje na przesadny dramatyzm, gdy ktoś ogłasza „totalną katastrofę” przy mniejszym potknięciu.',
        attitudesAndEnergy:
          'Dominuje wyczerpanie, rezygnacja i koniec złudzeń, lecz w głębi czai się czysta jasność: wreszcie nie musisz udawać, podtrzymywać i walczyć o trupa dawnych planów.',
        shadowOrWarning:
          'Nie próbuj wstawać z powrotem w tę samą historię ani nie zakochuj się w męczeństwie („zobaczcie, jak cierpię”). Dziesiąty miecz służy temu, by przyjąć koniec i ruszyć dalej.',
      },
      reversed: {
        summary:
          'Odwrócona Dziesiątka Mieczy ma wyraźny wydźwięk ocalenia i regeneracji: przetrwałeś najgorszy cios, zaczynasz podnosić głowę i wyciągać wnioski z klęski. W trudniejszym wariancie wskazuje jednak na kurczowe odwlekanie nieuchronnego końca – próby reanimacji relacji lub pomysłu, który dawno stracił życie, co tylko przedłuża ból.',
        blockagesAndDelays:
          'Odbudowę hamuje strach przed pustką po rozstaniu, pragnienie zemsty albo niedowierzanie, że to naprawdę koniec.',
        internalVsExternal:
          'Na zewnątrz najgorsza burza jest już historią; wewnątrz ciało i pamięć potrzebują jeszcze chwili, by uwierzyć, że nikt już nie wbija kolejnych ostrzy.',
        pathToBalance:
          'Uznaj nieodwracalność zmiany, pochowaj dawne oczekiwania z godnością i zacznij dzień od jednego prostego kroku odbudowy – ciało samo zna drogę do życia.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Przestań reanimować to, co ostatecznie się skończyło – zaakceptuj punkt zerowy, odpocznij i poczekaj spokojnie na pierwszy promień świtu.',
        reversedAdvice:
          'Doceń fakt, że przetrwałeś najgorsze, wyjmij ostatnie ostrze goryczy z pamięci i nie wracaj do tego, co cię zniszczyło.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'Ostateczne, nieodwracalne rozstanie, druzgocąca zdrada lub zamknięcie długiej epoki bólu w związku. Nie ma już czego ratować dawnymi metodami; jedyną drogą do spokoju jest uczciwe pożegnanie.',
        single:
          'Głębokie wyczerpanie po bolesnej historii, poczucie „nigdy więcej”, ale też czysta karta – kiedy dno zostaje osiągnięte, kolejna relacja może zacząć się na zupełnie nowym fundamencie.',
        feelingsAndIntentions:
          'Poczucie całkowitej porażki, odrzucenia, zranienia i braku energii do dalszych prób. Chęć ostatecznego ucięcia kontaktu lub głębokiej ciszy.',
        reversed:
          'Przetrwanie najcięższego kryzysu, powolne leczenie serca po rozstaniu albo bolesne przeciąganie nieuniknionego końca, bo brakuje odwagi na ostatnie słowo.',
      },
      workAndCareer: {
        currentPath:
          'Nagłe lub definitywne zakończenie pracy, bankructwo przedsięwzięcia, bolesna zdrada wspólnika albo ostateczne wypalenie, po którym nie ma już powrotu do starego etatu. Paradoksalnie właśnie to otwiera drogę do zupełnie innej kariery.',
        professionsAndRoles:
          'Specjalista od restrukturyzacji i upadłości, opiekun paliatywny, chirurg, mediator kończący spory, ktoś zamykający przestarzałe systemy.',
        reversed:
          'Odbicie się od dna po stracie pracy, zmiana branży przynosząca ulgę albo unikanie decyzji o odejściu z miejsca, które już dawno się skończyło.',
      },
      finances: {
        upright:
          'Poważna strata, zamknięcie nierentownego biznesu, ogłoszenie upadłości lub wyzerowanie starej strategii finansowej. To moment zatrzymania odpływu i rozpoczęcia od absolutnego zera.',
        reversed:
          'Ocalenie części majątku, wyjście z najgorszego kryzysu budżetowego i pierwszy ostrożny krok w stronę odbudowy płynności.',
      },
      spiritualDevelopment: {
        upright:
          'Śmierć starej tożsamości ego – bezwarunkowe poddanie woli życia. Kiedy upada ostatnia iluzja kontroli, rodzi się prawdziwa pokora i duchowa odporność.',
        reversed:
          'Zmartwychwstanie z popiołów, integracja najcięższego doświadczenia w mądrość i stopniowy powrót do zaufania.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'Skrajne wyczerpanie, wypalenie nerwowe, bóle pleców i karku, ciężki kryzys zdrowotny wymagający całkowitego zatrzymania i opieki. Jednocześnie zwiastuje punkt przesilenia, po którym – przy właściwym leczeniu i odpoczynku – organizm może zacząć wracać do równowagi.',
      },
      personAndPlaces: {
        personProfile:
          'Osoba skrajnie zmęczona, czująca się zdradzoną lub pozbawioną złudzeń, która doszła do granicy swojej wytrzymałości – lecz stoi tuż przed nowym początkiem.',
        placesAndSituations:
          'Ostatnie dni przed wielką zmianą, miejsca pożegnań, świt nad spokojnym morzem, sytuacje nieodwracalnego zamknięcia projektu lub epoki.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Powietrze',
      elementDetail: {
        name: 'Wyczerpane, zakończone Powietrze',
        quality: 'Ostatni oddech cyklu przechodzący w ciszę świtu',
        explanation:
          'Dziesiątka wyczerpuje cały potencjał żywiołu Powietrza – po wszystkich walkach, lękach i dylematach umysł milknie, gotowy na narodziny nowego Asa.',
      },
      astrology: {
        correspondence: 'Słońce w Bliźniętach (III dekada, 20°–30°)',
        modalityOrSeason: 'Znak zmienny powietrza – przełom wiosny i lata',
        explanation:
          'Chociaż połączenie Słońca z Bliźniętami brzmi jasno, pod koniec znaku rozprasza starą konstrukcję myślową i oświetla wszystko z bezlitosną przejrzystością – stąd złoty świt widoczny na horyzoncie pod czernią.',
      },
      numerology: {
        numberLabel: '10 – Pełnia cyklu, koniec i zarodek nowego początku (1 + 0 = 1)',
        explanation:
          'Dziesiątka domyka serię kart liczbowych i redukuje się do jedynki: każdy bolesny finał niesie w sobie ukryte nasienie kolejnego Asa i nowego cyklu świadomości.',
      },
      kabbalah: {
        pathOrSephira: '10. Sefira Malchut (Królestwo)',
        hebrewLetterOrWorld: 'Świat Jecirah (Formowania)',
        explanation:
          'W Malchut idee i konflikty Świata Formowania ostatecznie zstępują na twardą ziemię materii, osiągając swój nieodwracalny rezultat – a także punkt wyjścia dla nowej kreacji.',
      },
      polarityAndTiming: {
        polarity: 'Yin (receptywna)',
        divinatoryTiming:
          'Nagłe, ostateczne zamknięcie – punkt zwrotny po około dziesięciu dniach, tygodniach lub miesiącach, po którym następuje natychmiastowe przejście do nowego etapu.',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Umierające Ego / Punkt Zero',
          description:
            'Archetyp całkowitego upadku starej struktury osobowości, który umożliwia przebudzenie głębszej, bardziej autentycznej jaźni.',
        },
        {
          name: 'Feniks przed Wschodem',
          description:
            'Mroczna chwila w popiołach, zanim jeszcze pojawi się pierwsza iskra nowego lotu.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Śmierć Juliusza Cezara w senacie',
          tradition: 'Historia starożytnego Rzymu',
          connection:
            'Wielokrotne pchnięcia w plecy ze strony dawnych sprzymierzeńców stały się kulturowym symbolem ostatecznej zdrady i końca pewnej epoki.',
        },
        {
          figureOrMyth: 'Ozyrys rozczłonkowany i odrodzony',
          tradition: 'Mitologia egipska',
          connection:
            'Aby mogło nastąpić odrodzenie w wyższym porządku, stary kształt musi najpierw całkowicie upaść i zostać przyjęty z ciszą.',
        },
        {
          figureOrMyth: 'Inanna schodząca do podziemi',
          tradition: 'Mitologia sumeryjska',
          connection:
            'Bogini zostaje pozbawiona wszystkich szat i zawieszona martwa w ciemności, by po trzech dniach powrócić z nową mądrością.',
        },
      ],
      culturalAndPsychologicalContext:
        'W odróżnieniu od karty Śmierci (Wielkie Arkana), która niesie głęboką, organiczną transformację, Dziesiątka Mieczy mówi o konkretnym, bolesnym i nagłym zakończeniu sprawy w sferze myśli, słów i relacji. Psychologia nazywa ten moment „kapitulacją ego”: gdy przestajesz walczyć o iluzję, ból wciąż istnieje, lecz natychmiast znika wyczerpujący opór.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'Zrób prosty rytuał zamknięcia: napisz, co ostatecznie dobiegło końca, podziękuj za lekcję i bezpiecznie zniszcz kartkę.',
        'Wyjdź rano na kilka minut, by zobaczyć prawdziwe światło dnia i przypomnieć ciału, że noc się kończy.',
        'Nie podejmuj dziś zemsty ani prób ratowania czegoś siłą – odpocznij, napij się ciepłej wody i pozwól emocjom opaść.',
        'Zapisz jedno drobne marzenie lub cel, który chciałbyś zacząć budować, gdy już zbierzesz siły.',
      ],
      readingInSpreadTip:
        'To jedna z kart najbardziej zależnych od otoczenia: z Głupcem lub Asem (zwłaszcza As Buław czy Denarów) oznacza fenomenalny nowy start zaraz po zamknięciu starej sprawy. Z Trójką Kielichów lub Gwiazdą łagodzi cios i podkreśla szybkie odrodzenie.',
      reflectionQuestions: [
        'Co w moim życiu dawno już się skończyło, a ja wciąż z lęku udaję, że trwa?',
        'Czy potrafię przyjąć ten koniec bez szukania winnych i bez zatruwania siebie chęcią odwetu?',
        'Gdzie na moim własnym horyzoncie przebija się już pierwszy cienki pasek złotego świtu?',
        'Czego ta bolesna lekcja na zawsze mnie pozbawiła – i co dzięki temu mogę zostawić za sobą z ulgą?',
        'Jak wygląda mój pierwszy mały krok ku życiu po tej historii?',
      ],
      affirmation:
        'Z pokojem zamykam to, co dobiegło końca; jestem bezpieczny w chwili przejścia i otwieram się na nowy, jasny świt.',
    },
  },

  {
    id: 'swords-11',
    deckOrder: 60,
    slug: 'paz-mieczy',
    name: 'Paź Mieczy',
    englishName: 'Page of Swords',
    alternateNames: [
      'Giermek Mieczy',
      'Walet Mieczy',
      'Księżniczka Mieczy',
      'Paź Szpad',
      '11 Mieczy',
    ],
    searchAliases: [
      'ciekawość',
      'czujność',
      'wiadomość',
      'nowe pomysły',
      'szczerość',
      'walet pik',
      'plotki',
      'młody intelekt',
      'obserwacja',
    ],
    arcana: 'minor',
    suit: 'swords',
    suitLabel: 'Dwór Mieczy',
    cardGroup: 'court',
    number: 11,
    numerologyBase: 2,
    romanNumeral: 'Paź',
    image: '/cards/swords-11.jpg',
    motto:
      'Stając pod wiatr na wysokim wzgórzu, młody umysł łapie każdą wieść z lotu ptaka – byle nie pomylić bystrej czujności z pochopną kłótnią.',
    keywords: {
      upright: [
        'ciekawość intelektualna',
        'czujność',
        'nowa wiadomość',
        'dociekliwość',
        'bystry umysł',
        'prawdomówność',
        'młodzieńczy zapał',
      ],
      reversed: [
        'plotki',
        'sarkazm',
        'niedojrzałe kłótnie',
        'szpiegowanie',
        'puste obietnice',
        'brak taktu',
        'rozproszenie',
      ],
      coreEssence:
        'Paź Mieczy ucieleśnia niespokojny, chłonny i gotowy do obrony umysł odkrywcy – uczy się zadawać odważne pytania, tropić fakty i posługiwać słowem, choć brakuje mu jeszcze życiowego wyważenia.',
    },
    visualSymbolism: {
      sceneOverview:
        'Na zielono-żółtym, nierównym wzgórzu stoi młody człowiek zwrócony ciałem w prawo, lecz z głową odwróconą czujnie w lewo przez ramię. Obie ręce pewnie trzymają duży, skierowany lekko w górę i w prawo stalowy miecz. Ma na sobie przybrudzoną różowo-liliową tunikę z żółtymi rękawami, czarny pas, jasnożółto-zielone nogawice i czerwonawo-brązowe sznurowane buty. Silny wiatr targa jego brązowymi włosami i zieloną wstęgą oraz wygina ciemne drzewa w lewym rogu. Za nim kłębią się masywne kremowe chmury na jasnoniebieskim niebie, pod którym wysoko po lewej przelatuje stado małych czarnych ptaków.',
      elements: [
        {
          name: 'Postać trzymająca miecz w jedną stronę, patrząca w drugą',
          category: 'Postacie i gesty',
          meaning:
            'Uosabia nieustanną czujność, wielozadaniowość umysłu i gotowość na niespodziewane zagrożenie lub nową okazję z każdej strony.',
        },
        {
          name: 'Uroczyste oburęczne ujęcie miecza',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Pokazuje, że młody uczeń dopiero uczy się panować nad siłą własnych myśli i słów – wkłada w nie cały zapał, czasem nieco zbyt gwałtownie.',
        },
        {
          name: 'Stado ptaków lecących wysoko w niebie',
          category: 'Przyroda i zwierzęta',
          meaning:
            'Klasyczny znak szybkich wieści, korespondencji, lotnych pomysłów oraz niepokoju myślowego krążącego wysoko nad głową.',
        },
        {
          name: 'Kłębiące się chmury i drzewa zgięte przez wiatr',
          category: 'Tło i architektura',
          meaning:
            'Dynamika wiatru odzwierciedla żywioł Powietrza w nieustannym ruchu: zmienną aurę, nerwowe napięcie i zapowiedź nadchodzącej dyskusji.',
        },
        {
          name: 'Skalisto-trawiaste wzniesienie pod stopami',
          category: 'Tło i architektura',
          meaning:
            'Ziemia w żywiole Powietrza: potrzeba oparcia w faktach i obserwacji rzeczywistości, zanim idee oderwą się od gruntu.',
        },
        {
          name: 'Różowa tunika, żółte rękawy i zielona wstęga',
          category: 'Kolory i światło',
          meaning:
            'Połączenie młodzieńczej żywotności (żółć i zieleń) z surową wrażliwością umysłu (przygaszony róż) podkreśla świeżość ucznia poszukującego prawdy.',
        },
      ],
      colorPaletteMeaning:
        'Chłodny błękit nieba i puchate kremowoszare obłoki nadają karcie przewiewną, ruchliwą lekkość wiatru. Ciepłe żółcie, rdzawy brąz butów i zgaszony róż tuniki sprowadzają tę powietrzną energię na ziemię, przypominając o ziemskim zakorzenieniu Pazia.',
    },
    generalMeaning: {
      upright: {
        summary:
          'Paź Mieczy zwiastuje powiew świeżych informacji, narodziny przenikliwego pomysłu oraz postawę bystrego obserwatora. Pojawia się wtedy, gdy coś wymaga sprawdzenia, przeczytania drobnego druku, zadania niewygodnego pytania lub szybkiego zareagowania na nieoczekiwaną wieść. To energia ucznia, który nie przyjmuje niczego na wiarę i z ogniem w oczach bada świat.',
        lifeSituation:
          'Może oznaczać otrzymanie ważnego maila, telefonu, decyzji urzędowej lub plotki, rozpoczęcie kursu, badań albo pisania, ale także konieczność zachowania czujności wobec niejasnego otoczenia. Niekiedy zapowiada drobne opóźnienie albo konfrontację wymagającą szybkiego refleksu.',
        attitudesAndEnergy:
          'Ruchliwość, cięty dowcip, szczerość, skłonność do debat i ogromny głód wiedzy. Umie szybko dostrzec lukę w cudzym rozumowaniu.',
        shadowOrWarning:
          'W cieniu dociekliwość łatwo zamienia się w wścibstwo, nieufność, złośliwe komentarze lub dziecinną potrzebę postawienia na swoim bez słuchania drugiej strony. Pamiętaj, by nie machać mieczem słowa tylko dlatego, że go masz.',
      },
      reversed: {
        summary:
          'Odwrócony Paź Mieczy pokazuje nieokiełznaną lub źle skierowaną energię umysłu: plotki, kąśliwość, kłamstewka, złośliwe żarty, szpiegowanie cudzych profili albo pochopne wyciąganie wniosków bez dowodów. Czasem wskazuje również na niedotrzymaną obietnicę, chaos komunikacyjny i mówienie, zanim pomyślisz.',
        blockagesAndDelays:
          'Działania blokuje brak skupienia, zmienność nastrojów, ciągłe wchodzenie w jałowe dyskusje albo strach przed powiedzeniem prawdy wprost, zastąpiony uszczypliwą aluzją.',
        internalVsExternal:
          'Wewnętrznie to nerwowy szum, niepokój i nadmierna podejrzliwość; zewnętrznie – nieprzyjemna wiadomość, złośliwa plotka lub ktoś działający za plecami na małą skalę.',
        pathToBalance:
          'Weryfikuj fakty u źródła, wycisz impuls do natychmiastowego komentowania i przełóż rozproszoną ciekawość w jedno rzetelne studium lub spokojne pytanie.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Miej dziś oczy i uszy szeroko otwarte, dopytuj o szczegóły i czytaj drobny druk – twoja spostrzegawczość ochroni cię i podsunie świetny pomysł.',
        reversedAdvice:
          'Nie karm plotek i powstrzymaj cięty komentarz; najpierw sprawdź, czy nie wyciągasz wniosków z połowy informacji.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'Warto zadbać o otwartą komunikację zamiast domyślania się intencji partnera. Karta może sygnalizować drobne sprzeczki, zazdrość, sprawdzanie telefonu lub rozmowy, które początkowo brzmią ostro, ale wyjaśniają ważne szczegóły.',
        single:
          'Fascynująca, błyskotliwa znajomość zaczynająca się od długich rozmów lub wymiany wiadomości w sieci; zachowaj jednak trzeźwy osąd i nie buduj zamków z samych słów.',
        feelingsAndIntentions:
          'Ciekawość, obserwowanie cię z dystansu, badanie gruntu i chęć rozmowy – więcej w tym ekscytacji umysłowej niż głębokiej emocjonalnej gotowości.',
        reversed:
          'Plotki ingerujące w relację, pasywna agresja, złośliwe przytyki, nieufne śledzenie lub ktoś bawiący się słowami bez realnych zamiarów.',
      },
      workAndCareer: {
        currentPath:
          'Świetny moment na naukę, research, pisanie raportów, audyt, zdobywanie nowych kwalifikacji lub start projektu komunikacyjnego. W zespole warto dokładnie weryfikować ustalenia na piśmie i pilnować terminów.',
        professionsAndRoles:
          'Młodszy analityk, dziennikarz, tester oprogramowania, researcher, student, kurier informacji, korektor, specjalista ds. mediów społecznościowych.',
        reversed:
          'Błędy wynikające z pośpiechu, niejasna komunikacja, nieuczciwe plotki biurowe, niespełnione obietnice lub złośliwe podważanie autorytetu.',
      },
      finances: {
        upright:
          'Czas na dokładne sprawdzenie umów, porównanie ofert i poszukanie sprytnych, oszczędnych rozwiązań. Możliwa drobna, przydatna informacja finansowa lub nowa możliwość zarobku przez wiedzę.',
        reversed:
          'Uwaga na nieoczekiwane opłaty ukryte w regulaminie, nierozważne zakupy pod wpływem impulsu lub straty wynikające z pochopnej wiary w cudze zapewnienia.',
      },
      spiritualDevelopment: {
        upright:
          'Głód wiedzy ezoterycznej i filozoficznej: czytanie, zadawanie dociekliwych pytań, sprawdzanie tradycji zamiast ślepej wiary. Zachęca do zachowania zdrowego sceptycyzmu.',
        reversed:
          'Powierzchowne skakanie po modnych teoriach, cyniczne wyśmiewanie wrażliwości innych lub nadmiar mentalnej spekulacji kosztem praktyki.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'Duża aktywność nerwowa, skłonność do nadpobudliwości, tiki nerwowe, napięcie dłoni, szyi lub gardła oraz zmęczenie wywołane brakiem snu i nadmiarem bodźców informacyjnych. Potrzebny jest ruch na świeżym powietrzu.',
      },
      personAndPlaces: {
        personProfile:
          'Młoda osoba (lub ktoś młody duchem): bystra, ciekawska, czujna, wygadana i nieco niecierpliwa. Uwielbia zagadki i dyskusje, ale w cieniu bywa uszczypliwa i rozkojarzona.',
        placesAndSituations:
          'Uczelnie, redakcje, fora internetowe, wietrzne wzgórza, spotkania informacyjne; sytuacje wymiany wiadomości, debat i pierwszego rozpoznania terenu.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Powietrze',
      elementDetail: {
        name: 'Ziemia w żywiole Powietrza',
        quality: 'Uziemiona czujność i praktyczne badanie idei',
        explanation:
          'Jako Paź reprezentuje pierwiastek Ziemi wewnątrz Powietrza – abstrakcyjna myśl zyskuje tu konkretny kształt wiadomości, obserwacji, dokumentu i pierwszej praktycznej nauki.',
      },
      astrology: {
        correspondence: 'Ziemia Powietrza – kwadrant znaków powietrznych (często łączona z wczesną jesienią i wpływem Merkurego)',
        modalityOrSeason: 'Początek jesieni lub powiew zmiany w każdej porze roku',
        explanation:
          'Łączy lotny, ciekawy świata pierwiastek Bliźniąt, Wagi i Wodnika z merkuriuszową potrzebą zbierania faktów i sprawdzania ich w praktyce.',
      },
      numerology: {
        numberLabel: '11 → 2 – Wgląd i posłaństwo',
        explanation:
          'W strukturze dworu Paź (liczba mistrzowska 11, po redukcji 2) otwiera etap personifikacji żywiołu: wnosi błysk przebudzonej świadomości, antenę wychwytującą sygnały i intuicyjną czujność.',
      },
      kabbalah: {
        pathOrSephira: 'Malchut w Jecirah (Królestwo w Świecie Formowania)',
        hebrewLetterOrWorld: 'He końcowe (ה) Tetragrammatonu — Świat Jecirah (Formowania)',
        explanation:
          'Końcowe He przyjmuje impuls myśli z wyższych sefir i sprowadza go w mowę, notatkę, obserwację oraz konkretny komunikat w codziennym świecie.',
      },
      polarityAndTiming: {
        polarity: 'Yin (receptywna)',
        divinatoryTiming:
          'Szybka wiadomość lub niespodziewany ruch – zazwyczaj w ciągu kilku dni, kiedy nadleci informacja zmieniająca plan.',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Wieczny Uczeń / Zwiadowca',
          description:
            'Archetyp nieustannego zadawania pytań i zachowania świeżego spojrzenia, które nie daje się uśpić przyzwyczajeniu.',
        },
        {
          name: 'Posłaniec Prawdy',
          description:
            'Figura niosąca wiadomość naruszającą spokój dworu – zwiastująca zmianę pogody, zanim dostrzegą ją starsi.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Iris – skrzydlata posłanka bogów',
          tradition: 'Mitologia grecka',
          connection:
            'Przemierza niebo z szybkością wiatru, przenosząc ważne wieści między światem boskim a ludzkim.',
        },
        {
          figureOrMyth: 'Kruki Odyna: Hugin (Myśl) i Munin (Pamięć)',
          tradition: 'Mitologia nordycka',
          connection:
            'Ptaki krążące nad światem i szepczące wieści do ucha władcy idealnie odzwierciedlają stado ptaków lecące nad Paziem Mieczy.',
        },
      ],
      culturalAndPsychologicalContext:
        'W epoce informacji Paź Mieczy jest archetypem krytycznego myślenia i sprawdzania źródeł – ale też ostrzeżeniem przed uzależnieniem od nieustannego scrollowania, komentowania i nadmiernej czujności wynikającej z lęku.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'Przeczytaj uważnie przynajmniej jedną ważną umowę, wiadomość lub artykuł źródłowy zamiast opierać się na nagłówkach.',
        'Wyjdź na dziesięciominutowy spacer na wietrze bez słuchawek i poobserwuj detale otoczenia oczami zwiadowcy.',
        'Zapisz trzy pytania, których wcześniej bałeś się zadać, i wybierz jedno, by postawić je dziś z szacunkiem.',
        'Zrób krótką przerwę od mediów społecznościowych, by uspokoić rozproszoną uwagę.',
      ],
      readingInSpreadTip:
        'Paź Mieczy bardzo często zapowiada konkretną wiadomość lub osobę obserwującą z daleka. Przy Ósemce Buław przyspiesza bieg zdarzeń; przy Siódemce Mieczy ostrzega przed plotką lub podstępem; przy Królowej lub Królu Mieczy zapowiada edukację pod okiem surowego mentora.',
      reflectionQuestions: [
        'Jaką prawdę albo drobną wskazówkę właśnie próbuję dostrzec w swoim otoczeniu?',
        'Czy moja czujność pomaga mi dziś mądrze działać, czy przeradza się w podejrzliwość?',
        'Czy moje ostatnie słowa były potrzebne i sprawdzone, czy raczej impulsywne?',
        'Czego nowego mogę się nauczyć z pokorą, zamiast udawać, że już wszystko wiem?',
        'Jaką ważną wiadomość sam zwlekam z wysłaniem?',
      ],
      affirmation:
        'Mój umysł jest bystry, uważny i otwarty na prawdę; mówię świadomie i sprawdzam fakty przed wydaniem sądu.',
    },
  },

  {
    id: 'swords-12',
    deckOrder: 61,
    slug: 'rycerz-mieczy',
    name: 'Rycerz Mieczy',
    englishName: 'Knight of Swords',
    alternateNames: [
      'Rycerz Szpad',
      'Książę Mieczy',
      '12 Mieczy',
    ],
    searchAliases: [
      'szarża',
      'pośpiech',
      'ambicja',
      'impuls',
      'odwaga',
      'waleczność',
      'krzyżowiec idei',
      'burzliwy ruch',
      'bezkompromisowość',
    ],
    arcana: 'minor',
    suit: 'swords',
    suitLabel: 'Dwór Mieczy',
    cardGroup: 'court',
    number: 12,
    numerologyBase: 3,
    romanNumeral: 'Rycerz',
    image: '/cards/swords-12.jpg',
    motto:
      'Gna na oślep w stronę wiatru z uniesionym ostrzem – żaden cel nie oprze się takiej sile, jeśli tylko nie zgubi głowy w pełnym galopie.',
    keywords: {
      upright: [
        'szybkie działanie',
        'ambicja',
        'bezkompromisowość',
        'odwaga',
        'cięty intelekt',
        'determinacja',
        'nagły przełom',
      ],
      reversed: [
        'lekkomyślność',
        'agresja słowna',
        'brak planu',
        'wypalenie w biegu',
        'fanatyzm',
        'niecierpliwość',
        'opóźniona szarża',
      ],
      coreEssence:
        'Rycerz Mieczy to żywiołowy pęd idei i woli: burzy zastoje w jednej chwili i broni swoich racji bez strachu, ale w ferworze bitwy łatwo ignoruje uczucia, szczegóły i koszty własnego impetu.',
    },
    visualSymbolism: {
      sceneOverview:
        'W pełnym galopie z prawej strony ku lewej pędzi zakuty w stalową zbroję rycerz z uniesioną przyłbicą, ukazującą zacięty, zdecydowany profil. Na jego hełmie powiewa czerwony pióropusz, a za plecami łopocze rdzawoczerwona peleryna. Prawą ręką wyrzuca wysoko w górę stalowy miecz gotowy do natarcia. Jego biały koń ma rozwianą grzywę i napiętą szyję, a uprząż zdobią motywy czerwonych ptaków, serca przy uzdach i żółtych motyli na pasie napierśnym. Pod kopytami unosi się niski żółty pagórek, z lewej wyginają się pod wichurą ciemne drzewa, a na błękitnym niebie pędzą postrzępione kremowe chmury i maleńkie sylwetki ptaków.',
      elements: [
        {
          name: 'Rycerz w pełnej zbroi i uniesionym mieczem',
          category: 'Postacie i gesty',
          meaning:
            'Uosabia bezpośrednią ofensywę intelektu, odwagę w walce o prawdę i absolutną gotowość do starcia bez cofania się choćby o krok.',
        },
        {
          name: 'Biały koń w dzikim galopie',
          category: 'Przyroda i zwierzęta',
          meaning:
            'Czysta, szlachetna energia intencji gnająca z maksymalną prędkością; rozszerzone chrapy i rozwiana grzywa ostrzegają przed brakiem hamulców.',
        },
        {
          name: 'Motyle i czerwone ptaki na końskiej uprzęży',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Drobne symbole transformacji umysłu, szybkości lotu i duszy unoszonej przez namiętne ideały.',
        },
        {
          name: 'Czerwony pióropusz i falująca peleryna',
          category: 'Kolory i światło',
          meaning:
            'Ogień w żywiole Powietrza: gorący zapał, gniew, odwaga i żarliwa ambicja napędzająca szarżę.',
        },
        {
          name: 'Poszarpane chmury i ugięte drzewa',
          category: 'Tło i architektura',
          meaning:
            'Cała natura reaguje na potężny podmuch burzy myślowej – rycerz nie omija przeszkód, lecz rozdziera powietrze przed sobą.',
        },
        {
          name: 'Brak tarczy i otwarta przyłbica',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Stawiając wszystko na szybkość i atak, rycerz zostawia odsłonięte serce i boki, co w prawdziwym życiu naraża go na kontrę i błędy.',
        },
      ],
      colorPaletteMeaning:
        'Stalowe błękity zbroi i chłodnego nieba zderzają się z gwałtownymi akcentami czerwieni na pelerynie, pióropuszu i rzędzie końskim. To plastyczny obraz iskry zapalającej wiatr – ogromnej prędkości, błyskotliwego animuszu i ryzyka niekontrolowanego wybuchu.',
    },
    generalMeaning: {
      upright: {
        summary:
          'Rycerz Mieczy jest najszybszą, najbardziej bezkompromisową kartą całego Dworu. Symbolizuje nagły zryw, odważne wkroczenie w sam środek problemu, błyskotliwą argumentację i niezłomną determinację, by zmienić sytuację tu i teraz. Kiedy pojawia się w rozkładzie, wydarzenia nabierają zawrotnego tempa, a na wahanie i kurtuazję nie zostaje już wiele czasu.',
        lifeSituation:
          'Wskazuje na nagłą podróż, błyskawiczne negocjacje, ostrą debatę, pilne załatwianie spraw urzędowych lub spotkanie z kimś energicznym, kto przełamuje wielotygodniowy impas. Doskonale sprzyja wystąpieniom, obronie słusznej sprawy i przejęciu inicjatywy.',
        attitudesAndEnergy:
          'To czysta siła Ogień–Powietrze: odwaga, bezpośredniość, wysokie ideały, precyzja umysłu i wstręt do półśrodków oraz hipokryzji.',
        shadowOrWarning:
          'Szarża bez rozpoznania terenu kończy się w rowie. Rycerz Mieczy bywa tak zaślepiony własną słusznością i tempem, że tratuje cudze uczucia, nie słucha ostrzeżeń, pomija drobne błędy i pali mosty, których później zabraknie.',
      },
      reversed: {
        summary:
          'Odwrócony Rycerz Mieczy ukazuje mroczną lub chaotyczną stronę tego pędu: agresywnego krzykacza, złośliwego tyrana, fanatyka przekonanego o swojej nieomylności albo kogoś, kto rzuca się w projekt całkowicie bez planu i równie szybko rozbija. Może też mówić o nerwowym zastoju – kipiącej złości, której brakuje rozsądnego ujścia.',
        blockagesAndDelays:
          'Sprawy wykolejają się przez niecierpliwość, wybuchy gniewu, niedokładność, spóźnioną reakcję lub nieustanne przerywanie innym i ignorowanie faktów.',
        internalVsExternal:
          'Na zewnątrz grozi konflikt z agresywną, autorytarną osobą lub nieoczekiwany wypadek przez pośpiech; wewnątrz gotuje się presja, frustracja i poczucie, że wszyscy poruszają się za wolno.',
        pathToBalance:
          'Ściągnij wodze zanim ruszysz dalej: policz do dziesięciu, sprawdź mapę, wysłuchaj jednej spokojnej opinii i zamień ślepy atak na celną, opanowaną strategię.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Wykorzystaj dziś swój impet i odwagę, aby przełamać stary zastój – ale zanim ruszysz pełnym galopem, upewnij się, że nie rozdeptujesz ważnych więzi.',
        reversedAdvice:
          'Zwolnij i odłóż natychmiastową odpowiedź na jutro; nie pozwól, by niecierpliwość i gniew kierowały twoim ostrzem.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'Napięcie, szybkie i ostre rozmowy, czasem wybuchowe kłótnie wynikające z brutalnej szczerości albo walki o to, kto ma rację. Równocześnie karta daje energię do szybkiego wyjaśnienia zaległego problemu, jeśli zachowasz szacunek.',
        single:
          'Nagłe, intensywne zauroczenie kimś błyskotliwym, śmiałym i czarującym, kto jednak równie szybko potrafi zniknąć, gdy emocje opadną. Ekscytujący wiatr – sprawdź, czy nie wieje za mocno.',
        feelingsAndIntentions:
          'Impulsywna fascynacja, chęć zdobycia i bezpośredniego wyznania racji, połączona jednak z brakiem cierpliwości do powolnej, delikatnej bliskości.',
        reversed:
          'Ostra kłótnia, nieopanowany temperament, słowa raniące jak noże albo partner, który ucieka w chwili pierwszych poważnych zobowiązań.',
      },
      workAndCareer: {
        currentPath:
          'Znakomity czas na odważne wystąpienie, przeforsowanie nowego rozwiązania, błyskawiczny start projektu lub dynamiczną zmianę pracy. Działaj szybko, wykorzystując logikę i energię, lecz dokładnie sprawdzaj detale.',
        professionsAndRoles:
          'Prawnik procesowy, żołnierz, pilot, przedsiębiorca w dynamicznym startupie, dziennikarz newsowy, polityk, debatujący lider, sportowiec dyscyplin szybkościowych.',
        reversed:
          'Konflikty z przełożonymi, nieodpowiedzialne decyzje w pośpiechu, mobbing słowny, wypalenie z powodu wiecznego trybu alarmowego lub niedokończone pomysły rzucane w pół drogi.',
      },
      finances: {
        upright:
          'Szybkie transakcje, odważne negocjacje i dynamiczne ruchy finansowe mogą przynieść korzyść, jeśli opierają się na twardych danych, a nie wyłącznie na adrenalinie.',
        reversed:
          'Ryzyko poważnej straty spowodowanej pochopną spekulacją, złością, brakiem sprawdzenia umowy lub niecierpliwą decyzją zakupową.',
      },
      spiritualDevelopment: {
        upright:
          'Ogromna determinacja w poszukiwaniu prawdy i przełamywaniu duchowego lenistwa. Karta ostrzega jednak przed postawą „duchowego krzyżowca”, który chce narzucić swoją wizję innym.',
        reversed:
          'Dogmatyzm, nietolerancja, nadgorliwość lub rezygnacja ze ścieżki przy pierwszym zniechęceniu.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'Wysoki poziom adrenaliny i energii, ale również podwyższone ryzyko stanów zapalnych, gorączki, drobnych urazów i wypadków wynikających z pośpiechu, skoków ciśnienia oraz wyczerpania nerwowego. Zwolnij za kierownicą i daj ciału ochłonąć.',
      },
      personAndPlaces: {
        personProfile:
          'Człowiek energiczny, błyskotliwy, prostolinijny, ambitny i odważny, który lubi wygrywać dyskusje i nie cierpi powolności. W cieniu apodyktyczny, kłótliwy i pozbawiony taktu.',
        placesAndSituations:
          'Sale debat, lotniska, dynamiczne biura, miejsca nagłych interwencji i wypadków; sytuacje wyścigu z czasem, ostrej rywalizacji i błyskawicznych zwrotów akcji.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Powietrze',
      elementDetail: {
        name: 'Ogień w żywiole Powietrza',
        quality: 'Płonący, gwałtowny pęd myśli i czynu',
        explanation:
          'Połączenie ognistej woli z lotnym intelektem tworzy żywioł wichury lub błyskawicy: genialny w przełamywaniu oporu, trudny do utrzymania w spokojnym rytmie.',
      },
      astrology: {
        correspondence: 'Ostatnia dekada Koziorożca do dwóch pierwszych dekad Wodnika (ok. 11 stycznia – 9 lutego)',
        modalityOrSeason: 'Zima przechodząca w rześki znak stały powietrza – Wodnik',
        explanation:
          'Zimowy, przenikliwy powiew Wodnika daje temu rycerzowi rewolucyjną wizję, niezależność umysłu i nieposkromioną determinację w obronie swoich przekonań.',
      },
      numerology: {
        numberLabel: '12 – Ruch, zmiana perspektywy, próba opanowania impetu (1 + 2 = 3)',
        explanation:
          'Dwunastka łączy indywidualną siłę jedynki z dwubiegunowym napięciem dwójki, rozładowując je w dynamicznej ekspresji czynu i mowy (trójka).',
      },
      kabbalah: {
        pathOrSephira: 'Tiferet w Jecirah (Piękno i Centrum w Świecie Formowania)',
        hebrewLetterOrWorld: 'Waw (ו) Tetragrammatonu — Świat Jecirah (Formowania)',
        explanation:
          'Waw oznacza hak lub most łączący ideę z działaniem; w żywiole Powietrza nadaje intelektowi siłę bezpośredniego uderzenia i realizację w świecie zdarzeń.',
      },
      polarityAndTiming: {
        polarity: 'Yang (aktywna)',
        divinatoryTiming:
          'Bardzo szybko, niemal natychmiast – godziny, dni lub gwałtowny zwrot akcji bez długiej zapowiedzi.',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Wojownik Idei (Krzyżowiec)',
          description:
            'Archetyp nieustraszonej walki w imię wyższej prawdy, sprawiedliwości i wolności, który potrafi jednak zamienić się w fanatyka.',
        },
        {
          name: 'Bohater bez Tarczy',
          description:
            'Postawa bezgranicznej ofensywy, w której zapał i wiara w słuszność zastępują ostrożność i refleksję nad własną kruchością.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Don Kichot szarżujący na wiatraki',
          tradition: 'Literatura hiszpańska (Cervantes)',
          connection:
            'Szlachetna, lecz zaślepiona pędem ideału szarża idealnie oddaje zarówno heroizm, jak i śmieszność czy ryzyko Rycerza Mieczy.',
        },
        {
          figureOrMyth: 'Walkirie gnające przez burzowe niebo',
          tradition: 'Mitologia nordycka',
          connection:
            'Pędzące ponad polem bitwy zwiastunki rozstrzygnięcia łączą powietrze, ogień wojny i szybkość losu.',
        },
      ],
      culturalAndPsychologicalContext:
        'Psychologicznie Rycerz Mieczy opisuje stan hipomanii intelektualnej lub tzw. zapału rewolucjonisty: kiedy ciało i umysł zalewa fala adrenaliny, wszystko wydaje się proste i pilne. Dojrzałość polega na zachowaniu jego odwagi przy jednoczesnym nauczeniu się hamowania.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'Przed ważnym wystąpieniem lub trudną rozmową zapisz trzy główne punkty i trzymaj się ich zamiast pozwalać emocjom pędzić dalej.',
        'Rozładuj nadmiar adrenaliny szybkim, intensywnym treningiem lub biegiem, zanim siądziesz do negocjacji.',
        'Poproś spokojniejszego, ziemskiego przyjaciela, aby sprawdził twój plan pod kątem przeoczonych detali.',
        'Podczas jazdy i wykonywania technicznych zadań celowo zwolnij o dziesięć procent – dziś pośpiech jest największym ryzykiem.',
      ],
      readingInSpreadTip:
        'Rycerz Mieczy obok Wieży lub Rydwanu zapowiada błyskawiczny, wręcz wstrząsający bieg zdarzeń. Z Umiarkowaniem lub Czwórką Mieczy nawołuje do natychmiastowego ostudzenia głowy, a z Asem Mieczy wspiera błyskotliwy sukces w debacie lub procesie.',
      reflectionQuestions: [
        'Do jakiej bitwy właśnie rzucam się z pełną prędkością i czy dokładnie sprawdziłem teren?',
        'Czy mój obecny pośpiech wynika z jasnej potrzeby, czy z niecierpliwości i lęku przed zatrzymaniem?',
        'Kogo mogę niechcący zranić, próbując za wszelką cenę udowodnić swoją rację?',
        'Gdzie potrzebuję dziś nie tyle szybszego miecza, co mocniejszej tarczy i spokoju?',
        'Czy potrafię obronić swoją ideę spokojnym głosem?',
      ],
      affirmation:
        'Kieruję moją odwagę i bystry umysł z rozwagą; działam zdecydowanie, nie tracąc szacunku ani spokoju.',
    },
  },

  {
    id: 'swords-13',
    deckOrder: 62,
    slug: 'krolowa-mieczy',
    name: 'Królowa Mieczy',
    englishName: 'Queen of Swords',
    alternateNames: [
      'Królowa Szpad',
      'Dama Mieczy',
      '13 Mieczy',
    ],
    searchAliases: [
      'niezależność',
      'jasność osądu',
      'bystrość',
      'dystans',
      'szczerość',
      'dama pik',
      'wdowa',
      'dojrzała mądrość',
      'granice',
    ],
    arcana: 'minor',
    suit: 'swords',
    suitLabel: 'Dwór Mieczy',
    cardGroup: 'court',
    number: 13,
    numerologyBase: 4,
    romanNumeral: 'Królowa',
    image: '/cards/swords-13.jpg',
    motto:
      'Zasiada wysoko ponad chmurami z prawdą w prawej dłoni i otwartą lewą – przeszła przez burze serca, dlatego dziś nie myli miłości z iluzją.',
    keywords: {
      upright: [
        'niezależność',
        'przenikliwość',
        'sprawiedliwy osąd',
        'dojrzała szczerość',
        'jasne granice',
        'bystry dowcip',
        'opanowanie',
      ],
      reversed: [
        'chłód emocjonalny',
        'zgorzknienie',
        'sarkazm raniący',
        'mściwość',
        'nadmierna surowość',
        'manipulacja',
        'zamrożone serce',
      ],
      coreEssence:
        'Królowa Mieczy łączy głębokie doświadczenie życiowej straty z krystaliczną inteligencją: widzi ludzi na wylot, ceni prawdę ponad pochlebstwo i strzeże własnej niezależności z cichą godnością.',
    },
    visualSymbolism: {
      sceneOverview:
        'Na bogato rzeźbionym szarym kamiennym tronie stojącym na wysokim wzniesieniu ponad białymi chmurami zasiada w surowym profilu, zwrócona w prawo, dojrzała kobieta. W prawej dłoni trzyma pionowo długi, prosty miecz, a lewą dłoń wyciąga przed siebie otwartym gestem przyjęcia lub pożegnania; na jej nadgarstku zwisa sznurek z czerwonymi koralikami i frędzlem. Ma na sobie jasną suknię pod błękitnym płaszczem w białe obłoki o żółtej podszewce oraz złotą koronę zdobioną motywem motyli. Bok tronu zdobi skrzydlata główka anioła i rzeźbione motyle, na niebieskim niebie szybuje samotny ciemny ptak, a w lewym rogu kołyszą się na wietrze smukłe drzewa.',
      elements: [
        {
          name: 'Królowa w surowym profilu patrząca w przyszłość',
          category: 'Postacie i gesty',
          meaning:
            'Uosabia jasną perspektywę, obiektywizm i trzeźwy dystans – przeszła przez ból, więc potrafi patrzeć na wydarzenia bez złudzeń.',
        },
        {
          name: 'Wyprostowany miecz i otwarta lewa dłoń z frędzlem',
          category: 'Postacie i gesty',
          meaning:
            'Prawa ręka chroni prawdę i granice, lewa zaprasza do uczciwej rozmowy albo spokojnie żegna to, co się skończyło; czerwony sznurek przypomina o wciąż żywym sercu.',
        },
        {
          name: 'Korona i tron rzeźbione w motyle oraz anioła',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Motyle symbolizują duchową przemianę po cierpieniu i wolność duszy, a cherub uosabia czystość intencji i opiekę wyższego rozumu.',
        },
        {
          name: 'Płaszcz w obłoki o złotej podszewce',
          category: 'Kolory i światło',
          meaning:
            'Błękit i chmury mówią o łączności z niebem i sferą idei; złoto wewnątrz płaszcza skrywa ciepło, mądrość i szlachetność pod pozornie chłodną powierzchnią.',
        },
        {
          name: 'Samotny ptak wysoko na niebie',
          category: 'Przyroda i zwierzęta',
          meaning:
            'Podkreśla samowystarczalność, niezależny lot ponad przyziemnymi kłótniami i perspektywę widzenia całości z góry.',
        },
        {
          name: 'Wysokie chmury i smukłe drzewa na wietrze',
          category: 'Tło i architektura',
          meaning:
            'Ukazują wysokość jej stanowiska – powietrze jest tam rześkie i przejrzyste, lecz wymaga odporności na chłód i samotność.',
        },
      ],
      colorPaletteMeaning:
        'Przejrzysty błękit nieba, kamienna szarość tronu i kremowa biel chmur tworzą klimat królewskiego spokoju, dystansu i krystalicznej czystości. Subtelne błyski złotej podszewki, rudej grzywy włosów oraz czerwonego sznurka przy dłoni ujawniają głęboką wrażliwość, którą Królowa świadomie trzyma pod kontrolą rozumu.',
    },
    generalMeaning: {
      upright: {
        summary:
          'Królowa Mieczy to archetyp kobiety mądrej, samowystarczalnej i nieprzekupnej w swojej szczerości. Nierzadko nosi w sobie pamięć dawnej straty lub bolesnego doświadczenia, ale nie pozwoliła, by cierpienie uczyniło ją bezradną – przekuła je w przenikliwość, humor i niezłomne granice. Kiedy ta karta pojawia się w rozkładzie, wzywa do odcięcia manipulacji, zachowania zdrowego dystansu i mówienia dokładnie tego, co masz na myśli.',
        lifeSituation:
          'W codziennym życiu może wskazywać na potrzebę chłodnej, niezależnej decyzji, spotkanie z bystrą mentorką, prawniczką lub lekarką albo przejęcie pełnej odpowiedzialności za własny los bez liczenia na ratunek. Doskonale wspiera negocjacje, pisanie, doradztwo i stawianie granic.',
        attitudesAndEnergy:
          'Energia jest spokojna, bystra, błyskotliwie dowcipna i sprawiedliwa. Królowa nie znosi pochlebstwa, fałszywych łez ani owijania w bawełnę, lecz potrafi głęboko cenić autentyczną odwagę i lojalność.',
        shadowOrWarning:
          'Zbyt silna zbroja intelektu potrafi zamienić ochronę w lodowatą samotność. Nie odcinaj ludzi tak szybko, zanim pozwolisz im pokazać swoje ciepło, i pamiętaj, że uczucia też są rodzajem inteligencji.',
      },
      reversed: {
        summary:
          'Odwrócona Królowa Mieczy ukazuje bolesny cień zranionego rozumu: chłód, gorycz, złośliwy sarkazm, małostkowość, nieumiejętność przebaczenia lub chłodną manipulację, która ma ukarać świat za dawne krzywdy. To serce zamknięte w lodowej twierdzy, raniące innych zanim oni zdążą zbliżyć się na tyle, by zranić.',
        blockagesAndDelays:
          'Relacje i współpracę blokuje surowa krytyka, ciągłe szukanie dziury w całym, pamiętliwość oraz brak empatii dla ludzkiej niedoskonałości.',
        internalVsExternal:
          'Na zewnątrz możesz napotkać osobę wyjątkowo nieprzychylną, zawistną lub plotkującą z zimnym wyrachowaniem; wewnątrz ukryty ból udaje obojętność i wyższość.',
        pathToBalance:
          'Przyznaj się do rany ukrytej pod maską chłodu i sprawdź, czy twoja surowość naprawdę cię chroni. Odmrażanie serca zaczyna się od drobnej łagodności wobec własnej wrażliwości.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Dzisiaj stań twardo przy swoich granicach, kieruj się czystymi faktami i powiedz wprost to, co wymaga nazwania – spokojnie i bez przepraszania.',
        reversedAdvice:
          'Opuść dziś nieco zbroję ironii i surowego krytycyzmu; sprawdź, czy pod twoją złością nie kryje się po prostu zmęczenie lub niezagojona tęsknota.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'Związek oparty na wzajemnym szacunku, uczciwej rozmowie, inteligencji i niezależności obu stron. Królowa ceni partnera jako równego sobie przyjaciela; jednocześnie ostrzega przed nadmiernym chłodem lub krytykowaniem zamiast okazywania czułości.',
        single:
          'Świadoma, dumna niezależność po dawnych doświadczeniach – nie zgodzisz się na półśrodki ani niedojrzałe gry. Przyciągasz partnerów, którzy najpierw muszą zdobyć szacunek twojego umysłu.',
        feelingsAndIntentions:
          'Przenikliwa ocena sytuacji, ostrożność, chęć zachowania kontroli i powściągliwość w wyznaniach. Uczucia dojrzewają powoli, ale kiedy już powstaną, są niezwykle uczciwe i stałe.',
        reversed:
          'Złośliwe kłótnie, lodowate milczenie, rozgoryczenie po rozstaniu, mściwa postawa lub osoba używająca ostrych słów jako broni emocjonalnej.',
      },
      workAndCareer: {
        currentPath:
          'Doskonały moment na niezależne decyzje, przewodzenie zespołowi dzięki kompetencjom, krytykę merytoryczną, konsultacje, egzekwowanie standardów i pracę wymagającą bezstronnego osądu. Karta sprzyja kobietom na wysokich stanowiskach i specjalistom.',
        professionsAndRoles:
          'Sędzia, adwokat, redaktor naczelny, krytyk, wykładowca, lekarka, psychoterapeutka poznawcza, prezeska, audytor, tłumaczka, pisarka.',
        reversed:
          'Surowa, toksyczna przełożona, intrygi biurowe, niesprawiedliwa krytyka albo poczucie izolacji w pracy z powodu nieustępliwego charakteru.',
      },
      finances: {
        upright:
          'Trzeźwe, samodzielne i bardzo rozsądne zarządzanie majątkiem. Karta sprzyja negocjowaniu uczciwych stawek, oddzielaniu emocji od inwestycji oraz ochronie niezależności finansowej.',
        reversed:
          'Ryzyko niepotrzebnych strat przez spory, złośliwe wstrzymywanie płatności lub nadmierne skąpstwo zrodzone z lęku przed utratą kontroli.',
      },
      spiritualDevelopment: {
        upright:
          'Zdolność bezlitosnego rozróżniania prawdy od duchowej ułudy i manipulacji. Ścieżka mądrości, ciszy i suwerenności wewnętrznej wyrosłej z życiowych prób.',
        reversed:
          'Cynizm odcinający od wrażliwości i cudu życia albo zimna duchowa pycha.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'Ukazuje potrzebę konkretnego rozpoznania medycznego, trzeźwego dbania o własną energię oraz rozluźniania napięć w górnej części ciała i twarzy. W cieniu zwraca uwagę na sztywność wynikającą z tłumienia łez i stresu oraz problemy z układem hormonalnym lub krążeniem w chłodnych kończynach.',
      },
      personAndPlaces: {
        personProfile:
          'Dojrzała, błyskotliwa, niezależna i prostolinijna kobieta (lub osoba o jej energiach), która wiele przeszła – często rozwiedziona, owdowiała lub świadomie samotna. Ma cięty humor, przenikliwy wzrok i nie toleruje fałszu.',
        placesAndSituations:
          'Sale sądowe, biblioteki, gabinety specjalistyczne, eleganckie minimalistyczne biura, wysokie tarasy; sytuacje wymagające szczerej oceny, selekcji i ochrony granic.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Powietrze',
      elementDetail: {
        name: 'Woda w żywiole Powietrza',
        quality: 'Głębia emocjonalnego doświadczenia przemieniona w jasną mądrość',
        explanation:
          'Jako Królowa wnosi płynną wrażliwość i pamięć Wody do ostrego świata Powietrza – dlatego jej osąd nie jest martwą teorią, lecz destylatem przeżytej prawdy.',
      },
      astrology: {
        correspondence: 'Ostatnia dekada Panny do dwóch pierwszych dekad Wagi (ok. 12 września – 12 października)',
        modalityOrSeason: 'Początek jesieni – znak kardynalny powietrza (Waga)',
        explanation:
          'Waga nadaje Królowej bezstronność, smak, dyplomację i potrzebę sprawiedliwego balansu, podczas gdy przenikliwość Panny wyostrza zmysł krytyczny i dbałość o detale.',
      },
      numerology: {
        numberLabel: '13 – Transformacja i dojrzałe panowanie (1 + 3 = 4)',
        explanation:
          'Trzynastka łączy w sobie transformacyjny ciężar Śmierci z porządkiem Czwórki – Królowa umie przejść przez stratę i zbudować na niej stabilne, suwerenne królestwo umysłu.',
      },
      kabbalah: {
        pathOrSephira: 'Bina w Jecirah (Zrozumienie w Świecie Formowania)',
        hebrewLetterOrWorld: 'He pierwsze (ה) Tetragrammatonu — Świat Jecirah (Formowania)',
        explanation:
          'Pierwsze He symbolizuje Wielką Matkę dającą myślom dojrzałą formę. W Jecirah Bina rodzi przenikliwe zrozumienie wykute w doświadczeniu bólu i ograniczeń.',
      },
      polarityAndTiming: {
        polarity: 'Yin (receptywna)',
        divinatoryTiming:
          'Wyraźne, przemyślane rozstrzygnięcie jesienią lub w momentach wymagających spokojnego, obiektywnego dystansu.',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Mądra Kobieta / Obserwująca Atena',
          description:
            'Archetyp suwerennego rozumu, zdolnego do zachowania jasności wśród burz emocji i do bezstronnej ochrony prawdy.',
        },
        {
          name: 'Władczyni Granic',
          description:
            'Dojrzała siła mówiąca „dosyć” fałszowi i manipulacji, broniąca własnej godności bez konieczności podnoszenia głosu.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Atena z sową i włócznią prawdy',
          tradition: 'Mitologia grecka',
          connection:
            'Bogini strategii, rzemiosła i mądrości nie daje się uwieść pochlebstwu i patrzy w ciemność przenikliwym spojrzeniem swojej sowy.',
        },
        {
          figureOrMyth: 'Królowa Śniegu w cieniu i świetle',
          tradition: 'Baśnie europejskie (H. Ch. Andersen)',
          connection:
            'Jej jasny, chłodny pałac symbolizuje zarówno królewską niezależność umysłu, jak i ryzyko zamrożenia serca, gdy dystans posunie się za daleko.',
        },
      ],
      culturalAndPsychologicalContext:
        'Królowa Mieczy często spotyka się z niesprawiedliwą etykietką „zimnej” lub „trudnej”, ponieważ współczesna kultura nierzadko wymaga od kobiet wyłącznie uległej miękkości. W psychologii uosabia ona zdrową integrację Animusa – jasny głos, własne zdanie i szacunek do samej siebie.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'Sprawdź jedną sytuację, w której z grzeczności mówisz „tak”, mimo że czujesz „nie”, i sformułuj dziś spokojną, klarowną granicę.',
        'Wyczyść swoje otoczenie z jednej rzeczy kojarzącej się z minioną iluzją lub fałszem.',
        'Napisz ważny list lub odpowiedź zwięźle – skróć każde zbędne tłumaczenie, zostawiając samo sedno.',
        'Po dniu pełnym analitycznej pracy zrób coś miękkiego i ciepłego dla ciała (gorąca kąpiel, herbata, muzyka), by nie zamrozić serca.',
      ],
      readingInSpreadTip:
        'Królowa Mieczy w sąsiedztwie Cesarzowej lub Królowej Kielichów uczy pięknej równowagi między logiką a czułością. Ze Sprawiedliwością niemal zawsze wskazuje na korzystną pomoc kompetentnej prawniczki, sędzi lub mentorki; przy Trójce Mieczy przywołuje doświadczenie bolesnego rozstania, które nauczyło mądrości.',
      reflectionQuestions: [
        'W której sprawie potrzebuję dziś spojrzeć na fakty bez różowych okularów i bez usprawiedliwiania innych?',
        'Jaką granicę powinnam/powinienem postawić jasno, lecz bez niepotrzebnej ostrości?',
        'Czy mój obecny dystans chroni moją godność, czy odgradza mnie przed bliskością, której pragnę?',
        'Jakiej mądrości nauczyły mnie moje najtrudniejsze dotychczasowe straty?',
        'Jak wyglądałoby dziś połączenie jasnego umysłu i ciepłego serca w moim działaniu?',
      ],
      affirmation:
        'Stoję dumnie w swojej prawdzie; mój umysł widzi klarownie, a moje serce pozostaje mądre, otwarte i godne szacunku.',
    },
  },

  {
    id: 'swords-14',
    deckOrder: 63,
    slug: 'krol-mieczy',
    name: 'Król Mieczy',
    englishName: 'King of Swords',
    alternateNames: [
      'Król Szpad',
      '14 Mieczy',
      'Władca Powietrza',
    ],
    searchAliases: [
      'autorytet',
      'logika',
      'sprawiedliwość',
      'prawo',
      'strategia',
      'król pik',
      'sędzia',
      'etyka',
      'mistrzostwo intelektu',
    ],
    arcana: 'minor',
    suit: 'swords',
    suitLabel: 'Dwór Mieczy',
    cardGroup: 'court',
    number: 14,
    numerologyBase: 5,
    romanNumeral: 'Król',
    image: '/cards/swords-14.jpg',
    motto:
      'Patrzy ci prosto w oczy z tronu czystej logiki: jego ostrze nie drży z gniewu ani z litości, lecz waży każdy czyn miarą prawa i prawdy.',
    keywords: {
      upright: [
        'autorytet intelektualny',
        'logika',
        'sprawiedliwość',
        'etyka',
        'strategia',
        'bezstronność',
        'mistrzostwo słowa',
      ],
      reversed: [
        'tyrania',
        'bezduszność',
        'nadużycie władzy',
        'manipulacja prawem',
        'cynizm',
        'osąd bez empatii',
        'chaos decyzyjny',
      ],
      coreEssence:
        'Król Mieczy to najwyższa dojrzałość żywiołu Powietrza: suwerenny rozum podporządkowany etyce, przejrzystej strukturze prawa i odpowiedzialności za wydany wyrok.',
    },
    visualSymbolism: {
      sceneOverview:
        'Dojrzały, poważny król siedzi frontalnie, patrząc przenikliwie prosto na widza, na wysokim kamiennym tronie opartym o pionową płytę rzeźbioną w motyle, półksiężyce oraz skrzydlate sylwetki aniołów i sylfów. Ma na sobie jasnoniebieską tunikę, popielatoszary płaszcz z żywą pomarańczowo-złotą podszewką, rdzawobrązowy kaptur okalający twarz oraz złotą koronę zdobioną subtelnymi motywami skrzydeł i kwiatów. Prawą dłonią pewnie unosi pionowy, lekko odchylony miecz, lewą opiera spokojnie na kolanie. Po obu stronach na błękitnym niebie wznoszą się jasne chmury, wysoko po prawej lecą dwa ciemne ptaki, a u stóp na zielono-ochrowym wzgórzu chwieją się pary ciemnych drzew.',
      elements: [
        {
          name: 'Bezpośrednie, frontalne spojrzenie Króla',
          category: 'Postacie i gesty',
          meaning:
            'Uosabia pełną obecność, nieugiętą uczciwość i odwagę patrzenia prawdzie prosto w oczy bez odwracania wzroku.',
        },
        {
          name: 'Lekko pochylony w prawo miecz w dłoni',
          category: 'Rekwizyty i atrybuty',
          meaning:
            'Narzędzie gotowe do użycia, lecz trzymane z pełnym spokojem – Król nie wymachuje siłą dla pokazu, a wyrok zapada tylko wtedy, gdy zawiodły inne środki.',
        },
        {
          name: 'Oparcie tronu z motylami, półksiężycami i sylfami',
          category: 'Tło i architektura',
          meaning:
            'Reprezentuje panowanie nad duchowymi siłami Powietrza (sylfami), intuicyjną głębię księżyca oraz transformację myśli w dojrzałą mądrość.',
        },
        {
          name: 'Błękitna tunika i szary płaszcz ze złotą podszewką',
          category: 'Kolory i światło',
          meaning:
            'Błękit symbolizuje czystość prawa i pragnienie prawdy, neutralna szarość gwarantuje bezstronność, a pomarańczowe złoto ukrywa żywą energię pasji i szlachetności.',
        },
        {
          name: 'Spokojna lewa dłoń na kolanie',
          category: 'Postacie i gesty',
          meaning:
            'Równowaga między aktywnym działaniem (prawa ręka z mieczem) a refleksją i powściągliwością, która nie ulega impulsowi.',
        },
        {
          name: 'Dwa ptaki na niebie i drzewa na wietrze',
          category: 'Przyroda i zwierzęta',
          meaning:
            'Dwa ptaki podkreślają umiejętność rozważenia obu stron sporu, a wiatr poruszający drzewami przypomina o żywiole Powietrza pozostającym pod jego rządami.',
        },
      ],
      colorPaletteMeaning:
        'Chłodne, dostojne błękity, szarość płaszcza i kamienia oraz kremowe chmury oddają powagę sądu i przejrzystość myśli. Głębokie, ciepłe złoto podszewki i rdzawobrązowy kaptur przy twarzy świadczą jednak, że surowa logika Króla jest żywa, świadoma i zakorzeniona w ludzkim sumieniu.',
    },
    generalMeaning: {
      upright: {
        summary:
          'Król Mieczy jest najwyższym wyrazem dojrzałości intelektualnej, dyscypliny umysłu i sprawiedliwej władzy. Podejmuje decyzje w oparciu o fakty, logikę, doświadczenie i zasady etyczne, nie pozwalając, by lęk lub sympatie osobiste zniekształciły osąd. Wskazuje na czas porządkowania złożonych spraw, sięgnięcia po profesjonalną poradę oraz wzięcia pełnej odpowiedzialności za własne słowo.',
        lifeSituation:
          'W codzienności bardzo często oznacza kontakt z szanowanym specjalistą: sędzią, prawnikiem, chirurgiem, profesorem, architektem systemów lub surowym, lecz uczciwym przełożonym. Może też sygnalizować ważną sprawę urzędową, egzamin, audyt lub sytuację, w której sam musisz odegrać rolę bezstronnego arbitra.',
        attitudesAndEnergy:
          'Spokojny autorytet, precyzja mowy, dalekowzroczność, wierność zasadom oraz niezwykła odporność na manipulację i emocjonalny szantaż.',
        shadowOrWarning:
          'Uważaj, aby logika nie wyparła całkowicie serca – człowiek nie jest paragrafem kodeksu. Gdy sprawiedliwość traci ludzką twarz, przemienia się w oschłą surowość, która rani nawet tam, gdzie chciałaby leczyć.',
      },
      reversed: {
        summary:
          'Odwrócony Król Mieczy to jeden z najtrudniejszych cieni Dworu: chłodny tyran, cyniczny manipulator, skorumpowany autorytet lub ktoś wykorzystujący swoją inteligencję, język i stanowisko do zastraszania i kontroli. W mniej drastycznym wymiarze opisuje utratę obiektywizmu, paraliż decyzyjny i nieumiejętność zapanowania nad własnym chaosem.',
        blockagesAndDelays:
          'Rozwój blokuje upór, nadmierny perfekcjonizm, biurokratyczne okrucieństwo albo niesprawiedliwe wyroki ludzi nadużywających władzy.',
        internalVsExternal:
          'Zewnętrznie to konfrontacja z bezdusznym systemem, nieuczciwym prawnikiem lub autorytarnym partnerem/szefem; wewnętrznie – surowy głos krytyka karzący bez litości za każdą niedoskonałość.',
        pathToBalance:
          'Oddziel prawdziwy autorytet od kontroli opartej na strachu. Wróć do fundamentalnych zasad uczciwości, posłuchaj ludzi dotkniętych twoimi decyzjami i nie bój się przyznać do błędu, gdy fakty się zmienią.',
      },
      adviceAndCardOfTheDay: {
        uprightAdvice:
          'Podejdź dziś do problemu jak mądry sędzia: odstaw emocjonalny szum na bok, zbierz twarde dane i wybierz rozwiązanie najbardziej uczciwe długofalowo.',
        reversedAdvice:
          'Nie daj się zastraszyć zimnej manipulacji i sam nie używaj własnej wiedzy jak bata; sprawdź, czy twoje zasady wciąż służą dobru.',
      },
    },
    contextualInterpretations: {
      loveAndRelationships: {
        inRelationship:
          'Relacja oparta na lojalności, przejrzystości, stymulacji intelektualnej i szacunku dla wzajemnej autonomii. Król rzadko obsypuje partnera poetyckimi gestami, lecz potrafi być niezawodnym filarem w kryzysie i dotrzymać każdego danego słowa.',
        single:
          'Możliwość spotkania dojrzałego, szanowanego, niezwykle inteligentnego partnera (często starszego lub na wysokim stanowisku), który oczekuje dojrzałości i szczerości zamiast emocjonalnych gierek.',
        feelingsAndIntentions:
          'Poważne, dobrze przemyślane intencje, kontrolowane uczucia oraz silne poczucie odpowiedzialności; więcej dowodów lojalności w czynach niż w wylewnych słowach.',
        reversed:
          'Emocjonalny chłód, władcza kontrola, nieustanne poprawianie i ocenianie partnera, manipulacja psychiczna albo bolesny brak czułości w relacji.',
      },
      workAndCareer: {
        currentPath:
          'Idealny czas na objęcie funkcji doradczej lub przywódczej, tworzenie strategii, negocjacje najwyższego szczebla, konsultację prawną czy zakończenie zawiłego sporu. Twój autorytet wynika dziś z kompetencji i opanowania.',
        professionsAndRoles:
          'Sędzia, adwokat, polityk, chirurg, naukowiec, profesor, główny architekt, dyrektor finansowy, strateg, audytor, oficer wysokiego szczebla, terapeuta systemowy.',
        reversed:
          'Autorytarny szef, niesprawiedliwe zwolnienie, nadużycie procedur, korupcja, intryga prawna lub brak jasnego przywództwa i chaos organizacyjny.',
      },
      finances: {
        upright:
          'Wyjątkowo sprzyja chłodnemu planowaniu podatkowemu, inwestycjom długoterminowym, dochodzeniu roszczeń prawnych i opanowanemu zarządzaniu budżetem. Dobrze skorzystać z porady certyfikowanego doradcy.',
        reversed:
          'Ryzyko nieuczciwego doradztwa, przegranej sprawy finansowej, kar urzędowych albo kontrolowania bliskich za pomocą pieniędzy.',
      },
      spiritualDevelopment: {
        upright:
          'Ścieżka mistrza rozumu i etyki: jasne rozróżnienie między prawdziwym nauczaniem a iluzją, medytacja uważności i życie w pełnej zgodności z własnym sumieniem.',
        reversed:
          'Sztywny dogmatyzm, wykorzystywanie autorytetu duchowego do narzucania posłuszeństwa lub całkowite zamknięcie na tajemnicę poza logiką.',
      },
      healthAndVitality: {
        vitalityAndSomatics:
          'Wskazuje na konieczność konsultacji u cenionego specjalisty, rzetelnej diagnostyki i konsekwentnego trzymania się planu leczenia. Somatycznie ostrzega przed tłumieniem emocji powodującym sztywność kręgosłupa, karku i nadmierne napięcie układu nerwowego.',
      },
      personAndPlaces: {
        personProfile:
          'Dojrzały, wykształcony, poważny i opanowany mężczyzna (lub osoba o jego energii): doskonały strateg, mentor i obrońca zasad. Sprawiedliwy i lojalny, lecz powściągliwy w okazywaniu wzruszeń; w cieniu bezlitosny i dominujący.',
        placesAndSituations:
          'Sądy najwyższe, parlamenty, uniwersytety, ministerstwa, nowoczesne kancelarie i sale operacyjne; oficjalne rozstrzygnięcia, egzaminy, debaty strategiczne i momenty ustanawiania prawa.',
      },
    },
    esotericCorrespondences: {
      primaryElement: 'Powietrze',
      elementDetail: {
        name: 'Powietrze / Ogień w żywiole Powietrza',
        quality: 'Najwyższa, suwerenna koncentracja i sprawcza moc intelektu',
        explanation:
          'W tradycyjnym podziale Złotego Brzasku Król (Rycerz Thota) reprezentuje ognisty, sprawczy aspekt Powietrza – w ujęciu RWS to pełne mistrzostwo żywiołu Powietrza, łączące bystrość myśli z prawomocnym działaniem.',
      },
      astrology: {
        correspondence: 'Ostatnia dekada Byka do dwóch pierwszych dekad Bliźniąt (ok. 11 maja – 10 czerwca; w systemie RWS również zwierzchnictwo znaków powietrznych – Bliźniąt, Wagi i Wodnika)',
        modalityOrSeason: 'Przełom późnej wiosny i lata oraz chłodna bezstronność żywiołu Powietrza',
        explanation:
          'Znak Bliźniąt obdarza go mistrzostwem słowa i błyskotliwą wszechstronnością, zaś powaga powietrza nadaje mu bezstronną wizję łączącą teorię z etyką.',
      },
      numerology: {
        numberLabel: '14 – Równowaga prawa, doświadczenie i umiar (1 + 4 = 5)',
        explanation:
          'Czternastka rezonuje z Umiarkowaniem Wielkich Arkanów: prawdziwy Król Mieczy potrafi ważyć przeciwstawne siły, by utrzymać porządek i sprawiedliwość nawet w burzliwej zmianie Piątki.',
      },
      kabbalah: {
        pathOrSephira: 'Chochma w Jecirah (Mądrość w Świecie Formowania)',
        hebrewLetterOrWorld: 'Jod (י) Tetragrammatonu — Świat Jecirah (Formowania)',
        explanation:
          'Litera Jod jest ojcem i twórczą iskrą. W Świecie Formowania Chochma tworzy czyste prawo i architekturę sensu, z których wyrasta porządek całego Dworu Mieczy.',
      },
      polarityAndTiming: {
        polarity: 'Yang (aktywna)',
        divinatoryTiming:
          'Stanowcze, oficjalne rozstrzygnięcie w wyznaczonym terminie – często w okresie późnej wiosny lub pod znakiem decyzji sądowych i administracyjnych.',
      },
    },
    archetypesAndMythology: {
      jungianArchetypes: [
        {
          name: 'Mądry Władca / Prawodawca',
          description:
            'Archetyp wewnętrznego autorytetu, który chroni wspólnotę dzięki prawu, dalekowzroczności i osobistej integralności.',
        },
        {
          name: 'Sędzia Sumienia',
          description:
            'Zdolność obiektywnej oceny własnych i cudzych motywów bez popadania w sentymentalizm lub okrucieństwo.',
        },
      ],
      mythologicalParallels: [
        {
          figureOrMyth: 'Król Salomon rozstrzygający spór o dziecko',
          tradition: 'Tradycja biblijna',
          connection:
            'Użycie przenikliwej znajomości ludzkiej natury zamiast siły, aby odkryć prawdę i wymierzyć sprawiedliwy wyrok.',
        },
        {
          figureOrMyth: 'Zeus i Minos jako strażnicy porządku',
          tradition: 'Mitologia grecka',
          connection:
            'Władca niebios i sprawiedliwy król-sędzia reprezentują ład kosmiczny, bez którego społeczeństwo rozpada się w chaos.',
        },
      ],
      culturalAndPsychologicalContext:
        'W psychologii rozwojowej Król Mieczy uosabia dojrzałe Super-Ego – nie karzącego wewnętrznego krytyka, lecz etyczny kompas, który pomaga człowiekowi dotrzymywać obietnic, myśleć samodzielnie i nie ulegać emocjonalnym burzom.',
    },
    practicalGuidance: {
      dailyEnergyWork: [
        'Podejdź dziś do jednej zawiłej sprawy jak strateg: rozpisz na kartce fakty, ryzyka i długofalowe skutki każdej z opcji.',
        'Wyrażaj swoje stanowisko spokojnym, nieco niższym tonem głosu bez nerwowego pośpiechu – pozwól ciszy podkreślić wagę słów.',
        'Jeśli potrzebujesz porady prawnej, lekarskiej lub finansowej, umów się dziś do sprawdzonego autorytetu zamiast szukać odpowiedzi w domysłach.',
        'Wieczorem zadaj sobie jedno pytanie empatyczne: czy moja dzisiejsza sprawiedliwość zostawiła miejsce na ludzką życzliwość?',
      ],
      readingInSpreadTip:
        'Król Mieczy w rozkładzie bardzo często symbolizuje realnego urzędnika, prawnika, sędziego lub lekarza mającego głos decydujący w sprawie. Obok Sprawiedliwości lub Rydwanu zapowiada wygrany spór dzięki faktom; z Diabłem ostrzega przed potężnym, bezwzględnym przeciwnikiem lub manipulacją.',
      reflectionQuestions: [
        'W jakiej dziedzinie mojego życia potrzebuję dziś większej dyscypliny umysłu i etycznej konsekwencji?',
        'Czy moje decyzje opierają się na sprawdzonych faktach, czy na chwilowym nastroju i cudzej presji?',
        'Kiedy ostatni raz pozwoliłem sobie połączyć chłodną uczciwość z życzliwym zrozumieniem?',
        'Czy w relacji z własnym „wewnętrznym sędzią” czuję się chroniony i prowadzony, czy bezlitośnie osądzany?',
        'Jaki autorytet w moim życiu może dziś wnieść najwięcej jasności do mojej obecnej sytuacji?',
      ],
      affirmation:
        'Myślę klarownie, sądzę sprawiedliwie i działam w zgodzie z etyką; łączę siłę rozumu z mądrością serca.',
    },
  },
];
