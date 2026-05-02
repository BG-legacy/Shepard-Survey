type Props = {
  id: string;
  label: string;
  children: React.ReactNode;
};

export function Section({ id, label, children }: Props) {
  return (
    <section id={id} className="space-y-6 animate-fade-in">
      <div className="space-y-3">
        <p className="shepherd-section-label">{label}</p>
        <div className="shepherd-divider" />
      </div>
      <div className="space-y-7">{children}</div>
    </section>
  );
}
