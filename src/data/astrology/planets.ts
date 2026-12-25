import type { PlanetId } from './basics';

/** Planety. Opracowanie własne; mit, światło, cień i pytanie trzyma słownik symboli (`planeta-…`). */

export interface PlanetEntry {
  id: PlanetId;
  /** Krótka nazwa sfery w mianowniku, używana w opisach aspektów. */
  domain: string;
  group: 'osobista' | 'społeczna' | 'pokoleniowa';
  cycle: string;
  essence: [string, string];
  dignity: string;
  retrograde: string;
  /** Co oznacza jej tranzyt przez ważny punkt horoskopu. */
  transit: string;
}

export const PLANETS: PlanetEntry[] = [
  {
    id: 'slonce',
    domain: 'tożsamość i wola',
    group: 'osobista',
    cycle: 'Obchodzi zodiak w rok, w każdym znaku spędza około miesiąca.',
    essence: [
      'Słońce pokazuje, kim się stajesz, gdy działasz w zgodzie ze sobą. To nie gotowa cecha, tylko kierunek: coś, co świeci tym mocniej, im częściej z tego korzystasz.',
      'Znak Słońca mówi, w jaki sposób wyrażasz siebie. Dom wskazuje, w której części życia chcesz być zauważany i za co bierzesz odpowiedzialność.',
    ],
    dignity: 'Włada Lwem, jest wywyższone w Baranie. Trudniej wyraża się w Wodniku i w Wadze.',
    retrograde: 'Słońce nigdy nie jest wsteczne, bo to Ziemia krąży wokół niego.',
    transit: 'Rozjaśnia na kilka dni sprawę, której dotyka.',
  },
  {
    id: 'ksiezyc',
    domain: 'potrzeby i emocje',
    group: 'osobista',
    cycle: 'Obchodzi zodiak w nieco ponad 27 dni, w każdym znaku spędza około dwóch i pół dnia.',
    essence: [
      'Księżyc opisuje to, co dzieje się w tobie, zanim zdążysz pomyśleć. Mówi o nawykach z dzieciństwa, o tym, co uspokaja, i o tym, jak dajesz oraz przyjmujesz opiekę.',
      'Znak Księżyca wielu osobom wydaje się bliższy niż znak Słońca, zwłaszcza w domu i w zmęczeniu. Dom pokazuje, gdzie szukasz schronienia.',
    ],
    dignity: 'Włada Rakiem, jest wywyższony w Byku. Trudniej wyraża się w Koziorożcu i w Skorpionie.',
    retrograde: 'Księżyc nigdy nie jest wsteczny.',
    transit: 'Zmienia nastrój na kilka godzin.',
  },
  {
    id: 'merkury',
    domain: 'myślenie i słowo',
    group: 'osobista',
    cycle: 'Obchodzi zodiak mniej więcej w rok i nigdy nie oddala się od Słońca o więcej niż 28 stopni.',
    essence: [
      'Merkury opisuje, jak się uczysz, mówisz i łączysz fakty. Pokazuje, czy myślisz w rozmowie czy w ciszy, od szczegółu czy od całości.',
      'Dom Merkurego wskazuje sprawy, o których najwięcej myślisz. Aspekty mówią, czy słowo płynie swobodnie, czy musi się najpierw przez coś przebić.',
    ],
    dignity: 'Włada Bliźniętami i Panną, w Pannie jest też wywyższony. Trudniej wyraża się w Strzelcu i w Rybach.',
    retrograde: 'Bywa wsteczny trzy lub cztery razy w roku, za każdym razem przez około trzy tygodnie. To dobry czas na poprawki i powroty, a nie powód, by odwoływać życie. W horoskopie urodzeniowym mówi o myśleniu, które woli przemyśleć rzecz dwa razy.',
    transit: 'Przynosi rozmowę, wiadomość lub temat do przemyślenia.',
  },
  {
    id: 'wenus',
    domain: 'uczucia i wartości',
    group: 'osobista',
    cycle: 'Obchodzi zodiak mniej więcej w rok i nie oddala się od Słońca o więcej niż 48 stopni.',
    essence: [
      'Wenus pokazuje, co cię przyciąga i jak przyciągasz innych. Rządzi miłością, przyjemnością, smakiem i pieniędzmi, bo wszystkie te sprawy dotyczą wartości.',
      'Znak Wenus opisuje język, w jakim okazujesz uczucie. Dom wskazuje, gdzie szukasz piękna i zgody.',
    ],
    dignity: 'Włada Bykiem i Wagą, jest wywyższona w Rybach. Trudniej wyraża się w Skorpionie, w Baranie i w Pannie.',
    retrograde: 'Bywa wsteczna co około dziewiętnaście miesięcy, przez mniej więcej sześć tygodni. Wracają wtedy pytania o to, co i kogo naprawdę cenisz.',
    transit: 'Łagodzi i zaprasza do zgody.',
  },
  {
    id: 'mars',
    domain: 'działanie i gniew',
    group: 'osobista',
    cycle: 'Obchodzi zodiak w niecałe dwa lata, w znaku spędza zwykle sześć do ośmiu tygodni.',
    essence: [
      'Mars mówi, jak sięgasz po to, czego chcesz, i jak bronisz granic. To siła mięśnia, popędu i sprzeciwu. Bez niego dobre chęci pozostają chęciami.',
      'Znak Marsa opisuje styl działania i złości. Dom pokazuje, gdzie walczysz najchętniej, a czasem niepotrzebnie.',
    ],
    dignity: 'Włada Baranem, a tradycyjnie także Skorpionem, jest wywyższony w Koziorożcu. Trudniej wyraża się w Wadze, w Byku i w Raku.',
    retrograde: 'Bywa wsteczny co około dwa lata, przez dwa do dwóch i pół miesiąca. Energia zwraca się wtedy do środka, więc lepiej poprawiać strategię niż forsować start.',
    transit: 'Dodaje energii i niecierpliwości; warto dać jej ruch zamiast sporu.',
  },
  {
    id: 'jowisz',
    domain: 'wiara i rozwój',
    group: 'społeczna',
    cycle: 'Obchodzi zodiak w około dwanaście lat, w każdym znaku spędza mniej więcej rok.',
    essence: [
      'Jowisz pokazuje, gdzie życie chce rosnąć. Daje zaufanie, szerszy obraz i skłonność do hojności. Czego dotknie, to powiększa, więc także przesadę.',
      'Znak Jowisza opisuje, w co wierzysz i jak szukasz sensu. Dom wskazuje obszar, w którym łatwiej o szansę, jeżeli wyjdziesz jej naprzeciw.',
    ],
    dignity: 'Włada Strzelcem, a tradycyjnie także Rybami, jest wywyższony w Raku. Trudniej wyraża się w Bliźniętach, w Pannie i w Koziorożcu.',
    retrograde: 'Jest wsteczny około czterech miesięcy w roku. Wzrost przenosi się wtedy do wewnątrz: w naukę, przekonania i ocenę dotychczasowych planów.',
    transit: 'Otwiera i poszerza; warto powiedzieć „tak”, ale policzyć koszty.',
  },
  {
    id: 'saturn',
    domain: 'granice i odpowiedzialność',
    group: 'społeczna',
    cycle: 'Obchodzi zodiak w około dwadzieścia dziewięć lat, w znaku spędza około dwóch i pół roku.',
    essence: [
      'Saturn wskazuje, gdzie nie ma dróg na skróty. W jego dziedzinie długo czujesz, że umiesz za mało, a potem właśnie tam zdobywasz mistrzostwo.',
      'Jego powrót do miejsca z urodzenia, około dwudziestego dziewiątego i pięćdziesiątego ósmego roku życia, astrologia łączy z pytaniem, które konstrukcje życia są naprawdę twoje.',
    ],
    dignity: 'Włada Koziorożcem, a tradycyjnie także Wodnikiem, jest wywyższony w Wadze. Trudniej wyraża się w Raku, we Lwie i w Baranie.',
    retrograde: 'Jest wsteczny około czterech i pół miesiąca w roku. Skłania do przeglądu zobowiązań i zasad, które nakładasz na siebie.',
    transit: 'Sprawdza trwałość i prosi o cierpliwość; zostaje to, co ma fundament.',
  },
  {
    id: 'uran',
    domain: 'wolność i przełom',
    group: 'pokoleniowa',
    cycle: 'Obchodzi zodiak w około osiemdziesiąt cztery lata, w znaku spędza około siedmiu.',
    essence: [
      'Uran przerywa to, co działa już tylko z rozpędu. Przynosi olśnienie, wynalazek, nagłą zmianę planu i potrzebę oddychania własnym powietrzem.',
      'Znak dzielisz z całym rocznikiem, dlatego osobiste znaczenie ma przede wszystkim dom i bliskie aspekty. Pokazują, gdzie nie dasz się wtłoczyć w schemat.',
    ],
    dignity: 'We współczesnej astrologii włada Wodnikiem.',
    retrograde: 'Jest wsteczny około pięciu miesięcy w roku, więc wiele osób ma go takim w horoskopie. Bunt dojrzewa wtedy w środku, zanim stanie się widoczny.',
    transit: 'Odświeża i zaskakuje; zostaw w planach miejsce na zmianę.',
  },
  {
    id: 'neptun',
    domain: 'wyobraźnia i tęsknota',
    group: 'pokoleniowa',
    cycle: 'Obchodzi zodiak w około sto sześćdziesiąt pięć lat, w znaku spędza około czternastu.',
    essence: [
      'Neptun rozmywa kontury. Dzięki temu rodzą się muzyka, współczucie i wiara, ale także złudzenie. W jego dziedzinie widzisz ideał i niełatwo dostrzec szczegóły.',
      'Najwięcej mówi jego dom: tam oddajesz się czemuś większemu i tam warto od czasu do czasu poprosić kogoś trzeźwego o zdanie.',
    ],
    dignity: 'We współczesnej astrologii włada Rybami.',
    retrograde: 'Jest wsteczny około pięciu miesięcy w roku. Mgła nieco opada i łatwiej zobaczyć, co było marzeniem, a co unikiem.',
    transit: 'Uwrażliwia i rozmywa; ważne ustalenia dobrze mieć na piśmie.',
  },
  {
    id: 'pluton',
    domain: 'władza i przemiana',
    group: 'pokoleniowa',
    cycle: 'Obchodzi zodiak w około dwieście czterdzieści osiem lat, w znaku spędza od kilkunastu do około trzydziestu.',
    essence: [
      'Pluton schodzi do korzenia. Dotyczy tego, czego nie da się poprawić, a jedynie przemienić: uwikłań, władzy, lęku i siły, która zostaje, gdy odpadną pozory.',
      'Dom Plutona pokazuje obszar, w którym nie zadowalają cię powierzchowne odpowiedzi. Bywa to miejsce kryzysu i zarazem największej mocy.',
    ],
    dignity: 'We współczesnej astrologii włada Skorpionem.',
    retrograde: 'Jest wsteczny około pięciu miesięcy w roku. Przemiana toczy się wtedy pod powierzchnią.',
    transit: 'Pogłębia i oczyszcza; trzymanie się na siłę kosztuje najwięcej.',
  },
];

export const getPlanetEntry = (id: string) => PLANETS.find((planet) => planet.id === id);
