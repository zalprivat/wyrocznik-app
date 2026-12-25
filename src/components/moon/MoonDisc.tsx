const R = 48;

/** Tarcza Księżyca widziana z półkuli północnej; `angle` to odległość od Słońca, 180 daje pełnię. */
export function MoonDisc({
  angle,
  className = 'moon-disc',
}: {
  angle: number;
  className?: string;
}) {
  const isWaning = angle > 180;
  const spread = isWaning ? 360 - angle : angle;
  const edge = Math.abs(R * Math.cos((spread * Math.PI) / 180));
  // Prawa połowa brzegu jest jasna zawsze, a granica cienia wybrzusza się w jedną albo drugą stronę.
  const lit = `M0 ${-R}A${R} ${R} 0 0 1 0 ${R}A${edge} ${R} 0 0 ${spread < 90 ? 0 : 1} 0 ${-R}Z`;
  return (
    <svg viewBox="-50 -50 100 100" className={className} aria-hidden="true">
      <circle r={R} className="moon-shade" />
      <path d={lit} transform={isWaning ? 'scale(-1 1)' : undefined} className="moon-lit" />
    </svg>
  );
}
