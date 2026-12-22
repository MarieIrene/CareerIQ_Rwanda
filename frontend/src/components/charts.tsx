"use client";

import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { BarChart3, Table2, type LucideIcon } from "lucide-react";
import { Card, CardHeader } from "./ui";
import { cn } from "@/lib/utils";
import { DISTRICTS, type District } from "@/lib/data";

/** Validated categorical slots (fixed order — never cycled). */
export const SERIES = ["#0284c7", "#f47230", "#00b894", "#6a4ce2", "#f2a600", "#ee7fac"];
/** Brand colour for single-series charts */
export const BRAND = "#164e63";
export const BRAND_MINT = "#14b8a6";

export const axisProps = {
  tickLine: false,
  axisLine: false,
  tick: { fill: "#4b6b75", fontSize: 11 },
} as const;

export const gridProps = { strokeDasharray: "3 4", vertical: false } as const;

export function ChartTooltip({ active, payload, label, unit = "", labelFmt }: {
  active?: boolean; payload?: { name?: string; value?: number | string; color?: string; dataKey?: string | number; payload?: Record<string, unknown> }[];
  label?: string | number; unit?: string; labelFmt?: (l: string | number) => string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass min-w-[150px] rounded-xl border border-line px-3 py-2 shadow-lift">
      {label !== undefined && <p className="mb-1 text-xs font-semibold text-ink">{labelFmt ? labelFmt(label) : label}</p>}
      <div className="space-y-0.5">
        {payload.filter((p) => p.value !== undefined && p.dataKey !== "band").map((p, i) => (
          <div key={i} className="flex items-center justify-between gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-muted">
              <span className="size-2 rounded-full" style={{ background: p.color }} />
              {p.name}
            </span>
            <span className="font-semibold text-ink tabular-nums">
              {typeof p.value === "number" ? p.value.toLocaleString("en-US") : p.value}{unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Legend({ items }: { items: { label: string; color: string; dashed?: boolean }[] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
      {items.map((i) => (
        <span key={i.label} className="flex items-center gap-1.5 text-xs text-muted">
          {i.dashed ? (
            <span className="h-0 w-4 border-t-2 border-dashed" style={{ borderColor: i.color }} />
          ) : (
            <span className="size-2.5 rounded-[3px]" style={{ background: i.color }} />
          )}
          {i.label}
        </span>
      ))}
    </div>
  );
}

/**
 * Card wrapper for charts with an accessible table view.
 */
export function ChartCard({ title, subtitle, icon, children, table, legend, action, className, height = 280, source }: {
  title: string; subtitle?: string; icon?: LucideIcon; children: ReactNode; className?: string; height?: number;
  table?: { columns: string[]; rows: (string | number)[][] };
  legend?: { label: string; color: string; dashed?: boolean }[];
  action?: ReactNode; source?: string;
}) {
  const [view, setView] = useState<"chart" | "table">("chart");
  return (
    <Card className={cn("flex flex-col", className)}>
      <CardHeader
        title={title}
        subtitle={subtitle}
        icon={icon}
        action={
          <div className="flex items-center gap-2">
            {action}
            {table && (
              <div className="flex rounded-lg border border-line bg-canvas p-0.5">
                <button aria-label="Chart view" aria-pressed={view === "chart"} onClick={() => setView("chart")} className={cn("rounded-md p-1.5", view === "chart" ? "bg-white text-primary shadow-sm" : "text-muted")}>
                  <BarChart3 className="size-3.5" />
                </button>
                <button aria-label="Table view" aria-pressed={view === "table"} onClick={() => setView("table")} className={cn("rounded-md p-1.5", view === "table" ? "bg-white text-primary shadow-sm" : "text-muted")}>
                  <Table2 className="size-3.5" />
                </button>
              </div>
            )}
          </div>
        }
      />
      {legend && view === "chart" && <div className="px-5 pt-3"><Legend items={legend} /></div>}
      <div className="flex-1 p-3 pt-4 sm:p-5 sm:pt-4">
        {view === "chart" || !table ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} style={{ height }} className="w-full">
            {children}
          </motion.div>
        ) : (
          <div className="overflow-auto rounded-xl border border-line" style={{ maxHeight: height }}>
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-primary-soft text-left text-xs text-primary">
                <tr>{table.columns.map((c) => <th key={c} className="px-3 py-2 font-semibold">{c}</th>)}</tr>
              </thead>
              <tbody>
                {table.rows.map((r, i) => (
                  <tr key={i} className="border-t border-line/70 even:bg-canvas/60">
                    {r.map((v, j) => <td key={j} className={cn("px-3 py-2", j > 0 && "tabular-nums")}>{typeof v === "number" ? v.toLocaleString("en-US") : v}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {source && <p className="border-t border-line/70 px-5 py-2.5 text-[11px] text-muted">Source: {source}</p>}
    </Card>
  );
}

/* ----------------------------------------------------------------
   Rwanda district tile map (sequential, single hue light→dark)
   ---------------------------------------------------------------- */
const RAMP = ["#e3f0f3", "#b7dbe2", "#7fbccb", "#3f8ea4", "#164e63", "#0e3443"];

export function DistrictTileMap({ metric, format = (v) => String(v), onSelect, selected }: {
  metric: (d: District) => number; format?: (v: number) => string; onSelect?: (d: District) => void; selected?: string;
}) {
  const values = DISTRICTS.map(metric);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const step = (v: number) => Math.min(RAMP.length - 1, Math.floor(((v - min) / (max - min || 1)) * RAMP.length));
  const [hover, setHover] = useState<District | null>(null);
  const shown = hover ?? DISTRICTS.find((d) => d.name === selected) ?? null;

  return (
    <div className="flex flex-col gap-4 lg:flex-row">
      <div className="grid flex-1 grid-cols-7 gap-1.5 sm:gap-2" role="list" aria-label="Rwanda districts tile map">
        {Array.from({ length: 6 * 7 }).map((_, idx) => {
          const col = idx % 7;
          const row = Math.floor(idx / 7);
          const d = DISTRICTS.find((x) => x.col === col && x.row === row);
          if (!d) return <div key={idx} />;
          const v = metric(d);
          const s = step(v);
          const dark = s >= 3;
          return (
            <motion.button
              key={d.name}
              role="listitem"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: (row + col) * 0.035, type: "spring", bounce: 0.35 }}
              whileHover={{ scale: 1.08, zIndex: 2 }}
              onMouseEnter={() => setHover(d)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(d)}
              onBlur={() => setHover(null)}
              onClick={() => onSelect?.(d)}
              aria-label={`${d.name}, ${d.province}: ${format(v)}`}
              className={cn(
                "relative flex aspect-square flex-col items-center justify-center rounded-lg p-0.5 text-center ring-2 ring-white transition-shadow sm:rounded-xl",
                selected === d.name && "ring-secondary shadow-glow",
              )}
              style={{ background: RAMP[s] }}
            >
              <span className={cn("w-full truncate text-[8px] leading-tight font-semibold sm:text-[10px]", dark ? "text-white" : "text-ink")}>{d.name}</span>
              <span className={cn("hidden text-[10px] tabular-nums sm:block", dark ? "text-white/80" : "text-muted")}>{format(v)}</span>
            </motion.button>
          );
        })}
      </div>
      <div className="flex w-full flex-col gap-3 lg:w-56">
        <div className="rounded-xl border border-line bg-canvas/70 p-4">
          {shown ? (
            <>
              <p className="text-xs text-muted">{shown.province} Province</p>
              <p className="text-lg font-bold text-ink">{shown.name}</p>
              <p className="mt-2 text-2xl font-bold text-primary tabular-nums">{format(metric(shown))}</p>
              <dl className="mt-3 space-y-1 text-xs">
                <div className="flex justify-between"><dt className="text-muted">Vacancies</dt><dd className="font-semibold">{shown.demand.toLocaleString()}</dd></div>
                <div className="flex justify-between"><dt className="text-muted">Unemployment</dt><dd className="font-semibold">{shown.unemployment}%</dd></div>
                <div className="flex justify-between"><dt className="text-muted">Youth unemp.</dt><dd className="font-semibold">{shown.youthUnemployment}%</dd></div>
                <div className="flex justify-between"><dt className="text-muted">Population</dt><dd className="font-semibold">{shown.population}k</dd></div>
              </dl>
            </>
          ) : (
            <p className="text-sm text-muted">Hover or tap a district to see its indicators.</p>
          )}
        </div>
        <div>
          <div className="flex h-2.5 overflow-hidden rounded-full">
            {RAMP.map((c) => <span key={c} className="flex-1" style={{ background: c }} />)}
          </div>
          <div className="mt-1 flex justify-between text-[10px] text-muted tabular-nums"><span>{format(min)}</span><span>{format(max)}</span></div>
          <p className="mt-2 text-[10px] leading-snug text-muted">Tile positions approximate district locations; not to scale.</p>
        </div>
      </div>
    </div>
  );
}
