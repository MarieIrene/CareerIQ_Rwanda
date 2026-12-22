"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight, BadgeCheck, Banknote, Bookmark, Compass, Flame, Gauge, LineChart, Search, SlidersHorizontal,
  Sparkles, TrendingDown, TrendingUp, Target, Minus,
} from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { Badge, Button, Card, Chip, Explain, Input, LinkButton, Modal, PageHeader, Progress, ScoreRing, Select } from "@/components/ui";
import { OCCUPATIONS, SECTORS, careerFit, userLevel, type Occupation } from "@/lib/data";
import { cn, fmtRWF } from "@/lib/utils";

const OUTLOOK = {
  Emerging: { tone: "mint" as const, icon: Flame },
  Growing: { tone: "green" as const, icon: TrendingUp },
  Stable: { tone: "teal" as const, icon: Minus },
  Declining: { tone: "red" as const, icon: TrendingDown },
};

export default function CareersPage() {
  const { toast } = useApp();
  const [q, setQ] = useState("");
  const [sector, setSector] = useState("All");
  const [outlook, setOutlook] = useState<string>("All");
  const [sort, setSort] = useState<"fit" | "salary" | "growth">("fit");
  const [open, setOpen] = useState<(Occupation & { fit: number }) | null>(null);

  const list = useMemo(() => {
    return OCCUPATIONS.map((o) => ({ ...o, fit: careerFit(o) }))
      .filter((o) => (sector === "All" || o.sector === sector) && (outlook === "All" || o.outlook === outlook) && o.title.toLowerCase().includes(q.toLowerCase()))
      .sort((a, b) => (sort === "fit" ? b.fit - a.fit : sort === "salary" ? b.salaryMax - a.salaryMax : b.growth - a.growth));
  }, [q, sector, outlook, sort]);

  return (
    <>
      <PageHeader icon={Compass} title="Career Matches" subtitle="Careers ranked by how well they match your skills and interests — and how much the market needs them." />

      <Card className="mb-6 p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="flex-1"><Input icon={Search} placeholder="Search occupations…" value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <div className="grid grid-cols-2 gap-3 sm:flex">
            <Select value={sector} onChange={(e) => setSector(e.target.value)} aria-label="Sector"><option>All</option>{SECTORS.map((s) => <option key={s}>{s}</option>)}</Select>
            <Select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label="Sort by"><option value="fit">Best fit</option><option value="salary">Highest salary</option><option value="growth">Fastest growth</option></Select>
          </div>
        </div>
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
          <SlidersHorizontal className="mt-1.5 size-4 shrink-0 text-muted" />
          {["All", "Emerging", "Growing", "Stable", "Declining"].map((o) => <Chip key={o} active={outlook === o} onClick={() => setOutlook(o)}>{o}</Chip>)}
        </div>
      </Card>

      <motion.div layout className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
        <AnimatePresence>
          {list.map((o, i) => {
            const O = OUTLOOK[o.outlook];
            return (
              <motion.div key={o.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: i * 0.04 } }} exit={{ opacity: 0, scale: 0.95 }}>
                <Card hover className="flex h-full flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap gap-1.5"><Badge tone={O.tone} icon={O.icon}>{o.outlook}</Badge>{i === 0 && sort === "fit" && <Badge tone="dark" icon={Sparkles}>Top match</Badge>}</div>
                      <h3 className="mt-2 text-lg font-bold text-ink">{o.title}</h3>
                      <p className="text-xs text-muted">{o.sector} · ISCO-08 {o.isco}</p>
                    </div>
                    <ScoreRing value={o.fit} size={60} label="Fit score" />
                  </div>
                  <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl bg-canvas p-2"><dt className="flex items-center justify-center gap-1 text-[10px] text-muted uppercase"><Banknote className="size-3" />Salary/mo</dt><dd className="mt-0.5 text-xs font-bold">{fmtRWF(o.salaryMin)}–{fmtRWF(o.salaryMax).replace("RWF ", "")}</dd></div>
                    <div className="rounded-xl bg-canvas p-2"><dt className="flex items-center justify-center gap-1 text-[10px] text-muted uppercase"><Gauge className="size-3" />Demand</dt><dd className="mt-0.5 text-xs font-bold">{o.demand}</dd></div>
                    <div className="rounded-xl bg-canvas p-2"><dt className="flex items-center justify-center gap-1 text-[10px] text-muted uppercase"><LineChart className="size-3" />5-yr</dt><dd className={cn("mt-0.5 text-xs font-bold", o.growth < 0 ? "text-error" : "text-emerald-700")}>{o.growth > 0 ? "+" : ""}{o.growth}%</dd></div>
                  </dl>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {o.skills.slice(0, 4).map((s) => {
                      const have = userLevel(s.name) >= s.level * 0.8;
                      return <span key={s.name} className={cn("flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium", have ? "bg-emerald-50 text-emerald-700" : "bg-canvas text-muted")}>{have && <BadgeCheck className="size-3" />}{s.name}</span>;
                    })}
                  </div>
                  <div className="mt-auto flex gap-2 pt-5">
                    <Button variant="secondary" className="flex-1" onClick={() => setOpen(o)}>Details</Button>
                    <Button variant="outline" aria-label="Save career" onClick={() => toast(`${o.title} saved to your careers`)}><Bookmark className="size-4" /></Button>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <Modal open={!!open} onClose={() => setOpen(null)} title={open?.title ?? ""} wide>
        {open && (
          <div className="space-y-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <ScoreRing value={open.fit} size={88} stroke={8} label="Fit" />
              <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4">
                {[["Salary range", `${fmtRWF(open.salaryMin)} – ${fmtRWF(open.salaryMax)}`], ["Demand", open.demand], ["5-yr growth", `${open.growth > 0 ? "+" : ""}${open.growth}%`], ["ISCO-08", open.isco]].map(([k, v]) => (
                  <div key={k} className="rounded-xl bg-canvas p-3"><p className="text-[11px] text-muted">{k}</p><p className="text-sm font-bold">{v}</p></div>
                ))}
              </div>
            </div>
            <Explain>
              This career is recommended because your skills match {Math.round(open.fit * 0.9)}% of what employers ask for, demand is <b>{open.demand.toLowerCase()}</b> in Kigali and Southern Province,
              and it is projected to grow {open.growth}% over five years. Your gender, age and home district were <b>not</b> used to rank this recommendation.
            </Explain>
            <div>
              <p className="mb-3 flex items-center gap-2 font-semibold"><Target className="size-4 text-primary" />Your skills vs. requirements</p>
              <div className="space-y-3">
                {open.skills.map((s) => {
                  const lv = userLevel(s.name);
                  return (
                    <div key={s.name}>
                      <div className="flex justify-between text-sm"><span>{s.name}</span><span className="text-muted tabular-nums">{lv} / {s.level}</span></div>
                      <div className="relative mt-1.5">
                        <Progress value={(lv / s.level) * 100} tone={lv >= s.level ? "success" : lv >= s.level * 0.6 ? "primary" : "error"} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              <LinkButton href="/jobs" variant="outline">See open jobs</LinkButton>
              <Link href="/skills-gap" className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-white hover:bg-primary-dark">Plan my skill gaps <ArrowRight className="size-4" /></Link>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
