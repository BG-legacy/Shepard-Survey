type FormFieldProps = {
  label: string;
  helper?: string;
  required?: boolean;
  children: React.ReactNode;
  error?: string | null;
  questionNumber?: string;
};

export function FormField({ label, helper, required, children, error, questionNumber }: FormFieldProps) {
  return (
    <div className="space-y-2">
      <label className="block">
        <span className="flex items-baseline gap-2 text-ink-primary">
          {questionNumber && (
            <span className="font-display text-gold-dim text-sm tracking-wide">{questionNumber}</span>
          )}
          <span className="text-base sm:text-lg leading-snug">{label}</span>
          {required && <span className="text-gold-primary text-sm">*</span>}
        </span>
        {helper && <span className="mt-1.5 block text-sm text-ink-secondary leading-relaxed">{helper}</span>}
      </label>
      <div>{children}</div>
      {error && <p className="text-sm text-rose-300/90 mt-1">{error}</p>}
    </div>
  );
}
