type Props = {
  label: string;
  value: string | number;
  hint?: string;
};

export function MetricCard({ label, value, hint }: Props) {
  return (
    <div className="shepherd-card p-5 sm:p-6">
      <p className="text-xs uppercase tracking-widest text-ink-secondary">{label}</p>
      <p className="mt-3 font-display text-3xl sm:text-4xl text-gold-primary leading-none">{value}</p>
      {hint && <p className="mt-2 text-xs text-ink-secondary">{hint}</p>}
    </div>
  );
}
