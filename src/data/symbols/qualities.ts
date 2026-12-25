import type { TarotSymbol } from '../../types/symbols';

export const COLOR_SYMBOLS: TarotSymbol[] = [
  {
    id: 'kolor-bialy',
    name: 'Biel',
    category: 'kolory',
    lead: 'Czysta karta: początek, szczerość i światło, które zawiera wszystkie barwy.',
    meaning:
      'Biel pojawia się tam, gdzie intencja jest niezmącona: w róży Głupca, sukni Mocy, koniu Śmierci. Nie oznacza braku doświadczenia, lecz brak ukrytego celu. Obok czerwieni uspokaja ją i nadaje jej kierunek, obok czerni tworzy próg.',
    roots:
      'W białych togach chodzili rzymscy kandydaci, stąd słowo candidatus. W wielu krajach Azji biel jest barwą żałoby, w Europie chrztu i ślubu.',
    light: 'Prostota, oczyszczenie, dobra wola, nowa strona.',
    shadow: 'Sterylność, udawana niewinność, pustka.',
    question: 'Jaka byłaby moja decyzja, gdyby nic wcześniej się nie wydarzyło?',
    related: ['lilia', 'kolor-czarny', 'liczba-0'],
    cards: { by: 'detail', pattern: /\bbial\w*/ },
  },
  {
    id: 'kolor-czarny',
    name: 'Czerń',
    category: 'kolory',
    lead: 'To, czego jeszcze nie widać: ziemia przed siewem, noc przed świtem.',
    meaning:
      'Czarne tło Diabła, Wieży i Dziewiątki Mieczy usuwa punkty odniesienia i zostawia człowieka z tym, co nosi w sobie. Czarna kolumna Kapłanki i zbroja Śmierci mówią natomiast o spokojnej sile tego, co nieuchronne. Czerń nie jest zła, jest nieoświetlona.',
    roots:
      'Egipt nazywano Czarną Ziemią od żyznego mułu Nilu. Alchemicy zaczynali dzieło od nigredo, czernienia, w którym stara forma ulega rozkładowi.',
    light: 'Głębia, powaga, płodna cisza, koniec, który przygotowuje miejsce.',
    shadow: 'Lęk, przygnębienie, brak informacji brany za wyrok.',
    question: 'Czego się boję tylko dlatego, że nie zapaliłem światła?',
    related: ['kolor-bialy', 'kot', 'ksiezyc'],
    cards: { by: 'detail', pattern: /\bczarn\w*|smolist\w*|ciemn\w*|gleboka noc/ },
  },
  {
    id: 'kolor-czerwony',
    name: 'Czerwień',
    category: 'kolory',
    lead: 'Krew, serce i wola: barwa życia, które czegoś chce.',
    meaning:
      'Czerwona szata wierzchnia oznacza działanie na zewnątrz, czerwień ukryta pod spodem oznacza namiętność trzymaną w ryzach. Płaszcz Maga, szata Cesarza i suknia uwięzionej z Ósemki Mieczy pokazują tę samą energię: skupioną, rządzącą i zablokowaną.',
    roots:
      'Ochrą posypywano zmarłych już w epoce kamienia. Purpurę nosili w Rzymie triumfatorzy i cesarze, a w alchemii rubedo, czerwienienie, było ostatnim etapem dzieła.',
    light: 'Odwaga, pasja, zdrowie, decyzja.',
    shadow: 'Gniew, pośpiech, przemoc, pragnienie silniejsze od rozsądku.',
    question: 'Czego chcę tak bardzo, że zaczynam to ukrywać?',
    related: ['roza', 'planeta-mars', 'zywiol-ogien'],
    cards: { by: 'detail', pattern: /czerwo?n\w*|czerwien\w*|szkarlat\w*|bordow\w*/ },
  },
  {
    id: 'kolor-zolty',
    name: 'Żółć i złoto',
    category: 'kolory',
    lead: 'Światło umysłu i wartość, która nie rdzewieje.',
    meaning:
      'Żółte niebo otacza karty, na których świadomość jest rozbudzona: Maga, Moc, Rydwan, Słońce. Złoto przedmiotów podnosi ich rangę i mówi, że chodzi o wartość trwałą. W Dziesiątce Mieczy wąski złoty pas świtu wystarcza, by zmienić znaczenie całej karty.',
    roots:
      'Złoto uważano w Egipcie za ciało bogów. Żółty bywał też kolorem wykluczenia: w średniowieczu malowano nim szatę Judasza.',
    light: 'Jasność, optymizm, inteligencja, uznanie.',
    shadow: 'Pozłota, zazdrość, sztuczna pogoda ducha.',
    question: 'Co w tej sprawie jest złotem, a co tylko się świeci?',
    related: ['slonce', 'aureola', 'kolor-pomaranczowy'],
    cards: { by: 'detail', pattern: /\bzolt\w*|\bzlo(t|c)\w*/ },
  },
  {
    id: 'kolor-niebieski',
    name: 'Błękit',
    category: 'kolory',
    lead: 'Głębia nieba i wody: spokój, intuicja, dystans.',
    meaning:
      'Błękitna szata Kapłanki spływa i zamienia się w wodę, więc kolor staje się żywiołem. Tunika Wisielca jest niebieska, bo jego praca odbywa się w ciszy. Jasnoniebieskie niebo Małych Arkanów mówi o pogodnym umyśle, a chłodny błękit gór o celu, do którego jeszcze daleko.',
    roots:
      'Ultramarynę wytwarzano ze sprowadzanego z Afganistanu lapis lazuli i dlatego zastrzegano ją dla płaszcza Marii. Egipcjanie nosili błękitne amulety dla ochrony.',
    light: 'Spokój, zaufanie, szczerość, wgląd.',
    shadow: 'Chłód, melancholia, uczucie trzymane na odległość.',
    question: 'Co słyszę, kiedy przestaję mówić?',
    related: ['zywiol-woda', 'ksiezyc', 'kolor-fioletowy'],
    cards: { by: 'detail', pattern: /\bblekit\w*|niebiesk\w*|bladobl\w*/ },
  },
  {
    id: 'kolor-zielony',
    name: 'Zieleń',
    category: 'kolory',
    lead: 'Życie, które rośnie, nie pytając o pozwolenie.',
    meaning:
      'Zielone łąki, wieńce i peleryny towarzyszą kartom, na których coś się odnawia. Wieniec Świata, liście na buławach i strój Pazia Denarów pokazują trzy etapy: dojrzałość, pączek i naukę. Zieleń łagodzi też napięcie i oznacza zdolność do regeneracji.',
    roots:
      'Twarz Ozyrysa malowano na zielono jako znak odrodzenia. W islamie zieleń kojarzy się z rajem, a w europejskiej symbolice cnót z nadzieją.',
    light: 'Wzrost, uzdrowienie, równowaga, nadzieja.',
    shadow: 'Zazdrość, niedojrzałość, obietnica bez owocu.',
    question: 'Co rośnie u mnie samo, jeśli tylko nie przeszkadzam?',
    related: ['ogrod', 'planeta-wenus', 'zywiol-ziemia'],
    cards: { by: 'detail', pattern: /zielon\w*|zielen\w*/ },
  },
  {
    id: 'kolor-fioletowy',
    name: 'Fiolet',
    category: 'kolory',
    lead: 'Czerwień, która nauczyła się ciszy od błękitu.',
    meaning:
      'Fiolet powstaje z połączenia działania i zadumy. Szarfa tancerki ze Świata, zasłona Sprawiedliwości i odległe wzgórza Trójki Buław wskazują na mądrość zdobytą doświadczeniem. Barwa ta pojawia się rzadko, dlatego warto ją zauważyć.',
    roots:
      'Purpurę tyryjską wydobywano z tysięcy ślimaków, więc nosili ją tylko najzamożniejsi. W liturgii katolickiej fiolet oznacza oczekiwanie i pokutę.',
    light: 'Godność, duchowa dojrzałość, wyobraźnia.',
    shadow: 'Wyniosłość, ucieczka w mistykę, teatralność.',
    question: 'Jak połączyć to, czego pragnę, z tym, w co wierzę?',
    related: ['zaslona', 'kolor-czerwony', 'kolor-niebieski'],
    cards: { by: 'detail', pattern: /fiolet\w*|sliwkow\w*/ },
  },
  {
    id: 'kolor-pomaranczowy',
    name: 'Pomarańcz',
    category: 'kolory',
    lead: 'Ciepło, które zaprasza do środka.',
    meaning:
      'Pomarańczowe tuniki noszą postacie Buław i żongler z Dwójki Denarów. To energia łatwiejsza w obejściu niż czerwień: towarzyska, twórcza, zmysłowa. Chorągiew dziecka na Słońcu ma ten kolor, bo radość nie jest już walką.',
    roots:
      'Mnisi buddyjscy noszą szaty w barwie szafranu na znak wyrzeczenia. W Polsce słowo „pomarańczowy” pochodzi od owocu, a wcześniej barwę tę opisywano jako rudą lub ognistą.',
    light: 'Entuzjazm, gościnność, twórcza zabawa.',
    shadow: 'Powierzchowność, nadmiar bodźców, głód uwagi.',
    question: 'Co sprawia mi przyjemność, chociaż niczego nie przynosi?',
    related: ['kolor-czerwony', 'kolor-zolty', 'zywiol-ogien'],
    cards: { by: 'detail', pattern: /pomarancz\w*|rud(y|a)\b|terakot\w*/ },
  },
  {
    id: 'kolor-szary',
    name: 'Szarość',
    category: 'kolory',
    lead: 'Barwa mędrca i mgły: ani tak, ani nie, jeszcze przez chwilę.',
    meaning:
      'Szara szata Pustelnika świadczy o tym, że odłożył skrajności. Na Sądzie Ostatecznym szare ciała dopiero wracają do życia. W Mieczach szare niebo mówi o zmęczeniu umysłu. Szarość jest więc albo mądrą neutralnością, albo wyczerpaniem, a rozstrzyga postawa postaci.',
    roots:
      'Popiołem posypywano głowy na znak żalu i przemijania. Filozof Hegel pisał, że filozofia maluje szare na szarym, gdy jakaś postać życia się zestarzeje.',
    light: 'Bezstronność, rozwaga, przerwa od emocji.',
    shadow: 'Obojętność, przeciąganie decyzji, rezygnacja.',
    question: 'Czy to jest spokój, czy tylko brak sił?',
    related: ['chmury', 'latarnia', 'zbroja'],
    cards: { by: 'detail', pattern: /szar(?!f)\w*|srebr\w*/ },
  },
];

export const NUMBER_SYMBOLS: TarotSymbol[] = [
  {
    id: 'liczba-0',
    name: 'Zero',
    category: 'liczby',
    lead: 'Pełnia możliwości, zanim cokolwiek zostanie wybrane.',
    meaning:
      'Zero należy tylko do Głupca i dlatego można go postawić na początku, na końcu albo między dowolnymi kartami. W „Misterium Tarota” to on wędruje przez wszystkie arkana: kolejne karty są jego kolejnymi postaciami, a nie osobnymi osobami.',
    roots:
      'Zero jako liczbę opracowali matematycy indyjscy, a do Europy przyniosły je teksty arabskie. Kształt okręgu od dawna oznaczał jajo świata.',
    light: 'Wolność, otwartość, start bez obciążeń.',
    shadow: 'Brak zobowiązań, niezdecydowanie, zaczynanie wciąż od nowa.',
    question: 'Co mógłbym zacząć, gdybym nie musiał być w tym dobry?',
    related: ['przepasc', 'laska', 'liczba-1'],
    cards: { by: 'number', value: 0 },
  },
  {
    id: 'liczba-1',
    name: 'Jeden',
    category: 'liczby',
    lead: 'Iskra, punkt, decyzja: energia skupiona w jednym miejscu.',
    meaning:
      'Jedynka jest początkiem, który wie, czego chce. Mag i cztery asy pokazują ją w czystej postaci: pełną siły, lecz jeszcze bez dorobku. Karta z jedynką mówi, że środki są pod ręką i potrzebna jest inicjatywa.',
    roots:
      'Dla pitagorejczyków monada nie była zwykłą liczbą, tylko źródłem wszystkich pozostałych.',
    light: 'Sprawczość, oryginalność, nowe przedsięwzięcie.',
    shadow: 'Egocentryzm, samotna walka, pomysł bez dalszego ciągu.',
    question: 'Jaki jeden ruch uruchomi całą resztę?',
    related: ['dlon-z-chmury', 'liczba-10', 'planeta-slonce'],
    cards: { by: 'number', value: 1 },
  },
  {
    id: 'liczba-2',
    name: 'Dwa',
    category: 'liczby',
    lead: 'Spotkanie, wybór i napięcie między dwiema stronami.',
    meaning:
      'Dwójka zatrzymuje pęd jedynki pytaniem: a co z drugą stroną? Kapłanka siedzi między kolumnami, dwójki Małych Arkanów pokazują przymierze, rozważanie i równoważenie. To liczba słuchania, w której odpowiedź dojrzewa.',
    roots:
      'Chińskie yin i yang, dzień i noc, Jachin i Boaz: myślenie parami należy do najstarszych sposobów porządkowania świata.',
    light: 'Partnerstwo, cierpliwość, wrażliwość.',
    shadow: 'Niezdecydowanie, zależność, spór bez trzeciego wyjścia.',
    question: 'Czego nie usłyszałem od drugiej strony, także tej we mnie?',
    related: ['kolumny', 'para', 'liczba-3'],
    cards: { by: 'number', value: 2 },
  },
  {
    id: 'liczba-3',
    name: 'Trzy',
    category: 'liczby',
    lead: 'Owoc spotkania: coś nowego, co ma już własne życie.',
    meaning:
      'Cesarzowa rodzi, trójki pokazują pierwsze efekty: wspólną radość, wyprawę, warsztat, a także ból, który wychodzi na jaw. Trójka przenosi zamiar na zewnątrz. Od tej chwili trzeba dbać o to, co powstało, a nie tylko o tych, którzy zaczęli.',
    roots:
      'Trójca, trzy Mojry, trzy życzenia i próby w baśniach: trzy oznacza całość, która ma początek, środek i koniec.',
    light: 'Twórczość, współpraca, wzrost.',
    shadow: 'Rozproszenie, trzecia osoba w sporze, przesada.',
    question: 'Co powstało między nami i czego teraz potrzebuje?',
    related: ['trojkat', 'granat', 'liczba-4'],
    cards: { by: 'number', value: 3 },
  },
  {
    id: 'liczba-4',
    name: 'Cztery',
    category: 'liczby',
    lead: 'Ściany, strony świata, pory roku: porządek, w którym da się mieszkać.',
    meaning:
      'Cesarz ustanawia zasady, czwórki stabilizują: święto, odpoczynek, oszczędność, znużenie. Każda z nich pyta, czy schronienie nie zamieniło się w zastój. Czwórka jest dobra jako przystanek i męcząca jako cel.',
    roots:
      'Cztery żywioły opisał Empedokles, a Jung przyjął czwórkę za liczbę całości psychicznej: myślenie, czucie, doznawanie i intuicja.',
    light: 'Stabilność, struktura, zasłużona przerwa.',
    shadow: 'Sztywność, stagnacja, obrona stanu posiadania.',
    question: 'Co tu trzyma konstrukcję, a co tylko blokuje drzwi?',
    related: ['kwadrat', 'tron', 'liczba-5'],
    cards: { by: 'number', value: 4 },
  },
  {
    id: 'liczba-5',
    name: 'Pięć',
    category: 'liczby',
    lead: 'Wstrząs, który sprawdza, czy porządek jeszcze żyje.',
    meaning:
      'Wszystkie piątki Małych Arkanów są trudne: spór, strata, pyrrusowe zwycięstwo, bieda. Kapłan odpowiada na to pytaniem o wartości, które przetrwają kryzys. Piątka stoi dokładnie w połowie drogi od asa do dziewiątki i wprowadza ruch tam, gdzie czwórka się zatrzymała.',
    roots:
      'Pięć to liczba palców, zmysłów i ramion gwiazdy, a więc człowieka. W Chinach wyróżniano pięć przemian: drewno, ogień, ziemię, metal i wodę.',
    light: 'Zmiana, nauka na konflikcie, poszukiwanie sensu.',
    shadow: 'Chaos, poczucie krzywdy, wygrana za zbyt wysoką cenę.',
    question: 'Czego uczy mnie to, co właśnie się rozsypało?',
    related: ['pentagram', 'blyskawica', 'liczba-6'],
    cards: { by: 'number', value: 5 },
  },
  {
    id: 'liczba-6',
    name: 'Sześć',
    category: 'liczby',
    lead: 'Powrót równowagi po wstrząsie, tym razem świadomej.',
    meaning:
      'Kochankowie wybierają, szóstki wyrównują: uznanie za wysiłek, wspomnienie, przeprawa, dar. Harmonia tej liczby nie jest dana, tylko ustalona między ludźmi. Dlatego szóstka zawsze pyta o wzajemność.',
    roots:
      'Pitagorejczycy nazywali szóstkę doskonałą, ponieważ równa się sumie swoich dzielników: jeden, dwa i trzy.',
    light: 'Zgoda, hojność, uzdrowienie relacji.',
    shadow: 'Nierówna wymiana, idealizowanie przeszłości, poświęcenie z wyrzutem.',
    question: 'Czy ta wymiana jest dobra dla obu stron?',
    related: ['heksagram', 'waga', 'para'],
    cards: { by: 'number', value: 6 },
  },
  {
    id: 'liczba-7',
    name: 'Siedem',
    category: 'liczby',
    lead: 'Próba, w której zewnętrzne środki już nie wystarczą.',
    meaning:
      'Rydwan zwycięża dzięki opanowaniu, siódemki sprawdzają wytrwałość: obronę stanowiska, wybór wśród złudzeń, spryt, cierpliwe czekanie. To liczba badania siebie. Zwycięstwo na zewnątrz ma tu wartość tylko wtedy, gdy zgadza się z wnętrzem.',
    roots:
      'Siedem dni tygodnia pochodzi od siedmiu ruchomych ciał nieba znanych starożytnym. W baśniach siedem gór i rzek oznacza daleką drogę.',
    light: 'Wgląd, wiara w siebie, strategia.',
    shadow: 'Samooszukiwanie, izolacja, upór w obronie.',
    question: 'Czy bronię swojej prawdy, czy swojego wizerunku?',
    related: ['sfinks', 'gwiazda', 'liczba-8'],
    cards: { by: 'number', value: 7 },
  },
  {
    id: 'liczba-8',
    name: 'Osiem',
    category: 'liczby',
    lead: 'Siła, która krąży: tempo, wprawa i odpowiedzialność za energię.',
    meaning:
      'W tej talii ósemka należy do Mocy, w tarocie marsylskim i w książce Chrzanowskiej do Sprawiedliwości. Obie karty mówią o tym samym z dwóch stron: jak używać siły i jak odpowiadać za skutki. Ósemki Małych Arkanów pokazują pęd, odejście, zablokowanie i ćwiczenie do skutku.',
    roots:
      'Ósmy dzień oznaczał w chrześcijaństwie nowe stworzenie, dlatego chrzcielnice bywają ośmioboczne. W Chinach osiem uchodzi za liczbę pomyślności.',
    light: 'Sprawność, regeneracja, uczciwa zapłata.',
    shadow: 'Przymus działania, kontrola, poczucie uwięzienia.',
    question: 'Gdzie przyda się więcej wprawy, a gdzie mniej siły?',
    related: ['lemniskata', 'lew', 'waga'],
    cards: { by: 'number', value: 8 },
  },
  {
    id: 'liczba-9',
    name: 'Dziewięć',
    category: 'liczby',
    lead: 'Dojrzałość przed progiem: prawie wszystko już wiadomo.',
    meaning:
      'Pustelnik zbiera doświadczenie i ogląda je w samotności. Dziewiątki pokazują, co zostało w rękach: czujność, zadowolenie, bezsenność albo dostatek. Ostatni krok należy do dziesiątki, dziewiątka daje jeszcze czas na uczciwe podsumowanie.',
    roots:
      'Dziewięć miesięcy trwa ciąża, dziewięć nocy Odyn wisiał na drzewie świata, dziewięć było Muz.',
    light: 'Mądrość, samodzielność, owoce pracy.',
    shadow: 'Samotność, zamartwianie się, perfekcjonizm przed metą.',
    question: 'Co wiem już na tyle dobrze, że mógłbym tego nauczyć?',
    related: ['latarnia', 'ksiezyc', 'liczba-10'],
    cards: { by: 'number', value: 9 },
  },
  {
    id: 'liczba-10',
    name: 'Dziesięć',
    category: 'liczby',
    lead: 'Pełny obrót: koniec, który od razu staje się początkiem.',
    meaning:
      'Dziesiątki doprowadzają swój kolor do kresu: ciężar, szczęście, klęska, rodowy majątek. Koło Fortuny przypomina, że po kresie następuje kolejny cykl. Dziesięć to jeden i zero, a więc nowa decyzja z całym zebranym doświadczeniem.',
    roots:
      'Tetraktys pitagorejczyków, suma jeden, dwa, trzy i cztery, uchodziła za klucz do porządku świata. Drzewo Życia ma dziesięć sefirot.',
    light: 'Spełnienie, zamknięcie rozdziału, szczęśliwy obrót.',
    shadow: 'Przesyt, przeciążenie, trzymanie się tego, co minęło.',
    question: 'Co skończyłem, choć jeszcze nie odłożyłem?',
    related: ['kolo', 'wieniec', 'liczba-1'],
    cards: { by: 'number', value: 10 },
  },
];

export const ELEMENT_SYMBOLS: TarotSymbol[] = [
  {
    id: 'zywiol-ogien',
    name: 'Ogień',
    category: 'zywioly',
    lead: 'Wola, zapał i przemiana: żywioł, który nie potrafi stać w miejscu.',
    meaning:
      'Ogień rządzi Buławami i mówi o tym, co chcemy zrobić. Daje odwagę, humor i poczucie sensu, a bez opieki szybko się wypala. Najlepiej współpracuje z Powietrzem, które go podsyca, a z Wodą wchodzi w napięcie, z którego powstaje para, czyli ruch.',
    roots:
      'Prometeusz ukradł ogień bogom i dał ludziom kulturę. W opowieści Chrzanowskiej ten sam ogień najpierw niszczy schronienie Głupca, a potem Mag piecze na nim chleb.',
    light: 'Działanie, twórczość, inspirowanie innych.',
    shadow: 'Gniew, niecierpliwość, wypalenie. Brak ognia w rozkładzie: zniechęcenie i odkładanie.',
    question: 'Do czego zapalam się bez niczyjej zachęty?',
    related: ['bulawa', 'salamandra', 'kolor-czerwony'],
    cards: { by: 'element', value: 'Ogień' },
  },
  {
    id: 'zywiol-woda',
    name: 'Woda',
    category: 'zywioly',
    lead: 'Uczucie, które przyjmuje kształt naczynia i pamięta wszystko.',
    meaning:
      'Woda rządzi Kielichami i mówi o tym, co czujemy. Łączy ludzi, uzdrawia, przynosi sny i wyobraźnię. Użyźnia Ziemię, gasi Ogień, a z Powietrzem daje mgłę lub deszcz, czyli nastrój, który trudno nazwać.',
    roots:
      'Tales z Miletu widział w niej początek wszystkiego. Potop i chrzest pokazują dwie strony tej samej siły: zatopienie i odnowę.',
    light: 'Współczucie, intuicja, bliskość.',
    shadow: 'Zalewanie, uraza, rozmyte granice. Brak wody w rozkładzie: uczucia pominięte w rachunku.',
    question: 'Jakie uczucie proszę od dawna, żeby poczekało?',
    related: ['kielich', 'morze', 'rzeka'],
    cards: { by: 'element', value: 'Woda' },
  },
  {
    id: 'zywiol-powietrze',
    name: 'Powietrze',
    category: 'zywioly',
    lead: 'Myśl, słowo i oddech: to, czego nie widać, a co porusza wszystkim.',
    meaning:
      'Powietrze rządzi Mieczami i mówi o tym, jak rozumiemy. Pozwala nazwać rzecz po imieniu, planować i rozmawiać, ale zostawione samo zamienia się w gonitwę myśli. Rozpala Ogień, a Ziemię zostawia w tyle, bo pomysł zawsze wyprzedza wykonanie.',
    roots:
      'Hebrajskie ruach i greckie pneuma znaczą jednocześnie wiatr, oddech i ducha.',
    light: 'Jasność, bezstronność, dobra rozmowa.',
    shadow: 'Lęk, chłód, spór o słowa. Brak powietrza w rozkładzie: decyzja bez namysłu.',
    question: 'Jaka myśl wraca do mnie najczęściej i czy jest prawdziwa?',
    related: ['miecz', 'ptak', 'motyl'],
    cards: { by: 'element', value: 'Powietrze' },
  },
  {
    id: 'zywiol-ziemia',
    name: 'Ziemia',
    category: 'zywioly',
    lead: 'Ciało, dom i praca: miejsce, w którym zamiar zyskuje ciężar.',
    meaning:
      'Ziemia rządzi Denarami i mówi o tym, co mamy i robimy. Jest powolna, wierna i sprawdzalna. Z Wodą tworzy urodzajną glebę, od Powietrza potrzebuje planu, a Ogień wypala ją na cegłę albo na popiół.',
    roots:
      'Gaja była matką bogów, a imię Adama wywodzi się z hebrajskiego słowa oznaczającego ziemię.',
    light: 'Wytrwałość, zdrowy rozsądek, dobrobyt.',
    shadow: 'Upór, chciwość, bezruch. Brak ziemi w rozkładzie: plan bez pokrycia.',
    question: 'Jaki najmniejszy konkret mogę zrobić jeszcze dziś?',
    related: ['pentakl', 'zboze', 'byk'],
    cards: { by: 'element', value: 'Ziemia' },
  },
  {
    id: 'zywiol-duch',
    name: 'Duch',
    category: 'zywioly',
    lead: 'Piąty żywioł: przestrzeń, w której pozostałe cztery mogą się spotkać.',
    meaning:
      'Duch, nazywany też eterem, nie ma własnego koloru w Małych Arkanach. Należy do Wielkich, czyli do pytań o sens i kierunek. Jest górnym ramieniem pentagramu. Gdy w rozkładzie przeważają Wielkie Arkana, sprawa dotyczy etapu życia, a nie pojedynczego zdarzenia.',
    roots:
      'Arystoteles przypisał niebu osobny żywioł, eter, a alchemicy szukali piątej esencji, czyli kwintesencji.',
    light: 'Sens, całość, poczucie prowadzenia.',
    shadow: 'Ucieczka od codzienności, wyniosłość duchowa.',
    question: 'Czemu to wszystko ma służyć?',
    related: ['pentagram', 'aureola', 'liczba-0'],
    cards: { by: 'arcana', value: 'major' },
  },
];
