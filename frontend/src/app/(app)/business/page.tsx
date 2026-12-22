"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import {
  BadgeCheck, Building2, CheckCircle2, ClipboardList, Coins, ExternalLink, FileCheck2, Landmark, Lightbulb,
  MapPin, Receipt, ShieldCheck, Sparkles, Store, Swords, Tag, TrendingUp, Wand2, PackageSearch, HandCoins, Loader2,
} from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { Badge, Button, Card, CardHeader, Field, LinkButton, PageHeader, ScoreRing, Select, Tabs } from "@/components/ui";
import { BRAND, ChartCard, ChartTooltip, SERIES, axisProps, gridProps } from "@/components/charts";
import { DISTRICTS, OPPORTUNITIES, SECTORS, opportunityScore } from "@/lib/data";
import { fmtRWF } from "@/lib/utils";

type Tab = "insights" | "ideas" | "registration";

const PRICES = [
  { m: "Jul", maize: 410, beans: 820, tomato: 560 }, { m: "Aug", maize: 430, beans: 845, tomato: 610 }, { m: "Sep", maize: 455, beans: 860, tomato: 690 },
  { m: "Oct", maize: 470, beans: 880, tomato: 740 }, { m: "Nov", maize: 445, beans: 870, tomato: 650 }, { m: "Dec", maize: 438, beans: 890, tomato: 600 },
];
const COMPETITORS = [{ s: "Retail shops", n: 412 }, { s: "Agro-dealers", n: 86 }, { s: "Cold storage", n: 4 }, { s: "Processors", n: 19 }, { s: "Transporters", n: 57 }];

const STEPS = [
  { i: Building2, t: "Register your business", d: "Register a sole proprietorship, company or cooperative online through RDB's business registration service.", who: "RDB", time: "Often same day" },
  { i: Receipt, t: "Get your Tax Identification Number (TIN)", d: "A TIN is normally issued with your registration. Learn your filing obligations for income tax.", who: "RRA", time: "With registration" },
  { i: Landmark, t: "Register for VAT (if required)", d: "Register for VAT if your turnover reaches the legal threshold, or voluntarily.", who: "RRA", time: "When applicable" },
  { i: FileCheck2, t: "Obtain sector licences & permits", d: "Some activities (food, health, transport, mining, finance) need extra licences from the sector regulator.", who: "Sector regulator", time: "Varies" },
  { i: ShieldCheck, t: "Register employees for social security", d: "If you hire staff, register as an employer for pension, occupational hazards and medical schemes.", who: "RSSB", time: "Before first payroll" },
  { i: Coins, t: "Open a business account & go cashless", d: "Open a bank or SACCO account and accept MTN MoMo / Airtel Money payments.", who: "Bank / SACCO", time: "1–3 days" },
];

export default function BusinessPage() {
  const { toast } = useApp();
  const [tab, setTab] = useState<Tab>("insights");
  const [sector, setSector] = useState<string>("Agriculture & Agro-processing");
  const [district, setDistrict] = useState("Nyagatare");
  const [done, setDone] = useState<number[]>([0, 1]);
  const [gen, setGen] = useState<"idle" | "loading" | "done">("idle");
  const [cap, setCap] = useState("1000000-5000000");

  return (
    <>
      <PageHeader icon={Store} eyebrow="Market & Entrepreneurship Intelligence" title="Business Hub" subtitle="Market insight, viable business ideas and step-by-step guidance to register, license and finance your business." />
      <Tabs id="biz" className="mb-6" value={tab} onChange={setTab}
        tabs={[{ id: "insights", label: "Market insights", icon: TrendingUp }, { id: "ideas", label: "Business ideas", icon: Lightbulb }, { id: "registration", label: "Register & comply", icon: ClipboardList }]} />

      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
          {tab === "insights" && (
            <>
              <Card className="mb-6 flex flex-col gap-3 p-4 sm:flex-row">
                <Select value={sector} onChange={(e) => setSector(e.target.value)} aria-label="Sector">{SECTORS.map((s) => <option key={s}>{s}</option>)}</Select>
                <Select value={district} onChange={(e) => setDistrict(e.target.value)} aria-label="District">{DISTRICTS.map((d) => <option key={d.name}>{d.name}</option>)}</Select>
              </Card>
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {[
                  { i: TrendingUp, l: "Demand index", v: "78 / 100", s: "High and rising", tone: "green" as const },
                  { i: Swords, l: "Competition", v: "Medium", s: "578 active businesses", tone: "amber" as const },
                  { i: Tag, l: "Avg. price trend", v: "+6.8%", s: "Last 6 months", tone: "teal" as const },
                  { i: PackageSearch, l: "Supply gaps", v: "3 found", s: "Cold storage, processing, feed", tone: "mint" as const },
                ].map((k, i) => (
                  <motion.div key={k.l} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                    <Card hover className="p-5">
                      <k.i className="size-5 text-primary" />
                      <p className="mt-3 text-sm text-muted">{k.l}</p>
                      <p className="text-xl font-bold">{k.v}</p>
                      <Badge tone={k.tone} className="mt-2 whitespace-normal!">{k.s}</Badge>
                    </Card>
                  </motion.div>
                ))}
              </div>
              <div className="mt-6 grid gap-6 xl:grid-cols-2">
                <ChartCard title={`Market prices · ${district}`} subtitle="Retail, RWF per kg" icon={Tag} height={280}
                  legend={[{ label: "Maize", color: SERIES[0] }, { label: "Beans", color: SERIES[1] }, { label: "Tomato", color: SERIES[2] }]}
                  table={{ columns: ["Month", "Maize", "Beans", "Tomato"], rows: PRICES.map((p) => [p.m, p.maize, p.beans, p.tomato]) }} source="Market price surveys (illustrative)">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={PRICES} margin={{ top: 5, right: 8, left: -10, bottom: 0 }}>
                      <CartesianGrid {...gridProps} />
                      <XAxis dataKey="m" {...axisProps} />
                      <YAxis {...axisProps} />
                      <Tooltip content={<ChartTooltip />} />
                      <Line dataKey="maize" name="Maize" stroke={SERIES[0]} strokeWidth={2} dot={false} activeDot={{ r: 5, stroke: "#fff", strokeWidth: 2 }} />
                      <Line dataKey="beans" name="Beans" stroke={SERIES[1]} strokeWidth={2} dot={false} activeDot={{ r: 5, stroke: "#fff", strokeWidth: 2 }} />
                      <Line dataKey="tomato" name="Tomato" stroke={SERIES[2]} strokeWidth={2} dot={false} activeDot={{ r: 5, stroke: "#fff", strokeWidth: 2 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartCard>
                <ChartCard title="Competitor landscape" subtitle={`Registered businesses in ${district}`} icon={Swords} height={280}
                  table={{ columns: ["Segment", "Businesses"], rows: COMPETITORS.map((c) => [c.s, c.n]) }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={COMPETITORS} layout="vertical" margin={{ top: 0, right: 16, left: 10, bottom: 0 }}>
                      <CartesianGrid {...gridProps} horizontal={false} vertical />
                      <XAxis type="number" {...axisProps} />
                      <YAxis type="category" dataKey="s" {...axisProps} width={90} />
                      <Tooltip cursor={{ fill: "rgb(22 78 99 / 0.05)" }} content={<ChartTooltip />} />
                      <Bar dataKey="n" name="Businesses" fill={BRAND} radius={[0, 4, 4, 0]} barSize={16} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartCard>
              </div>
            </>
          )}

          {tab === "ideas" && (
            <div className="grid gap-6 xl:grid-cols-[340px_1fr]">
              <Card className="h-fit">
                <CardHeader title="Tell us about you" subtitle="We'll match viable ideas" icon={Wand2} />
                <div className="space-y-4 p-5">
                  <Field label="Your skills"><Select><option>Data & statistics</option><option>Agriculture</option><option>Electrical / solar</option><option>Hospitality</option><option>Tailoring & crafts</option></Select></Field>
                  <Field label="Available capital"><Select value={cap} onChange={(e) => setCap(e.target.value)}><option value="0-1000000">Under RWF 1M</option><option value="1000000-5000000">RWF 1M – 5M</option><option value="5000000-20000000">RWF 5M – 20M</option></Select></Field>
                  <Field label="Location"><Select defaultValue="Huye">{DISTRICTS.map((d) => <option key={d.name}>{d.name}</option>)}</Select></Field>
                  <Field label="Time commitment"><Select><option>Full-time</option><option>Part-time / side business</option></Select></Field>
                  <Button className="w-full" icon={gen === "loading" ? Loader2 : Sparkles} disabled={gen === "loading"}
                    onClick={() => { setGen("loading"); setTimeout(() => setGen("done"), 1200); }}>
                    {gen === "loading" ? "Analysing market…" : "Generate business ideas"}
                  </Button>
                </div>
              </Card>
              <div>
                {gen === "idle" && (
                  <Card className="grid min-h-[320px] place-items-center p-10 text-center">
                    <div><motion.span animate={{ rotate: [0, 8, -8, 0] }} transition={{ duration: 3, repeat: Infinity }} className="mx-auto grid size-16 place-items-center rounded-2xl bg-secondary-soft text-primary"><Lightbulb className="size-8" /></motion.span><p className="mt-4 font-semibold">Your ideas will appear here</p><p className="text-sm text-muted">Fill in your details and click Generate.</p></div>
                  </Card>
                )}
                {gen === "loading" && <div className="grid gap-4 md:grid-cols-2">{[0, 1, 2, 3].map((i) => <div key={i} className="skeleton h-48 rounded-2xl" />)}</div>}
                {gen === "done" && (
                  <div className="grid gap-4 md:grid-cols-2">
                    {OPPORTUNITIES.filter((o) => o.capital <= +cap.split("-")[1]).slice(0, 4).map((o, i) => (
                      <motion.div key={o.id} initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: i * 0.08 }}>
                        <Card hover className="flex h-full flex-col p-5">
                          <div className="flex items-start justify-between gap-3">
                            <div><Badge tone="mint">{o.sector}</Badge><h3 className="mt-2 font-bold">{o.title}</h3><p className="mt-1 flex items-center gap-1 text-xs text-muted"><MapPin className="size-3" />{o.district}</p></div>
                            <ScoreRing value={opportunityScore(o)} size={52} stroke={5} label="Viability" />
                          </div>
                          <ul className="mt-4 space-y-1.5 text-sm">
                            <li className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />Start-up from {fmtRWF(o.capital)}</li>
                            <li className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />Break-even in ~{8 + i * 3} months (est.)</li>
                            <li className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />Uses: {o.skills.join(", ")}</li>
                          </ul>
                          <Button variant="secondary" size="sm" className="mt-auto" onClick={() => toast("Business plan template downloaded")}>Get plan template</Button>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === "registration" && (
            <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
              <Card>
                <CardHeader title="Your registration checklist" subtitle={`${done.length} of ${STEPS.length} steps complete`} icon={ClipboardList} />
                <ol className="space-y-3 p-5">
                  {STEPS.map((s, i) => {
                    const ok = done.includes(i);
                    return (
                      <motion.li key={s.t} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                        className={`flex gap-4 rounded-2xl border p-4 transition-colors ${ok ? "border-success/30 bg-emerald-50/50" : "border-line bg-white/70"}`}>
                        <button onClick={() => setDone(ok ? done.filter((x) => x !== i) : [...done, i])} aria-label={ok ? "Mark incomplete" : "Mark complete"}
                          className={`grid size-10 shrink-0 place-items-center rounded-xl transition ${ok ? "bg-success text-white" : "bg-primary-soft text-primary hover:bg-primary hover:text-white"}`}>
                          {ok ? <BadgeCheck className="size-5" /> : <s.i className="size-5" />}
                        </button>
                        <div className="flex-1">
                          <p className="font-semibold">{i + 1}. {s.t}</p>
                          <p className="mt-0.5 text-sm text-muted">{s.d}</p>
                          <div className="mt-2 flex flex-wrap gap-2"><Badge tone="teal">{s.who}</Badge><Badge tone="gray">{s.time}</Badge></div>
                        </div>
                      </motion.li>
                    );
                  })}
                </ol>
                <p className="px-5 pb-5 text-xs text-muted">Guidance is general. Always confirm current requirements, fees and thresholds with RDB, RRA, RSSB or your sector regulator.</p>
              </Card>
              <div className="space-y-6">
                <Card className="overflow-hidden">
                  <div className="bg-gradient-to-br from-primary to-primary-dark p-5 text-white">
                    <HandCoins className="size-6 text-secondary" />
                    <p className="mt-3 font-bold">Need financing?</p>
                    <p className="mt-1 text-sm text-white/70">6 grants, loans and incubation programmes match your profile.</p>
                    <LinkButton href="/funding" variant="mint" size="sm" className="mt-4">See funding</LinkButton>
                  </div>
                </Card>
                <Card>
                  <CardHeader title="Official resources" icon={ExternalLink} />
                  <ul className="space-y-2 p-5 text-sm">
                    {["Rwanda Development Board (RDB) — business registration", "Rwanda Revenue Authority (RRA) — tax", "Rwanda Social Security Board (RSSB)", "Irembo — government e-services"].map((r) => (
                      <li key={r} className="flex items-center gap-2 rounded-lg px-2 py-2 hover:bg-primary-soft"><ExternalLink className="size-3.5 text-primary" />{r}</li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
