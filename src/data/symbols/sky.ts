import type { TarotSymbol } from '../../types/symbols';

const planet = (
  id: string,
  name: string,
  lead: string,
  meaning: string,
  roots: string,
  light: string,
  shadow: string,
  question: string,
  related: string[]
): TarotSymbol => ({
  id: `planeta-${id}`,
  name,
  category: 'planety',
  lead,
  meaning,
  roots,
  light,
  shadow,
  question,
  related,
  cards: { by: 'astrology', value: name },
});

export const PLANET_SYMBOLS: TarotSymbol[] = [
  planet(
    'slonce',
    'Słońce',
    'Tożsamość i siła życiowa: środek, wokół którego krąży reszta.',
    'W astrologii tarota Słońce odpowiada karcie XIX i dodaje blasku tym kartom Małych Arkanów, w których człowiek działa z serca. Pokazuje, gdzie można być sobą bez wysiłku. „Misterium Tarota” dodaje je także do Mocy, przez znak Lwa.',
    'Dzień Słońca to niedziela, metalem jest złoto. Znakiem władanym przez Słońce jest Lew.',
    'Pewność siebie, hojność, zdrowie.',
    'Egocentryzm, potrzeba ciągłego podziwu.',
    'W jakiej roli czuję się najbardziej sobą?',
    ['slonce', 'zodiak-lew', 'kolor-zolty']
  ),
  planet(
    'ksiezyc',
    'Księżyc',
    'Potrzeby, nastroje i pamięć emocjonalna.',
    'Patronuje Kapłance i kartom, w których sprawa toczy się pod powierzchnią. Mówi o tym, co daje poczucie bezpieczeństwa i jak reagujemy, zanim zdążymy pomyśleć. Warto odróżnić planetę od karty Księżyc, której tradycja Złotego Brzasku przypisuje Ryby.',
    'Dzień Księżyca to poniedziałek, metalem jest srebro. Znakiem władanym przez Księżyc jest Rak.',
    'Troska, intuicja, dobra pamięć.',
    'Zmienność, lęk, życie dawnym nawykiem.',
    'Czego potrzebuję, żeby poczuć się bezpiecznie?',
    ['ksiezyc', 'zodiak-rak', 'rak']
  ),
  planet(
    'merkury',
    'Merkury',
    'Język, spryt i ruch między światami.',
    'Jest planetą Maga: zamienia myśl w słowo, a słowo w skutek. W innych kartach wskazuje na rozmowę, naukę, handel lub podróż. Chrzanowska łączy go z Głupcem, Eremitą i Gwiazdą, czyli z trzema sposobami uczenia się: przez przygodę, przez samotność i przez uczucia.',
    'Hermes był posłańcem bogów, patronem kupców i złodziei oraz przewodnikiem dusz. Jego dzień to środa. Włada Bliźniętami i Panną.',
    'Bystrość, elastyczność, dobra wiadomość.',
    'Nieścisłość, manipulacja, gadatliwość.',
    'Jakie jedno zdanie załatwiłoby tę sprawę?',
    ['zodiak-bliznieta', 'zodiak-panna', 'zwoj']
  ),
  planet(
    'wenus',
    'Wenus',
    'Przyciąganie, piękno i poczucie wartości.',
    'Rządzi Cesarzową i kartami, w których coś kwitnie, łączy się albo cieszy zmysły. Pokazuje, co kochamy i za co jesteśmy gotowi zapłacić. Jej znak widnieje na tarczy Cesarzowej w kształcie serca.',
    'Afrodyta urodziła się z morskiej piany. Planecie poświęcono piątek i miedź. Włada Bykiem i Wagą.',
    'Miłość, smak, zgoda, przyjemność.',
    'Próżność, lenistwo, unikanie trudnych rozmów.',
    'Co uważam za piękne, choć nikt mnie tego nie uczył?',
    ['zodiak-byk', 'zodiak-waga', 'roza']
  ),
  planet(
    'mars',
    'Mars',
    'Odwaga, popęd i zdolność powiedzenia „nie”.',
    'Tradycja Złotego Brzasku przypisuje Marsa Wieży, bo uwalnia siłę nagromadzoną zbyt długo. Przez Barana łączy się też z Cesarzem. W Małych Arkanach wskazuje wysiłek, rywalizację i rozpęd.',
    'Rzymski Mars opiekował się także rolnictwem i dał nazwę marcowi. Jego dzień to wtorek, metalem jest żelazo. Włada Baranem, a według dawnej astrologii również Skorpionem.',
    'Energia, stanowczość, inicjatywa.',
    'Agresja, pośpiech, działanie na złość.',
    'O co warto teraz zawalczyć, a co wystarczy odpuścić?',
    ['zodiak-baran', 'kolor-czerwony', 'miecz']
  ),
  planet(
    'jowisz',
    'Jowisz',
    'Wzrost, sens i szczęście, które lubi odważnych.',
    'Obraca Kołem Fortuny i poszerza wszystko, czego dotknie, także kłopoty, jeśli zabraknie miary. Karty Jowisza mówią o szansie, nauce, podróży i dobrej wierze.',
    'Zeus sprawiedliwie dzielił dary i gromy. Planecie poświęcono czwartek i cynę. Włada Strzelcem, a według dawnej astrologii również Rybami.',
    'Pomyślność, zaufanie, hojność.',
    'Przesada, obietnice na wyrost.',
    'Gdzie warto zaryzykować trochę więcej wiary?',
    ['kolo', 'zodiak-strzelec', 'liczba-10']
  ),
  planet(
    'saturn',
    'Saturn',
    'Czas, granica i dojrzałość.',
    'Patronuje kartom, na których coś kosztuje, trwa albo się kończy. Karta Świata należy do niego, ponieważ spełnienie wymaga formy i domknięcia. Saturn nie karze, tylko pokazuje rachunek.',
    'Kronos z sierpem i klepsydrą dał początek postaci Ojca Czasu. Jego dzień to sobota, metalem jest ołów. Włada Koziorożcem, a według dawnej astrologii również Wodnikiem.',
    'Wytrwałość, autorytet, trwały efekt.',
    'Ciężar, surowość, poczucie, że jest za późno.',
    'Co nabiera wartości właśnie dlatego, że trwa długo?',
    ['zodiak-koziorozec', 'kwadrat', 'liczba-4']
  ),
  planet(
    'uran',
    'Uran',
    'Nagłe olśnienie i wolność od przyzwyczajeń.',
    'Odkryty w epoce rewolucji stał się planetą przełomów. Współczesne tablice przypisują go Głupcowi, a „Misterium Tarota” łączy go z Rydwanem i Światem. W każdym z tych miejsc oznacza ruch, którego nie przewidział nikt z otoczenia.',
    'Odkrył go William Herschel w 1781 roku. Nowożytna astrologia daje mu władzę nad Wodnikiem.',
    'Oryginalność, wynalazek, wyzwolenie.',
    'Bunt dla buntu, zerwanie bez pożegnania.',
    'Która zasada obowiązuje mnie już tylko z rozpędu?',
    ['zodiak-wodnik', 'blyskawica', 'liczba-0']
  ),
  planet(
    'neptun',
    'Neptun',
    'Rozpuszczenie granic: współczucie, sen i złudzenie.',
    'Łączy się z Wisielcem, który przestaje bronić dotychczasowego obrazu siebie. Przynosi natchnienie i empatię, ale też mgłę, w której łatwo pomylić ofiarę z ucieczką.',
    'Zaobserwowano go w 1846 roku tam, gdzie wskazały obliczenia. Nowożytna astrologia daje mu władzę nad Rybami.',
    'Wyobraźnia, bezinteresowność, duchowa wrażliwość.',
    'Iluzja, uzależnienie, rozmyta odpowiedzialność.',
    'Czego nie chcę sprawdzać, żeby nie stracić marzenia?',
    ['zodiak-ryby', 'morze', 'zaslona']
  ),
  planet(
    'pluton',
    'Pluton',
    'Siła, która niszczy skorupę, żeby uwolnić ziarno.',
    'Patronuje Sądowi Ostatecznemu, a przez Skorpiona także Śmierci. Wskazuje na przemianę, której nie da się przeprowadzić powierzchownie. Chrzanowska widzi go również u Maga, gdyż wiedza daje władzę, a władza sprawdza sumienie.',
    'Odkryto go w 1930 roku, a w 2006 zaliczono do planet karłowatych. Nosi imię boga podziemi. Nowożytna astrologia daje mu władzę nad Skorpionem.',
    'Odrodzenie, dotarcie do sedna, moc.',
    'Obsesja, kontrola, rozgrzebywanie dla rozgrzebywania.',
    'Co musi się skończyć naprawdę, a nie tylko na chwilę?',
    ['zodiak-skorpion', 'grob', 'motyl']
  ),
];

const zodiac = (
  id: string,
  name: string,
  traits: string,
  lead: string,
  meaning: string,
  light: string,
  shadow: string,
  question: string,
  related: string[]
): TarotSymbol => ({
  id: `zodiak-${id}`,
  name,
  category: 'zodiak',
  lead,
  meaning,
  roots: traits,
  light,
  shadow,
  question,
  related,
  cards: { by: 'astrology', value: name },
});

export const ZODIAC_SYMBOLS: TarotSymbol[] = [
  zodiac(
    'baran', 'Baran',
    'Znak ognisty, kardynalny, od około 21 marca do 19 kwietnia. Włada nim Mars. W „Misterium Tarota” kartą osoby spod tego znaku jest Królowa Buław.',
    'Pierwszy krok, zanim pojawi się plan.',
    'Baran otwiera rok astrologiczny i odpowiada Cesarzowi. Wnosi inicjatywę, odwagę i niecierpliwość. W rozkładzie mówi, że czas rozmów minął i ktoś musi zacząć.',
    'Odwaga, przywództwo, świeżość.', 'Zapalczywość, porzucanie spraw w połowie.',
    'Od czego zacznę, jeśli mam zacząć w tej minucie?', ['baran', 'planeta-mars', 'zywiol-ogien']
  ),
  zodiac(
    'byk', 'Byk',
    'Znak ziemski, stały, od około 20 kwietnia do 20 maja. Włada nim Wenus. Według Chrzanowskiej kartą osoby jest Rycerz Denarów.',
    'Spokój, smak i wytrwałość.',
    'W systemie Złotego Brzasku Byk należy do Kapłana, strażnika tradycji, a Chrzanowska łączy go z Cesarzową i jej płodną ziemią. Wspólny jest szacunek dla tego, co trwa.',
    'Stałość, zmysłowość, niezawodność.', 'Upór, zazdrość o swoje.',
    'Co chcę zachować, a co tylko przyzwyczaiłem się trzymać?', ['byk', 'planeta-wenus', 'zywiol-ziemia']
  ),
  zodiac(
    'bliznieta', 'Bliźnięta',
    'Znak powietrzny, zmienny, od około 21 maja do 20 czerwca. Włada nim Merkury. Według Chrzanowskiej kartą osoby jest Giermek Mieczy, w tej talii Paź.',
    'Ciekawość, która rozmawia sama ze sobą.',
    'Bliźnięta odpowiadają Kochankom, bo dwoje musi się najpierw rozróżnić, żeby wybrać. Mówią o dialogu, nauce i zmianie zdania.',
    'Lekkość, kontakt, bystrość.', 'Niestałość, powierzchowność.',
    'Który z moich dwóch głosów słyszę rzadziej?', ['para', 'planeta-merkury', 'zywiol-powietrze']
  ),
  zodiac(
    'rak', 'Rak',
    'Znak wodny, kardynalny, od około 21 czerwca do 22 lipca. Włada nim Księżyc. Według Chrzanowskiej kartą osoby jest Królowa Kielichów.',
    'Czułość pod pancerzem.',
    'Rak odpowiada Rydwanowi, co z początku dziwi. Wóz jest jednak jak skorupa: niesie dom ze sobą i chroni to, co miękkie. Chrzanowska wiąże Raka z Kapłanką i Księżycem.',
    'Opieka, pamięć, lojalność.', 'Uraza, wycofanie, szantaż uczuciowy.',
    'Co chronię tak mocno, że nikt już o tym nie wie?', ['rak', 'planeta-ksiezyc', 'dom']
  ),
  zodiac(
    'lew', 'Lew',
    'Znak ognisty, stały, od około 23 lipca do 22 sierpnia. Włada nim Słońce. Według Chrzanowskiej kartą osoby jest Rycerz Buław.',
    'Serce, które chce świecić.',
    'Lew odpowiada karcie Mocy i pokazuje, że prawdziwa siła jest ciepła. Mówi o twórczości, dumie i hojności, także o potrzebie bycia zauważonym.',
    'Wielkoduszność, odwaga, radość.', 'Pycha, dramatyzowanie.',
    'Przed kim nie muszę błyszczeć, żeby mnie lubił?', ['lew', 'planeta-slonce', 'slonecznik']
  ),
  zodiac(
    'panna', 'Panna',
    'Znak ziemski, zmienny, od około 23 sierpnia do 22 września. Włada nim Merkury. Według Chrzanowskiej kartą osoby jest Giermek Denarów, w tej talii Paź.',
    'Uważność na szczegół, który decyduje o całości.',
    'Panna odpowiada Pustelnikowi, z czym zgadzają się oba systemy. Oddziela ziarno od plew, porządkuje i doskonali. W rozkładzie prosi o precyzję i skromność.',
    'Rzetelność, pomoc, zdrowy rozsądek.', 'Krytycyzm, zamartwianie się.',
    'Co jest już wystarczająco dobre?', ['latarnia', 'planeta-merkury', 'zboze']
  ),
  zodiac(
    'waga', 'Waga',
    'Znak powietrzny, kardynalny, od około 23 września do 22 października. Włada nim Wenus. Według Chrzanowskiej kartą osoby jest Królowa Mieczy.',
    'Szukanie miary, w której obie strony mogą oddychać.',
    'Waga odpowiada Sprawiedliwości. Wnosi takt, poczucie formy i zdolność widzenia cudzej racji. Chrzanowska dostrzega ją też u Kochanków i w Równowadze.',
    'Dyplomacja, uczciwość, estetyka.', 'Zwlekanie, zgoda dla świętego spokoju.',
    'Jaką decyzję odkładam, żeby nikogo nie urazić?', ['waga', 'planeta-wenus', 'liczba-6']
  ),
  zodiac(
    'skorpion', 'Skorpion',
    'Znak wodny, stały, od około 23 października do 21 listopada. Włada nim Pluton, dawniej Mars. Według Chrzanowskiej kartą osoby jest Rycerz Kielichów.',
    'Głębia, która nie zadowala się pozorem.',
    'Skorpion odpowiada Śmierci. Mówi o namiętności, zaufaniu i końcach, po których coś odrasta. Zejście na dno jest tu metodą, a nie wypadkiem.',
    'Przenikliwość, lojalność, odrodzenie.', 'Zazdrość, zemsta, kontrola.',
    'Co powiedziałbym, gdybym nie bał się skutków prawdy?', ['orzel', 'planeta-pluton', 'grob']
  ),
  zodiac(
    'strzelec', 'Strzelec',
    'Znak ognisty, zmienny, od około 22 listopada do 21 grudnia. Włada nim Jowisz. Według Chrzanowskiej kartą osoby jest Giermek Buław, w tej talii Paź.',
    'Strzała wypuszczona ku sensowi.',
    'Strzelec odpowiada Umiarkowaniu, bo żeby trafić, trzeba wyważyć łuk. Wnosi wiarę, podróż i ciekawość innych kultur.',
    'Optymizm, szczerość, szeroki horyzont.', 'Przesada, pouczanie, ucieczka w dal.',
    'W co celuję i czy umiem to nazwać jednym słowem?', ['planeta-jowisz', 'droga', 'zywiol-ogien']
  ),
  zodiac(
    'koziorozec', 'Koziorożec',
    'Znak ziemski, kardynalny, od około 22 grudnia do 19 stycznia. Włada nim Saturn. Według Chrzanowskiej kartą osoby jest Królowa Denarów.',
    'Cierpliwa wspinaczka na szczyt, który ktoś musi utrzymać.',
    'Złoty Brzask przypisuje Koziorożca Diabłu: ambicja i materia mogą stać się łańcuchem. Chrzanowska widzi go u Arcykapłana, czyli w tradycji i strukturze. Oba ujęcia pytają o cenę pozycji.',
    'Dyscyplina, odpowiedzialność, trwałość.', 'Chłód, praca zamiast życia.',
    'Kto czeka na mnie u podnóża tej góry?', ['baran', 'planeta-saturn', 'gory']
  ),
  zodiac(
    'wodnik', 'Wodnik',
    'Znak powietrzny, stały, od około 20 stycznia do 18 lutego. Włada nim Uran, dawniej Saturn. Według Chrzanowskiej kartą osoby jest Rycerz Mieczy.',
    'Dzban wylany dla wszystkich.',
    'Wodnik odpowiada Gwieździe, na której kobieta nalewa wodę ziemi i jezioru. Mówi o przyjaźni, idei i przyszłości, która ma służyć więcej niż jednej osobie.',
    'Niezależność, humanizm, wynalazczość.', 'Dystans, upór ideowy.',
    'Dla kogo, poza mną, to ma sens?', ['gwiazda', 'planeta-uran', 'zywiol-powietrze']
  ),
  zodiac(
    'ryby', 'Ryby',
    'Znak wodny, zmienny, od około 19 lutego do 20 marca. Włada nim Neptun, dawniej Jowisz. Według Chrzanowskiej kartą osoby jest Giermek Kielichów, w tej talii Paź.',
    'Wrażliwość bez brzegów.',
    'Ryby odpowiadają Księżycowi i zamykają zodiak powrotem do morza. Wnoszą współczucie, sztukę i sen, a wraz z nimi potrzebę zakotwiczenia w ciele i rytmie dnia. Chrzanowska wskazuje je też u Wisielca.',
    'Empatia, natchnienie, przebaczenie.', 'Ucieczka, rola ofiary, zamęt.',
    'Które uczucie, choć je noszę, wcale nie jest moje?', ['ryba', 'planeta-neptun', 'morze']
  ),
];
