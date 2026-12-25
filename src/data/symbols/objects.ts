import type { TarotSymbol } from '../../types/symbols';

export const OBJECT_SYMBOLS: TarotSymbol[] = [
  {
    id: 'korona',
    name: 'Korona',
    category: 'przedmioty',
    lead: 'Władza noszona na głowie, czyli tam, gdzie zapada decyzja.',
    meaning:
      'Korony w talii opisują źródło autorytetu. Gwiazdy Cesarzowej to prawo natury, złoto Cesarza to prawo ustanowione, potrójna tiara Kapłana to prawo duchowe, liście na koronach królowych to żywa odpowiedzialność za innych. Korona strącona z Wieży nie należy do nikogo, bo tam pierwszeństwo przypisano sobie bezprawnie.',
    roots:
      'Koronę wywodzi się od wieńca i od promieni słonecznych nad głową władcy. W kabale najwyższa sefira nosi nazwę Keter, „korona”.',
    light: 'Uznanie, samostanowienie, dojrzałe przywództwo, zwieńczenie pracy.',
    shadow: 'Pycha, lęk przed utratą pozycji, ciężar roli.',
    question: 'Nad czym naprawdę sprawuję władzę, a co tylko noszę na pokaz?',
    related: ['berlo', 'tron', 'wieniec'],
    cards: { by: 'detail', pattern: /\bkoron(a|ie|)\b/ },
  },
  {
    id: 'berlo',
    name: 'Berło i jabłko',
    category: 'przedmioty',
    lead: 'Prawo do działania i odpowiedzialność za świat, który się w dłoni trzyma.',
    meaning:
      'Berło jest ręką przedłużoną o wolę, kula całością, nad którą ta wola czuwa. Cesarzowa trzyma berło niedbale, bo jej władza rośnie sama. Cesarz ściska swoje mocno. Jeśli na karcie są oba przedmioty, warto porównać dłonie: jedna nadaje kierunek, druga przyjmuje skutki.',
    roots:
      'Królewskie jabłko z krzyżem symbolizowało chrześcijański świat powierzony władcy. Berło wywodzi się z laski pasterskiej, a w Egipcie towarzyszył jej bicz.',
    light: 'Sprawczość, opieka, umiejętność decydowania za więcej niż jedną osobę.',
    shadow: 'Nadmierna kontrola, zarządzanie zamiast obecności, świat traktowany jak własność.',
    question: 'Czy moja decyzja uwzględnia tych, którzy poniosą jej skutki?',
    related: ['korona', 'tron', 'bulawa'],
    cards: { by: 'detail', pattern: /berlo|globus|jablko/ },
  },
  {
    id: 'tron',
    name: 'Tron',
    category: 'przedmioty',
    lead: 'Miejsce, które trzeba zająć, i postawa, w której łatwo skamienieć.',
    meaning:
      'Rzeźby na tronie są biografią siedzącego: barany i kamień u Cesarza, poduszki i kwiaty u Cesarzowej, motyle u Mieczy, byki i winorośl u Denarów. W „Misterium Tarota” wymiana ozdób tronu opowiada o zmianie rządów: gołębie i księżyce ustępują lwom i słońcom, a wraz z nimi troska ustępuje ekspansji. Pusty lub ciężki tron ostrzega, że urząd przerósł człowieka.',
    roots:
      'Imię bogini Izydy zapisywano znakiem tronu, więc władca siedział symbolicznie na jej kolanach. Tron zawsze oznaczał legitymację, a nie wygodę.',
    light: 'Stabilna pozycja, dojrzałość, spokój kogoś, kto zna swoje miejsce.',
    shadow: 'Sztywność, oddalenie od ludzi, przywiązanie do stanowiska.',
    question: 'Czy to miejsce mi służy, czy ja służę miejscu?',
    related: ['korona', 'kwadrat', 'lew'],
    cards: { by: 'detail', pattern: /\btron\w*/ },
  },
  {
    id: 'miecz',
    name: 'Miecz',
    category: 'przedmioty',
    lead: 'Rozróżnienie: ostrze, które oddziela prawdę od wygody.',
    meaning:
      'Miecz jest obosieczny, bo każda jasna myśl kosztuje także tego, kto ją wypowiada. Sprawiedliwość trzyma go pionowo i jest gotowa zastosować miarę również do siebie. W Małych Arkanach miecze częściej ranią, niż bronią, co dobrze oddaje naturę niespokojnego umysłu. Kierunek ostrza pokazuje, w kogo wymierzono osąd.',
    roots:
      'Excalibur wybierał prawowitego króla, a miecz ognisty strzegł bram raju. W ikonografii świętego Michała miecz oddziela dobro od zła.',
    light: 'Jasność, uczciwa rozmowa, odcięcie tego, co skończone.',
    shadow: 'Okrucieństwo słowa, samokrytyka bez litości, konflikt dla zasady.',
    question: 'Czy to, co chcę powiedzieć, przecina węzeł, czy tylko rani?',
    related: ['waga', 'zywiol-powietrze', 'zasloniete-oczy'],
    cards: { by: 'detail', pattern: /miecz\w*/ },
  },
  {
    id: 'kielich',
    name: 'Kielich',
    category: 'przedmioty',
    lead: 'Naczynie serca: dopiero pustka w środku pozwala coś przyjąć.',
    meaning:
      'Kielich mówi o zdolności odczuwania. Przepełniony oznacza uczucie, które musi się przelać na innych, przewrócony oznacza stratę, zakryty tajemnicę. Umiarkowanie przelewa wodę między dwoma kielichami i ani kropla nie ginie. Tak wygląda dojrzała emocja: krąży, zamiast zalegać.',
    roots:
      'Graal był raz misą, raz kielichem Ostatniej Wieczerzy, a szukano go po to, by uleczyć króla i ziemię. Wcześniej podobną rolę pełniły celtyckie kotły odradzające życie.',
    light: 'Miłość, wdzięczność, twórcza wrażliwość, zdolność przyjmowania.',
    shadow: 'Przelewanie się na wszystkich, uczuciowa pustka, żal po tym, co wylane.',
    question: 'Czym jest teraz wypełnione moje naczynie i czy sam to wybrałem?',
    related: ['zywiol-woda', 'ryba', 'golab'],
    cards: { by: 'detail', pattern: /kielich\w*|puchar\w*|\bwazy\b/ },
  },
  {
    id: 'bulawa',
    name: 'Buława',
    category: 'przedmioty',
    lead: 'Żywe drewno, które wciąż wypuszcza liście: zapał, zanim stanie się dziełem.',
    meaning:
      'Buława w tej talii nie jest narzędziem martwym. Pączki na korze mówią, że energia żyje i może rosnąć w różne strony. Staje się pochodnią, podporą, bronią albo ciężarem, zależnie od liczby i sposobu trzymania. Różdżka w dłoni Maga skupia tę samą siłę w jednym punkcie i sprowadza ją z góry na dół.',
    roots:
      'Laska Aarona zakwitła na znak wybrania, a maczuga Heraklesa po śmierci bohatera miała zapuścić korzenie. W dawnych włoskich taliach odpowiadały jej pałki, bastoni.',
    light: 'Inicjatywa, pomysł z potencjałem, odwaga, spontaniczny wzrost.',
    shadow: 'Rozproszona energia, rywalizacja, przeciążenie cudzymi sprawami.',
    question: 'Co chce teraz przeze mnie wyrosnąć?',
    related: ['zywiol-ogien', 'drzewo', 'laska'],
    cards: { by: 'detail', pattern: /bulaw\w*|rozdzk\w*/ },
  },
  {
    id: 'pentakl',
    name: 'Pentakl i moneta',
    category: 'przedmioty',
    lead: 'Wartość, którą da się wziąć do ręki.',
    meaning:
      'Na monecie wyryto pięcioramienną gwiazdę, znak człowieka z rozpostartymi ramionami. Pieniądz jest w tarocie skupioną pracą, czasem i uwagą, a nie brudną koniecznością. Sposób obchodzenia się z nim mówi wszystko: jeden żongluje, drugi przyciska do serca, trzeci rozdaje na wadze, czwarty cierpliwie wykuwa kolejny.',
    roots:
      'Pentakle służyły w magii renesansowej jako talizmany. We włoskich i hiszpańskich kartach kolor ten nazywa się po prostu monetami. Nazwę pentakle utrwaliła talia z 1909 roku.',
    light: 'Zasoby, rzemiosło, zdrowie, namacalny efekt starań.',
    shadow: 'Skąpstwo, lęk o byt, mierzenie własnej wartości stanem posiadania.',
    question: 'Na co naprawdę wydaję swój czas?',
    related: ['pentagram', 'zywiol-ziemia', 'waga'],
    cards: { by: 'detail', pattern: /pentakl\w*|monet\w*|\bdysk\b/ },
  },
  {
    id: 'klucze',
    name: 'Klucze',
    category: 'przedmioty',
    lead: 'Dostęp, który ktoś musi przekazać, a ktoś umieć przyjąć.',
    meaning:
      'Dwa skrzyżowane klucze leżą u stóp Kapłana. Złoty otwiera to, co duchowe, srebrny to, co ziemskie i nieświadome. Leżą między klęczącymi uczniami, więc może po nie sięgnąć każdy, kto przeszedł naukę. Karta mówi o wiedzy przekazywanej z ręki do ręki, a także o tym, kto stoi na straży i czy ma do tego prawo.',
    roots:
      'Klucze królestwa niebieskiego otrzymał święty Piotr. W starożytności klucze nosiła Hekate, strzegąca rozdroży i przejść.',
    light: 'Nauczyciel, wtajemniczenie, sprawdzona metoda, zaufanie.',
    shadow: 'Monopol na prawdę, tajemnica jako narzędzie władzy, cudze reguły.',
    question: 'Kto ma klucz do tej sprawy i czy na pewno nie ja?',
    related: ['brama', 'zwoj', 'kleczenie'],
    cards: { by: 'detail', pattern: /klucz\w*/ },
  },
  {
    id: 'latarnia',
    name: 'Latarnia i pochodnia',
    category: 'przedmioty',
    lead: 'Światło na jeden krok, niesione własną ręką.',
    meaning:
      'Latarnia Pustelnika oświetla niewiele: najbliższy odcinek ścieżki. To wystarczy, bo celem nie jest oglądanie krajobrazu, tylko niezgubienie siebie. W „Misterium Tarota” Eremita dostaje latarnię razem z prostą szatą i kijem, gdy dawny Głupiec wybiera samotność z własnej woli. Pochodnia Diabła jest odwrócona i zamiast świecić, podpala.',
    roots:
      'Diogenes chodził z latarnią w biały dzień i szukał człowieka. Światło niosła też Hekate, pomagająca Demeter odnaleźć córkę.',
    light: 'Własny rozum, cierpliwe poszukiwanie, przykład dla innych.',
    shadow: 'Ukrywanie wiedzy, samotność z dumy, ogień używany do kontroli.',
    question: 'Co widzę wyraźnie na odległość jednego kroku?',
    related: ['heksagram', 'laska', 'gory'],
    cards: { by: 'detail', pattern: /latarni\w*|pochodni\w*/ },
  },
  {
    id: 'waga',
    name: 'Waga',
    category: 'przedmioty',
    lead: 'Pytanie o miarę: czy to, co daję, odpowiada temu, co biorę.',
    meaning:
      'Sprawiedliwość trzyma szale w lewej dłoni, po stronie serca, a miecz w prawej. Najpierw waży, potem rozstrzyga. Ta sama waga w rękach kupca z Szóstki Denarów budzi czujność, bo mierzy jałmużnę ten, kto ma wszystko. Chrzanowska odróżnia w tym miejscu Sprawiedliwość, która jest jednaka dla każdego, od Prawa, które bywa wygodne dla rządzących.',
    roots:
      'W Egipcie serce zmarłego kładziono na szali przeciw piórku Maat. Wagę nosi Temida, a w chrześcijańskich scenach sądu dusze waży archanioł Michał.',
    light: 'Uczciwy rachunek, równa wymiana, zgoda na skutki własnych czynów.',
    shadow: 'Podwójna miara, drobiazgowe rozliczanie bliskich, dobroczynność z góry.',
    question: 'Jak wyglądałby ten rachunek, gdybym prowadził go w imieniu drugiej strony?',
    related: ['miecz', 'zodiak-waga', 'liczba-6'],
    cards: { by: 'detail', pattern: /\bwag(a|i|)\b/ },
  },
  {
    id: 'lancuch',
    name: 'Łańcuch i więzy',
    category: 'przedmioty',
    lead: 'Niewola, która często trzyma się na zgodzie więźnia.',
    meaning:
      'Obręcze na szyjach postaci z karty Diabła są tak szerokie, że można je zdjąć przez głowę. Więzy w Ósemce Mieczy też są luźne. Tarot powtarza ten szczegół, by oddzielić przymus od nawyku. „Misterium Tarota” opisuje pokusę jako schody: pierwszy krok uchodzi bezkarnie i właśnie dlatego prowadzi do następnego.',
    roots:
      'Prometeusza przykuto do skały za dar ognia, a wilka Fenrira spętała wstążka utkana z rzeczy niemożliwych. Więzy w mitach próbują zatrzymać siłę, której się boimy.',
    light: 'Nazwanie zależności, chwila, w której widać zapięcie.',
    shadow: 'Nałóg, układ podtrzymywany korzyścią, bezradność wyuczona.',
    question: 'Co zyskuję na tym, że to mnie trzyma?',
    related: ['para', 'zasloniete-oczy', 'liczba-6'],
    cards: { by: 'detail', pattern: /lancuch(y|ow)\b|luzn(a petla|ymi wiezami)/ },
  },
  {
    id: 'traba',
    name: 'Trąba',
    category: 'przedmioty',
    lead: 'Wezwanie, którego nie można pomylić z niczym innym.',
    meaning:
      'Dźwięk trąby na Sądzie Ostatecznym budzi postacie zamknięte w trumnach. Nie grozi, tylko woła po imieniu. W życiu odpowiada mu chwila, w której wiadomo już, do czego jest się powołanym, i nie da się tego z powrotem nie wiedzieć.',
    roots:
      'Szofar, barani róg, ogłasza żydowski Nowy Rok i czas rachunku sumienia. Od trąb jerychońskich runęły mury, a w Apokalipsie siedem trąb otwiera kolejne etapy przemiany.',
    light: 'Powołanie, publiczne ogłoszenie, przebudzenie, zjednoczenie rodziny.',
    shadow: 'Zagłuszanie wezwania, strach przed oceną, hałas zamiast treści.',
    question: 'Co woła mnie od lat tym samym głosem?',
    related: ['aniol', 'grob', 'choragiew'],
    cards: { by: 'detail', pattern: /\btrab\w*/ },
  },
  {
    id: 'zwoj',
    name: 'Zwój i księga',
    category: 'przedmioty',
    lead: 'Wiedza zapisana, czyli odłożona do chwili, gdy ktoś dorośnie do lektury.',
    meaning:
      'Kapłanka trzyma zwój do połowy zasłonięty płaszczem i nie proponuje go nikomu, ale też nie zabiera. W narożnikach Koła Fortuny cztery istoty czytają, choć wszystko wokół się obraca. W Trójce Denarów zwój jest planem budowy, a więc wiedzą, która ma się zamienić w kamień.',
    roots:
      'Tora przechowywana jest w zwoju i odczytywana cyklicznie. Thotowi przypisywano księgę zawierającą wszystkie tajemnice, a osiemnastowieczny erudyta Antoine Court de Gébelin uznał, bez dowodów, że jest nią tarot.',
    light: 'Nauka, umowa, plan, tajemnica powierzona we właściwe ręce.',
    shadow: 'Niedopowiedzenie, wiedza książkowa bez praktyki, drobny druk.',
    question: 'Jakiej części tej historii jeszcze nie doczytałem?',
    related: ['klucze', 'zaslona', 'kolumny'],
    cards: { by: 'detail', pattern: /zwoj\w*|ksieg\w*/ },
  },
  {
    id: 'zbroja',
    name: 'Zbroja',
    category: 'przedmioty',
    lead: 'Ochrona, która z czasem może przyrosnąć do skóry.',
    meaning:
      'Cesarz nosi zbroję pod szatą, choć siedzi na tronie. Rządzi, ale nie ufa. Rycerze bez niej nie wyruszyliby w drogę, a Śmierć ma czarny pancerz, bo nikt jej nie zrani ani nie przekona. Otwarta przyłbica jest znakiem dobrej woli i zgody na ryzyko.',
    roots:
      'Święty Paweł zalecał zbroję z wiary i sprawiedliwości. W psychologii Wilhelm Reich nazwał pancerzem charakteru napięcia, które chronią przed uczuciem.',
    light: 'Gotowość, dyscyplina, zdrowa odporność.',
    shadow: 'Ciągła mobilizacja, niedostępność, walka po zakończeniu wojny.',
    question: 'Przed kim jestem uzbrojony, chociaż już nie walczymy?',
    related: ['jezdziec', 'miecz', 'nagosc'],
    cards: { by: 'detail', pattern: /zbroj\w*|pancerz/ },
  },
  {
    id: 'choragiew',
    name: 'Chorągiew',
    category: 'przedmioty',
    lead: 'Wartości wyniesione tak wysoko, żeby inni je zobaczyli.',
    meaning:
      'Biała róża na czarnym sztandarze Śmierci mówi, że koniec niesie życie. Czerwony krzyż na chorągwi anioła zapowiada połączenie przeciwieństw, a pomarańczowy sztandar dziecka na Słońcu to czysta radość istnienia. Chrzanowska przestrzega, że te same piękne hasła, haftowane na rozkaz władców, potrafiły poprowadzić Rydwan na wojnę.',
    roots:
      'Sztandar w bitwie pokazywał, gdzie jest dowódca i czy walka trwa. Biała chorągiew z czerwonym krzyżem to w ikonografii znak zmartwychwstania.',
    light: 'Jawne poglądy, wspólna sprawa, odwaga pokazania, kim się jest.',
    shadow: 'Slogan, przynależność zamiast myślenia, walka o symbol.',
    question: 'Pod jakim hasłem naprawdę idę i kto je napisał?',
    related: ['krzyz', 'jezdziec', 'traba'],
    cards: { by: 'detail', pattern: /choragi\w*|chorag\w*|proporc\w*/ },
  },
  {
    id: 'wieniec',
    name: 'Wieniec',
    category: 'przedmioty',
    lead: 'Zwycięstwo z liści: prawdziwe, ale sezonowe.',
    meaning:
      'Wawrzyn na głowie jeźdźca z Szóstki Buław oznacza uznanie tłumu. Owalny wieniec Świata otacza całą postać i jest raczej łonem lub bramą niż nagrodą. W Siódemce Kielichów na pucharze z wieńcem widnieje czaszka, więc sława ma tam podany termin ważności.',
    roots:
      'Dafne zamieniła się w drzewo laurowe, uciekając przed Apollinem, a bóg uczynił z jego liści znak zwycięzców i poetów. Wieniec bez początku i końca należy też do obrzędów pogrzebowych.',
    light: 'Uznanie, domknięcie etapu, święto wspólnej pracy.',
    shadow: 'Spoczywanie na laurach, głód oklasków, zwycięstwo puste w środku.',
    question: 'Czy zrobiłbym to samo, gdyby nikt nie patrzył?',
    related: ['korona', 'liczba-10', 'taniec'],
    cards: { by: 'detail', pattern: /wieni?e?c\w*|wianki|girland\w*/ },
  },
  {
    id: 'lodz',
    name: 'Łódź i okręt',
    category: 'przedmioty',
    lead: 'Mała przestrzeń bezpieczeństwa na wodzie, której się nie kontroluje.',
    meaning:
      'W Szóstce Mieczy łódź zabiera ludzi na spokojniejszy brzeg, choć miecze płyną razem z nimi. W Trójce Buław okręty wracają lub odpływają z towarem i czeka się na nie z wysokiego brzegu. W Dwójce Denarów statki huśtają się na falach za plecami żonglera, jak interesy, które muszą utrzymać się mimo pogody.',
    roots:
      'Barka Ra płynęła nocą przez zaświaty, arka Noego ocaliła życie, a Wikingów chowano w łodziach. Statek od zawsze łączył podróż handlową z ostatnią.',
    light: 'Przeprawa, pomoc przewoźnika, zysk z odległego przedsięwzięcia.',
    shadow: 'Dryfowanie, ucieczka z całym bagażem, oczekiwanie bez działania.',
    question: 'Co zabieram ze sobą na drugi brzeg, choć mógłbym zostawić?',
    related: ['morze', 'rzeka', 'most'],
    cards: { by: 'detail', pattern: /\blodzi?a?\b|statk\w*|statek|zaglow\w*|przewoznik/ },
  },
  {
    id: 'zaslona',
    name: 'Zasłona',
    category: 'przedmioty',
    lead: 'Informacja, że za tym, co widać, jest coś jeszcze.',
    meaning:
      'Zasłona Kapłanki jest cienka i widać przez nią wodę. Tajemnica nie została więc ukryta złośliwie, tylko czeka na gotowość. Fioletowa kotara za Sprawiedliwością przypomina, że wyrok też opiera się na czymś, czego nie znamy w całości. Odsuwanie zasłony siłą rzadko daje wiedzę, częściej niszczy zaufanie.',
    roots:
      'Napis na posągu bogini w Sais, przekazany przez Plutarcha, głosił, że żaden śmiertelny nie uniósł jej szaty. Zasłona w świątyni jerozolimskiej oddzielała miejsce najświętsze.',
    light: 'Cierpliwość wobec niewiadomej, dyskrecja, dojrzewanie do odpowiedzi.',
    shadow: 'Skrywanie faktów, złudzenie, pozorna głębia.',
    question: 'Czy ta sprawa jest tajna, czy tylko nikt mnie jeszcze nie zapytał?',
    related: ['kolumny', 'granat', 'ksiezyc'],
    cards: { by: 'detail', pattern: /zaslon(a|y)\b|zakryta postac|zamkniety kielich/ },
  },
  {
    id: 'kolo',
    name: 'Koło',
    category: 'przedmioty',
    lead: 'Wszystko się zmienia poza osią.',
    meaning:
      'Na obwodzie koła raz jest się na górze, raz na dole, a w środku panuje spokój. Najstarsza rada tej karty brzmi więc: zbliż się do osi. „Misterium Tarota” dzieli całe Wielkie Arkana na obroty koła. Pierwszy jest poznawaniem świata, drugi rozwojem wewnętrznym, trzeci zaczyna się za Światem. Ten sam motyw łączy autorka z kołem wcieleń.',
    roots:
      'Rota Fortunae opisał w VI wieku Boecjusz, a średniowieczne miniatury pokazywały na kole królów wschodzących i spadających. Buddyjskie koło samsary opowiada o cyklu narodzin i śmierci.',
    light: 'Pomyślny obrót, właściwy moment, zgoda na cykl.',
    shadow: 'Powtarzanie tego samego błędu, zrzucanie winy na los.',
    question: 'Co w tej karuzeli pozostaje niezmiennie moje?',
    related: ['sfinks', 'liczba-10', 'wieniec'],
    cards: { by: 'detail', pattern: /\bkol(o|em)\b|piersc\w*/ },
  },
  {
    id: 'laska',
    name: 'Laska i tobołek',
    category: 'przedmioty',
    lead: 'Wszystko, co wędrowiec uznał za warte niesienia.',
    meaning:
      'Głupiec niesie na kiju małą sakwę, w której według wielu komentatorów mieszczą się cztery żywioły. Pustelnik zostawił sobie samą laskę, a wędrowiec z Ósemki Kielichów odszedł od ośmiu pełnych naczyń. Droga w tarocie polega na zamianie bagażu na oparcie. U Chrzanowskiej do sakwy trafiają doświadczenia, także te jeszcze niezrozumiane.',
    roots:
      'Kij i torba to znaki pielgrzyma do Composteli. Laska Mojżesza rozdzieliła morze, a laska Hermesa otwierała drogę do zaświatów.',
    light: 'Samodzielność, prostota, doświadczenie, na którym można się oprzeć.',
    shadow: 'Ciężar pamięci, włóczęga bez celu, odmowa przyjęcia pomocy.',
    question: 'Co z mojego bagażu jest oparciem, a co tylko waży?',
    related: ['droga', 'latarnia', 'bulawa'],
    cards: { by: 'detail', pattern: /tobolek|\blaska\b|kij pielgrzyma|zerdzi/ },
  },
];

export const SIGN_SYMBOLS: TarotSymbol[] = [
  {
    id: 'lemniskata',
    name: 'Lemniskata',
    category: 'znaki',
    lead: 'Leżąca ósemka: obieg, w którym nic się nie gubi.',
    meaning:
      'Ten sam znak unosi się nad Magiem i nad kobietą z karty Mocy. U niego oznacza wolę, która czerpie z niewyczerpanego źródła, u niej łagodność, która się nie męczy. W Dwójce Denarów jest zieloną wstążką spinającą dwie monety. Pokazuje wtedy, że równowaga to ruch między dwiema stronami, a nie punkt pośrodku.',
    roots:
      'Znak nieskończoności wprowadził do matematyki John Wallis w 1655 roku. W tarocie marsylskim w jego miejscu widać kapelusz o falistym rondzie.',
    light: 'Niewyczerpany zasób, płynna wymiana, talent w obiegu.',
    shadow: 'Zapętlenie, obietnice bez końca, brak odpoczynku.',
    question: 'Skąd wraca do mnie energia, którą wydaję?',
    related: ['taniec', 'liczba-8', 'kolo'],
    cards: { by: 'detail', pattern: /lemniskat\w*|nieskonczonosc\w*/ },
  },
  {
    id: 'krzyz',
    name: 'Krzyż',
    category: 'znaki',
    lead: 'Punkt, w którym to, co wieczne, przecina to, co codzienne.',
    meaning:
      'Krzyż ma w talii wiele odmian. Równoramienny na piersi Kapłanki godzi cztery strony świata, ankh Cesarza oznacza życie, potrójny krzyż Kapłana trzy poziomy władzy, a tau Wisielca dobrowolne zatrzymanie. Zawsze chodzi o spotkanie pionu z poziomem, czyli sensu z obowiązkiem.',
    roots:
      'Znak krzyża jest starszy od chrześcijaństwa i występował jako symbol słońca i czterech stron. Egipski ankh trzymali w dłoniach bogowie. Krzyż tau przyjął jako swój znak święty Franciszek.',
    light: 'Zgoda na odpowiedzialność, orientacja, połączenie wiary z życiem.',
    shadow: 'Męczeństwo na pokaz, ciężar wzięty za kogoś, rozdarcie.',
    question: 'Gdzie mój sens przecina się z moim obowiązkiem?',
    related: ['choragiew', 'splecione-nogi', 'liczba-4'],
    cards: { by: 'detail', pattern: /krzyz\b|krzyz(em|a)\b/ },
  },
  {
    id: 'trojkat',
    name: 'Trójkąt',
    category: 'znaki',
    lead: 'Najmniejszy kształt, który sam się nie przewraca.',
    meaning:
      'Trójkąt wpisany w kwadrat na piersi anioła Umiarkowania to duch zamieszkujący materię. U Wisielca ułożone za plecami ramiona tworzą trójkąt odwrócony, a więc wodę i przyjmowanie. Kierunek wierzchołka jest wskazówką: ku górze dążenie, ku dołowi zstępowanie.',
    roots:
      'W alchemii trójkąt z wierzchołkiem w górę oznaczał ogień, w dół wodę, a przekreślone poprzeczką powietrze i ziemię. W chrześcijaństwie jest znakiem Trójcy.',
    light: 'Twórcza całość, trzecie rozwiązanie, stabilny zespół.',
    shadow: 'Układ, w którym ktoś trzeci przejmuje rozmowę dwojga.',
    question: 'Jaki trzeci punkt widzenia ustabilizowałby ten spór?',
    related: ['liczba-3', 'kwadrat', 'heksagram'],
    cards: { by: 'detail', pattern: /trojkat\w*/ },
  },
  {
    id: 'kwadrat',
    name: 'Kwadrat i sześcian',
    category: 'znaki',
    lead: 'Ład, na którym można postawić dom i w którym można się zamknąć.',
    meaning:
      'Cesarz siedzi na kamiennym sześcianie, bo jego rolą jest trwałość. Postać z karty Diabła przysiadła na bryle uciętej w połowie: to pół prawdy podane jako całość. Kwadrat w zapięciu płaszcza Sprawiedliwości łączy się z kołem i mówi, że prawo ma służyć życiu.',
    roots:
      'Najświętsze miejsce świątyni jerozolimskiej miało kształt sześcianu, podobnie jak Kaaba w Mekce. Kwadratura koła była dla alchemików obrazem pogodzenia ziemi z niebem.',
    light: 'Fundament, porządek, uczciwa struktura.',
    shadow: 'Skostnienie, przepis ważniejszy od człowieka, wygodna półprawda.',
    question: 'Która z moich zasad jest fundamentem, a która już tylko ścianą?',
    related: ['liczba-4', 'tron', 'trojkat'],
    cards: { by: 'detail', pattern: /kwadrat\w*|szescian\w*|szachownic\w*/ },
  },
  {
    id: 'pentagram',
    name: 'Pentagram',
    category: 'znaki',
    lead: 'Człowiek z rozpostartymi ramionami: cztery żywioły i duch, który nimi kieruje.',
    meaning:
      'Gwiazda zwrócona jednym wierzchołkiem w górę stawia ducha ponad materią i w tej postaci zdobi monety Denarów. Odwrócona na czole Diabła pokazuje porządek przewrócony: popędy na górze, rozum na dole. Znak jest ten sam, zmienia się tylko hierarchia.',
    roots:
      'Pitagorejczycy rozpoznawali się po pentagramie i cenili ukryty w nim złoty podział. W średniowieczu nosił go na tarczy sir Gawain jako znak pięciu cnót.',
    light: 'Harmonia ciała i zamiaru, ochrona, zdrowie.',
    shadow: 'Odwrócone priorytety, przyjemność na miejscu sensu.',
    question: 'Co stoi dziś na samym szczycie mojej gwiazdy?',
    related: ['pentakl', 'liczba-5', 'heksagram'],
    cards: { by: 'detail', pattern: /pentagram\w*|piecioramienn\w*|\bpentakl\b/ },
  },
  {
    id: 'heksagram',
    name: 'Gwiazda sześcioramienna',
    category: 'znaki',
    lead: 'Dwa trójkąty w uścisku: to, co na górze, i to, co na dole.',
    meaning:
      'Świeci w latarni Pustelnika i mówi, że mądrość powstaje ze spotkania dążenia z przyjmowaniem. Jej sens streszcza zasada „jak w górze, tak na dole”, którą „Misterium Tarota” wymienia wśród praw pozwalających w ogóle czytać karty: układ na stole odzwierciedla układ sił w życiu, choć nie jest z nim tożsamy.',
    roots:
      'Znak ten nazywano pieczęcią Salomona. Jako symbol judaizmu upowszechnił się dopiero w czasach nowożytnych. W alchemii łączył trójkąty ognia i wody.',
    light: 'Pogodzenie sprzeczności, prowadzenie, mądrość praktyczna.',
    shadow: 'Szukanie jedności na siłę, znaczenia widziane wszędzie.',
    question: 'Jak to, co dzieje się na zewnątrz, odbija to, co dzieje się we mnie?',
    related: ['latarnia', 'trojkat', 'liczba-6'],
    cards: { by: 'detail', pattern: /szescioramienn\w*|jak w gorze/ },
  },
  {
    id: 'jod',
    name: 'Krople jod',
    category: 'znaki',
    lead: 'Iskry łaski w kształcie najmniejszej litery hebrajskiej.',
    meaning:
      'Złote krople lub listki spadają z Księżyca, Wieży i kilku asów. Wyglądają jak deszcz albo liście, a są literą jod, od której zaczyna się imię Boga. Obecne nawet przy katastrofie Wieży oznaczają, że wstrząsowi towarzyszy dar, choć widać go później.',
    roots:
      'Jod to dziesiąta litera alfabetu hebrajskiego i początek tetragramu JHVH. Oznacza dłoń. Na karcie Wieży jest ich dwadzieścia dwie, tyle co liter i Wielkich Arkanów.',
    light: 'Błogosławieństwo, natchnienie, sens ukryty w szczególe.',
    shadow: 'Pomoc niezauważona, bo przyszła w nieoczekiwanej formie.',
    question: 'Jaki drobny dar spadł na mnie razem z tym kłopotem?',
    related: ['dlon-z-chmury', 'blyskawica', 'ksiezyc'],
    cards: { by: 'detail', pattern: /\bjod\w*/ },
  },
  {
    id: 'tetramorf',
    name: 'Cztery istoty',
    category: 'znaki',
    lead: 'Człowiek, orzeł, lew i byk: straż czterech narożników świata.',
    meaning:
      'Na Kole Fortuny cztery istoty dopiero się uczą i trzymają księgi. Na karcie Świata ksiąg już nie ma, bo wiedza stała się częścią nich samych. Odpowiadają żywiołom i stałym znakom zodiaku: Wodnikowi, Skorpionowi, Lwu i Bykowi. Razem mówią, że spełnienie wymaga wszystkich czterech stron, również tej zaniedbanej.',
    roots:
      'Opisał je prorok Ezechiel, a po nim autor Apokalipsy. W chrześcijaństwie stały się znakami ewangelistów: Mateusza, Jana, Marka i Łukasza.',
    light: 'Pełnia, stabilne oparcie, cierpliwa nauka.',
    shadow: 'Brak jednego z żywiołów, który przechyla całość.',
    question: 'Której z czterech stron nie zaprosiłem do tej decyzji?',
    related: ['orzel', 'lew', 'byk'],
    cards: { by: 'detail', pattern: /cztery (uskrzydlone )?istoty/ },
  },
  {
    id: 'aureola',
    name: 'Aureola',
    category: 'znaki',
    lead: 'Światło, które widać dopiero po zatrzymaniu.',
    meaning:
      'Wisielec ma wokół głowy złoty krąg, chociaż z punktu widzenia świata poniósł porażkę. Poświata nie jest nagrodą za cierpienie, tylko oznaką zrozumienia, do którego doszedł. Blask wokół dłoni asów mówi o tym samym: rzecz pochodzi z innego porządku niż zysk i strata.',
    roots:
      'Świetlisty nimb nosili Helios i Mitra, zanim przyjęła go sztuka buddyjska i chrześcijańska. W ikonach złote tło oznacza światło, które nie rzuca cienia.',
    light: 'Oświecenie, natchnienie, godność w trudnym położeniu.',
    shadow: 'Poza świętości, chęć bycia podziwianym za poświęcenie.',
    question: 'Co zrozumiałem dopiero wtedy, gdy przestałem się szarpać?',
    related: ['slonce', 'aniol', 'kolor-zolty'],
    cards: { by: 'detail', pattern: /aureol\w*|\baura\b|poswiat\w*/ },
  },
];
