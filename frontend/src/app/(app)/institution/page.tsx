"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { BookOpenCheck, Clock, GraduationCap, Plus, School, Send, Target, TrendingUp, Users, AlertTriangle, Upload } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { Badge, Button, Card, CardHeader, Field, Input, Modal, PageHeader, Progress, Select, StatCard, Tabs } from "@/components/ui";
import { ChartCard, ChartTooltip, SERIES, axisProps, gridProps } from "@/components/charts";
import { SKILLS_BALANCE } from "@/lib/data";

type Tab = "programmes" | "demand" | "outcomes";

const PROGRAMMES = [
  { n: "Diploma in Software Development", lvl: "Level 6 (TVET)", seats: 120, applicants: 418, align: 86, intake: "Jan 2027" },
  { n: "Certificate in Solar PV Installation", lvl: "Level 4 (TVET)", seats: 60, applicants: 205, align: 91, intake: "Feb 2027" },
  { n: "Diploma in Electrical Technology", lvl: "Level 6 (TVET)", seats: 80, applicants: 174, align: 78, intake: "Jan 2027" },
  { n: "Certificate in Hospitality Operations", lvl: "Level 5 (TVET)", seats: 90, applicants: 132, align: 69, intake: "Mar 2027" },
  { n: "Diploma in Accounting", lvl: "Level 6 (TVET)", seats: 100, applicants: 96, align: 54, intake: "Jan 2027" },
  { n: "Certificate in Secretarial Studies", lvl: "Level 4 (TVET)", seats: 60, applicants: 31, align: 32, intake: "Jan 2027" },
];

const OUTCOMES = [
  { p: "Software Dev.", employed: 78, self: 9 }, { p: "Solar PV", employed: 64, self: 21 }, { p: "Electrical", employed: 61, self: 14 },
  { p: "Hospitality", employed: 55, self: 8 }, { p: "Accounting", employed: 42, self: 6 }, { p: "Secretarial", employed: 24, self: 5 },
];

export default function InstitutionPage() {
  const { toast } = useApp();
  const [tab, setTab] = useState<Tab>("programmes");
  const [open, setOpen] = useState(false);
  return (
    <>
      <PageHeader icon={School} title="Institution Portal" subtitle="Publish programmes to learners and use real-time skills demand to align your curricula."
        actions={<Button icon={Plus} onClick={() => setOpen(true)}>Publish programme</Button>} />
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard accent label="Published programmes" value={PROGRAMMES.length} icon={BookOpenCheck} />
        <StatCard label="Applicants this intake" value={1056} icon={Users} trend={17} />
        <StatCard label="Average alignment" value={68} suffix="%" icon={Target} trend={6} />
        <StatCard label="Graduates employed (6 mo)" value={63} suffix="%" icon={GraduationCap} trend={4} />
      </div>
      <Tabs id="inst" className="my-6" value={tab} onChange={setTab}
        tabs={[{ id: "programmes", label: "Programmes", icon: BookOpenCheck }, { id: "demand", label: "Skills demand", icon: TrendingUp }, { id: "outcomes", label: "Graduate outcomes", icon: GraduationCap }]} />

      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          {tab === "programmes" && (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {PROGRAMMES.map((p, i) => (
                <motion.div key={p.n} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  <Card hover className="flex h-full flex-col p-5">
                    <div className="flex items-start justify-between gap-2"><Badge tone="teal">{p.lvl}</Badge><Badge tone="gray" icon={Clock}>{p.intake}</Badge></div>
                    <h3 className="mt-3 font-bold">{p.n}</h3>
                    <p className="mt-1 text-xs text-muted">{p.seats} seats · {p.applicants} applicants</p>
                    <div className="mt-4">
                      <div className="flex justify-between text-sm"><span className="text-muted">Market alignment</span><span className="font-bold">{p.align}%</span></div>
                      <Progress value={p.align} className="mt-1.5" tone={p.align < 50 ? "error" : p.align > 80 ? "success" : "primary"} />
                    </div>
                    {p.align < 50 && <p className="mt-3 flex gap-2 rounded-xl bg-warning p-2.5 text-xs text-warning-ink"><AlertTriangle className="size-4 shrink-0" />Low demand — consider adding digital office & data skills modules.</p>}
                    <div className="mt-auto flex gap-2 pt-4"><Button size="sm" variant="secondary" className="flex-1">Edit</Button><Button size="sm" variant="outline" className="flex-1">Analytics</Button></div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}

          {tab === "demand" && (
            <div className="grid gap-6 xl:grid-cols-5">
              <ChartCard className="xl:col-span-3" title="Skills demanded vs. graduate supply" subtitle="Index, 0–100" icon={TrendingUp} height={340}
                legend={[{ label: "Employer demand", color: SERIES[0] }, { label: "Graduate supply", color: SERIES[1] }]}
                table={{ columns: ["Skill", "Demand", "Supply"], rows: SKILLS_BALANCE.map((s) => [s.skill, s.demand, s.supply]) }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={SKILLS_BALANCE} layout="vertical" margin={{ top: 0, right: 12, left: 30, bottom: 0 }} barGap={2}>
                    <CartesianGrid {...gridProps} horizontal={false} vertical />
                    <XAxis type="number" {...axisProps} domain={[0, 100]} />
                    <YAxis type="category" dataKey="skill" {...axisProps} width={140} />
                    <Tooltip cursor={{ fill: "rgb(22 78 99 / 0.05)" }} content={<ChartTooltip />} />
                    <Bar dataKey="demand" name="Employer demand" fill={SERIES[0]} radius={[0, 4, 4, 0]} barSize={9} />
                    <Bar dataKey="supply" name="Graduate supply" fill={SERIES[1]} radius={[0, 4, 4, 0]} barSize={9} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
              <Card className="xl:col-span-2">
                <CardHeader title="Curriculum recommendations" icon={Target} />
                <ul className="space-y-3 p-5">
                  {[
                    { t: "Add a Power BI / data visualisation module", d: "Requested in 62% of analyst vacancies", tone: "green" as const, l: "High impact" },
                    { t: "Expand Solar PV seats by 40", d: "Applicants exceed seats 3.4×; strong 5-yr outlook", tone: "green" as const, l: "High impact" },
                    { t: "Integrate cloud & cybersecurity basics", d: "Emerging demand across ICT employers", tone: "teal" as const, l: "Medium" },
                    { t: "Review Secretarial Studies programme", d: "Occupation declining −11% over 5 years", tone: "amber" as const, l: "Review" },
                  ].map((r) => (
                    <li key={r.t} className="rounded-xl border border-line/70 p-3">
                      <div className="flex items-start justify-between gap-2"><p className="text-sm font-semibold">{r.t}</p><Badge tone={r.tone}>{r.l}</Badge></div>
                      <p className="mt-1 text-xs text-muted">{r.d}</p>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          )}

          {tab === "outcomes" && (
            <ChartCard title="Graduate outcomes 6 months after completion" subtitle="% of graduates, 2025 cohort" icon={GraduationCap} height={320}
              legend={[{ label: "Employed", color: SERIES[0] }, { label: "Self-employed", color: SERIES[2] }]}
              table={{ columns: ["Programme", "Employed %", "Self-employed %"], rows: OUTCOMES.map((o) => [o.p, o.employed, o.self]) }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={OUTCOMES} margin={{ top: 5, right: 8, left: -18, bottom: 0 }}>
                  <CartesianGrid {...gridProps} />
                  <XAxis dataKey="p" {...axisProps} />
                  <YAxis {...axisProps} unit="%" />
                  <Tooltip cursor={{ fill: "rgb(22 78 99 / 0.05)" }} content={<ChartTooltip unit="%" />} />
                  <Bar dataKey="employed" name="Employed" stackId="a" fill={SERIES[0]} stroke="#fff" strokeWidth={2} maxBarSize={48} />
                  <Bar dataKey="self" name="Self-employed" stackId="a" fill={SERIES[2]} stroke="#fff" strokeWidth={2} radius={[4, 4, 0, 0]} maxBarSize={48} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          )}
        </motion.div>
      </AnimatePresence>

      <Modal open={open} onClose={() => setOpen(false)} title="Publish a programme" wide>
        <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); setOpen(false); toast("Programme published", { body: "Learners with matching gaps will be notified." }); }}>
          <Field label="Programme name" className="sm:col-span-2"><Input required placeholder="e.g. Certificate in Data Analytics" /></Field>
          <Field label="Level"><Select><option>Short course</option><option>Level 4 (TVET)</option><option>Level 5 (TVET)</option><option>Level 6 (TVET)</option><option>Bachelor&apos;s</option><option>Master&apos;s</option></Select></Field>
          <Field label="Delivery"><Select><option>In person</option><option>Online</option><option>Blended</option></Select></Field>
          <Field label="Duration"><Input placeholder="12 weeks" /></Field>
          <Field label="Fee (RWF)"><Input type="number" placeholder="0 for free" /></Field>
          <Field label="Skills taught" className="sm:col-span-2" hint="Mapped to the skills taxonomy"><Input placeholder="SQL, Power BI, Statistics" /></Field>
          <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-line p-4 text-sm text-muted hover:border-primary sm:col-span-2"><Upload className="size-5 text-primary" />Upload curriculum (PDF)<input type="file" className="sr-only" /></label>
          <div className="flex justify-end gap-2 sm:col-span-2"><Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button><Button type="submit" icon={Send}>Publish</Button></div>
        </form>
      </Modal>
    </>
  );
}
