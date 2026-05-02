type Row = {
  id: string;
  name: string;
  response: string;
};

type Props = {
  title: string;
  rows: Row[];
};

export function TextResponsesTable({ title, rows }: Props) {
  return (
    <div className="shepherd-card overflow-hidden">
      <div className="border-b border-line bg-bg-secondary px-5 py-3">
        <h3 className="font-display text-lg sm:text-xl text-gold-light leading-tight">{title}</h3>
        <p className="mt-1 text-xs text-ink-secondary">
          {rows.length} {rows.length === 1 ? "response" : "responses"}
        </p>
      </div>
      {rows.length === 0 ? (
        <p className="px-5 py-10 text-center text-sm text-ink-secondary">No responses yet.</p>
      ) : (
        <div className="max-h-[420px] overflow-y-auto">
          <table className="w-full table-fixed border-collapse text-sm">
            <thead className="sticky top-0 z-10 bg-bg-secondary text-left">
              <tr className="text-gold-primary">
                <th className="w-40 px-5 py-3 text-xs font-semibold uppercase tracking-widest border-b border-line">
                  Name
                </th>
                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-widest border-b border-line">
                  Response
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr
                  key={row.id}
                  className={idx % 2 === 0 ? "bg-bg-card" : "bg-[#2A1A0E]/60"}
                >
                  <td className="align-top px-5 py-3 text-ink-secondary">
                    {row.name?.trim() || <span className="italic text-ink-muted">Anonymous</span>}
                  </td>
                  <td className="align-top px-5 py-3 text-ink-primary whitespace-pre-wrap break-words leading-relaxed">
                    {row.response}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
