type Props = {
  name: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
};

export function RadioGroup({ name, value, onChange, options }: Props) {
  return (
    <div className="space-y-2">
      {options.map((opt) => {
        const checked = value === opt;
        return (
          <label
            key={opt}
            className="shepherd-option"
            data-checked={checked ? "true" : "false"}
          >
            <input
              type="radio"
              name={name}
              value={opt}
              checked={checked}
              onChange={() => onChange(opt)}
              className="sr-only"
            />
            <span
              aria-hidden="true"
              className={`mt-0.5 inline-flex h-4 w-4 flex-none items-center justify-center rounded-full border ${
                checked ? "border-gold-primary" : "border-gold-dim"
              }`}
            >
              {checked && <span className="h-2 w-2 rounded-full bg-gold-primary" />}
            </span>
            <span className="text-ink-primary leading-snug">{opt}</span>
          </label>
        );
      })}
    </div>
  );
}
