"use client";

import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer,
  Scatter, ScatterChart, Tooltip, XAxis, YAxis, ZAxis, LabelList,
} from "recharts";
import { Building, Coins, Globe2, Home, LineChart as LineIcon, Link2, PieChart as PieIcon, Ship, TrendingUp, Users, Landmark } from "lucide-react";
import { Card, CardHeader, PageHeader, StatCard } from "@/components/ui";
import { BRAND, BRAND_MINT, ChartCard, ChartTooltip, SERIES, axisProps, gridProps } from "@/components/charts";
import { FilterBar, useFilters } from "@/components/filter-bar";
import { DEMOGRAPHIC_EMPLOYMENT, GDP_GROWTH, GDP_SHARE, SECTOR_GROWTH, TRADE, URBANISATION } from "@/lib/data";

const CORR = [
  { sector: "ICT", gdp: 16.5, jobs: 24 }, { sector: "Construction", gdp: 11.3, jobs: 11 }, { sector: "Manufacturing", gdp: 9.4, jobs: 15 },
  { sector: "Tourism", gdp: 12.0, jobs: 17 }, { sector: "Agriculture", gdp: 4.8, jobs: 9 }, { sector: "Finance", gdp: 7.9, jobs: 6 }, { sector: "Energy", gdp: 14.2, jobs: 31 },
];

export default function EconomyPage() {
  const [filters, setFilters] = useFilters();
  return (
    <>
      <PageHeader icon={LineIcon} eyebrow="Economic & Socioeconomic Trend Analysis" title="Economic Trends" subtitle="Macro-economic and socioeconomic indicators — and how they connect to jobs and skills." />
      <FilterBar value={filters} onChange={setFilters} />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-5">
        <StatCard accent label="Real GDP growth" value={7.4} decimals={1} suffix="%" icon={TrendingUp} hint="2026 estimate" />
        <StatCard label="Headline inflation" value={5.1} decimals={1} suffix="%" icon={Coins} trend={-0.5} trendInvert />
        <StatCard label="Exports (USD bn)" value={3.2} decimals={1} icon={Ship} trend={10} />
        <StatCard label="Urban population" value={30.8} decimals={1} suffix="%" icon={Building} trend={1.7} />
        <StatCard label="Population (m)" value={14.1} decimals={1} icon={Users} hint="Projection" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <ChartCard className="xl:col-span-2" title="GDP growth and inflation" subtitle="Annual, %" icon={TrendingUp} height={300}
          legend={[{ label: "Real GDP growth", color: SERIES[0] }, { label: "Inflation", color: SERIES[1] }]}
          table={{ columns: ["Year", "GDP growth %", "Inflation %"], rows: GDP_GROWTH.map((d) => [d.year, d.gdp, d.inflation]) }} source="National accounts & CPI (illustrative)">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={GDP_GROWTH} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid {...gridProps} />
              <XAxis dataKey="year" {...axisProps} />
              <YAxis {...axisProps} unit="%" />
              <Tooltip content={<ChartTooltip unit="%" />} />
              <Line dataKey="gdp" name="Real GDP growth" stroke={SERIES[0]} strokeWidth={2} dot={{ r: 4, fill: SERIES[0], stroke: "#fff", strokeWidth: 2 }} />
              <Line dataKey="inflation" name="Inflation" stroke={SERIES[1]} strokeWidth={2} dot={{ r: 4, fill: SERIES[1], stroke: "#fff", strokeWidth: 2 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <Card className="flex flex-col">
          <CardHeader title="GDP by sector" subtitle="Share of GDP, 2026" icon={PieIcon} />
          <div className="relative h-56 p-3">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={GDP_SHARE} dataKey="value" nameKey="name" innerRadius="58%" outerRadius="88%" paddingAngle={2} stroke="#fff" strokeWidth={2} cornerRadius={4}>
                  {GDP_SHARE.map((_, i) => <Cell key={i} fill={SERIES[i]} />)}
                </Pie>
                <Tooltip content={<ChartTooltip unit="%" />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 grid place-items-center text-center"><div><p className="text-2xl font-extrabold">48%</p><p className="text-[11px] text-muted">Services</p></div></div>
          </div>
          <ul className="grid grid-cols-2 gap-2 px-5 pb-5">
            {GDP_SHARE.map((g, i) => (
              <li key={g.name} className="flex items-center gap-2 text-xs"><span className="size-2.5 rounded-[3px]" style={{ background: SERIES[i] }} /><span className="text-muted">{g.name}</span><span className="ml-auto font-semibold">{g.value}%</span></li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <ChartCard title="Sector growth by year" subtitle="Real value-added growth, %" icon={Landmark} height={300}
          legend={[{ label: "2024", color: SERIES[0] }, { label: "2025", color: SERIES[1] }, { label: "2026", color: SERIES[2] }]}
          table={{ columns: ["Sector", "2024", "2025", "2026"], rows: SECTOR_GROWTH.map((d) => [d.sector, d.y2024, d.y2025, d.y2026]) }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={SECTOR_GROWTH} margin={{ top: 5, right: 8, left: -18, bottom: 0 }} barGap={2}>
              <CartesianGrid {...gridProps} />
              <XAxis dataKey="sector" {...axisProps} />
              <YAxis {...axisProps} unit="%" />
              <Tooltip cursor={{ fill: "rgb(22 78 99 / 0.05)" }} content={<ChartTooltip unit="%" />} />
              <Bar dataKey="y2024" name="2024" fill={SERIES[0]} radius={[4, 4, 0, 0]} maxBarSize={18} />
              <Bar dataKey="y2025" name="2025" fill={SERIES[1]} radius={[4, 4, 0, 0]} maxBarSize={18} />
              <Bar dataKey="y2026" name="2026" fill={SERIES[2]} radius={[4, 4, 0, 0]} maxBarSize={18} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Exports and imports" subtitle="Goods & services, USD billion" icon={Globe2} height={300}
          legend={[{ label: "Exports", color: SERIES[0] }, { label: "Imports", color: SERIES[1] }]}
          table={{ columns: ["Year", "Exports", "Imports"], rows: TRADE.map((d) => [d.year, d.exports, d.imports]) }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={TRADE} margin={{ top: 5, right: 8, left: -18, bottom: 0 }} barGap={2}>
              <CartesianGrid {...gridProps} />
              <XAxis dataKey="year" {...axisProps} />
              <YAxis {...axisProps} />
              <Tooltip cursor={{ fill: "rgb(22 78 99 / 0.05)" }} content={<ChartTooltip />} />
              <Bar dataKey="exports" name="Exports" fill={SERIES[0]} radius={[4, 4, 0, 0]} maxBarSize={22} />
              <Bar dataKey="imports" name="Imports" fill={SERIES[1]} radius={[4, 4, 0, 0]} maxBarSize={22} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <ChartCard title="Employment rate by age and gender" subtitle="% of population employed" icon={Users} height={260}
          legend={[{ label: "Male", color: SERIES[0] }, { label: "Female", color: SERIES[1] }]}
          table={{ columns: ["Age", "Male", "Female"], rows: DEMOGRAPHIC_EMPLOYMENT.map((d) => [d.group, d.male, d.female]) }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={DEMOGRAPHIC_EMPLOYMENT} margin={{ top: 5, right: 8, left: -18, bottom: 0 }} barGap={2}>
              <CartesianGrid {...gridProps} />
              <XAxis dataKey="group" {...axisProps} />
              <YAxis {...axisProps} unit="%" />
              <Tooltip cursor={{ fill: "rgb(22 78 99 / 0.05)" }} content={<ChartTooltip unit="%" />} />
              <Bar dataKey="male" name="Male" fill={SERIES[0]} radius={[4, 4, 0, 0]} maxBarSize={16} />
              <Bar dataKey="female" name="Female" fill={SERIES[1]} radius={[4, 4, 0, 0]} maxBarSize={16} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Urbanisation" subtitle="Urban population share, %" icon={Home} height={260}
          table={{ columns: ["Year", "Urban %"], rows: URBANISATION.map((d) => [d.year, d.urban]) }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={URBANISATION} margin={{ top: 5, right: 8, left: -18, bottom: 0 }}>
              <defs><linearGradient id="urb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={BRAND_MINT} stopOpacity={0.4} /><stop offset="1" stopColor={BRAND_MINT} stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid {...gridProps} />
              <XAxis dataKey="year" {...axisProps} />
              <YAxis {...axisProps} unit="%" />
              <Tooltip content={<ChartTooltip unit="%" />} />
              <Area dataKey="urban" name="Urban share" stroke={BRAND} strokeWidth={2} fill="url(#urb)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Economy ↔ jobs correlation" subtitle="Sector GDP growth vs. vacancy growth" icon={Link2} height={260}
          table={{ columns: ["Sector", "GDP growth %", "Vacancy growth %"], rows: CORR.map((d) => [d.sector, d.gdp, d.jobs]) }}
          action={<span className="rounded-lg bg-secondary-soft px-2 py-1 text-xs font-bold text-primary-dark">r = 0.71</span>}>
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 10, right: 16, left: -14, bottom: 0 }}>
              <CartesianGrid {...gridProps} vertical />
              <XAxis type="number" dataKey="gdp" name="GDP growth" unit="%" {...axisProps} />
              <YAxis type="number" dataKey="jobs" name="Vacancy growth" unit="%" {...axisProps} />
              <ZAxis range={[90, 90]} />
              <Tooltip content={({ active, payload }) => active && payload?.length ? (
                <div className="glass rounded-xl border border-line px-3 py-2 text-xs shadow-lift">
                  <p className="font-semibold">{(payload[0].payload as { sector: string }).sector}</p>
                  <p className="text-muted">GDP {(payload[0].payload as { gdp: number }).gdp}% · Jobs {(payload[0].payload as { jobs: number }).jobs}%</p>
                </div>) : null} />
              <Scatter data={CORR} fill={BRAND} stroke="#fff" strokeWidth={2}>
                <LabelList dataKey="sector" position="top" style={{ fontSize: 10, fill: "#4b6b75" }} />
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </>
  );
}
