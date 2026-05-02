type Props = {
  current: number;
  total: number;
};

export function ProgressBar({ current, total }: Props) {
  const percent = Math.round((current / total) * 100);
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs uppercase tracking-widest">
        <span className="text-gold-primary">
          Section {current} of {total}
        </span>
        <span className="text-ink-secondary">{percent}%</span>
      </div>
      <div className="h-[2px] w-full overflow-hidden rounded-full bg-line">
        <div
          className="h-full rounded-full bg-gradient-to-r from-gold-dim via-gold-primary to-gold-light transition-[width] duration-500 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
