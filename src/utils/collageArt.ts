const ART = import.meta.glob<string>('../assets/collage/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

/** Adres wycinanki o danej nazwie, np. „kula”. */
export const collageArt = (name: string): string => ART[`../assets/collage/${name}.webp`];
