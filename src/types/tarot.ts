export type ArcanaType = 'major' | 'minor';
export type SuitType = 'major' | 'wands' | 'cups' | 'swords' | 'pentacles';
export type ElementType = 'Ogień' | 'Woda' | 'Powietrze' | 'Ziemia' | 'Duch / Eter';
export type CardGroupType = 'major' | 'pip' | 'ace' | 'court';

export type VisualSymbolCategory =
  | 'Postacie i gesty'
  | 'Kolory i światło'
  | 'Rekwizyty i atrybuty'
  | 'Przyroda i zwierzęta'
  | 'Tło i architektura';

export interface VisualSymbolElement {
  name: string;
  category: VisualSymbolCategory;
  meaning: string;
}

export interface TarotCard {
  id: string;                 // np. 'major-00', 'wands-02', 'cups-11'
  deckOrder: number;          // 0..77 do nawigacji Poprzednia / Następna
  slug: string;               // np. '0-glupiec', 'dwojka-bulaw', 'paz-kielichow'
  name: string;               // np. 'Głupiec', 'Dwójka Buław', 'Paź Kielichów', 'As Denarów'
  englishName: string;        // np. 'The Fool', 'Two of Wands', 'Page of Cups', 'Ace of Pentacles'
  alternateNames: string[];   // np. ['Wędrowiec'] lub ['2 Buław', 'Dwójka Kijów', '2 Pałek']
  searchAliases: string[];    // dodatkowe hasła i synonimy do wyszukiwarki
  arcana: ArcanaType;
  suit: SuitType;
  suitLabel: string;          // 'Wielkie Arkana' | 'Dwór Buław' | 'Dwór Kielichów' | 'Dwór Mieczy' | 'Dwór Denarów'
  cardGroup: CardGroupType;
  number: number;             // 0..21 dla Wielkich Arkanów, 1..14 dla Małych Arkanów (11=Paź, 12=Rycerz, 13=Królowa, 14=Król)
  numerologyBase: number;     // numer karty po redukcji do jednej cyfry (0..9), np. 10 → 1, Paź 11 → 2
  romanNumeral: string;       // '0', 'I'..'XXI' lub 'As', 'II'..'X', 'Paź', 'Rycerz', 'Królowa', 'Król'
  marseilleNote?: string;     // adnotacja o różnicy numeracji VIII/XI (Moc vs Sprawiedliwość)
  image: string;              // '/cards/major-00.jpg' itd.
  motto: string;              // jednozdaniowa poetycko-analityczna kwintesencja karty

  // 1. Słowa kluczowe
  keywords: {
    upright: string[];        // 6–8 słów/skojarzeń w pozycji prostej
    reversed: string[];       // 6–8 słów/skojarzeń w pozycji odwróconej
    coreEssence: string;      // 1–2 zdania podsumowujące oś polaryzacji karty
  };

  // 2. Opis i symbolika obrazu (Rider-Waite-Smith 1909)
  visualSymbolism: {
    sceneOverview: string;           // bogaty opis tradycyjnej ilustracji Pameli Colman Smith
    elements: VisualSymbolElement[]; // min. 5 konkretnych detali z obrazu RWS z ukrytym znaczeniem
    colorPaletteMeaning: string;     // symbolika dominującej palety barw na tej karcie
  };

  // 3. Znaczenie ogólne (pozycja prosta i odwrócona)
  generalMeaning: {
    upright: {
      summary: string;
      lifeSituation: string;
      attitudesAndEnergy: string;
      shadowOrWarning: string;
    };
    reversed: {
      summary: string;
      blockagesAndDelays: string;
      internalVsExternal: string;
      pathToBalance: string;
    };
    adviceAndCardOfTheDay: {
      uprightAdvice: string;
      reversedAdvice: string;
    };
  };

  // 4. Interpretacje kontekstowe
  contextualInterpretations: {
    loveAndRelationships: {
      inRelationship: string;
      single: string;
      feelingsAndIntentions: string;
      reversed: string;
    };
    workAndCareer: {
      currentPath: string;
      professionsAndRoles: string;
      reversed: string;
    };
    finances: {
      upright: string;
      reversed: string;
    };
    spiritualDevelopment: {
      upright: string;
      reversed: string;
    };
    healthAndVitality: {
      vitalityAndSomatics: string;
    };
    personAndPlaces: {
      personProfile: string;
      placesAndSituations: string;
    };
  };

  // 5. Powiązania ezoteryczne i korespondencje
  esotericCorrespondences: {
    primaryElement: ElementType;
    elementDetail: {
      name: string;
      quality: string;
      explanation: string;
    };
    astrology: {
      correspondence: string;
      modalityOrSeason: string;
      explanation: string;
    };
    numerology: {
      numberLabel: string;
      explanation: string;
    };
    kabbalah: {
      pathOrSephira: string;
      hebrewLetterOrWorld: string;
      explanation: string;
    };
    polarityAndTiming: {
      polarity: 'Yang (aktywna)' | 'Yin (receptywna)' | 'Równowaga Yin–Yang';
      divinatoryTiming: string;
    };
  };

  // 6. Archetypy i kontekst kulturowy / mitologiczny
  archetypesAndMythology: {
    jungianArchetypes: Array<{
      name: string;
      description: string;
    }>;
    mythologicalParallels: Array<{
      figureOrMyth: string;
      tradition: string;
      connection: string;
    }>;
    culturalAndPsychologicalContext: string;
  };

  // 7. Wskazówki praktyczne i pytania do refleksji
  practicalGuidance: {
    dailyEnergyWork: string[];
    readingInSpreadTip: string;
    reflectionQuestions: string[];
    affirmation: string;
  };
}
