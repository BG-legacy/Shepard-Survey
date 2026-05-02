import { CandleIcon } from "./CandleIcon";

export function SurveyHeader() {
  return (
    <header className="space-y-5 text-center">
      <div className="flex justify-center">
        <CandleIcon size={56} />
      </div>
      <h1 className="font-display text-[36px] leading-tight text-gold-primary">Shepherd</h1>
      <p className="font-display italic text-gold-dim text-base sm:text-lg">
        No one should walk through the dark alone.
      </p>
      <div className="mx-auto h-px w-32 bg-gradient-to-r from-transparent via-gold-primary/60 to-transparent" />
      <p className="mx-auto max-w-[560px] text-ink-primary leading-relaxed text-[15px] sm:text-base">
        We&apos;re building Shepherd, a care intelligence tool for churches, small groups, and Bible study leaders.
        This takes about 5 minutes. Your answers go directly into what we build first.
      </p>
    </header>
  );
}
