"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  Area, Bar, BarChart, CartesianGrid, Cell, ComposedChart, Line, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import {
  Cpu, Database, FlaskConical, Gauge, GitBranch, Info, Play, RotateCcw, Sparkles, Telescope, TrendingDown, TrendingUp,
  Zap, Landmark, Factory,
} from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { Badge, Button, Card, CardHeader, Chip, PageHeader, Progress, Select, Tabs } from "@/components/ui";
import { BRAND, ChartCard, ChartTooltip, SERIES, axisProps, gridProps } from "@/components/charts";
import { DECLINING, EMERGING, FORECAST_SERIES, MODEL_VERSIONS, OCCUPATIONS } from "@/lib/data";
import { cn } from "@/lib/utils";

type H = "1" | "3" | "5";

const BASE_SECTORS = [
  { sector: "ICT", base: 8420, inv: 0.9, pol: 0.4, tech: 1.2 },
  { sector: "Construction", base: 7150, inv: 1.1, pol: 0.5, tech: -0.2 },
  { sector: "Agriculture", base: 6380, inv: 0.5, pol: 0.8, tech: -0.4 },
  { sector: "Manufacturing", base: 4120, inv: 1.0, pol: 0.6, tech: 0.3 },
  { sector: "Tourism", base: 4690, inv: 0.7, pol: 0.3, tech: 0.1 },
  { sector: "Energy", base: 2870, inv: 1.3, pol: 0.9, tech: 0.6 },
];

export default function ForecastsPage() {
  const { toast } = useApp();
  const [h, setH] = useState<H>("5");
  const [occ, setOcc] = useState("data-analyst");
  const [inv, setInv] = useState(10);
  const [pol, setPol] = useState(0);
  const [tech, setTech] = useState(20);
  const [preset, setPreset] = useState("Custom");

  const years = { "1": 2027, "3": 2029, "5": 2031 }[h];
  const series = useMemo(() => {
    const o = OCCUPATIONS.find((x) => x.id === occ)!;
    const idx = OCCUPATIONS.indexOf(o);
    const scale = 0.6 + (idx % 5) * 0.25; // occupation size (thousands of vacancies)
    const r = 1 + o.growth / 100;
    const round = (v: number) => Math.round(v * 10) / 10;
    return FORECAST_SERIES.filter((d) => +d.year <= years).map((d) => {
      const y = +d.year;
      if (y < 2026) return { year: d.year, actual: round((d.actual ?? 0) * scale * (o.growth < 0 ? 2 - (y - 2021) * 0.12 : 1)) };
      const now = round(7.4 * scale * (o.growth < 0 ? 2 - 5 * 0.12 : 1));
      const f = round(now * Math.pow(r, (y - 2026) / 5));
      const spread = round(f * 0.055 * (y - 2026));
      return { year: d.year, actual: y === 2026 ? now : undefined, forecast: f, lo: round(f - spread), hi: round(f + spread), band: [round(f - spread), round(f + spread)] };
    });
  }, [occ, years]);
  const last = series[series.length - 1] as { forecast?: number; lo?: number; hi?: number };
  const today = series.find((d) => d.year === "2026")?.actual ?? 1;
  const pct = Math.round((((last.forecast ?? today) - today) / today) * 100);
  const confidence = { "1": 88, "3": 76, "5": 64 }[h];

  const scenario = useMemo(() => BASE_SECTORS.map((s) => {
    const change = (s.inv * inv + s.pol * pol + s.tech * tech) / 100;
    return { sector: s.sector, change: Math.round(change * 1000) / 10, jobs: Math.round(s.base * change) };
  }), [inv, pol, tech]);
  const totalJobs = scenario.reduce((a, s) => a + s.jobs, 0);

  const applyPreset = (p: string) => {
    setPreset(p);
    if (p === "New industrial park") { setInv(35); setPol(10); setTech(10); }
    if (p === "Digital economy push") { setInv(15); setPol(20); setTech(60); }
    if (p === "Agri-export policy") { setInv(10); setPol(45); setTech(5); }
  };

  return (
    <>
      <PageHeader icon={Telescope} eyebrow="Predictive Analytics & Strategic Foresight" title="Forecasts & Scenarios" subtitle="Where occupations and skills are heading over 1, 3 and 5 years — with confidence ranges and the data behind every prediction."
        actions={<Tabs id="horizon" value={h} onChange={setH} tabs={[{ id: "1", label: "1 year" }, { id: "3", label: "3 years" }, { id: "5", label: "5 years" }]} />} />

      <div className="grid gap-6 xl:grid-cols-3">
        <ChartCard className="xl:col-span-2" title="Occupation demand forecast" subtitle="Vacancies per year, thousands" icon={TrendingUp} height={320}
          legend={[{ label: "Actual", color: BRAND }, { label: "Forecast", color: SERIES[0], dashed: true }, { label: "Confidence range", color: "rgb(2 132 199 / 0.2)" }]}
          table={{ columns: ["Year", "Actual", "Forecast", "Low", "High"], rows: series.map((d) => [d.year, d.actual ?? "—", d.forecast ?? "—", d.lo ?? "—", d.hi ?? "—"]) }}
          action={<div className="w-44"><Select value={occ} onChange={(e) => setOcc(e.target.value)} className="h-8 text-xs" aria-label="Occupation">{OCCUPATIONS.map((o) => <option key={o.id} value={o.id}>{o.title}</option>)}</Select></div>}>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={series} margin={{ top: 10, right: 12, left: -14, bottom: 0 }}>
              <CartesianGrid {...gridProps} />
              <XAxis dataKey="year" {...axisProps} />
              <YAxis {...axisProps} />
              <Tooltip content={<ChartTooltip unit="k" />} />
              <ReferenceLine x="2026" stroke="#94a3b8" strokeDasharray="4 4" label={{ value: "Today", position: "insideTopRight", fill: "#4b6b75", fontSize: 10 }} />
              <Area dataKey="band" name="Range" stroke="none" fill={SERIES[0]} fillOpacity={0.15} isAnimationActive />
              <Line dataKey="actual" name="Actual" stroke={BRAND} strokeWidth={2} dot={{ r: 4, fill: BRAND, stroke: "#fff", strokeWidth: 2 }} />
              <Line dataKey="forecast" name="Forecast" stroke={SERIES[0]} strokeWidth={2} strokeDasharray="6 4" dot={{ r: 4, fill: SERIES[0], stroke: "#fff", strokeWidth: 2 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartCard>

        <Card className="flex flex-col">
          <CardHeader title="Forecast summary" icon={Gauge} />
          <div className="space-y-5 p-5">
            <div>
              <p className="text-sm text-muted">Expected demand in {years}</p>
              <p className="text-3xl font-extrabold text-primary">{last.forecast}k <span className={cn("text-base font-semibold", pct >= 0 ? "text-emerald-600" : "text-error")}>{pct >= 0 ? "+" : ""}{pct}%</span></p>
              <p className="text-xs text-muted">Range {last.lo}k – {last.hi}k</p>
            </div>
            <div>
              <div className="flex justify-between text-sm"><span>Model confidence</span><span className="font-bold">{confidence}%</span></div>
              <Progress value={confidence} className="mt-2" tone={confidence > 75 ? "success" : "primary"} />
              <p className="mt-1.5 text-xs text-muted">Confidence narrows with longer horizons and sparse informal-sector data.</p>
            </div>
            <div className="rounded-xl border border-line bg-canvas/70 p-4">
              <p className="flex items-center gap-2 text-sm font-semibold"><Database className="size-4 text-primary" />Data used</p>
              <ul className="mt-2 space-y-1 text-xs text-muted">
                <li>• Labour Force Survey, Q1 2019 – Q3 2026</li>
                <li>• 412k job postings (6 sources)</li>
                <li>• Sector GDP & investment pipeline</li>
                <li>• Graduate output by programme</li>
              </ul>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted"><Cpu className="size-4 text-primary" />Model <span className="font-mono text-ink">v3.2.0</span> · retrained 15 Dec 2026</div>
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Emerging occupations" subtitle={`Projected change over ${h} year${h === "1" ? "" : "s"}`} icon={TrendingUp} />
          <ul className="space-y-3 p-5">
            {EMERGING.map((e, i) => {
              const val = Math.round(e.change * (+h / 5) * 10) / 10;
              return (
                <motion.li key={e.title} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="flex items-center gap-3">
                  <span className="grid size-8 place-items-center rounded-lg bg-emerald-50 text-emerald-600"><TrendingUp className="size-4" /></span>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm"><span className="font-medium">{e.title}</span><span className="font-bold text-emerald-700">+{val}%</span></div>
                    <div className="mt-1 flex items-center gap-2"><Progress value={e.change * 2.2} tone="success" className="h-1.5" /><span className="w-20 shrink-0 text-right text-[10px] text-muted">conf. {Math.round(e.confidence * 100)}%</span></div>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </Card>
        <Card>
          <CardHeader title="Declining occupations" subtitle="At risk from automation & digitisation" icon={TrendingDown} />
          <ul className="space-y-3 p-5">
            {DECLINING.map((e, i) => {
              const val = Math.round(e.change * (+h / 5) * 10) / 10;
              return (
                <motion.li key={e.title} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="flex items-center gap-3">
                  <span className="grid size-8 place-items-center rounded-lg bg-red-50 text-error"><TrendingDown className="size-4" /></span>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm"><span className="font-medium">{e.title}</span><span className="font-bold text-error">{val}%</span></div>
                    <div className="mt-1 flex items-center gap-2"><Progress value={-e.change * 4} tone="error" className="h-1.5" /><span className="w-20 shrink-0 text-right text-[10px] text-muted">conf. {Math.round(e.confidence * 100)}%</span></div>
                  </div>
                </motion.li>
              );
            })}
          </ul>
          <div className="mx-5 mb-5 flex gap-2 rounded-xl bg-warning p-3 text-xs text-warning-ink"><Info className="size-4 shrink-0" />Workers in declining roles are offered transition paths to related growing occupations.</div>
        </Card>
      </div>

      {/* Scenario analysis */}
      <Card className="mt-6 overflow-hidden">
        <div className="relative bg-gradient-to-r from-primary to-primary-dark p-6 text-white">
          <div className="bg-grid-light absolute inset-0" />
          <div className="relative flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <Badge tone="dark" icon={FlaskConical}>Scenario analysis</Badge>
              <h2 className="mt-2 text-xl font-bold">What if…?</h2>
              <p className="text-sm text-white/70">Model the labour market impact of investment, policy and technology changes.</p>
            </div>
            <div className="no-scrollbar flex gap-2 overflow-x-auto">
              {["Custom", "New industrial park", "Digital economy push", "Agri-export policy"].map((p) => (
                <button key={p} onClick={() => applyPreset(p)} className={cn("rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition", preset === p ? "bg-secondary text-primary-dark" : "bg-white/10 text-white hover:bg-white/20")}>{p}</button>
              ))}
            </div>
          </div>
        </div>
        <div className="grid gap-6 p-5 lg:grid-cols-[320px_1fr]">
          <div className="space-y-6">
            {[
              { l: "New investment", i: Factory, v: inv, set: setInv, min: 0, max: 50, u: "% increase" },
              { l: "Policy incentives", i: Landmark, v: pol, set: setPol, min: -20, max: 50, u: "strength" },
              { l: "Technology adoption", i: Zap, v: tech, set: setTech, min: 0, max: 80, u: "% firms" },
            ].map((s) => (
              <div key={s.l}>
                <div className="mb-2 flex items-center justify-between text-sm"><span className="flex items-center gap-2 font-semibold"><s.i className="size-4 text-primary" />{s.l}</span><span className="rounded-md bg-primary-soft px-2 py-0.5 text-xs font-bold text-primary tabular-nums">{s.v > 0 ? "+" : ""}{s.v} {s.u}</span></div>
                <input type="range" min={s.min} max={s.max} value={s.v} onChange={(e) => { s.set(+e.target.value); setPreset("Custom"); }} className="w-full accent-primary" aria-label={s.l} />
              </div>
            ))}
            <div className="rounded-2xl bg-gradient-to-br from-secondary-soft to-primary-soft p-5">
              <p className="text-sm text-primary-dark/80">Net new jobs by {years}</p>
              <motion.p key={totalJobs} initial={{ scale: 0.9, opacity: 0.4 }} animate={{ scale: 1, opacity: 1 }} className={cn("text-3xl font-extrabold", totalJobs >= 0 ? "text-primary" : "text-error")}>
                {totalJobs >= 0 ? "+" : ""}{totalJobs.toLocaleString()}
              </motion.p>
            </div>
            <div className="flex gap-2">
              <Button icon={Play} className="flex-1" onClick={() => toast("Scenario saved", { body: "Added to your reports library." })}>Save scenario</Button>
              <Button variant="outline" icon={RotateCcw} onClick={() => { setInv(0); setPol(0); setTech(0); setPreset("Custom"); }}>Reset</Button>
            </div>
          </div>
          <ChartCard title="Projected job change by sector" subtitle="Relative to baseline, %" icon={Sparkles} height={300}
            table={{ columns: ["Sector", "Change %", "Jobs"], rows: scenario.map((s) => [s.sector, s.change, s.jobs]) }}
            legend={[{ label: "Gain", color: SERIES[0] }, { label: "Loss", color: SERIES[1] }]}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={scenario} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="sector" {...axisProps} />
                <YAxis {...axisProps} unit="%" />
                <ReferenceLine y={0} stroke="#94a3b8" />
                <Tooltip cursor={{ fill: "rgb(22 78 99 / 0.05)" }} content={<ChartTooltip unit="%" />} />
                <Bar dataKey="change" name="Change" radius={4} maxBarSize={44} animationDuration={500}>
                  {scenario.map((s) => <Cell key={s.sector} fill={s.change >= 0 ? SERIES[0] : SERIES[1]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </Card>

      <Card className="mt-6">
        <CardHeader title="Model versions" subtitle="Models retrain automatically when new data is loaded" icon={GitBranch} action={<Chip icon={Cpu}>Auto-retrain on</Chip>} />
        <div className="overflow-x-auto p-5">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="text-left text-xs text-muted"><tr><th className="pb-2 font-medium">Model</th><th className="pb-2 font-medium">Version</th><th className="pb-2 font-medium">Method</th><th className="pb-2 font-medium">Trained</th><th className="pb-2 font-medium">Accuracy</th><th className="pb-2 font-medium">Status</th></tr></thead>
            <tbody className="divide-y divide-line/70">
              {MODEL_VERSIONS.map((m) => (
                <tr key={m.name}><td className="py-2.5 font-medium">{m.name}</td><td className="font-mono text-xs">{m.version}</td><td className="text-muted">{m.algo}</td><td className="text-muted">{m.trained}</td><td>{m.mape}</td><td><Badge tone={m.status === "Production" ? "green" : "amber"}>{m.status}</Badge></td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
