import type { KnowledgeSection } from './knowledge';

/**
 * „Inne spojrzenie”: krótkie, własne streszczenia tego, jak karty czyta Wojciech Jóźwiak
 * („Tarok/tarot. Pełny przegląd znaczeń kart”, taraka.pl). Autor opisuje talię z numeracją
 * marsylską i w tradycji Crowleya, dlatego sens bywa odległy od scen Rider–Waite–Smith.
 */
export const TAROK_SOURCE = 'Wojciech Jóźwiak, „Tarok/tarot. Pełny przegląd znaczeń kart”';

export const TAROK_VIEWS: Record<string, string> = {
  '0-glupiec':
    'To nie dziecko na progu przygody, lecz osoba dorosła, która skończyła jeden etap i nie ma jeszcze miejsca w następnym. Karta początkowej niewiedzy: przyznaj się do niej, zamiast nadrabiać miną.',
  '1-mag': 'Potęga świadomego zamiaru. Mag i Kapłanka tworzą parę: on wie, czego chce, ona działa siłami, których nie widać.',
  '2-kaplanka': 'Mądrość, która prowadzi bez udziału woli. Nie wszystko musisz już rozumieć; część drogi wiedzie cię sama.',
  '3-cesarzowa': 'Dobrobyt przeżywany teraz, a nie obiecany. Karta spoczynku i zgody z własną naturą; jej słabością jest wygoda.',
  '4-cesarz': 'Kierowanie w pojedynkę i odpowiedzialność, której nie da się podzielić. Porządek zależy od dyscypliny osoby na czele.',
  '5-kaplan': 'Rola przedstawiciela: mówisz w imieniu sprawy albo grupy. Ważne jest, czy ludzie ci wierzą i czy słowa mają pokrycie.',
  '6-kochankowie': 'Dwie strony tworzą nową całość. Może to być miłość, ale też spółka, wspólne dzieło lub przyjaźń z zadaniem.',
  '7-rydwan': 'Przyspieszenie i triumf, w którym część zasługi należy do okoliczności. Zaprzęg niesie, dopóki siły ciągną w jedną stronę.',
  '8-moc': 'Sięgnięcie po własną, niezwykłą umiejętność. Duch oswaja to, co w nas dzikie, a umysł wygrywa z samą siłą. W jego numeracji to karta XI.',
  '9-pustelnik': 'Etap przejścia przez ciemność, który alchemicy nazywali nigredo. Wycofanie oczyszcza i przygotowuje przemianę.',
  '10-kolo-fortuny': 'Zdarzenia niezależne od zasług, w dobrym i złym sensie. Sytuacja jest jak kula na szczycie góry: drobiazg zdecyduje, dokąd się potoczy.',
  '11-sprawiedliwosc': 'Prawo, urząd, umowa i surowa dyscyplina wobec siebie. Sprawa dojrzała do formalnego rozstrzygnięcia. W jego numeracji to karta VIII.',
  '12-wisielec': 'Stan wyjątkowy, w którym zwykłe kroki nie działają. Zawieszenie daje za to widok niedostępny na co dzień.',
  '13-smierc': 'Koniec czegoś, co stało się częścią ciebie, i zmiana nie do cofnięcia. Autor podkreśla, że tej karty nie trzeba się bać ani czytać dosłownie.',
  '14-umiarkowanie': 'Zachowanie równowagi w sytuacji skrajnej. Jasny anioł stoi nieprzypadkowo między Śmiercią a Diabłem.',
  '15-diabel': 'Niewola za własną zgodą: pętle są luźne i można je zdjąć. Karta pyta, co robisz wbrew sobie i jaką masz z tego przyjemność.',
  '16-wieza': 'Upada to, co przerosło własną miarę. W tym sensie wstrząs przywraca właściwe proporcje.',
  '17-gwiazda': 'Powrót do źródeł i pierwsza zapowiedź odrodzenia. Pomyślność dopiero kiełkuje, inaczej niż u Cesarzowej, gdzie jest już faktem.',
  '18-ksiezyc': 'Rozdroże, na którym albo poznasz swoje silne emocje, albo one pokierują tobą. Pomaga trzeźwe spojrzenie na to, czego pragniesz.',
  '19-slonce': 'Szkoła, wychowanie i ogród za murem, w którym można bezpiecznie dojrzewać. Karta uczenia się i nauczania.',
  '20-sad-ostateczny': 'Odrodzenie dawnych idei, celów i więzi. Coś, co odłożono na bok, budzi się i wraca do życia.',
  '21-swiat': 'Dzieło ukończone i złożone w całość. W tym systemie najlepsza karta talii, pomyślna nawet na trudnych pozycjach.',

  'as-bulaw': 'Zapał, który musi się pojawić, zanim cokolwiek powstanie. As mówi o możliwości, a nie o dokonaniu.',
  'dwojka-bulaw': 'Szukanie dopełnienia: wspólnik, towarzysz, druga połowa planu. Dalej łatwiej pójść we dwoje.',
  'trojka-bulaw': 'Wyruszenie przedsiębiorczych wędrowców. Czas opuścić miejsce, które zrobiło się za ciasne, bez robienia wszystkiego na przekór.',
  'czworka-bulaw': 'Spełnienie jest o krok i wynika z twojej pracy. Czwórki w tym systemie są kartami osiągnięcia, a nie postoju.',
  'piatka-bulaw': 'Ogień wymyka się spod kontroli: spór, pośpiech, gwałtowna zmiana. Spokój nie wróci sam, trzeba o niego zadbać.',
  'szostka-bulaw': 'Święto po udanej sprawie. Radość jest zasłużona, a kłopoty zaczynają się dopiero od jej nadmiaru.',
  'siodemka-bulaw': 'Gra według reguł. Liczy się nie tylko wygrana, lecz także to, czy zachowasz przy niej klasę.',
  'osemka-bulaw': 'Karta przewodników i otwartych szlaków. Coś, co stało, rusza, a rozdzielone sprawy znajdują połączenie.',
  'dziewiatka-bulaw': 'Pewność i trwanie przy swoim. Cel i środki są pod ręką; pułapką jest racja, której nie wolno podważyć.',
  'dziesiatka-bulaw': 'Zwycięstwo tak pełne, że nikt inny nie ma już głosu. Karta przestrzega przed władzą, która zatrzymuje życie.',
  'paz-bulaw': 'Osoba młoda duchem, ruchliwa i ciekawska, która szuka, ryzykuje i wprowadza ferment.',
  'rycerz-bulaw': 'Ktoś, kto robi swoje i wnosi ruch. Po jego przejściu powietrze jest jak po burzy.',
  'krolowa-bulaw': 'Osoba żyjąca jak na scenie: zapalona, widoczna, spragniona oklasków. Potrafi zarazić entuzjazmem.',
  'krol-bulaw': 'Ktoś potężny w tle, z kim masz do czynienia dopiero wtedy, gdy przekroczysz granicę lub reguły gry.',

  'as-kielichow': 'Potrzeba miłości i jej możliwość, zanim pojawi się konkretna osoba lub zdarzenie.',
  'dwojka-kielichow': 'Nie tylko para, ale cała gromada połączona emocją. Nastroje się udzielają i trudno zostać w pojedynkę.',
  'trojka-kielichow': 'Zakochani marzyciele. Uczucie chce działania, na przykład wyznania; serce wyprzedza plan.',
  'czworka-kielichow': 'Nasycenie. Pragnienie spełniło się i właśnie dlatego może zacząć zmieniać się w swoje przeciwieństwo.',
  'piatka-kielichow': 'Uczucia skrajne i zaraźliwe: lęk, podejrzliwość, panika. Najpierw trzeba odróżnić obawę od faktu.',
  'szostka-kielichow': 'Ciepłe gniazdo i bezwarunkowa akceptacja. Miło w nim zostać, trudniej z niego wyjść.',
  'siodemka-kielichow': 'Miłość nieziemska, bliższa zachwytowi niż spotkaniu dwojga ludzi. Inspiruje sztukę, słabiej służy codzienności.',
  'osemka-kielichow': 'Odejście z trzaśnięciem drzwiami. Napięcie jest tak duże, że łatwo o krok nie do cofnięcia; warto zaczekać do rana.',
  'dziewiatka-kielichow': 'Miłość płynąca przez pokolenia: przodkowie, potomkowie, tradycja i pamiątki. Rozumienie dalekie od popularnej „karty życzeń”.',
  'dziesiatka-kielichow': 'Wszystko, czego się pragnęło, już jest, a z tym przychodzi melancholia. Pytanie brzmi, co dalej, gdy nie brakuje niczego.',
  'paz-kielichow': 'Ktoś skromny i mało widoczny, kto z sympatii ułatwia życie innym, czasem skrycie zakochany.',
  'rycerz-kielichow': 'Osoba wiecznie zakochana, która całą energię wkłada w zdobywanie uczuć.',
  'krolowa-kielichow': 'Ktoś opiekuńczy i czuły, kto pamięta o wszystkich oprócz siebie. Serce wyprzedza tu rozsądek.',
  'krol-kielichow': 'Lubiany opiekun wspólnoty: rodzic, dziadek, szef, dzięki któremu ludzie czują się u siebie.',

  'as-mieczy': 'Zdolności umysłu, jeszcze bez gwarancji, że zostaną użyte. Bystrość to nie to samo co pracowitość.',
  'dwojka-mieczy': 'Rozsądny rozejm. Strony spisują prawa i obowiązki, a układ opiera się na rozumie, nie na uczuciach.',
  'trojka-mieczy': 'Oczyszczanie placu pod budowę. Nowy porządek zaczyna się od rozbiórki starego, bez oglądania się na sentymenty.',
  'czworka-mieczy': 'Chłodny ład ustalony z góry. Bezpiecznie jest wewnątrz zasad, nawet jeśli bywają sztuczne.',
  'piatka-mieczy': 'Oderwanie od ziemi. Umysł buja wysoko, co sprzyja twórczości, a szkodzi sprawom codziennym.',
  'szostka-mieczy': 'Kraina paradoksu i śmiałych pomysłów. Myśl dostaje skrzydeł, choć łatwo wtedy zgubić drogę.',
  'siodemka-mieczy': 'Zbieranie informacji, spisywanie, omawianie. Dobre, by zrozumieć sprawę, złe, gdy rozmowa zastępuje działanie.',
  'osemka-mieczy': 'Skrzyżowanie dróg, podróże i niezwykłe zbiegi okoliczności. Spotykają się sprawy z różnych światów.',
  'dziewiatka-mieczy': 'Głód wolności. To, co uwiera, domaga się decyzji; ostrzeżeniem jest bunt dla samego buntu.',
  'dziesiatka-mieczy': 'Koło, które kręci się siłą rozpędu. Wszystko już się wydarzyło i nie trzeba tego powtarzać.',
  'paz-mieczy': 'Żartowniś o szybkim umyśle, który lubi udawać i mieszać. Nie każde jego słowo jest poważne.',
  'rycerz-mieczy': 'Przybysz z rewolucyjną wiadomością. Burzy zastój, a czasem także to, co warto było zachować.',
  'krolowa-mieczy': 'Osoba z żywiołu wiadomości: opowiada świat, uczy, redaguje. Ma wpływ, bo decyduje, co i jak zostanie powiedziane.',
  'krol-mieczy': 'Założyciel i autor zasad. Nie musi już rządzić, ale to jego pomysł nadał sprawie kształt.',

  'as-denarow': 'Zalążek powodzenia, którego inni jeszcze nie widzą. Warunki są, a reszta zależy od pracy.',
  'dwojka-denarow': 'Wejście w szereg: etat, organizacja, zasady i miejsce w hierarchii. Różni się to od obrazu kuglarza z talii Rider–Waite–Smith.',
  'trojka-denarow': 'Koniec marzeń, w ruch idą ciężkie narzędzia. Liczą się konkret, instrukcja i wykonanie.',
  'czworka-denarow': 'Posiadanie jako siła i źródło satysfakcji. Ostrzeżenie pojawia się, gdy to majątek zaczyna rządzić.',
  'piatka-denarow': 'Surowsze czasy i sztuka poprzestawania na małym. Zostaje to, co ma wartość trwałą.',
  'szostka-denarow': 'Trening, dyscyplina i zawodowa sprawność. Bardziej wymagający trener niż hojny dobroczyńca.',
  'siodemka-denarow': 'Plan zamiast życia. Schemat pomaga zrozumieć rzecz, ale jej nie zastąpi.',
  'osemka-denarow': 'Długa droga małymi krokami. Praca niepozorna i dokładna, także porządkowanie tego, co zakurzone.',
  'dziewiatka-denarow': 'Wydobywanie na jaw i wystawianie na sprzedaż. Pytanie, co ma swoją cenę, a czego sprzedawać nie warto.',
  'dziesiatka-denarow': 'Bogactwo, które należy do wszystkich lub do nikogo: spadek, wspólny majątek, przyroda.',
  'paz-denarow': 'Ktoś na dorobku, kto uważnie liczy, co zyska na znajomości.',
  'rycerz-denarow': 'Osoba lub instytucja działająca ściśle według procedur. Pomoże, gdy spełnisz formalne warunki.',
  'krolowa-denarow': 'Ktoś, kto zna się na pięknie i dobrach, umie z nich korzystać i nadaje im styl.',
  'krol-denarow': 'Ten, kto trzyma kasę. Zależność ma tu wymiar finansowy, a wpływ bywa dobry lub zły.',
};

export const TAROK_SECTION: KnowledgeSection = {
  id: 'kolejne-karty',
  title: 'Czytanie karta po karcie',
  intro:
    'Wojciech Jóźwiak proponuje układ, w którym pozycje są stałe, a liczba kart zmienna. Odkrywasz je po kolei i kończysz, gdy odpowiedź jest pełna. W dziale Rozkłady znajdziesz go pod nazwą Kolejne karty.',
  topics: [
    {
      term: 'Bez odwróconych',
      text: ['Karty kładzie się zawsze prosto. Trudniejszą stronę sprawy pokazuje drugie miejsce, a nie kierunek karty. Dzięki temu każda karta zachowuje pełny sens, a ostrzeżenie ma własny głos.'],
    },
    {
      term: 'Kiedy skończyć',
      text: ['Najlepiej umówić się z góry. Naturalne miejsca zatrzymania to jedna, trzy, sześć, dziewięć lub dwanaście kart. Siódma, czyli niespodzianka, wymaga ósmej, która mówi, co mimo niej pozostanie.'],
    },
    {
      term: 'Liczby',
      text: [
        'As to możliwość, dwójka łączy, trójka wyrusza, czwórka osiąga, piątka burzy. Szóstka daje harmonię, siódemka wymyśla zasady, ósemka porusza, dziewiątka zdobywa pewność, a dziesiątka dochodzi do kresu.',
        'Różni się to od numerologii w tej aplikacji, gdzie czwórka częściej oznacza postój. Warto wybrać jeden system na jeden odczyt.',
      ],
    },
    {
      term: 'Karty dworskie',
      text: ['Wskazują konkretne osoby, niezależnie od płci. Rycerz działa, Król stoi wyżej, Królowa wpływa stylem, a Paź pomaga lub dopiero zaczyna. Zawsze warto sprawdzić, czy ta osoba to nie ty.'],
    },
    {
      term: 'Gdzie szukać różnic',
      text: ['Przy każdej karcie w talii znajdziesz akapit „Inne spojrzenie” z krótkim streszczeniem tego odczytania. Źródło: Wojciech Jóźwiak, „Tarok/tarot. Pełny przegląd znaczeń kart”, taraka.pl.'],
    },
  ],
};
