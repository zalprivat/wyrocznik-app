import { ALL_CARDS } from '../data';
import { SUIT_TABS } from '../utils/cardLabels';

interface CardSelectProps {
  id: string;
  label: string;
  value: string;
  onChange: (slug: string) => void;
  /** Pierwsza, pusta pozycja listy. */
  emptyLabel?: string;
}

export function CardSelect({ id, label, value, onChange, emptyLabel }: CardSelectProps) {
  return (
    <div className="diagram-control">
      <label htmlFor={id}>{label}</label>
      <select id={id} className="field" value={value} onChange={(e) => onChange(e.target.value)}>
        {emptyLabel && <option value="">{emptyLabel}</option>}
        {SUIT_TABS.map((suit) => (
          <optgroup key={suit.id} label={suit.label}>
            {ALL_CARDS.filter((card) => card.suit === suit.id).map((card) => (
              <option key={card.id} value={card.slug}>
                {card.name}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </div>
  );
}
