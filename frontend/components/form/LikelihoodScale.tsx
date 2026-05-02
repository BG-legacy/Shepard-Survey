type Props = {
  value: number | null;
  onChange: (value: number) => void;
  lowLabel: string;
  highLabel: string;
};

export function LikelihoodScale({ value, onChange, lowLabel, highLabel }: Props) {
  const numbers = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
        {numbers.map((n) => {
          const selected = value === n;
          return (
            <button
              key={n}
              type="button"
              onClick={() => onChange(n)}
              aria-pressed={selected}
              className={`
                aspect-square rounded-md border text-base font-display transition-colors
                ${
                  selected
                    ? "border-gold-light bg-gold-primary text-bg-primary shadow-[0_0_0_3px_rgba(196,160,80,0.18)]"
                    : "border-line bg-bg-secondary text-gold-light hover:border-gold-dim hover:bg-[#321e10]"
                }
              `}
            >
              {n}
            </button>
          );
        })}
      </div>
      <div className="flex items-center justify-between text-xs text-ink-secondary">
        <span>1 — {lowLabel}</span>
        <span>10 — {highLabel}</span>
      </div>
    </div>
  );
}
