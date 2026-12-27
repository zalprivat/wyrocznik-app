import { useId, type ReactNode } from 'react';

interface FilterBarProps<T extends string> {
  label: string;
  options: Array<{ id: T; label: string }>;
  value: T;
  onChange: (id: T) => void;
  /** Dodatkowe pola obok filtra. */
  children?: ReactNode;
}

/** Tyle opcji mieści się obok siebie także na telefonie. */
const FEW = 4;

/** Zawężanie listy: słowa do wyboru, a na telefonie przy wielu opcjach zwykła lista systemowa. */
export function FilterBar<T extends string>({ label, options, value, onChange, children }: FilterBarProps<T>) {
  const id = useId();
  const isLong = options.length > FEW;
  return (
    <div className="filter-bar">
      <div className={isLong ? 'filter-options is-long' : 'filter-options'} role="group" aria-label={label}>
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className="filter-option"
            aria-pressed={option.id === value}
            onClick={() => onChange(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
      {isLong && (
        <div className="filter-field is-phone">
          <label htmlFor={id}>{label}</label>
          <select id={id} className="field" value={value} onChange={(e) => onChange(e.target.value as T)}>
            {options.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      )}
      {children}
    </div>
  );
}
