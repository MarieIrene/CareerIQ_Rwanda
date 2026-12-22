"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Bell, Bookmark, BookmarkCheck, BriefcaseBusiness, Building2, CheckCircle2, Clock, Database, FileText,
  Globe2, MapPin, Search, Send, SlidersHorizontal, Wallet, X, Sparkles,
} from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { Badge, Button, Card, Chip, Explain, Input, Modal, PageHeader, ScoreRing, Select } from "@/components/ui";
import { DISTRICTS, JOBS, SECTORS, USER, userLevel, type Job } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function JobsPage() {
  const { toast } = useApp();
  const [q, setQ] = useState("");
  const [district, setDistrict] = useState("All");
  const [sector, setSector] = useState("All");
  const [types, setTypes] = useState<string[]>([]);
  const [minMatch, setMinMatch] = useState(0);
  const [saved, setSaved] = useState<string[]>(["j3"]);
  const [selected, setSelected] = useState<Job | null>(JOBS[0]);
  const [applyOpen, setApplyOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);

  const list = useMemo(
    () => JOBS.filter((j) =>
      (district === "All" || j.district === district) && (sector === "All" || j.sector === sector) &&
      (!types.length || types.includes(j.type)) && j.match >= minMatch &&
      (j.title + j.company + j.skills.join(" ")).toLowerCase().includes(q.toLowerCase()),
    ).sort((a, b) => b.match - a.match),
    [q, district, sector, types, minMatch],
  );

  const toggleSave = (id: string) => {
    setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
    toast(saved.includes(id) ? "Removed from saved jobs" : "Job saved", { kind: "info" });
  };

  const detail = (selected: Job) => (
    <>
                <div className="relative bg-gradient-to-br from-primary to-primary-dark p-6 text-white">
                  <div className="bg-grid-light absolute inset-0" />
                  <div className="relative flex items-start justify-between gap-4">
                    <div>
                      <Badge tone="dark" icon={Database}>{selected.source}</Badge>
                      <h2 className="mt-3 text-xl font-bold">{selected.title}</h2>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-white/75"><Building2 className="size-4" />{selected.company}</p>
                    </div>
                    <ScoreRing value={selected.match} size={72} stroke={6} dark label="Fit" />
                  </div>
                  <div className="relative mt-5 grid grid-cols-3 gap-2 text-xs">
                    {[{ i: MapPin, v: selected.district }, { i: Wallet, v: selected.salary }, { i: Globe2, v: selected.mode }].map((x) => (
                      <span key={x.v} className="flex items-center gap-1.5 rounded-lg bg-white/10 px-2 py-2"><x.i className="size-3.5 shrink-0 text-secondary" /><span className="truncate">{x.v}</span></span>
                    ))}
                  </div>
                </div>
                <div className="space-y-5 p-6">
                  <Explain>Ranked #{list.findIndex((j) => j.id === selected.id) + 1} because you have {selected.skills.filter((s) => userLevel(s) > 50).length} of {selected.skills.length} required skills, the role matches your interest in data & analytics, and it is within commuting distance of {USER.district}.</Explain>
                  <div>
                    <p className="mb-2 text-sm font-semibold">Required skills</p>
                    <div className="flex flex-wrap gap-2">
                      {selected.skills.map((s) => {
                        const ok = userLevel(s) > 50;
                        return <span key={s} className={cn("flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium", ok ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-error")}>{ok ? <CheckCircle2 className="size-3.5" /> : <X className="size-3.5" />}{s}</span>;
                      })}
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 text-sm font-semibold">About the role</p>
                    <p className="text-sm leading-relaxed text-muted">Join a growing team turning data into insight for clients across Rwanda. You will clean and analyse datasets, build dashboards, and present findings to non-technical stakeholders.</p>
                    <ul className="mt-3 space-y-1.5 text-sm text-ink/90">
                      {["Analyse sales, survey and operational data", "Build and maintain dashboards", "Prepare clear weekly reports"].map((r) => <li key={r} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />{r}</li>)}
                    </ul>
                  </div>
                  <p className="text-xs text-muted">ISCO-08 {selected.isco} · {selected.sector} · Posted {selected.posted}</p>
                  <div className="flex gap-2">
                    <Button className="flex-1" size="lg" icon={Send} onClick={() => setApplyOpen(true)}>Apply now</Button>
                    <Button variant="outline" size="lg" onClick={() => toggleSave(selected.id)} aria-label="Save job">
                      {saved.includes(selected.id) ? <BookmarkCheck className="size-5 text-primary" /> : <Bookmark className="size-5" />}
                    </Button>
                  </div>
                </div>
    </>
  );

  const Filters = (
    <div className="space-y-5">
      <div><p className="mb-2 text-sm font-semibold">District</p><Select value={district} onChange={(e) => setDistrict(e.target.value)}><option>All</option>{DISTRICTS.map((d) => <option key={d.name}>{d.name}</option>)}</Select></div>
      <div><p className="mb-2 text-sm font-semibold">Sector</p><Select value={sector} onChange={(e) => setSector(e.target.value)}><option>All</option>{SECTORS.map((s) => <option key={s}>{s}</option>)}</Select></div>
      <div>
        <p className="mb-2 text-sm font-semibold">Job type</p>
        <div className="flex flex-wrap gap-2">
          {["Full-time", "Part-time", "Contract", "Internship"].map((t) => (
            <Chip key={t} active={types.includes(t)} onClick={() => setTypes(types.includes(t) ? types.filter((x) => x !== t) : [...types, t])}>{t}</Chip>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 flex justify-between text-sm font-semibold">Minimum fit <span className="text-primary">{minMatch}%</span></p>
        <input type="range" min={0} max={90} step={10} value={minMatch} onChange={(e) => setMinMatch(+e.target.value)} className="w-full accent-primary" aria-label="Minimum fit score" />
      </div>
      <Button variant="secondary" icon={Bell} className="w-full" onClick={() => toast("Job alert created", { body: "You'll get SMS & email alerts for new matches." })}>Create alert for this search</Button>
    </div>
  );

  return (
    <>
      <PageHeader icon={BriefcaseBusiness} title="Jobs" subtitle={`${JOBS.length} vacancies collected from employers, job portals and public sources — ranked by your fit.`} />

      <div className="mb-5 flex gap-2">
        <div className="flex-1"><Input icon={Search} placeholder="Job title, company or skill…" value={q} onChange={(e) => setQ(e.target.value)} className="h-12" /></div>
        <Button variant="outline" size="lg" icon={SlidersHorizontal} className="xl:hidden" onClick={() => setFiltersOpen(true)}>Filters</Button>
      </div>

      <div className="grid gap-6 xl:grid-cols-[260px_1fr_1.1fr]">
        <Card className="hidden h-fit p-5 xl:block"><p className="mb-4 flex items-center gap-2 font-semibold"><SlidersHorizontal className="size-4 text-primary" />Filters</p>{Filters}</Card>

        <div className="space-y-3">
          <p className="text-sm text-muted"><b className="text-ink">{list.length}</b> jobs match your filters</p>
          <AnimatePresence>
            {list.map((j, i) => (
              <motion.button
                layout key={j.id} onClick={() => { setSelected(j); if (window.innerWidth < 1280) setDetailOpen(true); }}
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0, transition: { delay: i * 0.03 } }} exit={{ opacity: 0 }}
                className={cn("w-full rounded-2xl border bg-white/90 p-4 text-left shadow-soft transition-all hover:shadow-lift", selected?.id === j.id ? "border-primary ring-2 ring-primary/15" : "border-line/80")}
              >
                <div className="flex items-start gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary-soft to-secondary-soft text-sm font-bold text-primary">{j.company.slice(0, 2).toUpperCase()}</span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-ink">{j.title}</p>
                    <p className="text-xs text-muted">{j.company}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <Badge tone="gray" icon={MapPin}>{j.district}</Badge><Badge tone="gray">{j.type}</Badge><Badge tone="gray">{j.mode}</Badge>
                    </div>
                  </div>
                  <ScoreRing value={j.match} size={48} stroke={4} label="Fit" />
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-muted"><span className="font-semibold text-ink">{j.salary}</span><span className="flex items-center gap-1"><Clock className="size-3" />{j.posted}</span></div>
              </motion.button>
            ))}
          </AnimatePresence>
          {!list.length && <Card className="p-10 text-center text-sm text-muted">No jobs match. Try widening your filters.</Card>}
        </div>

        <AnimatePresence mode="wait">
          {selected && (
            <motion.div key={selected.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="hidden xl:block">
              <Card className="sticky top-24 overflow-hidden">{detail(selected)}</Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Modal open={detailOpen && !applyOpen} onClose={() => setDetailOpen(false)} title="Job details" wide>
        {selected && <div className="-m-6 overflow-hidden">{detail(selected)}</div>}
      </Modal>

      <Modal open={filtersOpen} onClose={() => setFiltersOpen(false)} title="Filters">{Filters}<Button className="mt-5 w-full" onClick={() => setFiltersOpen(false)}>Show {list.length} jobs</Button></Modal>

      <Modal open={applyOpen} onClose={() => setApplyOpen(false)} title={`Apply · ${selected?.title ?? ""}`}>
        <div className="space-y-4">
          <div className="flex items-center gap-3 rounded-xl border border-line p-3"><FileText className="size-5 text-primary" /><div className="flex-1"><p className="text-sm font-semibold">CV_Aline_Uwase.pdf</p><p className="text-xs text-muted">Generated from your profile · today</p></div><Badge tone="green">Ready</Badge></div>
          <label className="block"><span className="mb-1.5 block text-sm font-medium">Cover note (optional)</span>
            <textarea rows={4} className="w-full rounded-xl border border-line p-3 text-sm focus:border-primary focus:outline-none" defaultValue="Dear hiring team, I am excited to apply…" />
          </label>
          <Button variant="secondary" icon={Sparkles} size="sm" onClick={() => toast("Cover note drafted by AI", { kind: "info" })}>Draft with AI</Button>
          <label className="flex items-start gap-2 text-sm"><input type="checkbox" defaultChecked className="mt-1 accent-primary" />Share my profile and CV with this employer</label>
          <Button className="w-full" size="lg" icon={Send} onClick={() => { setApplyOpen(false); toast("Application sent!", { body: "Track it in Applications. We'll SMS you updates." }); }}>Submit application</Button>
        </div>
      </Modal>
    </>
  );
}
