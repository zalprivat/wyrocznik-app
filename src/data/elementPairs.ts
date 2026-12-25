export type ElementName = 'Ogień' | 'Powietrze' | 'Woda' | 'Ziemia';
export type ElementRelation = 'wzmacniają się' | 'neutralne' | 'osłabiają się';

export interface ElementPair {
  pair: [ElementName, ElementName];
  relation: ElementRelation;
  text: string;
}

/** Relacje żywiołów w parach kart; z nich powstają diagram i tabela w dziale „Czytanie kart”. */
export const ELEMENT_PAIRS: ElementPair[] = [
  { pair: ['Ogień', 'Powietrze'], relation: 'wzmacniają się', text: 'Pomysł dostaje rozpęd, rośnie też ryzyko pośpiechu.' },
  { pair: ['Woda', 'Ziemia'], relation: 'wzmacniają się', text: 'Uczucie znajduje trwałą formę, tempo jest spokojne.' },
  { pair: ['Ogień', 'Ziemia'], relation: 'neutralne', text: 'Zapał wymaga planu, a plan zapału.' },
  { pair: ['Woda', 'Powietrze'], relation: 'neutralne', text: 'Rozmowa o uczuciach, w której łatwo o niedopowiedzenia.' },
  { pair: ['Ogień', 'Woda'], relation: 'osłabiają się', text: 'Chcę i czuję ciągną w różne strony.' },
  { pair: ['Powietrze', 'Ziemia'], relation: 'osłabiają się', text: 'Teoria mija się z praktyką.' },
];
