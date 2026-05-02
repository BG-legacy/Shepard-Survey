import { CandleIcon } from "./CandleIcon";

export function ThankYou() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center animate-fade-in">
      <div className="mb-8">
        <CandleIcon size={88} />
      </div>
      <h1 className="font-display text-3xl sm:text-4xl text-gold-primary leading-tight">
        Thank you. This matters.
      </h1>
      <div className="mx-auto my-8 h-px w-32 bg-gradient-to-r from-transparent via-gold-primary/60 to-transparent" />
      <p className="max-w-[520px] text-ink-primary leading-relaxed text-base">
        Your answers will directly shape what Shepherd builds first. We will be in touch if you are open to a
        conversation.
      </p>
      <p className="mt-12 text-sm text-ink-secondary italic font-display">
        &ldquo;No one should walk through the dark alone.&rdquo;
      </p>
    </div>
  );
}
