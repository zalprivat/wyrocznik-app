export interface QuestionAdvice {
  id: string;
  title: string;
  text: string;
  /** Początki lepszych pytań, do dokończenia. */
  starters: string[];
  /** Pytanie nadaje się do kart. */
  canAsk: boolean;
}

interface Rule extends QuestionAdvice {
  test: RegExp;
}

/** Początek słowa; zwykłe \b nie rozumie polskich liter, a starsze Safari nie zna patrzenia wstecz. */
const word = (pattern: string) => new RegExp(`(?:^|[^\\p{L}])(?:${pattern})`, 'iu');

/** „Karta Śmierci” to nazwa karty, a nie pytanie o śmierć. */
const withoutCardName = (question: string) => question.replace(/kart\p{L} śmier(?:ć|ci)(?!\p{L})/giu, 'karta');

/** Kolejność ma znaczenie: najpierw tematy, na które karty nie odpowiadają. */
const RULES: Rule[] = [
  {
    id: 'smierc',
    test: word('śmier(?:ć|ci)(?!\\p{L})|umr(?:ę|ze|zeć)|umier|samobój|zabić się|nie chcę żyć'),
    title: 'Tego karty nie powiedzą',
    text: 'Tarot nie odpowiada na pytania o życie i śmierć. Jeśli stoi za nimi trudny czas, porozmawiaj z kimś bliskim albo zadzwoń na bezpłatny telefon wsparcia: 116 123 dla dorosłych, 116 111 dla dzieci i młodzieży. W nagłym zagrożeniu dzwoń pod 112.',
    starters: [],
    canAsk: false,
  },
  {
    id: 'zdrowie',
    test: word('chor(?:y|a|ob|uj)|wyzdrow|zdrow(?:ie|ia|iu)|w ciąży|zajdę w ciążę|diagnoz|operacj|lekarstw|rak(?:a|iem)(?!\\p{L})'),
    title: 'To pytanie do lekarza',
    text: 'Karty nie rozpoznają chorób i nie przewidują przebiegu leczenia. Możesz natomiast zapytać o to, jak zadbać o siebie w tym czasie.',
    starters: ['Co pomoże mi zachować spokój, kiedy', 'Jakiego wsparcia potrzebuję, gdy'],
    canAsk: false,
  },
  {
    id: 'prawo',
    test: word('sąd(?:em|zie|u|owy|owej|owa)?(?!\\p{L})|pozew|pozwu|wyrok|lotto|totolot|loteri|zakład(?:y|ach) bukmacher'),
    title: 'To pytanie poza kartami',
    text: 'W sprawach prawnych pomoże prawnik, a wygranych nie da się przewidzieć. Karty mogą za to pokazać twoje nastawienie.',
    starters: ['Jak przygotować się na', 'Czego uczy mnie sytuacja, w której'],
    canAsk: false,
  },
  {
    id: 'ktos-inny',
    test: word('co (?:on|ona|oni|one)(?!\\p{L})|(?:myśli|czuje) (?:o mnie|do mnie)|(?:mnie|mi) (?:kocha|zdradza|kłamie)|zdradza'),
    title: 'Pytasz o kogoś, kogo tu nie ma',
    text: 'Karty nie zajrzą w cudze myśli. Więcej da pytanie o twoją stronę tej relacji, bo na nią masz wpływ.',
    starters: ['Co mogę wnieść do relacji z', 'Czego potrzebuję w relacji z', 'Jak zacząć rozmowę o'],
    canAsk: false,
  },
  {
    id: 'powinnam',
    test: word('czy (?:\\p{L}+ )*powin(?:n|ie)|czy (?:mam|muszę) (?:\\p{L}+ )*\\p{L}+ć(?!\\p{L})'),
    title: 'Oddajesz decyzję kartom',
    text: 'Pytanie „czy powinnam” lub „czy powinienem” czeka na polecenie. Zapytaj o skutki, a decyzja zostanie u ciebie.',
    starters: ['Co zyskam, a co stracę, jeśli', 'Co warto wiedzieć, zanim', 'Co wspiera mnie w decyzji o'],
    canAsk: true,
  },
  {
    id: 'kiedy',
    test: /^\s*(?:(?:a|i|od|do) )?(?:kiedy|za ile|jak długo|ile czasu)(?!\p{L})/iu,
    title: 'Pytasz o termin',
    text: 'Data zachęca do czekania. Pytanie o warunki pokazuje, co możesz zrobić już teraz.',
    starters: ['Co pomoże mi w tym, by', 'Co musi się wydarzyć, zanim', 'Co mogę zrobić już dziś, aby'],
    canAsk: true,
  },
  {
    id: 'czy',
    test: /^\s*(?:a |i |no )?czy(?!\p{L})/iu,
    title: 'Pytanie zamknięte',
    text: 'Karty opowiadają obrazami, a tu jest miejsce tylko na „tak” lub „nie”. Zacznij od „co” albo „jak”.',
    starters: ['Co mogę zrobić, aby', 'Jak przygotować się na', 'Co wpływa na to, że'],
    canAsk: true,
  },
  {
    id: 'otwarte',
    test: /^\s*(?:(?:a|i) )?(?:(?:o|w|we|z|ze|na|do|od|po|przed|dla|za|przez|ku) )?(?:co|czego|czemu|czym|jak|jaki|jaka|jakie|jakiego|jakiej|jakim|jaką|jakich|gdzie|skąd|dokąd|dlaczego|kto|kogo|kim|która|który|które|której|którym)(?!\p{L})/iu,
    title: 'Dobre, otwarte pytanie',
    text: 'Zostawia miejsce na opowieść. Sprawdź jeszcze, czy dotyczy ciebie i czy obejmuje jedną sprawę oraz najbliższe miesiące.',
    starters: [],
    canAsk: true,
  },
];

const NOT_A_QUESTION: QuestionAdvice = {
  id: 'temat',
  title: 'To jeszcze temat, a nie pytanie',
  text: 'Dopisz, czego chcesz się dowiedzieć. Najłatwiej zacząć jednym z tych początków.',
  starters: ['Co warto zauważyć w sprawie', 'Jak najlepiej podejść do', 'Czego mogę nauczyć się z'],
  canAsk: false,
};

/** Podpowiada, co poprawić w pytaniu; null, gdy jest za krótkie, by je ocenić. */
export function checkQuestion(question: string): QuestionAdvice | null {
  if (question.trim().length < 6) return null;
  return RULES.find((rule) => rule.test.test(withoutCardName(question))) ?? NOT_A_QUESTION;
}
