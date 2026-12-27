import type { AiQuestion } from '../ai/chat';

/** Zaczepki i gotowe pytania ducha, dobrane do części aplikacji. */

export interface Nudge {
  text: string;
  /** Pytanie, które czeka na początku listy po kliknięciu dymka. */
  ask: string;
}

interface AgentTopic {
  nudges: Nudge[];
  questions: AiQuestion[];
}

const SCREEN: AiQuestion = {
  label: 'Wyjaśnij, co mam na ekranie',
  prompt:
    'Wyjaśnij prostym językiem to, co widać teraz na ekranie: o czym to jest, co z tego wynika i na co zwrócić uwagę. Zacznij od fragmentu, który jest widoczny.',
};

export const ANYWHERE: AgentTopic = {
  nudges: [
    { text: 'Bez pytań podupadam na duchu. Zapytaj, a wyjaśnię, co masz na ekranie.', ask: SCREEN.label },
    { text: 'Nie wywołuj wilka z lasu. Wywołaj ducha z rogu, pokażę ci drogę po aplikacji.', ask: 'Co mogę zrobić w tej aplikacji?' },
    { text: 'Duchem zawsze przy tobie. Zaznacz trudne zdanie, a przełożę je na ludzki.', ask: 'Co na tej stronie jest najważniejsze?' },
    { text: 'Zagrajmy w otwarte karty: ty pytasz, ja wyjaśniam.', ask: 'Od czego zacząć naukę tarota?' },
  ],
  questions: [SCREEN, { label: 'Co mogę zrobić w tej aplikacji?' }, { label: 'Od czego zacząć naukę tarota?' }],
};

const TOPICS: Array<[prefix: string | string[], topic: AgentTopic]> = [
  [
    '/karta/',
    {
      nudges: [
        { text: 'Stawiam wszystko na jedną kartę. Tę, którą oglądasz. Objaśnić ją?', ask: 'Wyjaśnij tę kartę najprościej' },
        { text: 'Mam asa w rękawie. Rękawa nie mam, ale każdą kartę znam na wylot.', ask: 'Co oznaczają symbole na tej karcie?' },
        { text: 'Ta karta ma drugie dno. Bywam tam, mogę oprowadzić.', ask: 'Jaki jest cień tej karty?' },
      ],
      questions: [
        { label: 'Wyjaśnij tę kartę najprościej' },
        { label: 'Co oznaczają symbole na tej karcie?' },
        { label: 'Z czym można ją pomylić?' },
      ],
    },
  ],
  [
    '/tarot/karty',
    {
      nudges: [
        { text: 'Jest nas tu 78 i jeden duch. Kogo ci przedstawić?', ask: 'Jak zbudowana jest talia?' },
        { text: 'Cztery kolory, a żaden to pik. Wyłożę ci je jak na dłoni.', ask: 'Czym różnią się cztery kolory?' },
      ],
      questions: [
        { label: 'Jak zbudowana jest talia?' },
        { label: 'Czym różnią się cztery kolory?' },
        { label: 'Które karty poznać najpierw?' },
      ],
    },
  ],
  [
    ['/tarot/rozklady', '/rozklady'],
    {
      nudges: [
        { text: 'Rozkład jazdy wisi na dworcu. Rozkład kart objaśnię ja.', ask: 'Który rozkład wybrać?' },
        { text: 'Rozłożę ten rozkład na czynniki pierwsze. Nic nie zginie.', ask: SCREEN.label },
        { text: 'Dobrze układa mi się z kartami. Połączę je w jedną opowieść.', ask: 'Jak te karty łączą się ze sobą?' },
      ],
      questions: [
        SCREEN,
        { label: 'Który rozkład wybrać?' },
        { label: 'Jak te karty łączą się ze sobą?' },
        { label: 'Pomóż mi ułożyć dobre pytanie' },
      ],
    },
  ],
  [
    ['/tarot/symbole', '/symbole'],
    {
      nudges: [
        { text: 'Moja stawka za tłumaczenie symboli jest symboliczna. Wynosi zero.', ask: 'Co znaczy ten symbol w kartach?' },
        { text: 'Lew, wąż i pies. Znam tu każdą duszę, objaśnię dowolny znak.', ask: 'Jak czytać symbole na kartach?' },
      ],
      questions: [SCREEN, { label: 'Jak czytać symbole na kartach?' }, { label: 'Które symbole powtarzają się najczęściej?' }],
    },
  ],
  [
    '/tarot/dziennik',
    {
      nudges: [
        { text: 'Duchy przeszłości to moja specjalność. Przejrzymy dawne odczyty?', ask: 'Co powtarza się w moich odczytach?' },
      ],
      questions: [SCREEN, { label: 'Co powtarza się w moich odczytach?' }, { label: 'Jak prowadzić dziennik tarota?' }],
    },
  ],
  [
    '/tarot',
    {
      nudges: [
        { text: 'Karty na stół! Ja stołu nie utrzymam, ale podpowiem, od czego zacząć.', ask: 'Od czego zacząć naukę tarota?' },
        { text: 'Masz pytanie, a nie wiesz, jak je zadać? Ubiorę je w słowa. Sam noszę tylko prześcieradło.', ask: 'Pomóż mi ułożyć dobre pytanie' },
      ],
      questions: [
        { label: 'Który rozkład wybrać?' },
        { label: 'Pomóż mi ułożyć dobre pytanie' },
        { label: 'Od czego zacząć naukę tarota?' },
      ],
    },
  ],
  [
    '/numerologia',
    {
      nudges: [
        { text: 'Licz na mnie. Wyjaśnię, co wyszło i dlaczego.', ask: 'Wyjaśnij te liczby na przykładzie' },
        { text: 'Liczby mam w małym palcu. Został mi już tylko ten jeden.', ask: 'Jak działa redukcja?' },
      ],
      questions: [
        SCREEN,
        { label: 'Wyjaśnij te liczby na przykładzie' },
        { label: 'Jak liczby łączą się z kartami?' },
      ],
    },
  ],
  [
    '/astrologia',
    {
      nudges: [
        { text: 'Bujam w obłokach zawodowo. Zapytaj o planety, mam blisko.', ask: 'Jak zacząć czytać horoskop?' },
        { text: 'Dom bez ducha? Znam wszystkie dwanaście i po każdym oprowadzę.', ask: 'Czym są domy w horoskopie?' },
        { text: 'Masz ze mną dobry aspekt. Wytłumaczę ci pozostałe.', ask: 'Czym jest aspekt?' },
      ],
      questions: [
        SCREEN,
        { label: 'Jak zacząć czytać horoskop?' },
        { label: 'Co łączy astrologię z kartami?' },
      ],
    },
  ],
  [
    '/horoskopy',
    {
      nudges: [
        { text: 'Kręci mi się w głowie od tego koła. Tobie wytłumaczę je powoli.', ask: 'Jak czytać to koło?' },
        { text: 'Wszystkie domy mam obstukane. Od którego zaczynamy?', ask: 'Co z tego jest najważniejsze?' },
      ],
      questions: [
        SCREEN,
        { label: 'Jak czytać to koło?' },
        { label: 'Co z tego jest najważniejsze?' },
      ],
    },
  ],
  [
    '/wiedza',
    {
      nudges: [
        { text: 'Wiedza tajemna? U mnie jawna. Pytaj śmiało.', ask: 'Streść mi ten rozdział' },
        { text: 'Głupiec też zaczynał od zera. Taki ma numer. Podpowiem pierwszy krok.', ask: 'Od czego zacząć naukę tarota?' },
        { text: 'Duch nauki do usług. Streszczę, objaśnię, przepytam.', ask: 'Przepytaj mnie z tej strony' },
      ],
      questions: [
        { label: 'Streść mi ten rozdział' },
        {
          label: 'Przepytaj mnie z tej strony',
          prompt:
            'Zadaj mi jedno pytanie sprawdzające z treści tej strony i poczekaj na odpowiedź. Potem powiedz, co się zgadza, i zadaj następne.',
        },
        SCREEN,
      ],
    },
  ],
  [
    '/',
    {
      nudges: [
        { text: 'Szukasz igły w stogu siana? Ja przez siano przenikam. Powiedz, czego trzeba.', ask: 'Pomóż mi znaleźć kartę po opisie' },
        { text: 'Straszę wyłącznie wiedzą. Zapytaj o dowolną kartę.', ask: 'Od czego zacząć naukę tarota?' },
      ],
      questions: [
        {
          label: 'Pomóż mi znaleźć kartę po opisie',
          prompt: 'Chcę znaleźć kartę, której nazwy nie pamiętam. Zapytaj mnie krótko, co na niej widać.',
        },
        { label: 'Co mogę zrobić w tej aplikacji?' },
        { label: 'Od czego zacząć naukę tarota?' },
      ],
    },
  ],
];

/** `path` pochodzi z `placeOf`, więc wskazuje też część zakładki Tarot. */
export const topicFor = (path: string): AgentTopic =>
  TOPICS.find(([prefix]) => [prefix].flat().some((start) => path.startsWith(start)))?.[1] ?? ANYWHERE;
