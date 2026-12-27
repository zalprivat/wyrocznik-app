import type { TarotSymbol } from '../../types/symbols';

export const NATURE_SYMBOLS: TarotSymbol[] = [
  {
    id: 'slonce',
    name: 'Słońce',
    category: 'przyroda',
    lead: 'Świadomość, która daje życie wszystkiemu, na co pada.',
    meaning:
      'Słońce wędruje przez Wielkie Arkana i warto śledzić jego położenie. Za plecami Głupca dopiero wschodzi, nad Kochankami stoi w zenicie, za Śmiercią ukazuje się między wieżami, a na karcie XIX wypełnia całe niebo. To opowieść o tym, jak człowiek stopniowo zaczyna widzieć siebie wyraźnie.',
    roots:
      'Ra płynął łodzią przez noc, Helios powoził rydwanem, a w Rzymie 25 grudnia obchodzono narodziny Słońca Niezwyciężonego. Alchemia przypisała Słońcu złoto i pierwiastek czynny.',
    light: 'Jasność, zdrowie, sukces, który nie musi niczego udowadniać, ciepło w relacjach.',
    shadow: 'Oślepienie własnym blaskiem, wymuszony optymizm, wypalenie.',
    question: 'Co w mojej sytuacji zyskałoby na pełnym świetle?',
    related: ['ksiezyc', 'lew', 'planeta-slonce'],
    cards: { by: 'detail', pattern: /\bslonc\w*|sloneczny krzyz|krzyz sloneczny|zloty swit/ },
  },
  {
    id: 'ksiezyc',
    name: 'Księżyc',
    category: 'przyroda',
    lead: 'Światło odbite: zmienne, łagodne i nie do końca godne zaufania.',
    meaning:
      'Księżyc nie świeci sam, tylko oddaje blask Słońca. Dlatego oznacza wiedzę pośrednią: sny, przeczucia, nastroje, pamięć ciała. W tarocie sierp leży u stóp Kapłanki, która panuje nad zmiennością, a wschodzi nad ścieżką karty XVIII, gdzie wędrowiec sam musi odróżnić kształt od złudzenia.',
    roots:
      'Trzy fazy łączono z trzema postaciami bogini: Artemidą, Selene i Hekate. Pierwsze kalendarze liczyły czas według Księżyca, stąd związek słów „miesiąc” i „miesiączka”.',
    light: 'Wrażliwość, płodny okres wyobraźni, zaufanie do rytmu, a nie do planu.',
    shadow: 'Niepokój, domysły brane za fakty, huśtawka nastrojów, coś niedopowiedzianego.',
    question: 'Co wiem naprawdę, a co tylko sobie dopowiadam?',
    related: ['slonce', 'rak', 'planeta-ksiezyc'],
    cards: { by: 'detail', pattern: /ksiezyc\w*|polksiezyc\w*/ },
  },
  {
    id: 'gwiazda',
    name: 'Gwiazda',
    category: 'przyroda',
    lead: 'Punkt orientacyjny widoczny dopiero wtedy, gdy zrobi się ciemno.',
    meaning:
      'Gwiazda nie rozświetla drogi, tylko pokazuje kierunek. Tym różni się od Słońca: nie usuwa nocy, lecz pozwala przez nią przejść. Osiem ramion wiąże ją z odnową i rytmem Wenus. W „Misterium Tarota” Gwiazda uczy po katastrofie Wieży rozmowy z własnymi uczuciami, bez dzielenia ich na dobre i złe.',
    roots:
      'Ośmioramienna gwiazda była znakiem Isztar. Żeglarze trzymali się Gwiazdy Polarnej, a Mędrcy gwiazdy betlejemskiej.',
    light: 'Nadzieja, natchnienie, powrót zaufania, szczerość wobec siebie.',
    shadow: 'Zwątpienie, ideał tak odległy, że zniechęca, marzenie bez kroku.',
    question: 'Co pozostaje moim kierunkiem, nawet gdy nie widzę drogi?',
    related: ['heksagram', 'pentagram', 'planeta-wenus'],
    cards: { by: 'detail', pattern: /gwiazd\w*|gwiezdzisty/ },
  },
  {
    id: 'chmury',
    name: 'Chmury',
    category: 'przyroda',
    lead: 'Granica między światem widzialnym a tym, z którego przychodzą dary i burze.',
    meaning:
      'Jasny obłok przy asach i aniołach jest zasłoną, za którą dzieje się coś większego. Postrzępione, szare chmury nad Mieczami pokazują stan umysłu: gonitwę myśli, spór, smutek. W Siódemce Kielichów z obłoku wyrastają pragnienia, czyli rzeczy, które mają kształt, lecz jeszcze nie mają ciężaru.',
    roots:
      'Bóg Starego Testamentu prowadził lud w słupie obłoku, a Zeusa nazywano gromadzącym chmury. Obłok zakrywał bóstwo, bo jego pełnego widoku człowiek by nie zniósł.',
    light: 'Natchnienie, wyższy porządek, zapowiedź zmiany pogody.',
    shadow: 'Zamęt, przygnębienie, projekcje, obiecywanie sobie zbyt wiele.',
    question: 'Czy to jest gotowa rzecz, czy na razie tylko kształt chmury?',
    related: ['dlon-z-chmury', 'deszcz-i-snieg', 'ptak'],
    cards: { by: 'detail', pattern: /chmur\w*|obloki?\w*/ },
  },
  {
    id: 'blyskawica',
    name: 'Piorun',
    category: 'przyroda',
    lead: 'Prawda, która nie negocjuje terminu.',
    meaning:
      'Złoty piorun strąca koronę z Wieży w jednej chwili. Jest gwałtowny, ale trafia w to, co wzniesiono na fałszywym założeniu. „Misterium Tarota” zaczyna od pioruna całą drogę Głupca: drzewo przed jaskinią staje w ogniu i człowiek musi ruszyć w świat. Z lęku przed błyskawicą rodzi się wiedza.',
    roots:
      'Piorun trzymali Zeus, Perun, Thor i Indra, czyli bogowie władzy nad niebem. Drzewo rażone gromem uważano u Słowian za naznaczone świętością.',
    light: 'Nagłe zrozumienie, uwolnienie, koniec udawania.',
    shadow: 'Wstrząs odwlekany przez opór, chaos, naprawianie tego, co trzeba opuścić.',
    question: 'Jaka oczywistość wyszłaby na jaw, gdyby na sekundę zrobiło się całkiem jasno?',
    related: ['wieza', 'zywiol-ogien', 'korona'],
    cards: { by: 'detail', pattern: /piorun\w*/ },
  },
  {
    id: 'deszcz-i-snieg',
    name: 'Deszcz i śnieg',
    category: 'przyroda',
    lead: 'Smutek, który spada z góry i z czasem użyźnia ziemię.',
    meaning:
      'Ukośny deszcz za przebitym sercem Trójki Mieczy to płacz całego świata, nie tylko człowieka. Śnieg Piątki Denarów jest zimniejszy, bo oddziela od domu i od innych ludzi. Oba zjawiska mijają. Karty pokazują pogodę, a nie klimat.',
    roots:
      'W kulturach rolniczych deszcz był błogosławieństwem, a zimę tłumaczono żałobą Demeter po córce. Stąd podwójny sens opadów: strata, a zarazem przygotowanie do wiosny.',
    light: 'Uczucie, któremu pozwolono płynąć, oczyszczenie, prośba o schronienie.',
    shadow: 'Zamrożone emocje, duma, która nie pozwala zapukać do drzwi.',
    question: 'Czy pozwalam temu smutkowi po prostu się wypadać?',
    related: ['chmury', 'gory', 'kolor-szary'],
    cards: { by: 'detail', pattern: /deszcz\w*|sniez\w*|osniez\w*/ },
  },
  {
    id: 'gory',
    name: 'Góry',
    category: 'przyroda',
    lead: 'To, co wymaga wysiłku i nagradza widokiem.',
    meaning:
      'Góry w tle są zapowiedzią: przed Głupcem stoją dopiero w oddali, a Pustelnik już na nich mieszka. Ich barwa niesie dodatkową informację. Czerwone skały Cesarza to wola i surowość, ośnieżone szczyty to samotne poznanie, błękitne wzgórza to cel duchowy widziany z daleka.',
    roots:
      'Mojżesz przyjął Prawo na Synaju, bogowie Grecji mieszkali na Olimpie, a hinduska góra Meru była osią świata. Szczyt wszędzie oznaczał miejsce, gdzie ziemia dotyka nieba.',
    light: 'Ambicja, dojrzałość, dystans, cel wart wspinaczki.',
    shadow: 'Osamotnienie, przeszkoda wyolbrzymiona odległością, chłód.',
    question: 'Która góra jest naprawdę moja, a na którą wchodzę dla cudzych oczu?',
    related: ['przepasc', 'droga', 'latarnia'],
    cards: { by: 'detail', pattern: /\bgor(a|y|om|ami|skie|skich)\b|wzgorz(a|u)\b|szczyty\b/ },
  },
  {
    id: 'rzeka',
    name: 'Rzeka i strumień',
    category: 'przyroda',
    lead: 'Uczucie w ruchu: wciąż to samo koryto, nigdy ta sama woda.',
    meaning:
      'Rzeka łączy odległe miejsca karty, więc mówi o ciągłości. Wypływa spod szat Kapłanki i według wielu komentatorów płynie dalej przez kolejne arkana. Za Cesarzem jest wąska, bo zepchnął uczucia na margines. Za Śmiercią niesie łódź i przypomina o przejściu.',
    roots:
      'Przez Styks przewoził Charon, Jordan był granicą Ziemi Obiecanej, a Ganges do dziś obmywa z win. Heraklit nauczał, że nie sposób dwa razy wejść do tej samej rzeki.',
    light: 'Płynność, naturalny bieg spraw, przebaczenie, żyzny grunt.',
    shadow: 'Uczucie bez brzegów albo koryto, które wyschło, opór wobec nurtu.',
    question: 'Gdzie płynę pod prąd tylko z przyzwyczajenia?',
    related: ['morze', 'most', 'zywiol-woda'],
    cards: { by: 'detail', pattern: /rzek\w*|strumie(n|nie)\b|strumieniem|strumyk/ },
  },
  {
    id: 'morze',
    name: 'Morze i sadzawka',
    category: 'przyroda',
    lead: 'Nieświadomość: głęboka, słona i pełna życia, którego nie widać z brzegu.',
    meaning:
      'Stan wody jest barometrem uczuć. Spokojna tafla oznacza zgodę z sobą, fale oznaczają emocje silniejsze od planu. Król Kielichów zasiada pośrodku wzburzonego morza i nie ma mokrych stóp, co można czytać i jako mistrzostwo, i jako odcięcie. Sadzawka Księżyca jest mała, lecz wychodzi z niej to, co najstarsze.',
    roots:
      'W babilońskim eposie świat powstał z ciała Tiamat, słonego morza. Dla Junga morze było najczęstszym sennym obrazem nieświadomości zbiorowej.',
    light: 'Głębia, wyobraźnia, spokój po sztormie, podróż do źródeł uczuć.',
    shadow: 'Zalanie emocjami, dryfowanie, tonięcie w cudzych sprawach.',
    question: 'Jak wygląda dziś powierzchnia i co pod nią płynie?',
    related: ['lodz', 'ryba', 'zywiol-woda'],
    cards: { by: 'detail', pattern: /\bmorz\w*|sadzawk\w*|\bfal(e|ach)\b|gladka woda|nad brzegiem|tafli/ },
  },
  {
    id: 'ogrod',
    name: 'Ogród',
    category: 'przyroda',
    lead: 'Natura, z którą człowiek zawarł umowę.',
    meaning:
      'Ogród różni się od łąki płotem i troską. W tarocie oznacza efekt powtarzanej uwagi: związku, domu, umiejętności. Za Asem Denarów widać go przez bramę, jeszcze jako obietnicę. W Dziewiątce Denarów można już w nim mieszkać. Dziecko ze Słońca wyjeżdża zza ogrodowego muru, bo szczęście w pewnej chwili przestaje potrzebować ogrodzenia.',
    roots:
      'Perskie słowo oznaczające ogrodzony park dało Europie „paradyż”. Zamknięty ogród z Pieśni nad Pieśniami stał się w średniowieczu znakiem Marii.',
    light: 'Rozkwit, dobrobyt, przyjemność zasłużona pracą, dbałość o otoczenie.',
    shadow: 'Złota klatka, zaniedbanie, piękno oglądane w samotności.',
    question: 'Co w moim życiu potrzebuje podlewania, a co przycięcia?',
    related: ['roza', 'mur', 'brama'],
    cards: { by: 'detail', pattern: /ogrod\w*|\blak(a|i)\b|winnica/ },
  },
  {
    id: 'drzewo',
    name: 'Drzewo',
    category: 'przyroda',
    lead: 'Oś, która jednocześnie sięga korzeniami w dół i gałęziami w górę.',
    meaning:
      'Za Kochankami rosną dwa drzewa: Poznania z wężem i Życia z płomieniami. Wybór między nimi jest właściwym tematem tej karty. Wisielec zawisł na żywym drewnie, które wypuszcza liście, więc jego zatrzymanie nie jest śmiercią. Drzewa zgięte wiatrem w dworze Mieczy pokazują siłę myśli, która potrafi i poruszać, i łamać.',
    roots:
      'Odyn wisiał dziewięć nocy na jesionie Yggdrasil i zdobył runy. Kabaliści rozpisali strukturę świata na Drzewo Życia o dziesięciu sefirotach.',
    light: 'Wzrost, zakorzenienie, rodzina, cierpliwe dojrzewanie.',
    shadow: 'Odcięcie od korzeni, sztywność, owoc zerwany za wcześnie.',
    question: 'Skąd czerpię i dokąd rosnę?',
    related: ['waz', 'krzyz', 'bulawa'],
    cards: { by: 'detail', pattern: /drzew(o|a|em|ie)\b|szubienica|krzew|zagajnik/ },
  },
  {
    id: 'przepasc',
    name: 'Przepaść',
    category: 'przyroda',
    lead: 'Miejsce, w którym kończy się plan, a zaczyna zaufanie.',
    meaning:
      'Głupiec nie patrzy pod nogi i dlatego karta działa na widza jak napięta cięciwa. Przepaść jest ryzykiem, ale też jedynym miejscem, z którego widać całą dolinę. W książce Chrzanowskiej ziemia dosłownie rozstępuje się pod człowiekiem i ten upadek rozpoczyna jego drogę do mądrości. To, co wygląda na koniec, bywa początkiem opowieści.',
    roots:
      'Skok w otchłań znany jest z mitu o Ikarze, z wtajemniczeń szamańskich i z filozofii Kierkegaarda, który pisał o skoku wiary.',
    light: 'Odwaga początku, otwarta przyszłość, zerwanie z bezpieczną rutyną.',
    shadow: 'Lekkomyślność albo zastygnięcie na krawędzi przez całe lata.',
    question: 'Czego potrzebuję, żeby zrobić ten krok z otwartymi oczami?',
    related: ['pies', 'gory', 'liczba-0'],
    cards: { by: 'detail', pattern: /przepasc|spadajace postaci|wyzsza pozycja/ },
  },
  {
    id: 'roza',
    name: 'Róża',
    category: 'przyroda',
    lead: 'Piękno z kolcami: miłość, która kosztuje, i tajemnica, której się nie rozgłasza.',
    meaning:
      'Kolor róży zmienia jej sens. Biała w dłoni Głupca i na chorągwi Śmierci oznacza czystość zamiaru oraz odrodzenie. Czerwona nad Magiem i na girlandzie Mocy mówi o pragnieniu, które dojrzało. Kiedy obie barwy występują razem z lilią, karta łączy namiętność z duchowym ładem.',
    roots:
      'Czerwień róży miała pochodzić od krwi Afrodyty śpieszącej do Adonisa. Różę zawieszano nad stołem na znak, że rozmowa zostaje między obecnymi, stąd zwrot sub rosa. Różokrzyżowcy umieścili ją w centrum krzyża.',
    light: 'Miłość, dojrzała uroda, dyskrecja, radość z tego, co rozkwitło.',
    shadow: 'Zraniona duma, zazdrość, piękno na pokaz, kolce zamiast granic.',
    question: 'Co jest dla mnie na tyle cenne, że godzę się na kolce?',
    related: ['lilia', 'ogrod', 'kolor-czerwony'],
    cards: { by: 'detail', pattern: /\broz(a|e|y|ami)\b/ },
  },
  {
    id: 'lilia',
    name: 'Lilia',
    category: 'przyroda',
    lead: 'Czystość, która wyrosła z mulistego dna.',
    meaning:
      'Lilia stoi zwykle obok róży i studzi jej żar. U stóp Maga przypomina, że wola potrzebuje uczciwej intencji. U akolitów Kapłana dzieli z różą dwie drogi do świętości: przez uczucie i przez wyrzeczenie. Lilie wodne w dworze Kielichów mówią o uczuciach, które mimo głębokiego dna otwierają się ku światłu.',
    roots:
      'Biała lilia towarzyszy archaniołowi Gabrielowi w scenach Zwiastowania. Egipski lotos, zamykający się na noc i otwierający rano, oznaczał codzienne odradzanie się świata.',
    light: 'Szczerość, spokój, uduchowienie, przebaczenie.',
    shadow: 'Moralna wyższość, chłód, wstyd wobec własnych pragnień.',
    question: 'Jaką intencję mogę wypowiedzieć na głos bez zażenowania?',
    related: ['roza', 'kolor-bialy', 'rzeka'],
    cards: { by: 'detail', pattern: /\blili(a|e|i)\b/ },
  },
  {
    id: 'slonecznik',
    name: 'Słonecznik',
    category: 'przyroda',
    lead: 'Wierność światłu: roślina, która wie, w którą stronę się obrócić.',
    meaning:
      'Cztery słoneczniki wyglądają zza muru na karcie Słońca, lecz zwracają się ku dziecku, a nie ku tarczy na niebie. Dziecko stało się więc samo źródłem światła. Królowa Buław trzyma słonecznik jak berło, bo jej władza polega na dodawaniu innym blasku.',
    roots:
      'Słonecznik przybył do Europy z Ameryki w XVI wieku. Szybko połączono go z nimfą Klytią, która z miłości do Heliosa zamieniła się w kwiat śledzący jego drogę.',
    light: 'Pogoda ducha, lojalność, witalność, zdrowa pewność siebie.',
    shadow: 'Uzależnienie od podziwu, obracanie się tam, gdzie akurat świeci.',
    question: 'Co jest dla mnie słońcem i czy to na pewno moje własne?',
    related: ['slonce', 'dziecko', 'kot'],
    cards: { by: 'detail', pattern: /slonecznik\w*/ },
  },
  {
    id: 'winorosl',
    name: 'Winorośl i plony',
    category: 'przyroda',
    lead: 'Owoc cierpliwości, z którego można zrobić i wino, i ucztę, i nałóg.',
    meaning:
      'Kiście na szacie Króla Denarów i w ogrodzie Dziewiątki oznaczają dobrobyt, który dojrzewał latami. W Trójce Kielichów plony leżą pod stopami tancerek, bo przyszedł czas świętowania. Ten sam owoc na ogonie postaci z karty Diabła pokazuje przyjemność, która przejęła kierownicę.',
    roots:
      'Winorośl należała do Dionizosa, boga ekstazy i teatru, a w Ewangelii Jana Jezus nazywa siebie krzewem winnym. W obu tradycjach wino przemienia: raz ku wspólnocie, raz ku szaleństwu.',
    light: 'Obfitość, uczta, zysk z dawnych starań, przyjemność w dobrej mierze.',
    shadow: 'Nadmiar, uzależnienie, odpoczynek, który stał się ucieczką.',
    question: 'Czy ta przyjemność mnie karmi, czy znieczula?',
    related: ['granat', 'ogrod', 'kielich'],
    cards: { by: 'detail', pattern: /winogron\w*|winorosl\w*|winnica|\bplony\b|girlanda z owocow/ },
  },
  {
    id: 'granat',
    name: 'Granat',
    category: 'przyroda',
    lead: 'Owoc wielu ziaren, który wiąże z miejscem, gdzie się go spróbowało.',
    meaning:
      'Granaty zdobią zasłonę Kapłanki i suknię Cesarzowej. U pierwszej są zamknięte za progiem i oznaczają wiedzę, której nie zdobywa się bez skutków. U drugiej wychodzą na światło jako płodność. Dwie karty stojące obok siebie pokazują w ten sposób ziarno ukryte i ziarno, które dało plon.',
    roots:
      'Persefona zjadła w podziemiu kilka ziaren granatu i odtąd musiała tam co roku wracać. W tradycji żydowskiej liczba ziaren odpowiada przykazaniom, a owoce te zdobiły kolumny świątyni Salomona.',
    light: 'Płodność, twórcza tajemnica, związek zawarty świadomie.',
    shadow: 'Zobowiązanie przyjęte bez czytania warunków, sekret, który ciąży.',
    question: 'Na co się zgadzam, biorąc pierwszy kęs?',
    related: ['zaslona', 'kolumny', 'zboze'],
    cards: { by: 'detail', pattern: /granat\w*/ },
  },
  {
    id: 'zboze',
    name: 'Zboże i pole',
    category: 'przyroda',
    lead: 'Obietnica, że to, co zakopane, wróci pomnożone.',
    meaning:
      'Łan u stóp Cesarzowej jest gotowy do żniw. Zaorane pole przy Paziu i Rycerzu Denarów dopiero czeka na siew. Razem tworzą lekcję o czasie: jest pora na ziarno, pora na cierpliwość i pora na chleb. „Misterium Tarota” wiąże Cesarzową z pierwszymi zasiewami i z troską, by nikt w plemieniu nie głodował.',
    roots:
      'Kłos pokazywano wtajemniczonym w Eleusis jako znak Demeter i odradzającego się życia. Chleb pozostaje świętym pokarmem w obrzędach wielu religii.',
    light: 'Zbiory, bezpieczeństwo, praca, która zaczyna karmić.',
    shadow: 'Niecierpliwość, zaniedbane pole, życie z zapasów.',
    question: 'Na jakim etapie jest ta sprawa: siewu, wzrostu czy żniw?',
    related: ['ogrod', 'zywiol-ziemia', 'granat'],
    cards: { by: 'detail', pattern: /pszenic\w*|\bpole\b/ },
  },
  {
    id: 'tecza',
    name: 'Tęcza',
    category: 'przyroda',
    lead: 'Pojednanie deszczu ze słońcem.',
    meaning:
      'Tęcza Dziesiątki Kielichów nie jest nagrodą za życie bez burz. Powstaje dopiero wtedy, gdy woda i światło spotkają się pod właściwym kątem. Mówi więc o szczęściu, które zna smutek i nie musi go ukrywać.',
    roots:
      'W Księdze Rodzaju tęcza jest znakiem przymierza po potopie. Grecka Iris schodziła po niej z wiadomościami od bogów, a nordycki Bifrost łączył nią ziemię z siedzibą bogów.',
    light: 'Spełnienie w bliskości, przebaczenie, zgoda po trudnym czasie.',
    shadow: 'Obraz idealnej rodziny na pokaz, pogoń za końcem tęczy.',
    question: 'Czy umiem zauważyć szczęście, które nie wygląda jak z pocztówki?',
    related: ['deszcz-i-snieg', 'slonce', 'dom'],
    cards: { by: 'detail', pattern: /\btecz\w*/ },
  },
];

export const PLACE_SYMBOLS: TarotSymbol[] = [
  {
    id: 'kolumny',
    name: 'Dwie kolumny',
    category: 'budowle',
    lead: 'Przeciwieństwa, które razem tworzą przejście.',
    meaning:
      'Dwie kolumny oznaczają próg. Czarna i biała przy Kapłance to noc i dzień, przyjmowanie i działanie. Ona siedzi pomiędzy nimi, bo mądrość nie wybiera strony. Przy Kapłanie kolumny są jednakowe, więc próg zamienia się w instytucję. Przy Sprawiedliwości wyznaczają miejsce, w którym waży się racje.',
    roots:
      'Przed świątynią Salomona stały dwie kolumny z brązu, Jachin i Boaz. Ich imiona, oddawane zwykle jako „umocni” i „w nim siła”, przejęła później symbolika wolnomularska.',
    light: 'Wejście na nowy poziom, równowaga racji, miejsce na ciszę.',
    shadow: 'Myślenie zero-jedynkowe, dogmat, zawahanie na progu.',
    question: 'Między jakimi dwiema prawdami właśnie stoję?',
    related: ['zaslona', 'brama', 'liczba-2'],
    cards: { by: 'detail', pattern: /kolumn\w*/ },
  },
  {
    id: 'wieza',
    name: 'Wieża',
    category: 'budowle',
    lead: 'Ambicja z kamienia: chroni, izoluje i bywa trafiana piorunem.',
    meaning:
      'Karta XVI pokazuje budowlę bez drzwi, a więc przekonanie, z którego nie ma wyjścia. Dwie wieże na Księżycu i za Śmiercią działają inaczej: są bramą, przez którą przechodzi się w nieznane. Chrzanowska nazywa tę kartę Wieżą Boga i widzi w niej także miejsce bezpośredniego spotkania z tym, co wyższe. Trudność polega na tym, że z tej wysokości trzeba wrócić do codzienności.',
    roots:
      'Wieża Babel opowiada o pysze i pomieszaniu języków. Święta Barbara i Danae zostały w wieży zamknięte, a mimo to dotarło do nich światło.',
    light: 'Rozpad złudzeń, uwolnienie, szeroki widok, mocne schronienie.',
    shadow: 'Pycha, odcięcie od ludzi, odbudowywanie tego samego na tym samym miejscu.',
    question: 'Czy to, w czym mieszkam, chroni mnie, czy już tylko więzi?',
    related: ['blyskawica', 'zamek', 'korona'],
    cards: { by: 'detail', pattern: /^(?!.*luznymi wiez).*wiez(a|e|ami|y)\b/ },
  },
  {
    id: 'mur',
    name: 'Mur',
    category: 'budowle',
    lead: 'Granica, która mówi zarówno o bezpieczeństwie, jak i o tym, czego się boimy.',
    meaning:
      'Niski murek na karcie Słońca nikogo już nie zatrzymuje, wysoki mur za Rydwanem oddziela od domu, który trzeba było opuścić. W Dwójce Buław człowiek stoi na blankach własnego zamku i trzyma w dłoni cały świat, ale jeszcze nie zszedł na dół. Mur pyta zawsze o proporcję między ochroną a ciekawością.',
    roots:
      'Mury miasta uważano w starożytności za święte. Remus zginął za to, że przeskoczył bruzdę wyznaczającą granice Rzymu.',
    light: 'Zdrowe granice, solidne zaplecze, chwila namysłu przed wyjściem.',
    shadow: 'Izolacja, obrona przed kimś, kto wcale nie atakuje.',
    question: 'Od czego miał mnie chronić ten mur i czy tamto jeszcze istnieje?',
    related: ['zamek', 'brama', 'ogrod'],
    cards: { by: 'detail', pattern: /\bmur\w*|blank\w*|palisad\w*/ },
  },
  {
    id: 'zamek',
    name: 'Zamek',
    category: 'budowle',
    lead: 'Cel widziany z daleka: dom, pozycja albo marzenie o jednym i drugim.',
    meaning:
      'Zamek pojawia się w tle wielu kart Małych Arkanów i prawie zawsze ktoś jest od niego oddzielony rzeką, polem lub opaską na oczach. W Asie Buław jest zapowiedzią, w Piątce Kielichów miejscem, do którego można wrócić przez most, w Dziesiątce Denarów domem zamieszkanym od pokoleń. Odległość od zamku mówi, ile pracy jeszcze zostało.',
    roots:
      'W opowieściach o Graalu zamek ukazuje się tylko temu, kto zadał właściwe pytanie. Teresa z Ávili opisała duszę jako twierdzę o siedmiu mieszkaniach.',
    light: 'Trwały cel, dorobek, powrót do siebie.',
    shadow: 'Zamek na piasku, tęsknota zamiast drogi, status dla samego statusu.',
    question: 'Czy chcę tam mieszkać, czy tylko pokazać się w oknie?',
    related: ['mur', 'most', 'droga'],
    cards: { by: 'detail', pattern: /zam(ek|ku)\b|miasto za|mury miasta/ },
  },
  {
    id: 'brama',
    name: 'Brama i drzwi',
    category: 'budowle',
    lead: 'Miejsce, w którym możliwość czeka na decyzję.',
    meaning:
      'Różany łuk w Asie Denarów stoi otworem i zaprasza. W Piątce Denarów drzwi kościoła nie widać, choć okno świeci, bo ludzie pogrążeni w biedzie nie zauważają pomocy. Brama jest zatem sprawdzianem uwagi: większość przejść nie jest zamknięta, tylko przeoczona.',
    roots:
      'Rzymski Janus o dwóch twarzach strzegł drzwi i dał imię styczniowi. Litera Dalet, przypisywana Cesarzowej, oznacza po hebrajsku drzwi.',
    light: 'Nowy etap, zaproszenie, właściwa chwila na wejście.',
    shadow: 'Pukanie do niewłaściwych drzwi, lęk przed progiem, duma.',
    question: 'Które drzwi są otwarte, choć przyzwyczaiłem się uważać je za zamknięte?',
    related: ['kolumny', 'klucze', 'mur'],
    cards: { by: 'detail', pattern: /\bbram\w*|drzwi|\bluk(u|)\b.*herb|tympanon\w*/ },
  },
  {
    id: 'most',
    name: 'Most',
    category: 'budowle',
    lead: 'Dowód, że ktoś już tędy przeszedł.',
    meaning:
      'Człowiek w czarnym płaszczu z Piątki Kielichów patrzy na rozlane wino i nie widzi mostu za sobą. Most jest tam przez cały czas. W Czwórce Buław łączy zamek z miejscem święta, a więc obowiązek z radością. Ten szczegół przypomina, że przejście bywa gotowe wcześniej niż my.',
    roots:
      'Łacińskie słowo pontifex, tytuł rzymskich kapłanów, a potem papieża, tłumaczy się tradycyjnie jako „budujący mosty”.',
    light: 'Pojednanie, pośrednik, powrót, rozwiązanie leżące blisko.',
    shadow: 'Palenie mostów, trwanie przy stracie, rola wiecznego pośrednika.',
    question: 'Dokąd zaprowadziłby mnie most, na który stoję odwrócony plecami?',
    related: ['rzeka', 'zamek', 'droga'],
    cards: { by: 'detail', pattern: /most(em|)\b/ },
  },
  {
    id: 'dom',
    name: 'Dom',
    category: 'budowle',
    lead: 'Miejsce, w którym nie trzeba nikogo udawać.',
    meaning:
      'Małe domy z czerwonym dachem powtarzają się w Kielichach i oznaczają zwyczajne szczęście. W „Misterium Tarota” Dom pisany jest wielką literą: to azyl, który Kochankowie zakładają, by uciec spod kontroli Cesarza i Arcykapłana, i który ambicja Rydwanu każe im potem porzucić. Dom jest więc wyborem, którego trzeba bronić przed własnym pośpiechem.',
    roots:
      'Rzymianie czcili Lary i Penaty, bóstwa domostwa i spiżarni. Hestia, opiekunka ogniska, otrzymywała pierwszą część każdej ofiary.',
    light: 'Bezpieczeństwo, rodzina, przynależność, powrót.',
    shadow: 'Nostalgia, dom jako fasada, ciężar dziedziczonych ról.',
    question: 'Gdzie i przy kim najłatwiej mi oddychać?',
    related: ['zamek', 'dziecko', 'ogrod'],
    cards: { by: 'detail', pattern: /\bdom(y|ami|)\b|osada|miasteczko|posiadlosc/ },
  },
  {
    id: 'droga',
    name: 'Droga i ścieżka',
    category: 'budowle',
    lead: 'Czas zamieniony w przestrzeń, którą można przejść krok po kroku.',
    meaning:
      'Kręta ścieżka prowadzi przez Umiarkowanie ku słońcu, a na Księżycu znika między wieżami. Rzadko bywa prosta, bo rozwój wymaga zakrętów. Całe Wielkie Arkana czyta się zresztą jako jedną drogę: od Głupca, który rusza przestraszony, do Świata, w którym strach się skończył.',
    roots:
      'Tao znaczy „droga”. Średniowieczni pątnicy szli do Composteli, a ci, którzy nie mogli wyruszyć, przechodzili na kolanach labirynt ułożony w posadzce katedry.',
    light: 'Postęp, proces, zaufanie do kolejnego kroku.',
    shadow: 'Krążenie w kółko, wieczne przygotowania, cudza trasa.',
    question: 'Jaki jest następny krok, a nie cały plan?',
    related: ['gory', 'laska', 'przepasc'],
    cards: { by: 'detail', pattern: /drog(a|)\b|sciezk\w*/ },
  },
  {
    id: 'grob',
    name: 'Grób',
    category: 'budowle',
    lead: 'Zamknięta przestrzeń, w której coś się kończy albo tylko odpoczywa.',
    meaning:
      'Rycerz z Czwórki Mieczy leży na nagrobku, lecz ma kolory żywego człowieka. To rekonwalescencja, nie koniec. Na Sądzie Ostatecznym wieka trumien są już otwarte, bo wezwanie dociera do tego, co pogrzebaliśmy za życia: talentu, uczucia, prawdy o sobie.',
    roots:
      'Trzydniowy pobyt w grobie poprzedza zmartwychwstanie Chrystusa. Podobny motyw śmierci i powrotu znają opowieści o Ozyrysie i Inannie.',
    light: 'Regeneracja, żałoba przeżyta do końca, powrót do sprawy uznanej za zamkniętą.',
    shadow: 'Odrętwienie, chowanie uczuć, życie przeszłością.',
    question: 'Co pogrzebałem, choć jeszcze oddychało?',
    related: ['traba', 'motyl', 'kleczenie'],
    cards: { by: 'detail', pattern: /grob\w*|trumn\w*|nagrob\w*/ },
  },
];
