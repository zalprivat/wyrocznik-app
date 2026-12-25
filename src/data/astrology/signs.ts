/** Dwanaście znaków. Opracowanie własne; światło, cień i pytanie trzyma słownik symboli (`zodiak-…`). */

export interface SignEntry {
  id: string;
  dates: string;
  ruler: string;
  /** Znak przeciwległy i to, czego uczy. */
  axis: string;
  essence: [string, string];
  relations: string;
  work: string;
  growth: string;
  tarot: string;
}

export const SIGNS: SignEntry[] = [
  {
    id: 'baran',
    dates: '21 marca – 19 kwietnia',
    ruler: 'Mars',
    axis: 'Naprzeciw leży Waga. Baran pyta „czego chcę ja”, Waga „czego potrzebujemy my”.',
    essence: [
      'Baran otwiera zodiak w chwili równonocy, gdy dzień zaczyna wygrywać z nocą. Ma w sobie energię kiełka, który nie pyta, czy ziemia jest gotowa. Działa z impulsu, uczy się w biegu i najlepiej czuje się tam, gdzie coś dopiero powstaje.',
      'Jego siłą jest prostota zamiaru. Baran mówi, co myśli, i rzadko nosi urazę. Trudniej przychodzi mu to, co wymaga powtarzania: utrzymanie tempa, czekanie na innych, wykończenie szczegółów.',
    ],
    relations: 'Szuka partnera, przy którym nie trzeba się hamować. Kłóci się gwałtownie i krótko. Bliskość buduje wspólnym działaniem, a gaśnie w atmosferze niedomówień.',
    work: 'Dobrze wypada w rozruchu, ratowaniu sytuacji i tam, gdzie decyzję podejmuje się samodzielnie. Potrzebuje krótkich etapów i widocznego celu.',
    growth: 'Zatrzymać się na jeden oddech przed odpowiedzią i kończyć choć część tego, co zaczęte.',
    tarot: 'Cesarz pokazuje dojrzałego Barana: impuls zamieniony w prawo i ochronę. Baranie głowy zdobią jego tron.',
  },
  {
    id: 'byk',
    dates: '20 kwietnia – 20 maja',
    ruler: 'Wenus',
    axis: 'Naprzeciw leży Skorpion. Byk gromadzi i zachowuje, Skorpion uczy oddawać i przemieniać.',
    essence: [
      'Byk przejmuje to, co Baran zasiał, i pozwala temu rosnąć. Poznaje świat przez zmysły: dotyk, smak, zapach i dźwięk. Potrzebuje czasu, żeby się przekonać, a potem trudno go ruszyć z miejsca.',
      'Daje spokój i trwałość. Umie cieszyć się tym, co jest, i dba o to, co ma wartość. Ta sama cecha zamienia się w upór, kiedy bezpieczeństwo staje się ważniejsze niż życie, któremu miało służyć.',
    ],
    relations: 'Kocha wiernie, przez obecność i konkretną troskę. Źle znosi nagłe zmiany i niepewność uczuć. Zazdrość bywa sygnałem, że zabrakło spokojnej rozmowy o potrzebach.',
    work: 'Ceni jakość i stały rytm. Sprawdza się tam, gdzie liczy się wytrwałość, wyczucie materiału, pieniądz lub piękno.',
    growth: 'Odróżnić to, co karmi, od tego, co jest tylko znajome.',
    tarot: 'Kapłan strzeże wartości, które przeszły próbę czasu. Obok niego Cesarzowa, karta Wenus, pokazuje zmysłową i płodną stronę Byka.',
  },
  {
    id: 'bliznieta',
    dates: '21 maja – 20 czerwca',
    ruler: 'Merkury',
    axis: 'Naprzeciw leży Strzelec. Bliźnięta zbierają fakty, Strzelec szuka ich sensu.',
    essence: [
      'Bliźnięta nadają rzeczom nazwy i natychmiast sprawdzają, czy dałoby się je nazwać inaczej. Myślą w rozmowie. Potrafią trzymać w głowie dwie sprzeczne racje i obie potraktować poważnie.',
      'Wnoszą lekkość, ciekawość i zdolność szybkiego uczenia się. Ich cieniem jest rozproszenie: wiele otwartych wątków i mało czasu na to, by któryś naprawdę zapuścił korzenie.',
    ],
    relations: 'Potrzebują rozmowy bardziej niż deklaracji. Śmiech i ciekawość są dla nich formą czułości. Milczenie odbierają jak zamknięte drzwi.',
    work: 'Dobrze czują się w nauczaniu, mediach, handlu, tłumaczeniu i wszędzie tam, gdzie łączy się ludzi lub informacje.',
    growth: 'Zostać przy jednym pytaniu dłużej, niż jest to wygodne.',
    tarot: 'Kochankowie pokazują, że wybór wymaga najpierw rozróżnienia. Merkury prowadzi też do Maga, mistrza słowa.',
  },
  {
    id: 'rak',
    dates: '21 czerwca – 22 lipca',
    ruler: 'Księżyc',
    axis: 'Naprzeciw leży Koziorożec. Rak tworzy dom, Koziorożec wychodzi z niego, by wziąć odpowiedzialność w świecie.',
    essence: [
      'Rak zaczyna się w najdłuższym dniu roku, od którego światło już tylko się cofa. Stąd jego wrażliwość na przemijanie i potrzeba ochrony tego, co kruche. Pamięta nastrój miejsca lepiej niż fakty.',
      'Jego siłą jest troska połączona z wyczuciem. Rak wie, kto przy stole milczy i dlaczego. Zraniony chowa się w skorupie i czeka, aż ktoś się domyśli.',
    ],
    relations: 'Oddaje serce powoli i na długo. Potrzebuje pewności, że jest u siebie. Bliskość oznacza dla niego wspólną historię, rytuały i pamięć o drobiazgach.',
    work: 'Sprawdza się w opiece, edukacji, gastronomii, pracy z historią i domem oraz w zespołach, które traktuje jak rodzinę.',
    growth: 'Mówić o potrzebie wprost, zanim zamieni się w żal.',
    tarot: 'Rydwan niesie dom ze sobą, jak skorupę. Kapłanka, karta Księżyca, przechowuje to, czego Rak nie wypowiada.',
  },
  {
    id: 'lew',
    dates: '23 lipca – 22 sierpnia',
    ruler: 'Słońce',
    axis: 'Naprzeciw leży Wodnik. Lew świeci osobiście, Wodnik dba, by światła starczyło dla wszystkich.',
    essence: [
      'Lew przypada na pełnię lata, gdy wszystko jest widoczne. Tworzy całym sercem i chce, by to, co robi, nosiło jego podpis. Hojność jest dla niego naturalna, bo wierzy, że ciepła nie ubywa od dawania.',
      'Potrzebuje odzewu. Bez niego zaczyna grać coraz głośniej albo wycofuje się urażony. Dojrzały Lew odkrywa, że Słońce świeci także wtedy, gdy nikt nie klaszcze.',
    ],
    relations: 'Kocha z rozmachem, lojalnie i dumnie. Chce być wybierany wciąż na nowo. Najbardziej rani go obojętność i żart kosztem godności.',
    work: 'Dobrze prowadzi zespół, uczy, występuje i tworzy. Potrzebuje obszaru, za który odpowiada własnym imieniem.',
    growth: 'Oddzielić własną wartość od reakcji widowni.',
    tarot: 'Moc pokazuje lwa oswojonego łagodnością. Słońce, karta władcy znaku, mówi o radości, która niczego nie udowadnia.',
  },
  {
    id: 'panna',
    dates: '23 sierpnia – 22 września',
    ruler: 'Merkury',
    axis: 'Naprzeciw leżą Ryby. Panna rozróżnia i porządkuje, Ryby przypominają, że całość jest większa niż suma części.',
    essence: [
      'Panna przychodzi w czasie żniw i oddziela ziarno od plew. Widzi szczegół, od którego zależy całość, i umie poprawić to, co inni uznali za gotowe. Służba nie jest dla niej poniżeniem, lecz sposobem okazywania miłości.',
      'Jej uwaga działa w obie strony. Potrafi ulepszać świat i potrafi zamęczyć siebie listą braków. Spokój przychodzi, gdy „wystarczająco dobre” przestaje brzmieć jak porażka.',
    ],
    relations: 'Okazuje uczucie praktycznie: pamięta, naprawia, przygotowuje. Krytykuje zwykle to, na czym jej zależy. Potrzebuje usłyszeć, że jej starania są widziane.',
    work: 'Mistrzyni rzemiosła, analizy, redakcji i organizacji. Potrzebuje jasnych zasad oraz pracy, która komuś realnie pomaga.',
    growth: 'Traktować siebie z taką samą cierpliwością, z jaką traktuje się czyjeś pierwsze próby.',
    tarot: 'Pustelnik oświetla jeden krok naraz. To Panna, która zamieniła krytykę w mądrość.',
  },
  {
    id: 'waga',
    dates: '23 września – 22 października',
    ruler: 'Wenus',
    axis: 'Naprzeciw leży Baran. Waga szuka zgody, Baran przypomina, że zgoda wymaga także własnego zdania.',
    essence: [
      'Waga zaczyna się w dniu jesiennej równonocy. Porównuje, zestawia i szuka punktu, w którym obie strony mogą oddychać. Ma wyczucie formy: słowa, gestu, koloru i proporcji.',
      'Umie zobaczyć rację przeciwnika, co czyni z niej dobrą mediatorkę i słabą stronniczkę. Kłopot zaczyna się wtedy, gdy spokój staje się ważniejszy od uczciwości i decyzja czeka zbyt długo.',
    ],
    relations: 'W relacji poznaje siebie. Ceni równość, takt i piękno wspólnych chwil. Unika konfliktu, więc trudne sprawy potrafią zbierać się w ciszy.',
    work: 'Dobrze odnajduje się w prawie, doradztwie, dyplomacji, sztuce i projektowaniu oraz wszędzie tam, gdzie trzeba pogodzić interesy.',
    growth: 'Zająć stanowisko, zanim zrobi to za nią czas.',
    tarot: 'Sprawiedliwość trzyma wagę i miecz: samo ważenie nie wystarczy, potrzebne jest rozstrzygnięcie.',
  },
  {
    id: 'skorpion',
    dates: '23 października – 21 listopada',
    ruler: 'Pluton, tradycyjnie Mars',
    axis: 'Naprzeciw leży Byk. Skorpion rozbiera do fundamentu, Byk uczy cieszyć się tym, co zostało.',
    essence: [
      'Skorpion rządzi porą, w której przyroda schodzi pod ziemię. Interesuje go to, co ukryte: motyw, tajemnica, prawdziwa cena. Nie ufa pozorom i rzadko daje się zwieść uprzejmości.',
      'Przeżywa w całości albo wcale. Potrafi podnieść się po stracie, która innych by zatrzymała. Jego cieniem jest kontrola: próba zabezpieczenia się przed bólem przez trzymanie wszystkiego w ręku.',
    ],
    relations: 'Szuka więzi, w której nic nie trzeba udawać. Zaufania udziela raz i pamięta jego złamanie. Zazdrość często skrywa lęk przed utratą wpływu.',
    work: 'Sprawdza się w badaniach, psychologii, śledztwach, finansach i zarządzaniu kryzysem, czyli tam, gdzie inni wolą nie zaglądać.',
    growth: 'Puścić to, co i tak już się skończyło, i nie szukać winnych.',
    tarot: 'Śmierć mówi o końcu, który robi miejsce. Sąd Ostateczny, karta Plutona, dopowiada, co dzieje się potem.',
  },
  {
    id: 'strzelec',
    dates: '22 listopada – 21 grudnia',
    ruler: 'Jowisz',
    axis: 'Naprzeciw leżą Bliźnięta. Strzelec głosi, Bliźnięta sprawdzają szczegóły.',
    essence: [
      'Strzelec patrzy ponad horyzont. W najciemniejszych tygodniach roku pielęgnuje wiarę, że dalej jest coś wartego drogi. Interesuje go sens: filozofia, podróż, inna kultura, wielka idea.',
      'Zaraża optymizmem i mówi bez ogródek. Bywa, że obiecuje więcej, niż zdoła unieść, albo bierze własne przekonanie za prawdę powszechną.',
    ],
    relations: 'Potrzebuje przestrzeni i wspólnej przygody. Kocha szczerze, choć niekiedy niezręcznie. Dusi się tam, gdzie każdą nieobecność trzeba tłumaczyć.',
    work: 'Dobrze czuje się w edukacji, podróżach, wydawnictwie, sporcie i pracy z zagranicą. Potrzebuje celu większego niż plan kwartalny.',
    growth: 'Dotrzymywać małych obietnic z takim samym zapałem jak wielkich.',
    tarot: 'Umiarkowanie uczy napinać łuk z miarą. Koło Fortuny, karta Jowisza, przynosi szansę, którą trzeba jeszcze rozpoznać.',
  },
  {
    id: 'koziorozec',
    dates: '22 grudnia – 19 stycznia',
    ruler: 'Saturn',
    axis: 'Naprzeciw leży Rak. Koziorożec wspina się na szczyt, Rak pyta, kto czeka w domu.',
    essence: [
      'Koziorożec zaczyna się w najdłuższą noc, od której światła znów przybywa, choć po odrobinie. Tak właśnie pracuje: powoli, z planem na lata i bez liczenia na szczęśliwy przypadek.',
      'Daje oparcie i dotrzymuje słowa. Ma suche poczucie humoru, które z wiekiem łagodnieje. Jego cieniem jest przekonanie, że na odpoczynek i czułość trzeba najpierw zasłużyć.',
    ],
    relations: 'Okazuje uczucie odpowiedzialnością. O emocjach mówi rzadko, za to jest, gdy trzeba. Potrzebuje partnera, który szanuje jego cele i nie boi się rozebrać zbroi.',
    work: 'Buduje instytucje, firmy i długie kariery. Umie zarządzać czasem oraz brać na siebie decyzje niepopularne.',
    growth: 'Pozwolić sobie na radość przed końcem wspinaczki.',
    tarot: 'Diabeł pokazuje cenę ambicji, która zapomniała o celu. Świat, karta Saturna, mówi o tym, jak smakuje dzieło ukończone.',
  },
  {
    id: 'wodnik',
    dates: '20 stycznia – 18 lutego',
    ruler: 'Uran, tradycyjnie Saturn',
    axis: 'Naprzeciw leży Lew. Wodnik myśli o wspólnocie, Lew przypomina o sercu pojedynczej osoby.',
    essence: [
      'Wodnik patrzy z pewnej odległości i dlatego widzi układ, którego nie zauważają ci w środku. Myśli o przyszłości, zadaje niewygodne pytania i szuka zasad, które byłyby dobre dla każdego.',
      'Jest znakiem stałym, więc jego poglądy bywają trwalsze, niż sam przyznaje. Broni wolności, także własnej, i czasem ucieka w ideę przed czymś, co trzeba po prostu poczuć.',
    ],
    relations: 'Przyjaźń jest dla niego fundamentem miłości. Potrzebuje niezależności i partnera, którego naprawdę ciekawi. Nacisk na wyznania skutkuje dystansem.',
    work: 'Dobrze odnajduje się w technologii, nauce, organizacjach społecznych i wszędzie tam, gdzie można zmienić zastany system.',
    growth: 'Zejść z idei do konkretnego człowieka, który siedzi obok.',
    tarot: 'Gwiazda wylewa wodę dla wszystkich, bez pytania o zasługi. Głupiec, łączony z Uranem, dodaje odwagę wyjścia poza schemat.',
  },
  {
    id: 'ryby',
    dates: '19 lutego – 20 marca',
    ruler: 'Neptun, tradycyjnie Jowisz',
    axis: 'Naprzeciw leży Panna. Ryby rozpuszczają granice, Panna uczy, gdzie warto je zachować.',
    essence: [
      'Ryby zamykają zodiak i niosą w sobie coś z każdego znaku. Czują nastrój pokoju, zanim padnie słowo. Myślą obrazem, muzyką i przeczuciem, a współczucie przychodzi im bez wysiłku.',
      'Ich dar jest też ich kłopotem. Trudno odróżnić uczucie własne od cudzego i marzenie od planu. Potrzebują samotności, snu i twórczości, żeby wrócić do siebie.',
    ],
    relations: 'Kochają bezwarunkowo, czasem bardziej obraz niż osobę. Pomagają chętnie, choć nie zawsze pytają, czy pomoc jest potrzebna. Łagodność jest dla nich ważniejsza niż racja.',
    work: 'Dobrze czują się w sztuce, muzyce, filmie, terapii i opiece. Potrzebują struktury z zewnątrz i czasu bez zadań.',
    growth: 'Stawiać granice bez poczucia winy.',
    tarot: 'Księżyc prowadzi przez wodę i sen. Wisielec, karta Neptuna, pokazuje oddanie, które niesie wgląd, a nie krzywdę.',
  },
];
