const FIELDS = [
  { id: 'day' as const, label: 'Dzień', placeholder: '14', maxLength: 2 },
  { id: 'month' as const, label: 'Miesiąc', placeholder: '7', maxLength: 2 },
  { id: 'year' as const, label: 'Rok', placeholder: '1985', maxLength: 4 },
];

export type DateFieldValues = Record<(typeof FIELDS)[number]['id'], string>;

interface BirthDateFieldsProps {
  values: DateFieldValues;
  invalid: boolean;
  describedBy: string;
  prefix?: string;
  onChange: (changes: Partial<DateFieldValues>) => void;
  onLeave: () => void;
}

export function BirthDateFields(props: BirthDateFieldsProps) {
  const { values, invalid, describedBy, onChange, onLeave, prefix = '' } = props;
  return (
    <div className="birth-fields" role="group" aria-label="Data urodzenia" onBlur={onLeave}>
      {FIELDS.map((field) => (
        <div key={field.id}>
          <label htmlFor={`${prefix}birth-${field.id}`}>{field.label}</label>
          <input
            id={`${prefix}birth-${field.id}`}
            className="field"
            inputMode="numeric"
            autoComplete="off"
            maxLength={field.maxLength}
            placeholder={field.placeholder}
            value={values[field.id]}
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy}
            onChange={(e) => onChange({ [field.id]: e.target.value.replace(/\D/g, '') })}
          />
        </div>
      ))}
    </div>
  );
}
