/** Wydarzenia na osi czasu tarota. Opracowanie własne. */

export interface TimelineEvent {
  year: number;
  label: string;
  title: string;
  text: string;
}

export const TIMELINE: TimelineEvent[] = [
  {
    year: 1440,
    label: 'ok. 1440',
    title: 'Gra w triumfy',
    text: 'We Florencji pojawia się wzmianka o kartach zwanych triumfami. W kolejnych latach artyści malują ręcznie talie dla dworu Viscontich i Sforzów w Mediolanie. Karty służą do gry.',
  },
  {
    year: 1650,
    label: 'ok. 1650',
    title: 'Wzór marsylski',
    text: 'Druk z drewnianych klocków sprawia, że talia przestaje być luksusem. We Francji utrwala się wzór nazwany później tarotem marsylskim, ze Sprawiedliwością pod numerem VIII i Mocą pod XI.',
  },
  {
    year: 1781,
    label: '1781',
    title: 'Legenda o Egipcie',
    text: 'Antoine Court de Gébelin ogłasza, że tarot jest egipską księgą mądrości. Dowodów nie ma, ale pomysł działa na wyobraźnię. Wkrótce Etteilla wydaje pierwszą talię przeznaczoną do wróżenia.',
  },
  {
    year: 1856,
    label: '1856',
    title: 'Karty i litery',
    text: 'Éliphas Lévi, w dziele o magii ukończonym w tym roku, łączy 22 Wielkie Arkana z 22 literami alfabetu hebrajskiego. Tarot wchodzi do kabały zachodnich okultystów.',
  },
  {
    year: 1888,
    label: '1888',
    title: 'Złoty Brzask',
    text: 'W Londynie powstaje Hermetyczny Zakon Złotego Brzasku. Porządkuje przypisania kart do planet, znaków i ścieżek Drzewa Życia. Z tego systemu korzysta też zakładka Korespondencje.',
  },
  {
    year: 1909,
    label: '1909',
    title: 'Talia Waite’a i Smith',
    text: 'Ukazuje się talia pomysłu Arthura Edwarda Waite’a, narysowana przez Pamelę Colman Smith. Każda karta Małych Arkanów dostaje scenę, a Moc i Sprawiedliwość zamieniają się numerami.',
  },
  {
    year: 1944,
    label: '1944',
    title: 'Księga Thota',
    text: 'Aleister Crowley wydaje „Księgę Thota” z obrazami Friedy Harris. Sama talia trafi do szerokiego obiegu dopiero ćwierć wieku później i stanie się drugim, obok talii Waite’a, wzorem dla współczesnych twórców.',
  },
  {
    year: 2020,
    label: 'dziś',
    title: 'Rozmowa z obrazem',
    text: 'Pod wpływem prac Carla Gustava Junga karty czyta się coraz częściej jako zbiór archetypów i narzędzie rozmowy ze sobą. Powstają setki nowych talii, w większości opartych na wzorze z 1909 roku.',
  },
];
