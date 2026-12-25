import type { SpreadVariant } from '../../types/spreads';

interface VariantPickerProps {
  variants: SpreadVariant[];
  value: string;
  onChange: (id: string) => void;
}

/** Wybór zestawu miejsc dla rozkładu, który ma ich kilka. */
export function VariantPicker({ variants, value, onChange }: VariantPickerProps) {
  const groups = [...new Set(variants.map(({ group }) => group))];
  const current = variants.some(({ id }) => id === value) ? value : variants[0].id;
  return (
    <div className="spread-intention">
      <h2>
        <label htmlFor="spread-variant">Zestaw miejsc</label>
      </h2>
      <select
        id="spread-variant"
        className="field"
        value={current}
        onChange={(e) => onChange(e.target.value)}
      >
        {groups.map((group) => (
          <optgroup key={group} label={group}>
            {variants
              .filter((variant) => variant.group === group)
              .map(({ id, name }) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
          </optgroup>
        ))}
      </select>
      <p className="note">Wybierz go przed losowaniem. Karty zostaną na swoich miejscach.</p>
    </div>
  );
}
