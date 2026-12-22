"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  BriefcaseBusiness, Building2, CheckCircle2, EyeOff, FilePlus2, MapPin, MessageSquare, Search, Send,
  Sparkles, Star, Tags, Users, Wand2, Eye, Pause, Pencil,
} from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { Badge, Button, Card, CardHeader, Chip, Explain, Field, Input, PageHeader, ScoreRing, Select, StatCard, Tabs, Toggle } from "@/components/ui";
import { DISTRICTS, SECTORS } from "@/lib/data";

type Tab = "vacancies" | "post" | "candidates";

const VACANCIES = [
  { t: "Junior Data Analyst", d: "Gasabo", a: 148, s: 12, st: "Active", posted: "12 Dec" },
  { t: "Customer Success Officer", d: "Kicukiro", a: 96, s: 8, st: "Active", posted: "08 Dec" },
  { t: "Field Sales Representative", d: "Musanze", a: 211, s: 15, st: "Active", posted: "01 Dec" },
  { t: "Accountant", d: "Nyarugenge", a: 187, s: 0, st: "Paused", posted: "22 Nov" },
  { t: "IT Support Intern", d: "Gasabo", a: 0, s: 0, st: "Draft", posted: "—" },
];

const CANDIDATES = [
  { id: "C-1042", fit: 94, edu: "BSc Statistics", exp: "1.5 yrs", d: "Gasabo", skills: ["SQL", "Excel", "Statistics", "Power BI"], verified: 3 },
  { id: "C-2210", fit: 89, edu: "BSc Computer Science", exp: "2 yrs", d: "Kicukiro", skills: ["SQL", "Python", "Power BI"], verified: 2 },
  { id: "C-0871", fit: 84, edu: "Diploma ICT (TVET)", exp: "3 yrs", d: "Nyarugenge", skills: ["Excel", "SQL", "Reporting"], verified: 2 },
  { id: "C-3319", fit: 78, edu: "BSc Economics", exp: "1 yr", d: "Kamonyi", skills: ["Statistics", "Stata", "Excel"], verified: 1 },
  { id: "C-1580", fit: 71, edu: "BBA Finance", exp: "2 yrs", d: "Huye", skills: ["Excel", "Communication"], verified: 1 },
];

export default function EmployerPage() {
  const { toast } = useApp();
  const [tab, setTab] = useState<Tab>("vacancies");
  const [blind, setBlind] = useState(true);
  const [title, setTitle] = useState("");
  const isco = /data|analy/i.test(title) ? "2511 · Systems analysts" : /develop|software|engineer/i.test(title) ? "2512 · Software developers" : /account/i.test(title) ? "2411 · Accountants" : /nurse/i.test(title) ? "2221 · Nursing professionals" : title ? "3322 · Commercial sales representatives" : "";

  return (
    <>
      <PageHeader icon={Building2} title="Employer Portal" subtitle="Post vacancies, reach qualified talent across all 30 districts and hire with AI-ranked shortlists."
        actions={<Button icon={FilePlus2} onClick={() => setTab("post")}>Post a vacancy</Button>} />
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard accent label="Active vacancies" value={3} icon={BriefcaseBusiness} />
        <StatCard label="Total applicants" value={642} icon={Users} trend={18} />
        <StatCard label="Shortlisted" value={35} icon={Star} />
        <StatCard label="Talent pool (your sector)" value={12480} icon={Search} />
      </div>
      <Tabs id="emp" className="my-6" value={tab} onChange={setTab}
        tabs={[{ id: "vacancies", label: "My vacancies", icon: BriefcaseBusiness, count: VACANCIES.length }, { id: "post", label: "Post vacancy", icon: FilePlus2 }, { id: "candidates", label: "Candidate search", icon: Users }]} />

      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          {tab === "vacancies" && (
            <Card className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm">
                <thead className="bg-primary-soft/60 text-left text-xs text-primary"><tr>{["Vacancy", "District", "Applicants", "Shortlisted", "Posted", "Status", ""].map((h) => <th key={h} className="px-5 py-3 font-semibold">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-line/70">
                  {VACANCIES.map((v) => (
                    <tr key={v.t} className="transition-colors hover:bg-canvas/70">
                      <td className="px-5 py-3.5 font-semibold">{v.t}</td>
                      <td className="px-5 text-muted"><span className="flex items-center gap-1"><MapPin className="size-3.5" />{v.d}</span></td>
                      <td className="px-5 tabular-nums">{v.a}</td>
                      <td className="px-5 tabular-nums">{v.s}</td>
                      <td className="px-5 text-muted">{v.posted}</td>
                      <td className="px-5"><Badge tone={v.st === "Active" ? "green" : v.st === "Paused" ? "amber" : "gray"}>{v.st}</Badge></td>
                      <td className="px-5">
                        <div className="flex justify-end gap-1">
                          {[{ i: Eye, l: "View" }, { i: Pencil, l: "Edit" }, { i: Pause, l: "Pause" }].map((a) => <button key={a.l} aria-label={a.l} className="rounded-lg p-1.5 text-muted hover:bg-primary-soft hover:text-primary"><a.i className="size-4" /></button>)}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          )}

          {tab === "post" && (
            <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
              <Card>
                <CardHeader title="Vacancy details" icon={FilePlus2} />
                <form className="grid gap-4 p-5 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); toast("Vacancy published", { body: "Matching candidates will be notified by SMS." }); setTab("vacancies"); }}>
                  <Field label="Job title" className="sm:col-span-2"><Input required placeholder="e.g. Junior Data Analyst" value={title} onChange={(e) => setTitle(e.target.value)} /></Field>
                  {isco && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="sm:col-span-2">
                      <div className="flex items-center gap-2 rounded-xl border border-secondary/40 bg-secondary-soft/60 px-3 py-2 text-sm"><Tags className="size-4 text-primary" />AI classification: <b>ISCO-08 {isco}</b><Badge tone="green" className="ml-auto">96% confidence</Badge></div>
                    </motion.div>
                  )}
                  <Field label="Sector"><Select>{SECTORS.map((s) => <option key={s}>{s}</option>)}</Select></Field>
                  <Field label="District"><Select>{DISTRICTS.map((d) => <option key={d.name}>{d.name}</option>)}</Select></Field>
                  <Field label="Employment type"><Select><option>Full-time</option><option>Part-time</option><option>Contract</option><option>Internship</option></Select></Field>
                  <Field label="Work mode"><Select><option>On-site</option><option>Hybrid</option><option>Remote</option></Select></Field>
                  <Field label="Salary from (RWF / month)"><Input type="number" placeholder="700000" /></Field>
                  <Field label="Salary to (RWF / month)"><Input type="number" placeholder="1000000" /></Field>
                  <Field label="Required skills" className="sm:col-span-2" hint="Separate with commas"><Input placeholder="SQL, Excel, Statistics, Power BI" /></Field>
                  <Field label="Description" className="sm:col-span-2">
                    <textarea rows={5} className="w-full rounded-xl border border-line bg-white/80 p-3 text-sm focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-none" placeholder="Describe responsibilities and requirements…" />
                  </Field>
                  <div className="flex flex-wrap gap-2 sm:col-span-2">
                    <Button type="button" variant="secondary" icon={Wand2} onClick={() => toast("Description drafted by AI", { kind: "info" })}>Write with AI</Button>
                    <Button type="submit" icon={Send} className="ml-auto">Publish vacancy</Button>
                  </div>
                </form>
              </Card>
              <Card className="h-fit">
                <CardHeader title="Market insight" icon={Sparkles} />
                <div className="space-y-4 p-5 text-sm">
                  <div className="rounded-xl bg-canvas p-3"><p className="text-xs text-muted">Typical salary for this role</p><p className="font-bold">RWF 650k – 1.6M</p></div>
                  <div className="rounded-xl bg-canvas p-3"><p className="text-xs text-muted">Matching candidates nearby</p><p className="font-bold">1,284 within 20 km</p></div>
                  <div className="rounded-xl bg-canvas p-3"><p className="text-xs text-muted">Average time to fill</p><p className="font-bold">19 days</p></div>
                  <p className="text-xs text-muted">Inclusive job ads (no age or gender requirements) receive about 30% more qualified applicants.</p>
                </div>
              </Card>
            </div>
          )}

          {tab === "candidates" && (
            <>
              <Card className="mb-5 flex flex-col gap-3 p-4 lg:flex-row lg:items-center">
                <div className="flex-1"><Input icon={Search} placeholder="Search by skill, education or occupation…" defaultValue="Data analyst" /></div>
                <div className="flex flex-wrap gap-2">{["Gasabo", "Verified skills", "Available now"].map((c, i) => <Chip key={c} active={i < 2}>{c}</Chip>)}</div>
                <label className="flex items-center gap-2 rounded-xl border border-line bg-white/80 px-3 py-2 text-sm font-medium"><EyeOff className="size-4 text-primary" />Blind screening<Toggle label="Blind screening" checked={blind} onChange={setBlind} /></label>
              </Card>
              <div className="mb-5"><Explain>Candidates are ranked by skills, verified credentials, experience and location fit. With blind screening on, names, photos, gender and age are hidden until you shortlist — reducing bias.</Explain></div>
              <div className="space-y-3">
                {CANDIDATES.map((c, i) => (
                  <motion.div key={c.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                    <Card hover className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary-soft text-sm font-bold text-primary">{i + 1}</span>
                      <div className="flex-1">
                        <p className="font-semibold">{blind ? `Candidate ${c.id}` : ["Aline U.", "Eric M.", "Grace I.", "Patrick N.", "Diane K."][i]}</p>
                        <p className="text-xs text-muted">{c.edu} · {c.exp} experience · {c.d}</p>
                        <div className="mt-2 flex flex-wrap gap-1.5">{c.skills.map((s, j) => <Badge key={s} tone={j < c.verified ? "green" : "gray"} icon={j < c.verified ? CheckCircle2 : undefined}>{s}</Badge>)}</div>
                      </div>
                      <ScoreRing value={c.fit} size={56} label="Fit" />
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" icon={MessageSquare} onClick={() => toast("Message sent via platform", { kind: "info" })}>Message</Button>
                        <Button size="sm" icon={Star} onClick={() => toast(`${c.id} shortlisted`)}>Shortlist</Button>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
