"use client";

import Link from "next/link";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import {
  ArrowRight, BarChart3, Bot, BriefcaseBusiness, Building2, CalendarClock, CheckCircle2, Compass,
  Database, FileText, GraduationCap, HandCoins, Lightbulb, MapPin, Server, ShieldCheck, Sparkles, Target,
  TrendingUp, UserCheck, Users, Activity, Cpu, AlertTriangle, BookOpenCheck, Eye,
} from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import {
  Badge, Card, CardHeader, LinkButton, PageHeader, Progress, ScoreRing, StatCard, Stagger, StaggerItem,
} from "@/components/ui";
import { BRAND, BRAND_MINT, ChartCard, ChartTooltip, DistrictTileMap, SERIES, axisProps, gridProps } from "@/components/charts";
import {
  APPLICATIONS, AUDIT_LOG, COURSES, DATA_SOURCES, DEMAND_BY_SECTOR, FUNDING, JOBS, LABOUR_TREND, MODEL_VERSIONS,
  OCCUPATIONS, OPPORTUNITIES, SKILLS_BALANCE, USER, careerFit, opportunityScore,
} from "@/lib/data";
import { cn, fmtRWF } from "@/lib/utils";

function Greeting({ subtitle }: { subtitle: string }) {
  const { t } = useApp();
  return (
    <PageHeader
      eyebrow="Monday, 22 December 2026"
      title={`${t("welcome")}, ${USER.name.split(" ")[0]} 👋`}
      subtitle={subtitle}
      actions={
        <>
          <LinkButton href="/assistant" variant="outline" icon={Bot}>Ask AI</LinkButton>
          <LinkButton href="/reports" icon={FileText}>Reports</LinkButton>
        </>
      }
    />
  );
}

/* ================================================================ Job seeker / student */
function SeekerDashboard({ student }: { student?: boolean }) {
  const top = [...OCCUPATIONS].map((o) => ({ ...o, fit: careerFit(o) })).sort((a, b) => b.fit - a.fit).slice(0, 3);
  const jobs = [...JOBS].sort((a, b) => b.match - a.match).slice(0, 4);
  return (
    <>
      <Greeting subtitle={student ? "Explore careers that are growing in Rwanda and plan the skills to get there." : "Here's what's new in your job market today."} />

      {/* Hero insight */}
      <Card className="relative mb-6 overflow-hidden border-primary-dark bg-gradient-to-br from-primary via-primary-dark to-[#0a2a35] p-6 text-white sm:p-8">
        <div className="bg-grid-light absolute inset-0" />
        <div className="absolute -top-20 -right-10 size-72 animate-float-slow rounded-full bg-secondary/25 blur-3xl" />
        <div className="relative grid items-center gap-6 md:grid-cols-[auto_1fr_auto]">
          <ScoreRing value={USER.profileCompletion} size={96} stroke={8} dark label="Profile completion" />
          <div>
            <Badge tone="dark" icon={Sparkles}>AI insight of the day</Badge>
            <h2 className="mt-3 text-xl font-bold sm:text-2xl">Improving SQL and Python could unlock <span className="text-secondary">14 more roles</span> in Kigali.</h2>
            <p className="mt-2 text-sm text-white/70">Your profile is {USER.profileCompletion}% complete. Add your certificates to improve matching accuracy.</p>
          </div>
          <div className="flex flex-wrap gap-2 md:flex-col">
            <LinkButton href="/skills-gap" variant="mint" iconRight={ArrowRight}>Close my skill gaps</LinkButton>
            <LinkButton href="/profile" className="border border-white/20 bg-white/10 text-white hover:bg-white/20">Complete profile</LinkButton>
          </div>
        </div>
      </Card>

      <Stagger className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StaggerItem><StatCard label="Job matches" value={128} icon={BriefcaseBusiness} trend={12} hint="Above 60% fit" /></StaggerItem>
        <StaggerItem><StatCard label="Applications" value={6} icon={CheckCircle2} hint="1 interview this week" /></StaggerItem>
        <StaggerItem><StatCard label="Courses recommended" value={8} icon={GraduationCap} hint="4 are free" /></StaggerItem>
        <StaggerItem><StatCard label="New opportunities" value={2} icon={Lightbulb} trend={100} hint="Match your skills" /></StaggerItem>
      </Stagger>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title="Best job matches" subtitle="Ranked by fit score" icon={BriefcaseBusiness} action={<Link href="/jobs" className="text-sm font-semibold text-primary hover:underline">View all</Link>} />
          <ul className="divide-y divide-line/70 p-2 sm:p-3">
            {jobs.map((j) => (
              <li key={j.id}>
                <Link href="/jobs" className="flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-primary-soft/60">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary-soft to-secondary-soft text-sm font-bold text-primary">{j.company.slice(0, 2).toUpperCase()}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-ink">{j.title}</p>
                    <p className="flex flex-wrap items-center gap-x-3 text-xs text-muted">
                      <span>{j.company}</span><span className="flex items-center gap-1"><MapPin className="size-3" />{j.district}</span><span>{j.type}</span>
                    </p>
                  </div>
                  <span className="hidden text-sm font-medium text-ink sm:block">{j.salary}</span>
                  <ScoreRing value={j.match} size={46} stroke={4} label="Match" />
                </Link>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <CardHeader title="Top career paths" subtitle="Based on skills + demand" icon={Compass} />
          <div className="space-y-4 p-5">
            {top.map((o, i) => (
              <div key={o.id}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-ink">{i + 1}. {o.title}</span>
                  <span className="font-bold text-primary">{o.fit}%</span>
                </div>
                <Progress value={o.fit} className="mt-2" label={`${o.title} fit`} />
                <p className="mt-1.5 flex items-center gap-2 text-xs text-muted">
                  <TrendingUp className="size-3.5 text-success" /> +{o.growth}% 5-yr growth · {fmtRWF(o.salaryMin)}–{fmtRWF(o.salaryMax)}
                </p>
              </div>
            ))}
            <LinkButton href="/careers" variant="secondary" className="w-full" iconRight={ArrowRight}>Explore careers</LinkButton>
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <ChartCard
          className="xl:col-span-2"
          title="Unemployment trend"
          subtitle="National and youth (16–30) rate, quarterly"
          icon={BarChart3}
          height={240}
          table={{ columns: ["Quarter", "Unemployment %", "Youth %"], rows: LABOUR_TREND.map((d) => [d.q, d.unemployment, d.youth]) }}
          legend={[{ label: "Unemployment rate", color: SERIES[0] }, { label: "Youth unemployment", color: SERIES[1] }]}
          source="Labour Force Survey (illustrative)"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={LABOUR_TREND} margin={{ top: 5, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid {...gridProps} />
              <XAxis dataKey="q" {...axisProps} />
              <YAxis {...axisProps} domain={[12, 24]} unit="%" />
              <Tooltip content={<ChartTooltip unit="%" />} />
              <Line type="monotone" dataKey="unemployment" name="Unemployment rate" stroke={SERIES[0]} strokeWidth={2} dot={false} activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }} />
              <Line type="monotone" dataKey="youth" name="Youth unemployment" stroke={SERIES[1]} strokeWidth={2} dot={false} activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <Card>
          <CardHeader title="Upcoming" icon={CalendarClock} />
          <ul className="space-y-3 p-5">
            {[
              { t: "Interview · Inzira Analytics", d: "24 Dec, 10:00 · Gasabo", i: UserCheck, tone: "bg-secondary-soft text-primary" },
              { t: "SQL for Data Analysis starts", d: "5 Jan 2027 · Online", i: GraduationCap, tone: "bg-primary-soft text-primary" },
              { t: "Green Agri-Innovation Grant closes", d: "31 Jan 2027", i: HandCoins, tone: "bg-warning text-warning-ink" },
            ].map((e) => (
              <li key={e.t} className="flex items-start gap-3 rounded-xl border border-line/70 p-3">
                <span className={cn("grid size-9 shrink-0 place-items-center rounded-lg", e.tone)}><e.i className="size-4" /></span>
                <div><p className="text-sm font-semibold text-ink">{e.t}</p><p className="text-xs text-muted">{e.d}</p></div>
              </li>
            ))}
          </ul>
          <div className="border-t border-line p-5">
            <p className="text-sm font-semibold text-ink">Application pipeline</p>
            <div className="mt-3 flex gap-1.5">
              {["Saved", "Applied", "Shortlisted", "Interview", "Offer"].map((s) => {
                const n = APPLICATIONS.filter((a) => a.stage === s).length;
                return (
                  <div key={s} className="flex-1 text-center">
                    <div className={cn("h-1.5 rounded-full", n ? "bg-primary" : "bg-primary-soft")} />
                    <p className="mt-1.5 text-[10px] text-muted">{s}</p>
                    <p className="text-sm font-bold">{n}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader title="Recommended courses" subtitle="Close the gaps for your top career match" icon={BookOpenCheck} action={<Link href="/training" className="text-sm font-semibold text-primary hover:underline">All courses</Link>} />
        <div className="grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-4">
          {COURSES.slice(0, 4).map((c) => (
            <Card key={c.id} hover className="p-4">
              <Badge tone={c.cost === 0 ? "green" : "teal"}>{c.cost === 0 ? "Free" : fmtRWF(c.cost)}</Badge>
              <p className="mt-3 font-semibold text-ink">{c.title}</p>
              <p className="mt-1 text-xs text-muted">{c.provider} · {c.duration}</p>
              <p className="mt-3 text-xs font-semibold text-primary">Builds: {c.skill}</p>
            </Card>
          ))}
        </div>
      </Card>
    </>
  );
}

/* ================================================================ Entrepreneur */
function EntrepreneurDashboard() {
  const ops = [...OPPORTUNITIES].sort((a, b) => opportunityScore(b) - opportunityScore(a)).slice(0, 4);
  return (
    <>
      <Greeting subtitle="Market signals, scored opportunities and funding that fit your business." />
      <Stagger className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StaggerItem><StatCard accent label="Top opportunity score" value={86} icon={Lightbulb} trend={4} /></StaggerItem>
        <StaggerItem><StatCard label="Matched funding programmes" value={6} icon={HandCoins} hint="2 close in January" /></StaggerItem>
        <StaggerItem><StatCard label="Market demand index" value={72.4} decimals={1} icon={Activity} trend={3.1} /></StaggerItem>
        <StaggerItem><StatCard label="New business registrations" value={1284} icon={Building2} trend={8} hint="Your sector, last 30 days" /></StaggerItem>
      </Stagger>
      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title="Opportunities for you" subtitle="Scored on demand, competition, entry cost & growth" icon={Lightbulb} action={<Link href="/opportunities" className="text-sm font-semibold text-primary hover:underline">Discover more</Link>} />
          <div className="grid gap-4 p-5 sm:grid-cols-2">
            {ops.map((o) => (
              <Card key={o.id} hover className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Badge tone="mint">{o.signalType}</Badge>
                    <p className="mt-2 font-semibold leading-snug text-ink">{o.title}</p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-muted"><MapPin className="size-3" />{o.district} · from {fmtRWF(o.capital)}</p>
                  </div>
                  <ScoreRing value={opportunityScore(o)} size={52} stroke={5} label="Opportunity score" />
                </div>
              </Card>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader title="Funding matches" icon={HandCoins} />
          <ul className="space-y-3 p-5">
            {FUNDING.slice(0, 4).map((f) => (
              <li key={f.id} className="rounded-xl border border-line/70 p-3">
                <div className="flex items-center justify-between gap-2"><p className="text-sm font-semibold text-ink">{f.name}</p><Badge tone={f.match > 80 ? "green" : "teal"}>{f.match}%</Badge></div>
                <p className="mt-1 text-xs text-muted">{f.kind} · {f.amount}</p>
              </li>
            ))}
          </ul>
          <div className="px-5 pb-5"><LinkButton href="/funding" variant="secondary" className="w-full">See all funding</LinkButton></div>
        </Card>
      </div>
      <div className="mt-6">
        <ChartCard title="Sector demand growth" subtitle="Year-on-year vacancy growth (%)" icon={TrendingUp} height={260}
          table={{ columns: ["Sector", "Growth %"], rows: DEMAND_BY_SECTOR.map((d) => [d.sector, d.growth]) }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={DEMAND_BY_SECTOR} margin={{ top: 5, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid {...gridProps} />
              <XAxis dataKey="sector" {...axisProps} interval={0} tick={{ fontSize: 10, fill: "#4b6b75" }} />
              <YAxis {...axisProps} unit="%" />
              <Tooltip cursor={{ fill: "rgb(22 78 99 / 0.05)" }} content={<ChartTooltip unit="%" />} />
              <Bar dataKey="growth" name="Growth" fill={BRAND} radius={[4, 4, 0, 0]} maxBarSize={44} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </>
  );
}

/* ================================================================ Employer */
function EmployerDashboard() {
  const funnel = [{ s: "Views", v: 4820 }, { s: "Applicants", v: 642 }, { s: "Shortlisted", v: 88 }, { s: "Interviewed", v: 31 }, { s: "Hired", v: 9 }];
  return (
    <>
      <Greeting subtitle="Your vacancies, candidate pipeline and the talent market at a glance." />
      <Stagger className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StaggerItem><StatCard accent label="Active vacancies" value={7} icon={BriefcaseBusiness} /></StaggerItem>
        <StaggerItem><StatCard label="New applicants" value={642} icon={Users} trend={18} /></StaggerItem>
        <StaggerItem><StatCard label="Avg. candidate fit" value={74} suffix="%" icon={Target} trend={5} /></StaggerItem>
        <StaggerItem><StatCard label="Avg. time to hire" value={19} suffix=" days" icon={CalendarClock} trend={-3} trendInvert /></StaggerItem>
      </Stagger>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader title="Hiring funnel" subtitle="All active vacancies" icon={Users} />
          <div className="space-y-3 p-5">
            {funnel.map((f, i) => (
              <div key={f.s} className="flex items-center gap-3">
                <span className="w-24 text-sm text-muted">{f.s}</span>
                <div className="h-9 flex-1 overflow-hidden rounded-lg bg-primary-soft/60">
                  <div className="flex h-full items-center rounded-lg bg-gradient-to-r from-primary to-[#0e7490] px-3 text-xs font-bold text-white" style={{ width: `${Math.max(12, (f.v / funnel[0].v) * 100 * (1 - i * 0.05))}%` }}>
                    {f.v.toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <ChartCard title="Talent supply vs demand" subtitle="Index, 0–100 (demo)" icon={BarChart3} height={260}
          legend={[{ label: "Demand", color: SERIES[0] }, { label: "Supply", color: SERIES[1] }]}
          table={{ columns: ["Skill", "Demand", "Supply"], rows: SKILLS_BALANCE.map((s) => [s.skill, s.demand, s.supply]) }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={SKILLS_BALANCE.slice(0, 5)} layout="vertical" margin={{ top: 0, right: 8, left: 40, bottom: 0 }} barGap={2}>
              <CartesianGrid {...gridProps} horizontal={false} vertical />
              <XAxis type="number" {...axisProps} />
              <YAxis type="category" dataKey="skill" {...axisProps} width={110} />
              <Tooltip cursor={{ fill: "rgb(22 78 99 / 0.05)" }} content={<ChartTooltip />} />
              <Bar dataKey="demand" name="Demand" fill={SERIES[0]} radius={[0, 4, 4, 0]} barSize={10} />
              <Bar dataKey="supply" name="Supply" fill={SERIES[1]} radius={[0, 4, 4, 0]} barSize={10} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
      <div className="mt-6 flex justify-end"><LinkButton href="/employer" iconRight={ArrowRight}>Open employer portal</LinkButton></div>
    </>
  );
}

/* ================================================================ Institution */
function InstitutionDashboard() {
  return (
    <>
      <Greeting subtitle="See which skills employers demand and how your programmes align." />
      <Stagger className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StaggerItem><StatCard accent label="Published programmes" value={24} icon={GraduationCap} /></StaggerItem>
        <StaggerItem><StatCard label="Curriculum alignment" value={71} suffix="%" icon={Target} trend={6} /></StaggerItem>
        <StaggerItem><StatCard label="Graduate employment (6 mo)" value={63} suffix="%" icon={UserCheck} trend={4} /></StaggerItem>
        <StaggerItem><StatCard label="Programme page views" value={18420} icon={Eye} trend={22} /></StaggerItem>
      </Stagger>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <ChartCard title="Skills shortages to address" subtitle="Demand minus supply index" icon={AlertTriangle} height={280}
          table={{ columns: ["Skill", "Gap"], rows: SKILLS_BALANCE.map((s) => [s.skill, s.demand - s.supply]) }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={SKILLS_BALANCE.map((s) => ({ ...s, gap: s.demand - s.supply }))} layout="vertical" margin={{ top: 0, right: 8, left: 40, bottom: 0 }}>
              <CartesianGrid {...gridProps} horizontal={false} vertical />
              <XAxis type="number" {...axisProps} />
              <YAxis type="category" dataKey="skill" {...axisProps} width={120} />
              <Tooltip cursor={{ fill: "rgb(22 78 99 / 0.05)" }} content={<ChartTooltip />} />
              <Bar dataKey="gap" name="Gap (demand − supply)" fill={BRAND} radius={4} barSize={12} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <Card>
          <CardHeader title="Programme alignment" subtitle="Share of demanded skills covered" icon={BookOpenCheck} />
          <div className="space-y-4 p-5">
            {[["Software Development (Diploma)", 86], ["Electrical Technology", 78], ["Hospitality Management", 69], ["Accounting", 54], ["Secretarial Studies", 32]].map(([n, v]) => (
              <div key={n as string}>
                <div className="flex justify-between text-sm"><span className="font-medium">{n}</span><span className="font-bold text-primary">{v}%</span></div>
                <Progress value={v as number} className="mt-2" tone={(v as number) < 50 ? "error" : "primary"} />
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div className="mt-6 flex justify-end"><LinkButton href="/institution" iconRight={ArrowRight}>Open institution portal</LinkButton></div>
    </>
  );
}

/* ================================================================ Analyst */
function AnalystDashboard() {
  return (
    <>
      <Greeting subtitle="National labour market and economic indicators — filterable to district, sector, gender and age." />
      <Stagger className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StaggerItem><StatCard accent label="Unemployment rate" value={14.1} decimals={1} suffix="%" icon={Users} trend={-0.5} trendInvert hint="Q3 2026" /></StaggerItem>
        <StaggerItem><StatCard label="Youth unemployment" value={19.0} decimals={1} suffix="%" icon={GraduationCap} trend={-0.6} trendInvert /></StaggerItem>
        <StaggerItem><StatCard label="Labour force participation" value={59.4} decimals={1} suffix="%" icon={Activity} trend={0.5} /></StaggerItem>
        <StaggerItem><StatCard label="Open vacancies" value={48720} icon={BriefcaseBusiness} trend={9} /></StaggerItem>
      </Stagger>
      <Card className="mt-6">
        <CardHeader title="Youth unemployment by district" subtitle="Q3 2026 (illustrative)" icon={MapPin} />
        <div className="p-5"><DistrictTileMap metric={(d) => d.youthUnemployment} format={(v) => `${v.toFixed(1)}%`} /></div>
      </Card>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <ChartCard title="Labour force participation" subtitle="Quarterly, %" icon={TrendingUp} height={240}
          table={{ columns: ["Quarter", "LFPR %"], rows: LABOUR_TREND.map((d) => [d.q, d.lfpr]) }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={LABOUR_TREND} margin={{ top: 5, right: 8, left: -18, bottom: 0 }}>
              <defs><linearGradient id="lfpr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={BRAND_MINT} stopOpacity={0.35} /><stop offset="1" stopColor={BRAND_MINT} stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid {...gridProps} />
              <XAxis dataKey="q" {...axisProps} />
              <YAxis {...axisProps} domain={[54, 61]} unit="%" />
              <Tooltip content={<ChartTooltip unit="%" />} />
              <Area type="monotone" dataKey="lfpr" name="Participation" stroke={BRAND} strokeWidth={2} fill="url(#lfpr)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Vacancies by sector" subtitle="Current open positions" icon={BarChart3} height={240}
          table={{ columns: ["Sector", "Vacancies"], rows: DEMAND_BY_SECTOR.map((d) => [d.sector, d.vacancies]) }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={DEMAND_BY_SECTOR} margin={{ top: 5, right: 8, left: -10, bottom: 0 }}>
              <CartesianGrid {...gridProps} />
              <XAxis dataKey="sector" {...axisProps} interval={0} tick={{ fontSize: 9, fill: "#4b6b75" }} />
              <YAxis {...axisProps} />
              <Tooltip cursor={{ fill: "rgb(22 78 99 / 0.05)" }} content={<ChartTooltip />} />
              <Bar dataKey="vacancies" name="Vacancies" fill={BRAND} radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </>
  );
}

/* ================================================================ Admin */
function AdminDashboard() {
  return (
    <>
      <Greeting subtitle="Platform health, data pipelines, models and security." />
      <Stagger className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StaggerItem><StatCard accent label="Registered users" value={412860} icon={Users} trend={6} /></StaggerItem>
        <StaggerItem><StatCard label="Uptime (30 days)" value={99.87} decimals={2} suffix="%" icon={Server} hint="Target 99.5%" /></StaggerItem>
        <StaggerItem><StatCard label="Records ingested today" value={18240} icon={Database} trend={4} /></StaggerItem>
        <StaggerItem><StatCard label="p95 search latency" value={1.4} decimals={1} suffix="s" icon={Cpu} hint="Target < 3s" /></StaggerItem>
      </Stagger>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader title="Data sources" icon={Database} action={<Link href="/admin" className="text-sm font-semibold text-primary hover:underline">Manage</Link>} />
          <ul className="divide-y divide-line/70 p-3">
            {DATA_SOURCES.slice(0, 5).map((d) => (
              <li key={d.name} className="flex items-center justify-between gap-3 px-2 py-2.5">
                <div><p className="text-sm font-semibold">{d.name}</p><p className="text-xs text-muted">{d.method} · {d.freq} · {d.last}</p></div>
                <Badge tone={d.status === "Healthy" ? "green" : d.status === "Delayed" ? "amber" : "red"} icon={d.status === "Healthy" ? CheckCircle2 : AlertTriangle}>{d.status}</Badge>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <CardHeader title="Model registry" icon={Cpu} />
          <ul className="divide-y divide-line/70 p-3">
            {MODEL_VERSIONS.map((m) => (
              <li key={m.name} className="flex items-center justify-between gap-3 px-2 py-2.5">
                <div><p className="text-sm font-semibold">{m.name} <span className="font-mono text-xs text-muted">{m.version}</span></p><p className="text-xs text-muted">Trained {m.trained} · {m.mape}</p></div>
                <Badge tone={m.status === "Production" ? "teal" : "amber"}>{m.status}</Badge>
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <Card className="mt-6">
        <CardHeader title="Recent audit events" icon={ShieldCheck} />
        <ul className="divide-y divide-line/70 p-3">
          {AUDIT_LOG.slice(0, 4).map((a) => (
            <li key={a.time} className="flex flex-wrap items-center justify-between gap-2 px-2 py-2.5 text-sm">
              <span><span className="font-mono text-xs text-primary">{a.who}</span> · {a.action} — <span className="text-muted">{a.target}</span></span>
              <span className="text-xs text-muted">{a.time}</span>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}

export default function DashboardPage() {
  const { role } = useApp();
  switch (role) {
    case "entrepreneur": return <EntrepreneurDashboard />;
    case "employer": return <EmployerDashboard />;
    case "institution": return <InstitutionDashboard />;
    case "analyst": return <AnalystDashboard />;
    case "admin": return <AdminDashboard />;
    case "student": return <SeekerDashboard student />;
    default: return <SeekerDashboard />;
  }
}
