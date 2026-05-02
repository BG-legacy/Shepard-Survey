"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AI_BELONGS_OPTIONS,
  COMMUNITY_SIZES,
  CONGREGATION_REACTIONS,
  GROUP_CHALLENGES,
  HANDOFF_FEELINGS,
  NEARBY_CHURCH_FEELINGS,
  SANCTUARY_WHERE_OPTIONS,
  SLIP_FREQUENCIES,
  TOOLS,
  type SurveyRow,
} from "@/lib/survey";
import { ChartCard, type ChartDatum } from "./ChartCard";
import { MetricCard } from "./MetricCard";
import { TextResponsesTable } from "./TextResponsesTable";
import { CandleIcon } from "../CandleIcon";

type Props = {
  password: string;
  onLockOut: () => void;
};

const REFRESH_MS = 60_000;

export function Dashboard({ password, onLockOut }: Props) {
  const [rows, setRows] = useState<SurveyRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [exporting, setExporting] = useState(false);

  const fetchRows = useCallback(
    async (showSpinner: boolean) => {
      if (showSpinner) setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/responses?password=${encodeURIComponent(password)}`, {
          cache: "no-store",
        });
        if (res.status === 401) {
          onLockOut();
          return;
        }
        if (!res.ok) {
          throw new Error("Failed to load responses");
        }
        const json = (await res.json()) as { rows: SurveyRow[] };
        setRows(json.rows ?? []);
        setLastUpdated(new Date());
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not load responses.");
      } finally {
        setLoading(false);
      }
    },
    [password, onLockOut]
  );

  useEffect(() => {
    fetchRows(true);
    const interval = setInterval(() => fetchRows(false), REFRESH_MS);
    return () => clearInterval(interval);
  }, [fetchRows]);

  const exportCsv = async () => {
    setExporting(true);
    try {
      const res = await fetch(`/api/export?password=${encodeURIComponent(password)}`, {
        cache: "no-store",
      });
      if (!res.ok) throw new Error("Export failed");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const stamp = new Date().toISOString().replace(/[:.]/g, "-");
      a.download = `shepherd-survey-${stamp}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Export failed");
    } finally {
      setExporting(false);
    }
  };

  const metrics = useMemo(() => computeMetrics(rows), [rows]);
  const charts = useMemo(() => computeCharts(rows), [rows]);
  const tables = useMemo(() => computeTextTables(rows), [rows]);

  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 sm:py-12">
      <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-4">
          <CandleIcon size={42} animate={false} />
          <div>
            <h1 className="font-display text-2xl sm:text-3xl text-gold-primary leading-tight">
              Shepherd — Survey Responses
            </h1>
            <p className="mt-1 text-sm text-ink-secondary">
              {loading
                ? "Loading…"
                : `${rows.length} ${rows.length === 1 ? "response" : "responses"} so far${
                    lastUpdated
                      ? ` · updated ${lastUpdated.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`
                      : ""
                  }`}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => fetchRows(true)}
            className="shepherd-button-ghost"
            disabled={loading}
          >
            {loading ? "Refreshing…" : "Refresh"}
          </button>
          <button
            type="button"
            onClick={exportCsv}
            className="shepherd-button-ghost"
            disabled={exporting || rows.length === 0}
          >
            {exporting ? "Exporting…" : "Export to CSV"}
          </button>
        </div>
      </header>

      {error && (
        <p className="mb-6 rounded-md border border-rose-700/40 bg-rose-900/20 px-4 py-3 text-sm text-rose-200">
          {error}
        </p>
      )}

      {/* Metric cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard label="Total Responses" value={metrics.total} />
        <MetricCard
          label="Open to a Conversation"
          value={metrics.openToConversation}
          hint={metrics.total > 0 ? `${Math.round((metrics.openToConversation / metrics.total) * 100)}% of respondents` : undefined}
        />
        <MetricCard
          label="Avg Likelihood Score"
          value={metrics.avgLikelihood !== null ? `${metrics.avgLikelihood.toFixed(1)} / 10` : "—"}
        />
        <MetricCard label="Most Common Role" value={metrics.mostCommonRole || "—"} />
      </section>

      {/* Charts */}
      <section className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <ChartCard title="Community size breakdown" data={charts.communitySize} />
        <ChartCard title="How often do people slip through the cracks?" data={charts.slipFrequency} />
        <ChartCard title="Current tools used" data={charts.tools} sorted />
        <ChartCard title="Where AI belongs according to respondents" data={charts.aiBelongs} sorted />
        <ChartCard title="Congregation reaction to AI" data={charts.congregationReaction} />
        <ChartCard title="Feelings about church warm handoff" data={charts.handoffFeeling} />
        <ChartCard title="Feelings about nearby church suggestions" data={charts.nearbyFeeling} />
        <ChartCard title="Where Sanctuary would be offered" data={charts.sanctuaryWhere} sorted />
        <ChartCard title="Hardest part of small group care" data={charts.groupChallenge} />
        <ChartCard title="Likelihood to try Shepherd free" data={charts.likelihood} layout="vertical" />
      </section>

      {/* Text response tables */}
      <section className="mt-10 space-y-6">
        <h2 className="font-display text-xl text-gold-primary">Open text responses</h2>
        <TextResponsesTable
          title="What's the hardest part of caring for your people?"
          rows={tables.hardestPart}
        />
        <TextResponsesTable title="Where should AI never go?" rows={tables.aiNever} />
        <TextResponsesTable title="Care problem you wish was solved" rows={tables.wishSolved} />
        <TextResponsesTable title="Sanctuary concerns" rows={tables.sanctuaryConcerns} />
      </section>

      <footer className="mt-12 border-t border-line pt-6 text-center text-xs text-ink-muted">
        Auto-refreshes every 60 seconds · Shepherd Survey
      </footer>
    </main>
  );
}

/* ----------------- helpers ----------------- */

type Metrics = {
  total: number;
  openToConversation: number;
  avgLikelihood: number | null;
  mostCommonRole: string;
};

function computeMetrics(rows: SurveyRow[]): Metrics {
  const total = rows.length;

  const openToConversation = rows.filter((r) => {
    const v = (r.open_to_conversation || "").toLowerCase();
    return v.startsWith("yes") || v.startsWith("maybe");
  }).length;

  const scores = rows
    .map((r) => r.likelihood_score)
    .filter((n): n is number => typeof n === "number" && Number.isFinite(n));
  const avgLikelihood = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : null;

  const roleCounts = new Map<string, number>();
  for (const r of rows) {
    const role = (r.role || "").trim();
    if (!role) continue;
    roleCounts.set(role, (roleCounts.get(role) || 0) + 1);
  }
  let mostCommonRole = "";
  let bestCount = 0;
  for (const [role, count] of roleCounts) {
    if (count > bestCount) {
      bestCount = count;
      mostCommonRole = role;
    }
  }

  return { total, openToConversation, avgLikelihood, mostCommonRole };
}

type ChartBundle = {
  communitySize: ChartDatum[];
  slipFrequency: ChartDatum[];
  tools: ChartDatum[];
  aiBelongs: ChartDatum[];
  congregationReaction: ChartDatum[];
  handoffFeeling: ChartDatum[];
  nearbyFeeling: ChartDatum[];
  sanctuaryWhere: ChartDatum[];
  groupChallenge: ChartDatum[];
  likelihood: ChartDatum[];
};

function shorten(label: string, max = 60): string {
  if (label.length <= max) return label;
  return `${label.slice(0, max - 1).trimEnd()}…`;
}

function countSingle(rows: SurveyRow[], key: keyof SurveyRow, options: readonly string[]): ChartDatum[] {
  const counts = new Map<string, number>();
  for (const opt of options) counts.set(opt, 0);
  for (const r of rows) {
    const v = (r[key] as string | null | undefined)?.trim();
    if (!v) continue;
    counts.set(v, (counts.get(v) ?? 0) + 1);
  }
  return options.map((opt) => ({ label: shorten(opt), count: counts.get(opt) ?? 0 }));
}

function countMulti(rows: SurveyRow[], key: keyof SurveyRow, options: readonly string[]): ChartDatum[] {
  const counts = new Map<string, number>();
  for (const opt of options) counts.set(opt, 0);
  for (const r of rows) {
    const arr = r[key] as unknown;
    if (!Array.isArray(arr)) continue;
    for (const v of arr) {
      if (typeof v !== "string") continue;
      const trimmed = v.trim();
      if (counts.has(trimmed)) counts.set(trimmed, (counts.get(trimmed) ?? 0) + 1);
    }
  }
  return options.map((opt) => ({ label: shorten(opt), count: counts.get(opt) ?? 0 }));
}

function computeCharts(rows: SurveyRow[]): ChartBundle {
  // Q17 likelihood distribution: 1..10
  const likelihoodCounts = new Array(10).fill(0) as number[];
  for (const r of rows) {
    const n = r.likelihood_score;
    if (typeof n === "number" && n >= 1 && n <= 10) {
      likelihoodCounts[n - 1] += 1;
    }
  }
  const likelihood: ChartDatum[] = likelihoodCounts.map((count, i) => ({
    label: String(i + 1),
    count,
  }));

  return {
    communitySize: countSingle(rows, "community_size", COMMUNITY_SIZES),
    slipFrequency: countSingle(rows, "slip_through_frequency", SLIP_FREQUENCIES),
    tools: countMulti(rows, "tools_used", TOOLS),
    aiBelongs: countMulti(rows, "ai_belongs", AI_BELONGS_OPTIONS),
    congregationReaction: countSingle(rows, "congregation_reaction", CONGREGATION_REACTIONS),
    handoffFeeling: countSingle(rows, "handoff_feeling", HANDOFF_FEELINGS),
    nearbyFeeling: countSingle(rows, "nearby_churches_feeling", NEARBY_CHURCH_FEELINGS),
    sanctuaryWhere: countMulti(rows, "sanctuary_where", SANCTUARY_WHERE_OPTIONS),
    groupChallenge: countSingle(rows, "group_challenge", GROUP_CHALLENGES),
    likelihood,
  };
}

type TextRow = { id: string; name: string; response: string };

type TextBundle = {
  hardestPart: TextRow[];
  aiNever: TextRow[];
  wishSolved: TextRow[];
  sanctuaryConcerns: TextRow[];
};

function pickText(rows: SurveyRow[], key: keyof SurveyRow): TextRow[] {
  const out: TextRow[] = [];
  for (const r of rows) {
    const value = (r[key] as string | null | undefined)?.trim();
    if (!value) continue;
    out.push({ id: r.id, name: (r.name || "").trim(), response: value });
  }
  return out;
}

function computeTextTables(rows: SurveyRow[]): TextBundle {
  return {
    hardestPart: pickText(rows, "hardest_part_care"),
    aiNever: pickText(rows, "ai_never"),
    wishSolved: pickText(rows, "wish_solved"),
    sanctuaryConcerns: pickText(rows, "sanctuary_concerns"),
  };
}
