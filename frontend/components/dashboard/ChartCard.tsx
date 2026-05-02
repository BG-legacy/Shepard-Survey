"use client";

import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export type ChartDatum = {
  label: string;
  count: number;
};

type Props = {
  title: string;
  data: ChartDatum[];
  /** When true, sort the data by count descending before rendering. */
  sorted?: boolean;
  layout?: "horizontal" | "vertical";
  emptyHint?: string;
};

const GOLD_PALETTE = ["#C4A050", "#DCB969", "#B58A3A", "#A57A2A", "#E0C57A"];

const tooltipStyle = {
  backgroundColor: "#231409",
  border: "1px solid #3D2410",
  borderRadius: 6,
  color: "#E8D5A3",
  fontSize: 13,
  padding: "8px 10px",
};

export function ChartCard({ title, data, sorted = false, layout = "horizontal", emptyHint }: Props) {
  const prepared = useMemo(() => {
    const arr = [...data];
    if (sorted) arr.sort((a, b) => b.count - a.count);
    return arr;
  }, [data, sorted]);

  const total = prepared.reduce((sum, d) => sum + d.count, 0);
  const maxCount = Math.max(1, ...prepared.map((d) => d.count));

  // We render as a horizontal bar chart by default — meaning categories on Y axis,
  // counts on X axis. Recharts calls this `layout="vertical"`.
  const recLayout = layout === "horizontal" ? "vertical" : "horizontal";

  // Make height scale with the number of rows so labels never collide.
  const rowHeight = 40;
  const chartHeight = layout === "horizontal" ? Math.max(180, prepared.length * rowHeight + 32) : 280;

  return (
    <div className="shepherd-card p-4 sm:p-5">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h3 className="font-display text-lg sm:text-xl text-gold-light leading-tight">{title}</h3>
        <span className="text-xs text-ink-secondary whitespace-nowrap">n = {total}</span>
      </div>
      {prepared.length === 0 || total === 0 ? (
        <p className="py-10 text-center text-sm text-ink-secondary">
          {emptyHint || "No responses yet."}
        </p>
      ) : (
        <div style={{ width: "100%", height: chartHeight }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={prepared}
              layout={recLayout}
              margin={{ top: 4, right: 24, bottom: 4, left: 8 }}
            >
              <CartesianGrid stroke="#3D2410" strokeDasharray="3 3" horizontal={false} />
              {layout === "horizontal" ? (
                <>
                  <XAxis
                    type="number"
                    allowDecimals={false}
                    domain={[0, Math.ceil(maxCount * 1.1)]}
                    stroke="#6B4E2A"
                    tick={{ fill: "#A08050", fontSize: 12 }}
                  />
                  <YAxis
                    type="category"
                    dataKey="label"
                    stroke="#6B4E2A"
                    width={Math.min(280, Math.max(140, longestLabel(prepared) * 7))}
                    tick={{ fill: "#E8D5A3", fontSize: 12 }}
                    interval={0}
                  />
                </>
              ) : (
                <>
                  <XAxis
                    dataKey="label"
                    stroke="#6B4E2A"
                    tick={{ fill: "#E8D5A3", fontSize: 12 }}
                    interval={0}
                  />
                  <YAxis
                    type="number"
                    allowDecimals={false}
                    stroke="#6B4E2A"
                    tick={{ fill: "#A08050", fontSize: 12 }}
                  />
                </>
              )}
              <Tooltip
                cursor={{ fill: "rgba(196,160,80,0.08)" }}
                contentStyle={tooltipStyle}
                labelStyle={{ color: "#DCB969" }}
              />
              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {prepared.map((_, idx) => (
                  <Cell key={idx} fill={GOLD_PALETTE[idx % GOLD_PALETTE.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

function longestLabel(data: ChartDatum[]): number {
  return data.reduce((max, d) => Math.max(max, d.label.length), 0);
}
