type Props = {
  values: string[];
  onChange: (values: string[]) => void;
  options: readonly string[];
  /**
   * If set, prevents new selections after this many are chosen.
   * Already-selected items can still be unchecked.
   */
  maxSelections?: number;
};

export function CheckboxGroup({ values, onChange, options, maxSelections }: Props) {
  const atLimit = typeof maxSelections === "number" && values.length >= maxSelections;

  const toggle = (opt: string) => {
    if (values.includes(opt)) {
      onChange(values.filter((v) => v !== opt));
      return;
    }
    if (atLimit) return;
    onChange([...values, opt]);
  };

  return (
    <div className="space-y-2">
      {typeof maxSelections === "number" && (
        <p className="text-xs uppercase tracking-widest text-gold-dim">
          Choose up to {maxSelections} ({values.length}/{maxSelections} selected)
        </p>
      )}
      {options.map((opt) => {
        const checked = values.includes(opt);
        const disabled = !checked && atLimit;
        return (
          <label
            key={opt}
            className="shepherd-option"
            data-checked={checked ? "true" : "false"}
            data-disabled={disabled ? "true" : "false"}
          >
            <input
              type="checkbox"
              checked={checked}
              disabled={disabled}
              onChange={() => toggle(opt)}
              className="sr-only"
            />
            <span
              aria-hidden="true"
              className={`mt-0.5 inline-flex h-4 w-4 flex-none items-center justify-center rounded-[3px] border ${
                checked ? "border-gold-primary bg-gold-primary/15" : "border-gold-dim"
              }`}
            >
              {checked && (
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#DCB969"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </span>
            <span className="text-ink-primary leading-snug">{opt}</span>
          </label>
        );
      })}
    </div>
  );
}
