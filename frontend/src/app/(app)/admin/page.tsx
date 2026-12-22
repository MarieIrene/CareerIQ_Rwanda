"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Activity, AlertTriangle, CheckCircle2, Clock, Copy, Cpu, Database, DatabaseBackup, Eraser, FileUp, Fingerprint,
  Globe, HardDrive, KeyRound, Layers, ListTree, Lock, Plus, RefreshCw, ScrollText, Search, Server, ShieldCheck,
  Timer, UserCog, Users, Workflow, Filter, CopyX, CalendarClock, Plug,
} from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { Badge, Button, Card, CardHeader, Input, PageHeader, Progress, StatCard, Tabs, Toggle } from "@/components/ui";
import { AUDIT_LOG, DATA_SOURCES } from "@/lib/data";
import { ROLES } from "@/lib/nav";
import { cn, fmtNum } from "@/lib/utils";

type Tab = "users" | "data" | "taxonomy" | "api" | "audit" | "security";

const USERS = [
  { n: "Aline Uwase", r: "Job Seeker", d: "Gasabo", s: "Active", mfa: false, last: "Today" },
  { n: "Inzira Analytics Ltd", r: "Employer", d: "Gasabo", s: "Active", mfa: true, last: "Today" },
  { n: "TVET Centre Kicukiro", r: "Training Institution", d: "Kicukiro", s: "Active", mfa: true, last: "Yesterday" },
  { n: "keza.analyst", r: "Policy Analyst", d: "Nyarugenge", s: "Active", mfa: true, last: "Today" },
  { n: "Imbuto Agri Co-op", r: "Entrepreneur / MSME", d: "Nyagatare", s: "Pending verification", mfa: false, last: "3 days ago" },
  { n: "user #48211", r: "Job Seeker", d: "—", s: "Suspended", mfa: false, last: "20 Dec" },
];

const PERMS = ["View dashboards", "Export reports", "Post vacancies", "Publish programmes", "Manage data sources", "Manage users", "API access"];
const MATRIX: Record<string, boolean[]> = {
  "Job Seeker": [true, false, false, false, false, false, false],
  "Employer": [true, true, true, false, false, false, false],
  "Training Institution": [true, true, false, true, false, false, false],
  "Policy Analyst": [true, true, false, false, false, false, true],
  "Administrator": [true, true, true, true, true, true, true],
};

const PIPELINE = [
  { i: FileUp, t: "Ingest", d: "API, scraping, upload", n: 18240 },
  { i: Filter, t: "Validate", d: "Schema & range checks", n: 18032 },
  { i: Eraser, t: "Clean", d: "Normalise & geocode", n: 18032 },
  { i: CopyX, t: "De-duplicate", d: "Fuzzy matching", n: 16911 },
  { i: Clock, t: "Timestamp & source", d: "Lineage recorded", n: 16911 },
  { i: Layers, t: "Classify", d: "ISCO-08 & skills", n: 16911 },
];

const ISCO = [
  { c: "0", n: "Armed forces occupations", k: ["01 Commissioned officers", "02 Non-commissioned officers", "03 Other ranks"] },
  { c: "1", n: "Managers", k: ["11 Chief executives…", "12 Administrative managers", "13 Production managers"] },
  { c: "2", n: "Professionals", k: ["21 Science & engineering", "22 Health professionals", "25 ICT professionals"] },
  { c: "3", n: "Technicians & associate professionals", k: ["31 Science technicians", "33 Business associates", "35 ICT technicians"] },
  { c: "4", n: "Clerical support workers", k: ["41 General clerks", "42 Customer services clerks"] },
  { c: "5", n: "Service & sales workers", k: ["51 Personal services", "52 Sales workers"] },
  { c: "6", n: "Skilled agricultural, forestry & fishery", k: ["61 Market-oriented agriculture", "62 Forestry & fishery"] },
  { c: "7", n: "Craft & related trades", k: ["71 Building trades", "74 Electrical & electronics"] },
  { c: "8", n: "Plant & machine operators", k: ["81 Stationary plant", "83 Drivers"] },
  { c: "9", n: "Elementary occupations", k: ["91 Cleaners", "92 Agricultural labourers"] },
];

export default function AdminPage() {
  const { toast } = useApp();
  const [tab, setTab] = useState<Tab>("data");
  const [openIsco, setOpenIsco] = useState<string | null>("2");

  return (
    <>
      <PageHeader icon={ShieldCheck} title="Administration" subtitle="Manage users, roles, data sources, taxonomies, partner APIs and platform security."
        actions={<Badge tone="green" icon={Lock}>MFA verified session</Badge>} />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard accent label="Registered users" value={412860} icon={Users} trend={6} />
        <StatCard label="Monthly uptime" value={99.87} decimals={2} suffix="%" icon={Server} hint="SLA 99.5%" />
        <StatCard label="p95 search latency" value={1.4} decimals={1} suffix="s" icon={Timer} hint="Target < 3s" />
        <StatCard label="Last backup" value={3} suffix=" h ago" icon={DatabaseBackup} hint="Daily · restore < 4h" />
      </div>

      <Tabs id="admin" className="my-6" value={tab} onChange={setTab}
        tabs={[{ id: "data", label: "Data sources", icon: Database }, { id: "users", label: "Users & roles", icon: UserCog }, { id: "taxonomy", label: "Taxonomies", icon: ListTree }, { id: "api", label: "Partner API", icon: Plug }, { id: "audit", label: "Audit log", icon: ScrollText }, { id: "security", label: "Security & compliance", icon: Lock }]} />

      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          {tab === "data" && (
            <div className="space-y-6">
              <Card>
                <CardHeader title="Ingestion pipeline · today" subtitle="Every record is validated, cleaned, de-duplicated and timestamped" icon={Workflow} action={<Button size="sm" variant="secondary" icon={RefreshCw} onClick={() => toast("Pipeline run started", { kind: "info" })}>Run now</Button>} />
                <div className="grid gap-3 p-5 sm:grid-cols-3 xl:grid-cols-6">
                  {PIPELINE.map((p, i) => (
                    <motion.div key={p.t} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="relative rounded-2xl border border-line bg-canvas/60 p-4">
                      <span className="grid size-9 place-items-center rounded-xl bg-primary text-secondary"><p.i className="size-4" /></span>
                      <p className="mt-3 text-sm font-bold">{i + 1}. {p.t}</p>
                      <p className="text-xs text-muted">{p.d}</p>
                      <p className="mt-2 text-lg font-extrabold text-primary tabular-nums">{fmtNum(p.n)}</p>
                      <motion.span className="absolute right-3 top-3 size-2 rounded-full bg-success" animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.2 }} />
                    </motion.div>
                  ))}
                </div>
                <p className="px-5 pb-5 text-xs text-muted">1,121 duplicates removed · 208 records rejected (see validation report)</p>
              </Card>

              <Card className="overflow-x-auto">
                <CardHeader title="Connected sources" icon={Database} action={<Button size="sm" icon={Plus} onClick={() => toast("New data source wizard", { kind: "info" })}>Add source</Button>} />
                <table className="mt-4 w-full min-w-[760px] text-sm">
                  <thead className="bg-primary-soft/60 text-left text-xs text-primary"><tr>{["Source", "Method", "Frequency", "Last update", "Records", "Status", "Enabled"].map((h) => <th key={h} className="px-5 py-3 font-semibold">{h}</th>)}</tr></thead>
                  <tbody className="divide-y divide-line/70">
                    {DATA_SOURCES.map((d, i) => (
                      <tr key={d.name} className="hover:bg-canvas/70">
                        <td className="px-5 py-3.5 font-semibold">{d.name}</td>
                        <td className="px-5"><Badge tone="gray" icon={d.method === "API" ? Plug : d.method === "File upload" ? FileUp : Globe}>{d.method}</Badge></td>
                        <td className="px-5 text-muted">{d.freq}</td>
                        <td className="px-5 text-muted">{d.last}</td>
                        <td className="px-5 tabular-nums">{d.records ? fmtNum(d.records) : "—"}</td>
                        <td className="px-5"><Badge tone={d.status === "Healthy" ? "green" : d.status === "Delayed" ? "amber" : "red"} icon={d.status === "Healthy" ? CheckCircle2 : AlertTriangle}>{d.status}</Badge></td>
                        <td className="px-5"><Toggle label={`Enable ${d.name}`} checked={i !== 6} onChange={() => toast("Source updated", { kind: "info" })} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>

              <Card>
                <CardHeader title="Upload dataset" subtitle="CSV or Excel · source and date are required" icon={FileUp} />
                <div className="grid gap-4 p-5 md:grid-cols-[1fr_280px]">
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-line bg-canvas/60 px-6 py-10 text-center transition hover:border-primary hover:bg-primary-soft/40">
                    <FileUp className="size-8 text-primary" />
                    <span className="mt-2 font-semibold">Drop a CSV / XLSX file here</span>
                    <span className="text-xs text-muted">Max 50 MB · validated before import</span>
                    <input type="file" accept=".csv,.xlsx,.xls" className="sr-only" onChange={() => toast("File queued for validation", { body: "You'll be notified when import completes." })} />
                  </label>
                  <div className="space-y-3">
                    <Input placeholder="Source name (e.g. District survey)" />
                    <Input type="date" defaultValue="2026-12-22" aria-label="Dataset date" />
                    <div className="flex items-center justify-between rounded-xl border border-line px-3 py-2 text-sm"><span className="flex items-center gap-2"><CalendarClock className="size-4 text-primary" />Schedule re-import</span><Toggle label="Schedule re-import" checked={false} onChange={() => {}} /></div>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {tab === "users" && (
            <div className="space-y-6">
              <Card className="overflow-x-auto">
                <CardHeader title="Users" icon={Users} action={<div className="w-56"><Input icon={Search} placeholder="Search users…" className="h-9" /></div>} />
                <table className="mt-4 w-full min-w-[720px] text-sm">
                  <thead className="bg-primary-soft/60 text-left text-xs text-primary"><tr>{["Name", "Role", "District", "Status", "MFA", "Last active"].map((h) => <th key={h} className="px-5 py-3 font-semibold">{h}</th>)}</tr></thead>
                  <tbody className="divide-y divide-line/70">
                    {USERS.map((u) => (
                      <tr key={u.n} className="hover:bg-canvas/70">
                        <td className="px-5 py-3.5 font-semibold">{u.n}</td><td className="px-5">{u.r}</td><td className="px-5 text-muted">{u.d}</td>
                        <td className="px-5"><Badge tone={u.s === "Active" ? "green" : u.s === "Suspended" ? "red" : "amber"}>{u.s}</Badge></td>
                        <td className="px-5">{u.mfa ? <Fingerprint className="size-4 text-success" aria-label="MFA enabled" /> : <span className="text-xs text-muted">Off</span>}</td>
                        <td className="px-5 text-muted">{u.last}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
              <Card className="overflow-x-auto">
                <CardHeader title="Role permissions" subtitle={`${ROLES.length} role types · role-based access control`} icon={KeyRound} />
                <table className="mt-4 w-full min-w-[760px] text-sm">
                  <thead className="text-xs text-muted"><tr><th className="px-5 py-2 text-left font-medium">Permission</th>{Object.keys(MATRIX).map((r) => <th key={r} className="px-3 py-2 font-medium">{r}</th>)}</tr></thead>
                  <tbody className="divide-y divide-line/70">
                    {PERMS.map((p, pi) => (
                      <tr key={p}><td className="px-5 py-3">{p}</td>{Object.entries(MATRIX).map(([r, v]) => <td key={r} className="text-center">{v[pi] ? <CheckCircle2 className="mx-auto size-5 text-success" aria-label="Allowed" /> : <span className="mx-auto block size-1.5 rounded-full bg-line" aria-label="Not allowed" />}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </div>
          )}

          {tab === "taxonomy" && (
            <div className="grid gap-6 xl:grid-cols-2">
              <Card>
                <CardHeader title="ISCO-08 occupations" subtitle="10 major groups · 436 unit groups" icon={ListTree} />
                <ul className="space-y-2 p-5">
                  {ISCO.map((g) => (
                    <li key={g.c} className="rounded-xl border border-line/70">
                      <button onClick={() => setOpenIsco(openIsco === g.c ? null : g.c)} className="flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm" aria-expanded={openIsco === g.c}>
                        <span className="grid size-7 place-items-center rounded-lg bg-primary-soft font-mono text-xs font-bold text-primary">{g.c}</span><span className="flex-1 font-medium">{g.n}</span>
                      </button>
                      <AnimatePresence>{openIsco === g.c && (
                        <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden px-4 pb-3 pl-14 text-xs text-muted">
                          {g.k.map((k) => <li key={k} className="py-1">{k}</li>)}
                        </motion.ul>
                      )}</AnimatePresence>
                    </li>
                  ))}
                </ul>
              </Card>
              <Card>
                <CardHeader title="Skills taxonomy" subtitle="2,840 skills · mapped to occupations" icon={Layers} action={<Button size="sm" variant="secondary" icon={Plus}>Add skill</Button>} />
                <div className="space-y-4 p-5">
                  {[["Digital & ICT", 612, 92], ["Technical & trades", 704, 81], ["Agriculture", 318, 74], ["Business & finance", 455, 88], ["Health & care", 289, 79], ["Soft & transversal", 462, 95]].map(([n, c, m]) => (
                    <div key={n as string}>
                      <div className="flex justify-between text-sm"><span className="font-medium">{n}</span><span className="text-muted">{c} skills · {m}% mapped</span></div>
                      <Progress value={m as number} className="mt-1.5" />
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {tab === "api" && (
            <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
              <Card className="overflow-x-auto">
                <CardHeader title="Approved partners" icon={Plug} action={<Button size="sm" icon={Plus}>Approve partner</Button>} />
                <table className="mt-4 w-full min-w-[640px] text-sm">
                  <thead className="bg-primary-soft/60 text-left text-xs text-primary"><tr>{["Partner", "Scope", "Requests (30d)", "Key", ""].map((h) => <th key={h} className="px-5 py-3 font-semibold">{h}</th>)}</tr></thead>
                  <tbody className="divide-y divide-line/70">
                    {[["Development partner (demo)", "labour:read", "48,210", "ciq_live_7f…a91"], ["University research unit", "labour:read forecasts:read", "12,904", "ciq_live_2c…11e"], ["National job portal", "jobs:write", "211,380", "ciq_live_9d…b07"]].map(([p, s, r, k]) => (
                      <tr key={p} className="hover:bg-canvas/70">
                        <td className="px-5 py-3.5 font-semibold">{p}</td>
                        <td className="px-5"><div className="flex flex-wrap gap-1">{s.split(" ").map((x) => <Badge key={x} tone="gray">{x}</Badge>)}</div></td>
                        <td className="px-5 tabular-nums">{r}</td>
                        <td className="px-5 font-mono text-xs">{k}</td>
                        <td className="px-5"><button className="rounded-lg p-1.5 text-muted hover:bg-primary-soft hover:text-primary" aria-label="Copy key" onClick={() => toast("Key copied", { kind: "info" })}><Copy className="size-4" /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
              <Card className="overflow-hidden">
                <CardHeader title="API endpoints" subtitle="REST · OpenAPI 3.1 documented" icon={Cpu} />
                <pre className="m-5 overflow-x-auto rounded-xl bg-primary-dark p-4 text-xs leading-relaxed text-secondary-soft">
{`GET  /v1/labour/demand?district=Gasabo
GET  /v1/labour/supply?sector=ICT
GET  /v1/occupations/{isco}
GET  /v1/forecasts?horizon=5
GET  /v1/opportunities?province=East
POST /v1/jobs            (partners)

Authorization: Bearer <api_key>
Rate limit: 1,000 req / min`}
                </pre>
              </Card>
            </div>
          )}

          {tab === "audit" && (
            <Card className="overflow-x-auto">
              <CardHeader title="Audit log" subtitle="Administrative and data-access actions · tamper-evident" icon={ScrollText} action={<Button size="sm" variant="outline">Export log</Button>} />
              <table className="mt-4 w-full min-w-[720px] text-sm">
                <thead className="bg-primary-soft/60 text-left text-xs text-primary"><tr>{["Time", "Actor", "Action", "Target", "IP"].map((h) => <th key={h} className="px-5 py-3 font-semibold">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-line/70">
                  {AUDIT_LOG.map((a) => (
                    <tr key={a.time + a.who} className="hover:bg-canvas/70">
                      <td className="px-5 py-3 whitespace-nowrap text-muted">{a.time}</td>
                      <td className="px-5 font-mono text-xs text-primary">{a.who}</td>
                      <td className="px-5 font-medium">{a.action}</td>
                      <td className="px-5 text-muted">{a.target}</td>
                      <td className="px-5 font-mono text-xs text-muted">{a.ip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          )}

          {tab === "security" && (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {[
                { i: Lock, t: "Encryption in transit", d: "TLS 1.3 on all endpoints (minimum TLS 1.2)", ok: true },
                { i: HardDrive, t: "Encryption at rest", d: "AES-256 for databases, files and backups", ok: true },
                { i: Fingerprint, t: "Admin MFA", d: "Enforced for all administrator accounts", ok: true },
                { i: DatabaseBackup, t: "Daily backups", d: "Last backup 03:00 · restore drill 2h 41m", ok: true },
                { i: Globe, t: "Data residency", d: "Personal data hosted in Rwanda (Kigali region)", ok: true },
                { i: ShieldCheck, t: "Data protection registration", d: "Registration with the national data protection authority — renewal due Mar 2027", ok: true },
                { i: Activity, t: "AI fairness audit", d: "Gender, age & location bias tests — last run 15 Dec 2026", ok: true },
                { i: Users, t: "Analytics anonymisation", d: "k-anonymity ≥ 10 on all published aggregates", ok: true },
                { i: AlertTriangle, t: "Pen-test findings", d: "1 medium finding open (due 10 Jan 2027)", ok: false },
              ].map((c, i) => (
                <motion.div key={c.t} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                  <Card hover className="flex h-full gap-4 p-5">
                    <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl", c.ok ? "bg-emerald-50 text-success" : "bg-warning text-warning-ink")}><c.i className="size-5" /></span>
                    <div><p className="flex items-center gap-2 font-semibold">{c.t}</p><p className="mt-1 text-sm text-muted">{c.d}</p><Badge tone={c.ok ? "green" : "amber"} icon={c.ok ? CheckCircle2 : AlertTriangle} className="mt-3">{c.ok ? "Compliant" : "Action needed"}</Badge></div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
