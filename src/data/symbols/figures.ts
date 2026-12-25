import type { TarotSymbol } from '../../types/symbols';

export const FIGURE_SYMBOLS: TarotSymbol[] = [
  {
    id: 'nagosc',
    name: 'Nagość',
    category: 'postacie',
    lead: 'Stan bez roli, stroju i pozycji: człowiek taki, jaki jest, zanim zacznie się przedstawiać.',
    meaning:
      'Strój w tarocie mówi o funkcji, dlatego jego brak jest zawsze znaczący. Naga postać niczego nie ukrywa i niczym się nie chroni. Na jednych kartach oznacza to zaufanie i prawdę o sobie, na innych bezbronność wobec sił, które człowiek obudził. O odcieniu decyduje otoczenie: woda i słońce wskazują na swobodę, ciemne tło i łańcuchy na utratę godności. W tej talii postacie nagie w oryginale noszą jasne lniane szaty, ale znaczenie zostaje to samo.',
    roots:
      'W sztuce chrześcijańskiej rozróżniano nagość niewinną, czyli rajską, oraz nagość wstydu po wygnaniu z Edenu. Renesans dodał do tego nagą Prawdę, która nie potrzebuje ozdób, w odróżnieniu od strojnej próżności.',
    light: 'Szczerość bez wyrachowania, zgoda na siebie, relacja, w której można odłożyć maskę.',
    shadow: 'Odsłonięcie się przed niewłaściwą osobą, wstyd, poczucie, że ktoś widzi więcej, niż chcemy pokazać.',
    question: 'Co przestałoby mnie chronić, gdybym w tej sprawie powiedział całą prawdę?',
    related: ['dziecko', 'zaslona', 'zbroja'],
    cards: { by: 'detail', pattern: /\bnag(osc|ie dziecko)/ },
  },
  {
    id: 'dziecko',
    name: 'Dziecko',
    category: 'postacie',
    lead: 'Życie, które zaczyna się od nowa i jeszcze nie wie, że czegoś nie wolno.',
    meaning:
      'Dziecko na karcie rzadko oznacza dosłownie potomka. Częściej pokazuje świeżą część psychiki: ciekawą, spontaniczną, zależną od troski. Zjawia się tam, gdzie kończy się lęk, albo tam, gdzie dawne doświadczenie wciąż domaga się uwagi. W „Misterium Tarota” powraca pod postacią wewnętrznego dziecka, które trzeba odnaleźć, zanim uda się zrozumieć własne uczucia.',
    roots:
      'Boskie dziecko występuje w wielu mitach: Horus na kolanach Izydy, Dionizos ukryty przed gniewem Hery, Jezus w żłobie. Carl Gustav Jung widział w nim zapowiedź przyszłej całości osobowości.',
    light: 'Radość, nauka przez zabawę, nowy projekt lub relacja, które potrzebują opieki, a nie kontroli.',
    shadow: 'Niedojrzałość, dziecięcy uraz wpływający na dzisiejsze reakcje, oczekiwanie, że ktoś inny weźmie odpowiedzialność.',
    question: 'Czego w tej sytuacji potrzebuje najmłodsza część mnie?',
    related: ['nagosc', 'slonce', 'slonecznik'],
    cards: { by: 'detail', pattern: /\b(dzieck\w*|dzieci|chlopiec)\b/ },
  },
  {
    id: 'aniol',
    name: 'Anioł',
    category: 'postacie',
    lead: 'Pośrednik między tym, co wieczne, a tym, co ludzkie; głos z wyższego piętra świadomości.',
    meaning:
      'Anioł w tarocie nigdy nie działa sam. Błogosławi parę, miesza wodę w kielichach, budzi umarłych. Jest siłą, która porządkuje ludzkie sprawy z pewnej odległości i pokazuje, że sytuacja ma sens większy niż bieżące zdarzenia. Kolor jego szat i skrzydeł podpowiada rodzaj pomocy: czerwień to energia, fiolet to duchowość, biel to oczyszczenie.',
    roots:
      'Greckie słowo angelos znaczy „posłaniec”. Skrzydlaci opiekunowie progów znani byli już w Asyrii i Babilonii. Tradycja biblijna nadała aniołom imiona, a archaniołom Rafałowi, Gabrielowi i Michałowi osobne zadania: leczenie, zwiastowanie i ochronę.',
    light: 'Wsparcie, natchnienie, poczucie prowadzenia, pojednanie, właściwa miara.',
    shadow: 'Czekanie na znak z góry zamiast działania albo głuchota na radę, która już została dana.',
    question: 'Jaką wiadomość odbieram od dawna, choć udaję, że jej nie słyszę?',
    related: ['traba', 'aureola', 'chmury'],
    cards: { by: 'detail', pattern: /\b(archaniol|aniol\w*|czerwone skrzydla)\b/ },
  },
  {
    id: 'dlon-z-chmury',
    name: 'Dłoń z chmury',
    category: 'postacie',
    lead: 'Dar, którego nie da się wypracować: można go tylko przyjąć albo przeoczyć.',
    meaning:
      'Dłoń wysuwająca się z obłoku otwiera każdy z czterech dworów Małych Arkanów. Podaje czystą zasadę żywiołu: iskrę, uczucie, myśl albo ziarno. Nie widać właściciela ręki, bo źródło pozostaje tajemnicą. Karta mówi o szansie, nie o wyniku, a dalszy ciąg zależy od tego, czy ktoś po dar sięgnie.',
    roots:
      'W sztuce wczesnochrześcijańskiej i bizantyjskiej Boga Ojca przedstawiano jako rękę wyłaniającą się z nieba. Ten motyw przejęły stare włoskie i francuskie karty, a później talia Rider–Waite–Smith.',
    light: 'Otwarcie, propozycja, natchnienie, pierwszy impuls wart zapisania i wypróbowania.',
    shadow: 'Okazja odłożona na później, niedowierzanie, poczucie, że się na coś nie zasługuje.',
    question: 'Co dostaję właśnie teraz i czy mam wolne ręce, żeby to wziąć?',
    related: ['chmury', 'liczba-1', 'jod'],
    cards: { by: 'detail', pattern: /\bdlon (wylaniajaca|z chmury)/ },
  },
  {
    id: 'jezdziec',
    name: 'Jeździec',
    category: 'postacie',
    lead: 'Wola, która prowadzi siłę większą od siebie.',
    meaning:
      'Jeździec i wierzchowiec tworzą jedną postać z dwóch natur: rozumu i popędu. O tym, kto naprawdę kieruje, mówi chód konia i układ rąk. Rycerze czterech dworów to cztery sposoby poruszania się przez świat: zapał, uczucie, natarcie i cierpliwość. Śmierć też przyjeżdża konno, bo zmiana ma własne tempo i nie pyta o zgodę.',
    roots:
      'Platon porównał duszę do zaprzęgu, w którym woźnica musi pogodzić konia posłusznego i krnąbrnego. Średniowieczny etos rycerski uczynił z panowania nad koniem miarę panowania nad sobą.',
    light: 'Sprawa rusza z miejsca, człowiek wie, dokąd jedzie, i ma do tego siły.',
    shadow: 'Pośpiech, bycie niesionym przez emocje, ruch pozorowany albo upór w miejscu.',
    question: 'Czy to ja nadaję tempo, czy tylko próbuję utrzymać się w siodle?',
    related: ['kon', 'zbroja', 'choragiew'],
    cards: { by: 'detail', pattern: /\b(kon|konia)\b|rycerz w pelnej/ },
  },
  {
    id: 'zasloniete-oczy',
    name: 'Zasłonięte oczy',
    category: 'postacie',
    lead: 'Granica widzenia: czasem narzucona, częściej wybrana.',
    meaning:
      'Opaska, spuszczona głowa lub twarz ukryta w dłoniach mówią, że obraz sytuacji jest niepełny. Na karcie decyzji zasłonięte oczy pomagają usłyszeć siebie, bo wyłączają podszepty świata. Na karcie uwięzienia pokazują, że więzy trzymają głównie dlatego, że nikt nie sprawdził, jak są zawiązane.',
    roots:
      'Opaska na oczach Temidy pojawiła się w sztuce około przełomu XV i XVI wieku, początkowo jako kpina ze ślepych sądów. Dopiero później stała się znakiem bezstronności.',
    light: 'Świadome odcięcie bodźców, sąd bez uprzedzeń, cisza przed decyzją.',
    shadow: 'Unikanie faktów, lęk, poczucie bezradności większe niż rzeczywista przeszkoda.',
    question: 'Czego wolę nie zobaczyć, bo musiałbym wtedy coś zmienić?',
    related: ['miecz', 'waga', 'lancuch'],
    cards: { by: 'detail', pattern: /opask\w+|zasloniete oczy|twarza w dloniach|spuszczony wzrok/ },
  },
  {
    id: 'kleczenie',
    name: 'Klęczenie i modlitwa',
    category: 'postacie',
    lead: 'Gest uznania, że coś jest większe od mojego zdania.',
    meaning:
      'Klęczący nie zawsze jest poddanym. Może być uczniem, dłużnikiem, człowiekiem w żałobie albo kimś, kto wreszcie odkłada broń. Warto sprawdzić, przed kim klęka: przed osobą, nauką, ciszą czy własną potrzebą. Tarot rozróżnia w ten sposób pokorę, która otwiera, i uległość, która zmniejsza.',
    roots:
      'Hołd lenny składano na kolanach, wkładając złożone dłonie w dłonie seniora. Stamtąd pochodzi dzisiejszy chrześcijański układ rąk do modlitwy, wcześniej bowiem modlono się z ramionami rozłożonymi.',
    light: 'Gotowość do nauki, prośba o pomoc, odpoczynek w ciszy, szacunek dla tradycji.',
    shadow: 'Uzależnienie od autorytetu, poniżenie, pobożność na pokaz, nierówna wymiana.',
    question: 'Przed czym chylę głowę z przekonania, a przed czym z przyzwyczajenia?',
    related: ['klucze', 'grob', 'waga'],
    cards: { by: 'detail', pattern: /klecz\w+|modlitw\w+/ },
  },
  {
    id: 'taniec',
    name: 'Taniec',
    category: 'postacie',
    lead: 'Równowaga w ruchu, której nie da się utrzymać, stojąc w miejscu.',
    meaning:
      'Tancerz nie walczy z ciężarem, tylko go używa. Na karcie Świata taniec jest znakiem spełnienia, w którym nic nie trzeba już udowadniać. W Dwójce Denarów pokazuje sztukę godzenia obowiązków. W Trójce Kielichów mówi o radości, która rośnie, kiedy dzieli się ją z innymi.',
    roots:
      'Śiwa w postaci Nataradży tańcem tworzy i rozwiązuje świat. W Grecji korowody towarzyszyły misteriom, a trzy tańczące Gracje stały się w renesansie obrazem dawania, przyjmowania i oddawania.',
    light: 'Wdzięk, zgranie z rytmem, wspólne świętowanie, zgoda na zmienność.',
    shadow: 'Żonglowanie bez końca, zabawianie innych zamiast rozmowy, zmęczenie pod uśmiechem.',
    question: 'Gdzie próbuję stać sztywno, choć sytuacja prosi o krok w bok?',
    related: ['lemniskata', 'wieniec', 'para'],
    cards: { by: 'detail', pattern: /tanc\w+/ },
  },
  {
    id: 'para',
    name: 'Para',
    category: 'postacie',
    lead: 'Dwie odrębne osoby i to trzecie, co powstaje między nimi.',
    meaning:
      'Para w tarocie to związek, ale też spotkanie przeciwieństw w jednym człowieku: działania i przyjmowania, rozumu i serca. Najwięcej mówi przestrzeń pomiędzy postaciami. U Kochanków stoi w niej góra i anioł, u Diabła łańcuch, w Dwójce Kielichów laska Hermesa. Te trzy obrazy opisują trzy rodzaje więzi: wybraną, uzależnioną i leczącą.',
    roots:
      'Alchemicy nazywali połączenie króla i królowej koniunkcją i widzieli w nim warunek powstania złota. Jung odczytał ten obraz jako spotkanie z animą lub animusem.',
    light: 'Wzajemność, partnerstwo, decyzja podjęta wspólnie, pogodzenie dwóch racji.',
    shadow: 'Zależność, stapianie się z drugą osobą, związek utrzymywany przez lęk.',
    question: 'Co stoi teraz pomiędzy nami i kto to tam postawił?',
    related: ['nagosc', 'lancuch', 'liczba-2'],
    cards: { by: 'detail', pattern: /adama i ewy|\bpar(a|y|e) |\bpary$|dwoje ludzi|pomiedzy kochankami/ },
  },
  {
    id: 'postac-tylem',
    name: 'Postać tyłem',
    category: 'postacie',
    lead: 'Człowiek zwrócony ku czemuś, czego my jeszcze nie widzimy.',
    meaning:
      'Gdy postać stoi tyłem, stajemy za jej plecami i patrzymy w tę samą stronę. Karta przestaje opowiadać o niej, a zaczyna o horyzoncie. Taki gest oznacza oczekiwanie, odejście albo wahanie przed wyborem. Ważne jest to, co zostaje za plecami: pełne naczynia, spalony most czy pusty plac.',
    roots:
      'Malarstwo romantyczne, zwłaszcza obrazy Caspara Davida Friedricha, uczyniło z postaci widzianej od tyłu znak zadumy i tęsknoty. Pamela Colman Smith, z zawodu ilustratorka i scenografka, chętnie korzystała z tego chwytu.',
    light: 'Dalekowzroczność, dojrzała decyzja o odejściu, skupienie na tym, co przed nami.',
    shadow: 'Odwracanie się od bliskich, życie marzeniem, niedokończone pożegnanie.',
    question: 'Czy patrzę ku czemuś, czy od czegoś?',
    related: ['droga', 'morze', 'gory'],
    cards: { by: 'detail', pattern: /plecami do widza|odwrocona tylem|odchodzace|wymykajaca|plaszcz i buty wedrowca/ },
  },
  {
    id: 'splecione-nogi',
    name: 'Skrzyżowane nogi',
    category: 'postacie',
    lead: 'Znak czwórki wpisany w ciało: zatrzymanie, które porządkuje.',
    meaning:
      'Wisielec i tancerka ze Świata układają nogi w ten sam kształt, tylko raz do góry, raz na dół. To jedna z najpiękniejszych klamer w talii. Ofiara i spełnienie okazują się tą samą figurą oglądaną z przeciwnych stron. Kto umiał zawisnąć bez walki, potrafi potem tańczyć bez podpórki.',
    roots:
      'Układ przypominający cyfrę cztery występuje już w tarocie marsylskim u Wisielca i Cesarza. W ezoteryce łączono go z krzyżem nad trójkątem lub pod nim, czyli z panowaniem ducha nad materią albo odwrotnie.',
    light: 'Celowa przerwa, zmiana punktu widzenia, spokój mimo niewygodnej pozycji.',
    shadow: 'Utknięcie, które udaje mądrość, bezsensowne poświęcenie, zwlekanie z ruchem.',
    question: 'Czy ta pauza czegoś mnie uczy, czy tylko odsuwa decyzję?',
    related: ['liczba-4', 'taniec', 'krzyz'],
    cards: { by: 'detail', pattern: /\bnog(i|)\b.*(cztery|wisielca)/ },
  },
];

export const ANIMAL_SYMBOLS: TarotSymbol[] = [
  {
    id: 'pies',
    name: 'Pies',
    category: 'zwierzeta',
    lead: 'Oswojony instynkt: wierność, czujność i ostrzeżenie dane w porę.',
    meaning:
      'Pies towarzyszy Głupcowi nad przepaścią i szczeka, choć nie potrafi powiedzieć dlaczego. Taką właśnie rolę pełni w człowieku przeczucie: nie tłumaczy, tylko daje znać. Na Księżycu pies wyje obok wilka, bo oswojona i dzika natura reagują na to samo światło. W Dziesiątce Denarów leży spokojnie i oznacza dom, w którym można odpocząć.',
    roots:
      'Egipski Anubis z głową szakala prowadził zmarłych, a grecki Cerber pilnował granicy świata podziemnego. Na średniowiecznych nagrobkach pies u stóp zmarłego symbolizował wierność.',
    light: 'Lojalny przyjaciel, zdrowe przeczucie, ochrona domu.',
    shadow: 'Zlekceważone ostrzeżenie, ślepa uległość, lęk szczekający na cienie.',
    question: 'Kto lub co ostrzega mnie po cichu i dlaczego nie słucham?',
    related: ['wilk', 'przepasc', 'ksiezyc'],
    cards: { by: 'detail', pattern: /\bpi?e?s(y|)\b/ },
  },
  {
    id: 'wilk',
    name: 'Wilk',
    category: 'zwierzeta',
    lead: 'Ta część natury, której nie udało się wychować i która bywa mądrzejsza od wychowania.',
    meaning:
      'Wilk stoi po dzikiej stronie księżycowej ścieżki, naprzeciw psa. Ma ten sam rodowód, ale nie zawarł z człowiekiem umowy. Uosabia głód, wolność i samotność, a także pierwotny lęk nocny. Karta nie każe go oswajać, lecz przejść drogą pomiędzy obydwoma zwierzętami.',
    roots:
      'Wilczyca wykarmiła Romulusa i Remusa, a w mitologii nordyckiej Fenrir zerwie więzy na końcu świata. Kultura europejska widziała w wilku i żywicielkę, i niszczyciela.',
    light: 'Niezależność, przetrwanie, zaufanie własnym zmysłom.',
    shadow: 'Strach, który wyolbrzymia zagrożenie, zachłanność, odcięcie od stada.',
    question: 'Jaka moja potrzeba wyje najgłośniej, gdy zostaję sam?',
    related: ['pies', 'ksiezyc', 'wieza'],
    cards: { by: 'detail', pattern: /\bwilk\b/ },
  },
  {
    id: 'lew',
    name: 'Lew',
    category: 'zwierzeta',
    lead: 'Żywotność, duma i gniew, czyli siła, z którą trzeba się zaprzyjaźnić.',
    meaning:
      'Na karcie Mocy lew nie zostaje pokonany, tylko uspokojony. To różnica zasadnicza: stłumiona siła słabnie albo wybucha, a przyjęta służy. Lwy na tronach Buław mówią o autorytecie i odwadze zajęcia miejsca. W „Misterium Tarota” zastępują gołębie przy tronie, gdy władzę Cesarzowej przejmuje Cesarz, a troska ustępuje podbojowi.',
    roots:
      'Lew był zwierzęciem słonecznym w Egipcie i Mezopotamii, a także godłem pokolenia Judy i ewangelisty Marka. W alchemii czerwony lew oznaczał siarkę, czyli palną, czynną zasadę materii.',
    light: 'Odwaga, serce, godność, twórcza pasja pod łagodną opieką.',
    shadow: 'Pycha, wybuch złości, dominacja albo siła wyparta i zawstydzona.',
    question: 'Jak wyglądałby mój gniew, gdybym potraktował go jak sprzymierzeńca?',
    related: ['slonce', 'tetramorf', 'zodiak-lew'],
    cards: { by: 'detail', pattern: /\b(lew|lwa|lwy|lwia)\b/ },
  },
  {
    id: 'kon',
    name: 'Koń',
    category: 'zwierzeta',
    lead: 'Energia ciała, która niesie człowieka dalej, niż zaszedłby sam.',
    meaning:
      'Koń opisuje siłę życiową i jej stan. Galopuje pod Rycerzem Mieczy, idzie stępa pod Rycerzem Kielichów, stoi nieruchomo pod Rycerzem Denarów. Biały niesie Śmierć, bo przemiana jest czysta i nieprzekupna, a pod dzieckiem na Słońcu nie ma nawet siodła, bo zaufanie zastąpiło uprząż.',
    roots:
      'Konie ciągnęły rydwan Heliosa, a ośmionogi Sleipnir woził Odyna między światami. W tradycji słowiańskiej z ruchu świętego konia wróżono o wojnie i pokoju.',
    light: 'Rozpęd, zdrowa ambicja, zgranie ciała i zamiaru.',
    shadow: 'Rozpęd bez kierunku, przemęczenie, popęd, który ponosi.',
    question: 'Jakim chodem poruszam się teraz przez życie: galopem, stępem czy w miejscu?',
    related: ['jezdziec', 'slonce', 'zbroja'],
    cards: { by: 'detail', pattern: /\b(kon|konia|konskiej)\b/ },
  },
  {
    id: 'waz',
    name: 'Wąż',
    category: 'zwierzeta',
    lead: 'Mądrość, która kusi, leczy i zrzuca skórę.',
    meaning:
      'Wąż jest najbardziej dwuznacznym zwierzęciem talii. Przy Drzewie Poznania obiecuje wiedzę i odbiera niewinność. Jako pas Maga gryzie własny ogon i oznacza czas bez końca. Na kole Fortuny schodzi ku materii, a owinięty wokół laski Hermesa przywraca zdrowie. Zawsze zapowiada zmianę, po której nie da się wrócić do dawnego kształtu.',
    roots:
      'Uroboros znany jest z egipskich tekstów grobowych, laska Asklepiosa z wężem do dziś jest znakiem medycyny. Biblijny wąż z Edenu stał się w Europie obrazem pokusy.',
    light: 'Odnowa, wiedza zdobyta doświadczeniem, uzdrowienie, energia życiowa.',
    shadow: 'Manipulacja, pokusa przebrana za mądrość, trwanie w starej skórze.',
    question: 'Która skóra zrobiła się na mnie za ciasna?',
    related: ['drzewo', 'kolo', 'lemniskata'],
    cards: { by: 'detail', pattern: /\bwa?ez\w*|\bwaz\b/ },
  },
  {
    id: 'byk',
    name: 'Byk',
    category: 'zwierzeta',
    lead: 'Cierpliwa potęga ziemi: wolna w rozruchu, trudna do zatrzymania.',
    meaning:
      'Głowy byków zdobią tron Króla Denarów i mówią o dostatku, który powstał z powtarzanej pracy. W narożniku Świata i Koła Fortuny byk trzyma księgę i reprezentuje żywioł ziemi oraz wszystko, co ma ciężar, smak i cenę.',
    roots:
      'Czczono go na Krecie i w Egipcie jako Apisa. W wizji Ezechiela oblicze wołu jest jednym z czterech, a w chrześcijaństwie należy do ewangelisty Łukasza.',
    light: 'Wytrwałość, płodność, zmysłowa przyjemność, bezpieczeństwo materialne.',
    shadow: 'Upór, zazdrosne posiadanie, ociężałość, gniew długo tłumiony.',
    question: 'Co buduję powoli i czy na pewno chcę to mieć za dziesięć lat?',
    related: ['tetramorf', 'zodiak-byk', 'zywiol-ziemia'],
    cards: { by: 'detail', pattern: /\bbyk\w*/ },
  },
  {
    id: 'baran',
    name: 'Baran i kozioł',
    category: 'zwierzeta',
    lead: 'Rogata wola, która bierze przeszkodę czołem.',
    meaning:
      'Baranie głowy na tronie Cesarza to początek i natarcie, pierwszy znak wiosny oraz decyzja podejmowana bez oglądania się na innych. Kozły na tronie Królowej Denarów łączą się z Koziorożcem i oznaczają wspinaczkę oraz zaradność. Kozi kształt Diabła pokazuje tę samą żywotność, gdy służy już tylko pożądaniu.',
    roots:
      'Baran był zwierzęciem Amona i ofiarą zastępującą Izaaka. Kozła ofiarnego wypędzano na pustynię z winami społeczności, a cechy greckiego Pana przejęło później wyobrażenie diabła.',
    light: 'Inicjatywa, przywództwo, odwaga pierwszego kroku.',
    shadow: 'Upór, konflikt o zasadę, szukanie winnego.',
    question: 'Czy ten mur naprawdę trzeba przebić, czy wystarczy znaleźć drzwi?',
    related: ['tron', 'zodiak-baran', 'zodiak-koziorozec'],
    cards: { by: 'detail', pattern: /\bbaran\w*|kozlow|bafometa/ },
  },
  {
    id: 'ptak',
    name: 'Ptak',
    category: 'zwierzeta',
    lead: 'Myśl w locie i wiadomość, która przekracza granicę ziemi i nieba.',
    meaning:
      'Ptaki krążą głównie nad dworem Mieczy, bo powietrze to żywioł myśli. Jeden ptak oznacza ideę wyniesioną ponad zamęt, stado oznacza natłok pomysłów. Ibis na drzewie Gwiazdy jest ptakiem Thota, a sokół w kapturku z Dziewiątki Denarów pokazuje instynkt, który czeka na znak dłoni.',
    roots:
      'Rzymscy augurowie czytali wolę bogów z lotu ptaków. Egipskie ba, ruchliwą część duszy, przedstawiano jako ptaka z ludzką głową.',
    light: 'Szeroka perspektywa, dobra nowina, wolność umysłu.',
    shadow: 'Rozproszenie, plotka, ucieczka w teorię, wolność na uwięzi.',
    question: 'Jak wygląda ta sprawa z wysokości, na której milknie hałas?',
    related: ['golab', 'orzel', 'zywiol-powietrze'],
    cards: { by: 'detail', pattern: /\bptak\w*|sokol\b/ },
  },
  {
    id: 'golab',
    name: 'Gołębica',
    category: 'zwierzeta',
    lead: 'Miłość, która zstępuje i niczego w zamian nie żąda.',
    meaning:
      'Gołębica nurkuje ku Asowi Kielichów i zanurza w nim opłatek. To chwila, w której uczucie dostaje wymiar większy niż osobisty. W opowieści Chrzanowskiej gołębie otaczają tron Cesarzowej jako znak dobroci, a gdy znikają, władza staje się chłodniejsza.',
    roots:
      'Była ptakiem Isztar i Afrodyty, zanim w Biblii przyniosła Noemu gałązkę oliwną, a nad Jordanem stała się znakiem Ducha Świętego. Od XX wieku jest też symbolem pokoju.',
    light: 'Łaska, pojednanie, czysta intencja, uczucie, które leczy.',
    shadow: 'Naiwność, pokój za wszelką cenę, idealizowanie drugiej osoby.',
    question: 'Komu mógłbym dziś okazać dobroć bez rachunku?',
    related: ['kielich', 'ptak', 'aniol'],
    cards: { by: 'detail', pattern: /golebic\w*/ },
  },
  {
    id: 'orzel',
    name: 'Orzeł',
    category: 'zwierzeta',
    lead: 'Spojrzenie, które wytrzymuje blask słońca.',
    meaning:
      'Orzeł zajmuje jeden z czterech narożników Świata i Koła Fortuny. Choć jest ptakiem, przypisano mu żywioł wody i znak Skorpiona w jego najwyższej postaci: namiętność, która wzbiła się ponad siebie. Przypomina, że głębokie uczucie i jasne widzenie nie wykluczają się.',
    roots:
      'Był ptakiem Zeusa i godłem rzymskich legionów. W chrześcijaństwie towarzyszy ewangeliście Janowi. Astrologowie wiązali Skorpiona z trzema zwierzętami: skorpionem, wężem i orłem.',
    light: 'Dalekowzroczność, przemieniona pasja, duchowa odwaga.',
    shadow: 'Chłodna wyższość, polowanie na cudze słabości.',
    question: 'Jaką emocję mógłbym zobaczyć z góry, zamiast w niej tkwić?',
    related: ['tetramorf', 'zodiak-skorpion', 'ptak'],
    cards: { by: 'detail', pattern: /orzel|uskrzydlone istoty/ },
  },
  {
    id: 'kot',
    name: 'Kot',
    category: 'zwierzeta',
    lead: 'Niezależność, która patrzy prosto na nas.',
    meaning:
      'Czarny kot siedzi u stóp Królowej Buław i jako jedyny na karcie patrzy w oczy widzowi. Jest strażnikiem jej drugiej strony: pod słoneczną pewnością siebie kryje się nocna intuicja i samowystarczalność. Kot nie daje się posiadać, więc mówi też o granicach.',
    roots:
      'W Egipcie czczono Bastet o kociej głowie, opiekunkę domu i radości. W nowożytnej Europie czarnego kota posądzano o służbę czarownicom i stąd wziął się dzisiejszy przesąd.',
    light: 'Magnetyzm, samodzielność, intuicja, zdrowe granice.',
    shadow: 'Chłód, kaprys, skrywana niechęć, uleganie przesądom.',
    question: 'Gdzie potrzebuję być bardziej u siebie, a mniej do dyspozycji?',
    related: ['lew', 'slonecznik', 'kolor-czarny'],
    cards: { by: 'detail', pattern: /\bkot\b/ },
  },
  {
    id: 'rak',
    name: 'Rak',
    category: 'zwierzeta',
    lead: 'Coś bardzo starego, co wypełza z głębi na ląd.',
    meaning:
      'Rak wychodzący z sadzawki na karcie Księżyca to pierwszy, nieporadny ruch treści nieświadomej ku świadomości. Porusza się bokiem i chętnie się cofa, tak jak wspomnienie, które raz wraca, raz znika. Pancerz podpowiada, że pod obroną kryje się coś miękkiego.',
    roots:
      'Egipski skarabeusz i babiloński krab zajmowały w zodiaku miejsce dzisiejszego Raka, znaku przesilenia letniego, w którym Słońce zaczyna się cofać. Znakiem tym włada Księżyc.',
    light: 'Dojrzewające przeczucie, sen wart zapisania, ostrożny powrót do uczuć.',
    shadow: 'Lęk przed odsłonięciem, cofanie się w dawne reakcje, zamknięcie w skorupie.',
    question: 'Co próbuje się we mnie wynurzyć, gdy nikt nie patrzy?',
    related: ['ksiezyc', 'morze', 'zodiak-rak'],
    cards: { by: 'detail', pattern: /^rak / },
  },
  {
    id: 'ryba',
    name: 'Ryba',
    category: 'zwierzeta',
    lead: 'Myśl z głębiny, która na chwilę pokazała się na powierzchni.',
    meaning:
      'Ryba wychylająca się z pucharu Pazia zaskakuje go i rozśmiesza. Tak pojawia się intuicja lub pomysł twórczy: w nieodpowiednim miejscu, bez zapowiedzi. Na szyi Króla Kielichów ryba jest już tylko amuletem, co oznacza uczucie opanowane, ale też trzymane na łańcuszku.',
    roots:
      'Ichthys, grecki akronim imienia Chrystusa, był tajnym znakiem pierwszych chrześcijan. Wcześniej ryba należała do bogiń płodności, między innymi do syryjskiej Atargatis.',
    light: 'Natchnienie, wrażliwość, wiadomość od serca, obfitość.',
    shadow: 'Wymykające się uczucie, fantazjowanie, zbywanie intuicji żartem.',
    question: 'Jaki dziwny pomysł wart jest potraktowania poważnie?',
    related: ['kielich', 'morze', 'zodiak-ryby'],
    cards: { by: 'detail', pattern: /\bryb(a|y|ami)\b/ },
  },
  {
    id: 'motyl',
    name: 'Motyl',
    category: 'zwierzeta',
    lead: 'Dusza, która przeszła przez rozpad, żeby zacząć latać.',
    meaning:
      'Motyle zdobią trony i uprzęże dworu Mieczy. Wśród stali wyglądają krucho, ale przypominają, że rozum również się przeobraża. Dojrzała myśl nie jest sztywna, a jasny osąd często rodzi się z bólu, po którym dawne przekonania straciły kształt.',
    roots:
      'Greckie słowo psyche oznacza i duszę, i motyla. Psyche, ukochana Erosa, bywa przedstawiana z motylimi skrzydłami.',
    light: 'Przemiana poglądów, lekkość po trudnym okresie, dojrzała inteligencja.',
    shadow: 'Niestałość, przywiązanie do kokonu, strach przed następnym etapem.',
    question: 'Które z moich przekonań jest już tylko pustym kokonem?',
    related: ['waz', 'grob', 'zywiol-powietrze'],
    cards: { by: 'detail', pattern: /motyl\w*/ },
  },
  {
    id: 'salamandra',
    name: 'Salamandra',
    category: 'zwierzeta',
    lead: 'Stworzenie, które według legendy żyje w ogniu i się w nim nie spala.',
    meaning:
      'Salamandry wyhaftowano na szatach dworu Buław. U Pazia i Rycerza ich ogony nie zawsze sięgają pyszczka, u Króla domykają krąg. Ten szczegół opowiada historię zapału: najpierw jest rozrzutny, potem uczy się wracać do źródła i sam siebie odnawiać.',
    roots:
      'Arystoteles i Pliniusz powtarzali, że salamandra gasi płomień. Paracelsus uczynił z niej ducha żywiołu ognia, obok gnomów, undyn i sylfów.',
    light: 'Odporność, pasja, która nie wypala, twórczy żar pod kontrolą.',
    shadow: 'Wypalenie, zapał słomiany, pobudzenie, które szuka coraz większego ognia.',
    question: 'Co podtrzymuje mój ogień, a co go tylko zużywa?',
    related: ['zywiol-ogien', 'waz', 'bulawa'],
    cards: { by: 'detail', pattern: /salamandr\w*/ },
  },
  {
    id: 'slimak',
    name: 'Ślimak',
    category: 'zwierzeta',
    lead: 'Własny dom i własne tempo.',
    meaning:
      'Mały ślimak na ścieżce Dziewiątki Denarów łatwo umyka uwadze. Mówi, że dobrobyt tej karty powstawał powoli i że zamożność obejmuje też czas. Spirala muszli pokazuje rozwój, w którym każdy krąg dodaje przestrzeni, nie odrzucając poprzedniego.',
    roots:
      'Ślimaki na marginesach średniowiecznych rękopisów toczyły zabawne boje z rycerzami. Spirala muszli należy do najstarszych znaków wzrostu, a jej kształt przypomina ryty z epoki neolitu.',
    light: 'Cierpliwość, samowystarczalność, spokojne dojrzewanie.',
    shadow: 'Zamknięcie się w sobie, nadmierna ostrożność, powolność z lęku.',
    question: 'Co stałoby się możliwe, gdybym przestał się z tym spieszyć?',
    related: ['ogrod', 'winorosl', 'dom'],
    cards: { by: 'detail', pattern: /slimak/ },
  },
  {
    id: 'zajac',
    name: 'Zając',
    category: 'zwierzeta',
    lead: 'Płodność, szybkość i szczęście, które przemyka skrajem obrazu.',
    meaning:
      'Zając biegnie u dołu karty Królowej Denarów. W świecie ciężkich monet i kamiennych tronów wnosi lekkość życia, które mnoży się samo, jeśli ma dobre warunki. Przypomina, że dostatek nie jest wyłącznie zasługą pracy.',
    roots:
      'Zając należał do zwierząt Afrodyty, a w wielu kulturach Azji i Ameryki widzi się jego sylwetkę na tarczy Księżyca. Europejski zwyczaj wielkanocny zachował jego związek z wiosną.',
    light: 'Płodny okres, szczęśliwy zbieg okoliczności, czujna troska o swoje miejsce.',
    shadow: 'Płochliwość, rozproszenie, mnożenie zajęć zamiast owoców.',
    question: 'Jaki drobny znak pomyślności pominąłem, patrząc tylko na sprawy ważne?',
    related: ['ogrod', 'pentakl', 'kolor-zielony'],
    cards: { by: 'detail', pattern: /\bzajac\b/ },
  },
  {
    id: 'sfinks',
    name: 'Sfinks',
    category: 'zwierzeta',
    lead: 'Pytanie, na które odpowiada się całym życiem.',
    meaning:
      'Dwa sfinksy ciągną Rydwan w różne strony, a jeden siedzi nieruchomo na szczycie Koła Fortuny. W pierwszym obrazie są przeciwieństwami, które woźnica musi pogodzić bez lejców, samą obecnością. W drugim sfinks jest tym, co się nie obraca, spokojnym rozumem ponad wzlotem i upadkiem.',
    roots:
      'Egipski sfinks strzegł świątyń i grobowców. Grecka Sfinga zadała Edypowi zagadkę o istocie chodzącej na czterech, dwóch i trzech nogach, a rozwiązaniem okazał się człowiek.',
    light: 'Opanowanie sprzeczności, mądre milczenie, dystans do odmian losu.',
    shadow: 'Rozdarcie, gra w zagadki, unikanie prostej odpowiedzi.',
    question: 'Jakie pytanie wraca do mnie pod różnymi postaciami?',
    related: ['kolo', 'kolumny', 'lew'],
    cards: { by: 'detail', pattern: /sfinks/ },
  },
];
