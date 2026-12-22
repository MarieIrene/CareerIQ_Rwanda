"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  BellRing, CloudSun, Coins, Compass, Gauge, Lightbulb, MapPin, Radar, Rocket, Search, ShieldHalf,
  SlidersHorizontal, Sparkles, Swords, TrendingUp, Users2, Bookmark, ArrowRight,
} from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { Badge, Button, Card, CardHeader, Chip, Explain, Input, LinkButton, Modal, PageHeader, Progress, ScoreRing, Select, StatCard, Toggle } from "@/components/ui";
import { OPPORTUNITIES, PROVINCES, DISTRICTS, SECTORS, opportunityScore, userLevel, type Opportunity } from "@/lib/data";
import { fmtRWF } from "@/lib/utils";

const SIGNAL = {
  "Environmental change": { icon: CloudSun, tone: "green" as const },
  "Emerging need": { icon: Users2, tone: "mint" as const },
  "Market gap": { icon: Compass, tone: "teal" as const },
  "Future trend": { icon: Rocket, tone: "amber" as const },
};

function Dim({ label, value, invert, icon: Icon }: { label: string; value: number; invert?: boolean; icon: typeof Gauge }) {
  const good = invert ? 100 - value : value;
  return (
    <div>
      <div className="flex items-center justify-between text-xs"><span className="flex items-center gap-1 text-muted"><Icon className="size-3.5" />{label}</span><span className="font-semibold">{invert ? (value < 35 ? "Low" : value < 60 ? "Medium" : "High") : value}</span></div>
      <Progress value={good} className="mt-1 h-1.5" tone={good >= 65 ? "success" : good >= 45 ? "primary" : "error"} />
    </div>
  );
}

export default function OpportunitiesPage() {
  const { toast } = useApp();
  const [q, setQ] = useState("");
  const [province, setProvince] = useState("All");
  const [sector, setSector] = useState("All");
  const [capital, setCapital] = useState(20_000_000);
  const [mySkills, setMySkills] = useState(false);
  const [signal, setSignal] = useState("All");
  const [alerts, setAlerts] = useState(true);
  const [open, setOpen] = useState<Opportunity | null>(null);

  const list = useMemo(() => OPPORTUNITIES.filter((o) => {
    const prov = DISTRICTS.find((d) => d.name === o.district)?.province;
    return (province === "All" || prov === province) && (sector === "All" || o.sector === sector) && o.capital <= capital &&
      (signal === "All" || o.signalType === signal) && (!mySkills || o.skills.some((s) => userLevel(s) > 40)) &&
      (o.title + o.signal).toLowerCase().includes(q.toLowerCase());
  }).sort((a, b) => opportunityScore(b) - opportunityScore(a)), [q, province, sector, capital, mySkills, signal]);

  return (
    <>
      <PageHeader icon={Lightbulb} eyebrow="Opportunity Intelligence" title="Opportunity Discovery" subtitle="AI-detected opportunities from environmental change, emerging needs, market gaps and future trends — scored and filtered for you."
        actions={<div className="flex items-center gap-3 rounded-xl border border-line bg-white/80 px-3 py-2"><BellRing className="size-4 text-primary" /><span className="text-sm font-medium">Alerts</span><Toggle label="Opportunity alerts" checked={alerts} onChange={(v) => { setAlerts(v); toast(v ? "Alerts on — SMS & in-app" : "Alerts paused", { kind: "info" }); }} /></div>} />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard accent label="Opportunities detected" value={OPPORTUNITIES.length * 18} icon={Radar} trend={12} hint="Last 90 days, nationwide" />
        <StatCard label="Matched to your profile" value={list.length} icon={Sparkles} />
        <StatCard label="New this week" value={OPPORTUNITIES.filter((o) => o.isNew).length} icon={Rocket} />
        <StatCard label="Signals analysed" value={12840} icon={Gauge} hint="Prices, vacancies, climate, registrations" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[280px_1fr]">
        <Card className="h-fit p-5 xl:sticky xl:top-24">
          <p className="mb-4 flex items-center gap-2 font-semibold"><SlidersHorizontal className="size-4 text-primary" />Filter opportunities</p>
          <div className="space-y-4">
            <Input icon={Search} placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} />
            <Select value={province} onChange={(e) => setProvince(e.target.value)} aria-label="Province"><option value="All">All provinces</option>{PROVINCES.map((p) => <option key={p}>{p}</option>)}</Select>
            <Select value={sector} onChange={(e) => setSector(e.target.value)} aria-label="Sector"><option value="All">All sectors</option>{SECTORS.map((s) => <option key={s}>{s}</option>)}</Select>
            <div>
              <p className="mb-1 flex justify-between text-sm font-medium">Max capital <span className="text-primary">{fmtRWF(capital)}</span></p>
              <input type="range" min={1_000_000} max={20_000_000} step={500_000} value={capital} onChange={(e) => setCapital(+e.target.value)} className="w-full accent-primary" aria-label="Maximum capital" />
            </div>
            <label className="flex items-center justify-between text-sm font-medium">Match my skills<Toggle label="Match my skills" checked={mySkills} onChange={setMySkills} /></label>
            <div>
              <p className="mb-2 text-sm font-medium">Signal type</p>
              <div className="flex flex-wrap gap-2">{["All", ...Object.keys(SIGNAL)].map((s) => <Chip key={s} active={signal === s} onClick={() => setSignal(s)}>{s}</Chip>)}</div>
            </div>
          </div>
        </Card>

        <div>
          <motion.div layout className="grid gap-5 md:grid-cols-2">
            <AnimatePresence>
              {list.map((o, i) => {
                const S = SIGNAL[o.signalType];
                const score = opportunityScore(o);
                return (
                  <motion.div layout key={o.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0, transition: { delay: i * 0.05 } }} exit={{ opacity: 0, scale: 0.95 }}>
                    <Card hover className="group relative flex h-full flex-col overflow-hidden p-5">
                      <div className="absolute -top-20 -right-20 size-48 rounded-full bg-secondary/0 blur-3xl transition-colors duration-500 group-hover:bg-secondary/30" />
                      <div className="relative flex items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap gap-1.5"><Badge tone={S.tone} icon={S.icon}>{o.signalType}</Badge>{o.isNew && <Badge tone="dark" icon={Sparkles}>New</Badge>}</div>
                          <h3 className="mt-2 text-lg leading-snug font-bold">{o.title}</h3>
                          <p className="mt-1 flex items-center gap-2 text-xs text-muted"><MapPin className="size-3.5" />{o.district} · {o.sector}</p>
                        </div>
                        <ScoreRing value={score} size={62} label="Opportunity score" />
                      </div>
                      <p className="relative mt-3 line-clamp-2 text-sm text-muted">{o.signal}</p>
                      <div className="relative mt-4 grid grid-cols-2 gap-x-5 gap-y-3">
                        <Dim label="Demand" value={o.demand} icon={TrendingUp} />
                        <Dim label="Competition" value={o.competition} invert icon={Swords} />
                        <Dim label="Entry cost" value={o.entryCost} invert icon={Coins} />
                        <Dim label="Growth" value={o.growth} icon={Rocket} />
                      </div>
                      <div className="relative mt-auto flex items-center justify-between gap-2 pt-5">
                        <span className="text-sm"><span className="text-muted">From </span><b>{fmtRWF(o.capital)}</b></span>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" aria-label="Save" onClick={() => toast("Opportunity saved")}><Bookmark className="size-4" /></Button>
                          <Button size="sm" onClick={() => setOpen(o)} iconRight={ArrowRight}>Explore</Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
          {!list.length && <Card className="p-10 text-center text-sm text-muted">No opportunities match. Try increasing your capital range.</Card>}

          <Card className="mt-6">
            <CardHeader title="Live signal feed" subtitle="Changes the AI is watching" icon={Radar} />
            <ul className="relative space-y-4 p-5 before:absolute before:top-6 before:bottom-6 before:left-[34px] before:w-px before:bg-line">
              {[
                { i: CloudSun, t: "Rainfall 18% below average in Eastern Province", d: "Raises demand for irrigation and drought-tolerant seed", time: "2 h ago" },
                { i: TrendingUp, t: "Online retail orders up 26% in Kigali", d: "Last-mile delivery and packaging gaps detected", time: "Yesterday" },
                { i: ShieldHalf, t: "New e-waste regulation in effect", d: "Collection and refurbishing services needed", time: "3 days ago" },
                { i: Users2, t: "Cooperative registrations up 11%", d: "Demand for bookkeeping & data services", time: "1 week ago" },
              ].map((s, i) => (
                <motion.li key={s.t} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="relative flex gap-4">
                  <span className="relative z-10 grid size-9 shrink-0 place-items-center rounded-full bg-white text-primary ring-1 ring-line"><s.i className="size-4" /></span>
                  <div className="flex-1"><p className="text-sm font-semibold">{s.t}</p><p className="text-xs text-muted">{s.d}</p></div>
                  <span className="text-xs whitespace-nowrap text-muted">{s.time}</span>
                </motion.li>
              ))}
            </ul>
          </Card>
        </div>
      </div>

      <Modal open={!!open} onClose={() => setOpen(null)} title={open?.title ?? ""} wide>
        {open && (
          <div className="space-y-5">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <ScoreRing value={opportunityScore(open)} size={96} stroke={8} label="Score" />
              <div className="grid flex-1 grid-cols-2 gap-x-6 gap-y-3">
                <Dim label="Demand (35%)" value={open.demand} icon={TrendingUp} />
                <Dim label="Competition (20%)" value={open.competition} invert icon={Swords} />
                <Dim label="Entry cost (15%)" value={open.entryCost} invert icon={Coins} />
                <Dim label="Growth potential (30%)" value={open.growth} icon={Rocket} />
              </div>
            </div>
            <div className="rounded-xl border border-line bg-canvas/70 p-4"><p className="text-sm font-semibold">Detected signal</p><p className="mt-1 text-sm text-muted">{open.signal}</p></div>
            <Explain>The score weights demand (35%), growth potential (30%), low competition (20%) and low entry cost (15%). It uses vacancy trends, price data, business registrations and climate indicators for {open.district}. Skills that help: {open.skills.join(", ")}.</Explain>
            <div className="grid gap-3 sm:grid-cols-3">
              {[["Start-up capital", fmtRWF(open.capital)], ["Location", open.district], ["Sector", open.sector]].map(([k, v]) => <div key={k} className="rounded-xl bg-primary-soft/60 p-3"><p className="text-xs text-muted">{k}</p><p className="text-sm font-bold">{v}</p></div>)}
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              <LinkButton href="/funding" variant="outline">Find funding</LinkButton>
              <LinkButton href="/business" iconRight={ArrowRight}>Build a business plan</LinkButton>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
