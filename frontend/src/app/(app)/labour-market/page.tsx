"use client";

import { useMemo, useState } from "react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { BarChart3, BriefcaseBusiness, GraduationCap, Layers, MapPin, Scale, TrendingUp, Users, Activity, Tags } from "lucide-react";
import { Badge, Card, CardHeader, Chip, PageHeader, StatCard, Tabs } from "@/components/ui";
import { BRAND, BRAND_MINT, ChartCard, ChartTooltip, DistrictTileMap, SERIES, axisProps, gridProps } from "@/components/charts";
import { FilterBar, useFilters, type Filters } from "@/components/filter-bar";
import { DEMAND_BY_SECTOR, LABOUR_TREND, OCCUPATIONS, SKILLS_BALANCE, SUPPLY_BY_PROVINCE, type District } from "@/lib/data";

/** Deterministic scale so the demo responds visibly to filters. */
function factor(f: Filters) {
  const s = JSON.stringify(f);
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 1000;
  return f.province === "All" && f.sector === "All" && f.gender === "All" && f.age === "All" && f.district === "All" ? 1 : 0.55 + (h % 40) / 100;
}

type Tab = "demand" | "supply" | "balance" | "indicators";
type Metric = "demand" | "unemployment" | "youthUnemployment";

export default function LabourMarketPage() {
  const [filters, setFilters] = useFilters();
  const [tab, setTab] = useState<Tab>("demand");
  const [metric, setMetric] = useState<Metric>("demand");
  const [district, setDistrict] = useState<string | undefined>("Gasabo");
  const k = factor(filters);

  const sectors = useMemo(() => DEMAND_BY_SECTOR.map((d) => ({ ...d, vacancies: Math.round(d.vacancies * k) })), [k]);
  const balance = SKILLS_BALANCE.map((s) => ({ ...s, net: s.demand - s.supply }));
  const metricFmt: Record<Metric, (v: number) => string> = { demand: (v) => v.toLocaleString(), unemployment: (v) => `${v.toFixed(1)}%`, youthUnemployment: (v) => `${v.toFixed(1)}%` };

  return (
    <>
      <PageHeader icon={BarChart3} eyebrow="Labour Market Intelligence" title="Labour Market" subtitle="Demand and supply of jobs and skills across sectors, occupations and all 30 districts — classified with ISCO-08." />
      <FilterBar value={filters} onChange={setFilters} />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard accent label="Open vacancies" value={Math.round(48720 * k)} icon={BriefcaseBusiness} trend={9} hint="Aggregated from 6 sources" />
        <StatCard label="Active job seekers" value={Math.round(337300 * k)} icon={Users} trend={-2.4} trendInvert />
        <StatCard label="Unemployment rate" value={14.1} decimals={1} suffix="%" icon={Activity} trend={-0.5} trendInvert hint="Q3 2026" />
        <StatCard label="Skills in shortage" value={23} icon={Scale} hint="Demand > supply by 20+ pts" />
      </div>

      <Tabs id="lm" className="my-6" value={tab} onChange={setTab}
        tabs={[{ id: "demand", label: "Labour demand", icon: BriefcaseBusiness }, { id: "supply", label: "Labour supply", icon: GraduationCap }, { id: "balance", label: "Shortages & surpluses", icon: Scale }, { id: "indicators", label: "Employment indicators", icon: TrendingUp }]} />

      {tab === "demand" && (
        <div className="grid gap-6">
          <Card>
            <CardHeader title="Demand by district" subtitle="Tap a district to drill down" icon={MapPin}
              action={<div className="hidden gap-1.5 sm:flex">{([["demand", "Vacancies"], ["unemployment", "Unemployment"], ["youthUnemployment", "Youth unemp."]] as const).map(([m, l]) => <Chip key={m} active={metric === m} onClick={() => setMetric(m)}>{l}</Chip>)}</div>} />
            <div className="p-5"><DistrictTileMap metric={(d: District) => d[metric]} format={metricFmt[metric]} selected={district} onSelect={(d) => setDistrict(d.name)} /></div>
          </Card>
          <div className="grid gap-6 xl:grid-cols-2">
            <ChartCard title="Vacancies by sector" subtitle="Open positions, current quarter" icon={Layers} height={300}
              table={{ columns: ["Sector", "Vacancies", "YoY growth %"], rows: sectors.map((s) => [s.sector, s.vacancies, s.growth]) }} source="Job portals, employer posts, public sources (illustrative)">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sectors} layout="vertical" margin={{ top: 0, right: 12, left: 10, bottom: 0 }}>
                  <CartesianGrid {...gridProps} horizontal={false} vertical />
                  <XAxis type="number" {...axisProps} />
                  <YAxis type="category" dataKey="sector" {...axisProps} width={95} />
                  <Tooltip cursor={{ fill: "rgb(22 78 99 / 0.05)" }} content={<ChartTooltip />} />
                  <Bar dataKey="vacancies" name="Vacancies" fill={BRAND} radius={[0, 4, 4, 0]} barSize={16} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
            <Card>
              <CardHeader title="Most demanded occupations" subtitle="ISCO-08 classified" icon={Tags} />
              <div className="overflow-x-auto p-5">
                <table className="w-full text-sm">
                  <thead className="text-left text-xs text-muted"><tr><th className="pb-2 font-medium">Occupation</th><th className="pb-2 font-medium">ISCO</th><th className="pb-2 font-medium">Demand</th><th className="pb-2 text-right font-medium">5-yr</th></tr></thead>
                  <tbody className="divide-y divide-line/70">
                    {OCCUPATIONS.slice().sort((a, b) => b.growth - a.growth).slice(0, 8).map((o) => (
                      <tr key={o.id} className="hover:bg-canvas/70">
                        <td className="py-2.5 font-medium">{o.title}</td>
                        <td className="font-mono text-xs text-muted">{o.isco}</td>
                        <td><Badge tone={o.demand === "Very high" ? "green" : o.demand === "High" ? "teal" : o.demand === "Low" ? "red" : "gray"}>{o.demand}</Badge></td>
                        <td className="text-right font-semibold tabular-nums">{o.growth > 0 ? "+" : ""}{o.growth}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </div>
      )}

      {tab === "supply" && (
        <div className="grid gap-6 xl:grid-cols-2">
          <ChartCard title="Graduates by province" subtitle="TVET + university, 2026" icon={GraduationCap} height={300}
            table={{ columns: ["Province", "Graduates", "Job seekers"], rows: SUPPLY_BY_PROVINCE.map((s) => [s.province, s.graduates, s.jobseekers]) }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SUPPLY_BY_PROVINCE.map((s) => ({ ...s, graduates: Math.round(s.graduates * k) }))} margin={{ top: 5, right: 8, left: -10, bottom: 0 }}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="province" {...axisProps} />
                <YAxis {...axisProps} />
                <Tooltip cursor={{ fill: "rgb(22 78 99 / 0.05)" }} content={<ChartTooltip />} />
                <Bar dataKey="graduates" name="Graduates" fill={BRAND} radius={[4, 4, 0, 0]} maxBarSize={48} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
          <ChartCard title="Registered job seekers by province" subtitle="Active in last 90 days" icon={Users} height={300}
            table={{ columns: ["Province", "Job seekers"], rows: SUPPLY_BY_PROVINCE.map((s) => [s.province, s.jobseekers]) }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SUPPLY_BY_PROVINCE.map((s) => ({ ...s, jobseekers: Math.round(s.jobseekers * k) }))} margin={{ top: 5, right: 8, left: -4, bottom: 0 }}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="province" {...axisProps} />
                <YAxis {...axisProps} />
                <Tooltip cursor={{ fill: "rgb(22 78 99 / 0.05)" }} content={<ChartTooltip />} />
                <Bar dataKey="jobseekers" name="Job seekers" fill={BRAND_MINT} radius={[4, 4, 0, 0]} maxBarSize={48} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      )}

      {tab === "balance" && (
        <div className="grid gap-6 xl:grid-cols-5">
          <ChartCard className="xl:col-span-3" title="Skills shortages & surpluses" subtitle="Demand index minus supply index" icon={Scale} height={340}
            legend={[{ label: "Shortage (demand > supply)", color: SERIES[0] }, { label: "Surplus (supply > demand)", color: SERIES[1] }]}
            table={{ columns: ["Skill", "Demand", "Supply", "Net"], rows: balance.map((b) => [b.skill, b.demand, b.supply, b.net]) }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={balance} layout="vertical" margin={{ top: 0, right: 16, left: 20, bottom: 0 }}>
                <CartesianGrid {...gridProps} horizontal={false} vertical />
                <XAxis type="number" {...axisProps} domain={[-60, 60]} />
                <YAxis type="category" dataKey="skill" {...axisProps} width={140} />
                <ReferenceLine x={0} stroke="#94a3b8" />
                <Tooltip cursor={{ fill: "rgb(22 78 99 / 0.05)" }} content={<ChartTooltip />} />
                <Bar dataKey="net" name="Net balance" radius={4} barSize={16}>
                  {balance.map((b) => <Cell key={b.skill} fill={b.net >= 0 ? SERIES[0] : SERIES[1]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
          <Card className="xl:col-span-2">
            <CardHeader title="What this means" icon={Layers} />
            <div className="space-y-4 p-5 text-sm">
              <div className="rounded-xl border border-sky-200 bg-sky-50 p-4"><p className="font-semibold text-sky-900">Biggest shortages</p><p className="mt-1 text-sky-900/80">Software development, data analysis and electrical/solar skills. Training in these areas has the highest employment payoff.</p></div>
              <div className="rounded-xl border border-orange-200 bg-orange-50 p-4"><p className="font-semibold text-orange-900">Biggest surpluses</p><p className="mt-1 text-orange-900/80">Business administration, general accounting and clerical skills. Graduates here should consider up-skilling in digital tools.</p></div>
              <p className="text-xs text-muted">Skills follow a standard skills taxonomy mapped to ISCO-08 occupations.</p>
            </div>
          </Card>
        </div>
      )}

      {tab === "indicators" && (
        <div className="grid gap-6 xl:grid-cols-2">
          <ChartCard title="Unemployment & youth unemployment" subtitle="Quarterly, %" icon={TrendingUp} height={300}
            legend={[{ label: "Unemployment", color: SERIES[0] }, { label: "Youth (16–30)", color: SERIES[1] }]}
            table={{ columns: ["Quarter", "Unemployment", "Youth"], rows: LABOUR_TREND.map((d) => [d.q, d.unemployment, d.youth]) }} source="Labour Force Survey (illustrative)">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={LABOUR_TREND} margin={{ top: 5, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="q" {...axisProps} />
                <YAxis {...axisProps} domain={[12, 24]} unit="%" />
                <Tooltip content={<ChartTooltip unit="%" />} />
                <Line dataKey="unemployment" name="Unemployment" stroke={SERIES[0]} strokeWidth={2} dot={false} activeDot={{ r: 5, stroke: "#fff", strokeWidth: 2 }} />
                <Line dataKey="youth" name="Youth (16–30)" stroke={SERIES[1]} strokeWidth={2} dot={false} activeDot={{ r: 5, stroke: "#fff", strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
          <ChartCard title="Labour force participation rate" subtitle="Quarterly, %" icon={Activity} height={300}
            table={{ columns: ["Quarter", "LFPR"], rows: LABOUR_TREND.map((d) => [d.q, d.lfpr]) }} source="Labour Force Survey (illustrative)">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={LABOUR_TREND} margin={{ top: 5, right: 8, left: -18, bottom: 0 }}>
                <defs><linearGradient id="lm-lfpr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={BRAND_MINT} stopOpacity={0.35} /><stop offset="1" stopColor={BRAND_MINT} stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="q" {...axisProps} />
                <YAxis {...axisProps} domain={[54, 61]} unit="%" />
                <Tooltip content={<ChartTooltip unit="%" />} />
                <Area dataKey="lfpr" name="Participation" stroke={BRAND} strokeWidth={2} fill="url(#lm-lfpr)" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      )}
    </>
  );
}
