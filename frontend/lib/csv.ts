import { SURVEY_COLUMNS, type SurveyColumn, type SurveyRow } from "./survey";

function escape(value: unknown): string {
  if (value === null || value === undefined) return "";
  let s: string;
  if (Array.isArray(value)) {
    s = value.join("; ");
  } else if (typeof value === "object") {
    s = JSON.stringify(value);
  } else {
    s = String(value);
  }
  if (/[",\n\r]/.test(s)) {
    s = `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function rowsToCsv(rows: SurveyRow[]): string {
  const cols: SurveyColumn[] = SURVEY_COLUMNS;
  const header = cols.map((c) => escape(c.header)).join(",");
  const body = rows
    .map((row) =>
      cols
        .map((col) => {
          const raw = (row as unknown as Record<string, unknown>)[col.key as string];
          if (col.type === "timestamp" && typeof raw === "string") {
            return escape(new Date(raw).toISOString());
          }
          return escape(raw);
        })
        .join(",")
    )
    .join("\n");
  return `${header}\n${body}`;
}
