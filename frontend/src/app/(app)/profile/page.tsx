"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Award, BadgeCheck, BriefcaseBusiness, Camera, Download, Eye, Fingerprint, GraduationCap, Heart, Mail,
  MapPin, Pencil, Phone, Plus, ShieldCheck, Sparkles, Trash2, UserRound, X, Languages, Save,
} from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import {
  Avatar, Badge, Button, Card, CardHeader, Field, Input, Modal, PageHeader, ScoreRing, Select, Tabs,
} from "@/components/ui";
import { DISTRICTS, USER } from "@/lib/data";

type Tab = "overview" | "skills" | "experience" | "privacy";

export default function ProfilePage() {
  const { toast } = useApp();
  const [tab, setTab] = useState<Tab>("overview");
  const [skills, setSkills] = useState(USER.skills.slice(0, 10));
  const [newSkill, setNewSkill] = useState("");
  const [interests, setInterests] = useState(USER.interests);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const checklist = [
    { t: "Basic information", done: true }, { t: "Phone verified", done: true }, { t: "Education", done: true },
    { t: "Skills (10+)", done: true }, { t: "Work experience", done: true }, { t: "Certificates", done: false }, { t: "Career interests", done: true },
  ];

  return (
    <>
      <PageHeader icon={UserRound} title="My Profile" subtitle="Keep your profile up to date — it powers your career, job and opportunity matches."
        actions={<Button icon={Save} onClick={() => toast("Profile saved", { body: "Your recommendations will refresh shortly." })}>Save changes</Button>} />

      {/* Header card */}
      <Card className="relative mb-6 overflow-hidden">
        <div className="h-28 bg-gradient-to-r from-primary via-[#0e7490] to-[#14b8a6] sm:h-32">
          <div className="bg-grid-light h-full w-full" />
        </div>
        <div className="flex flex-col gap-4 px-5 pb-5 sm:flex-row sm:items-end sm:px-6">
          <div className="relative -mt-12 w-fit">
            <Avatar initials={USER.initials} className="size-24 text-2xl ring-4" />
            <button className="absolute right-0 bottom-0 grid size-8 place-items-center rounded-full bg-secondary text-primary-dark shadow" aria-label="Change photo"><Camera className="size-4" /></button>
          </div>
          <div className="flex-1">
            <h2 className="flex items-center gap-2 text-xl font-bold">{USER.name} <BadgeCheck className="size-5 text-primary" aria-label="Verified" /></h2>
            <p className="text-sm text-muted">{USER.education}</p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
              <span className="flex items-center gap-1"><MapPin className="size-3.5" />{USER.sector}, {USER.district}, {USER.province}</span>
              <span className="flex items-center gap-1"><Phone className="size-3.5" />{USER.phone}</span>
              <span className="flex items-center gap-1"><Mail className="size-3.5" />{USER.email}</span>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-line bg-canvas/70 p-3">
            <ScoreRing value={USER.profileCompletion} size={56} label="Profile completion" />
            <div><p className="text-sm font-semibold">Profile strength</p><p className="text-xs text-muted">Add certificates to reach 100%</p></div>
          </div>
        </div>
      </Card>

      <Tabs id="profile" value={tab} onChange={setTab} className="mb-6"
        tabs={[{ id: "overview", label: "Overview", icon: UserRound }, { id: "skills", label: "Skills", icon: Sparkles, count: skills.length }, { id: "experience", label: "Education & experience", icon: BriefcaseBusiness }, { id: "privacy", label: "Privacy & data", icon: ShieldCheck }]} />

      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
          {tab === "overview" && (
            <div className="grid gap-6 xl:grid-cols-3">
              <Card className="xl:col-span-2">
                <CardHeader title="Personal information" icon={Pencil} />
                <div className="grid gap-4 p-5 sm:grid-cols-2">
                  <Field label="Full name"><Input defaultValue={USER.name} /></Field>
                  <Field label="National ID" hint="Verified with NIDA"><Input icon={Fingerprint} defaultValue="1 1998 8 •••••••• 12" disabled /></Field>
                  <Field label="Phone"><Input icon={Phone} defaultValue={USER.phone} /></Field>
                  <Field label="Email"><Input icon={Mail} defaultValue={USER.email} /></Field>
                  <Field label="District"><Select defaultValue={USER.district}>{DISTRICTS.map((d) => <option key={d.name}>{d.name}</option>)}</Select></Field>
                  <Field label="Sector (Umurenge)"><Input defaultValue={USER.sector} /></Field>
                  <Field label="Employment status"><Select><option>Unemployed — actively looking</option><option>Employed — open to offers</option><option>Self-employed / informal</option><option>Student</option></Select></Field>
                  <Field label="Languages"><Input icon={Languages} defaultValue="Kinyarwanda, English, French (basic)" /></Field>
                  <Field label="Short bio" className="sm:col-span-2">
                    <textarea rows={3} defaultValue="Statistics graduate passionate about using data to improve decisions in agriculture and public policy." className="w-full rounded-xl border border-line bg-white/80 p-3 text-sm focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-none" />
                  </Field>
                </div>
              </Card>
              <div className="space-y-6">
                <Card>
                  <CardHeader title="Profile checklist" icon={BadgeCheck} />
                  <ul className="space-y-2 p-5">
                    {checklist.map((c) => (
                      <li key={c.t} className="flex items-center gap-3 text-sm">
                        <span className={c.done ? "grid size-5 place-items-center rounded-full bg-success text-white" : "grid size-5 place-items-center rounded-full border-2 border-line"}>{c.done && <BadgeCheck className="size-3.5" />}</span>
                        <span className={c.done ? "text-ink" : "text-muted"}>{c.t}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
                <Card>
                  <CardHeader title="Career interests" icon={Heart} />
                  <div className="flex flex-wrap gap-2 p-5">
                    {interests.map((i) => (
                      <span key={i} className="flex items-center gap-1 rounded-full bg-secondary-soft px-3 py-1 text-xs font-semibold text-primary-dark">
                        {i}<button aria-label={`Remove ${i}`} onClick={() => setInterests(interests.filter((x) => x !== i))}><X className="size-3" /></button>
                      </span>
                    ))}
                    {["Renewable energy", "Fintech", "Health"].filter((x) => !interests.includes(x)).map((x) => (
                      <button key={x} onClick={() => setInterests([...interests, x])} className="flex items-center gap-1 rounded-full border border-dashed border-line px-3 py-1 text-xs text-muted hover:border-primary hover:text-primary"><Plus className="size-3" />{x}</button>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          )}

          {tab === "skills" && (
            <Card>
              <CardHeader title="Skills & proficiency" subtitle="Self-assessed levels. Verified skills (from courses or tests) carry more weight." icon={Sparkles} />
              <div className="p-5">
                <form className="mb-5 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (newSkill.trim()) { setSkills([...skills, { name: newSkill.trim(), level: 40 }]); setNewSkill(""); } }}>
                  <Input placeholder="Add a skill, e.g. Power BI" value={newSkill} onChange={(e) => setNewSkill(e.target.value)} className="flex-1" />
                  <Button type="submit" icon={Plus}>Add</Button>
                </form>
                <div className="grid gap-x-8 gap-y-5 md:grid-cols-2">
                  {skills.map((s, i) => (
                    <div key={s.name}>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2 font-semibold">{s.name}{i < 3 && <Badge tone="green" icon={BadgeCheck}>Verified</Badge>}</span>
                        <span className="flex items-center gap-2">
                          <span className="font-bold text-primary tabular-nums">{s.level}</span>
                          <button onClick={() => setSkills(skills.filter((x) => x.name !== s.name))} aria-label={`Remove ${s.name}`} className="text-muted hover:text-error"><Trash2 className="size-3.5" /></button>
                        </span>
                      </div>
                      <input type="range" min={0} max={100} value={s.level} aria-label={`${s.name} level`}
                        onChange={(e) => setSkills(skills.map((x) => (x.name === s.name ? { ...x, level: +e.target.value } : x)))}
                        className="w-full accent-primary" />
                      <div className="flex justify-between text-[10px] text-muted"><span>Beginner</span><span>Intermediate</span><span>Expert</span></div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          )}

          {tab === "experience" && (
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader title="Education" icon={GraduationCap} action={<Button size="sm" variant="secondary" icon={Plus}>Add</Button>} />
                <ol className="relative m-5 border-l-2 border-primary-soft pl-6">
                  {[{ t: "BSc Applied Statistics", o: USER.institution, p: "2021 – 2025", d: "Second Class Upper Division" }, { t: "A-Level: Mathematics–Economics–Geography", o: "Secondary school (demo)", p: "2018 – 2020", d: "" }].map((e) => (
                    <li key={e.t} className="relative mb-6 last:mb-0">
                      <span className="absolute top-1 -left-[31px] grid size-4 place-items-center rounded-full bg-primary ring-4 ring-primary-soft" />
                      <p className="font-semibold">{e.t}</p><p className="text-sm text-muted">{e.o} · {e.p}</p>{e.d && <p className="mt-1 text-xs text-primary">{e.d}</p>}
                    </li>
                  ))}
                </ol>
              </Card>
              <Card>
                <CardHeader title="Work experience" icon={BriefcaseBusiness} action={<Button size="sm" variant="secondary" icon={Plus}>Add</Button>} />
                <ol className="relative m-5 border-l-2 border-primary-soft pl-6">
                  {USER.experience.map((e) => (
                    <li key={e.role} className="relative mb-6 last:mb-0">
                      <span className="absolute top-1 -left-[31px] grid size-4 place-items-center rounded-full bg-[#14b8a6] ring-4 ring-secondary-soft" />
                      <p className="font-semibold">{e.role}</p><p className="text-sm text-muted">{e.org} · {e.place}</p><p className="text-xs text-muted">{e.period}</p>
                    </li>
                  ))}
                </ol>
              </Card>
              <Card className="lg:col-span-2">
                <CardHeader title="Certificates" subtitle="Upload PDF or image, max 5 MB" icon={Award} />
                <div className="p-5">
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-line bg-canvas/60 px-6 py-10 text-center transition hover:border-primary hover:bg-primary-soft/40">
                    <Award className="size-8 text-primary" />
                    <span className="mt-2 font-semibold">Drop certificates here or click to upload</span>
                    <span className="text-xs text-muted">Verified certificates raise your match scores</span>
                    <input type="file" className="sr-only" onChange={() => toast("Certificate uploaded", { body: "It will be reviewed within 24 hours." })} />
                  </label>
                </div>
              </Card>
            </div>
          )}

          {tab === "privacy" && (
            <div className="grid gap-6 lg:grid-cols-3">
              {[
                { i: Eye, t: "View my data", d: "See every piece of personal data we hold about you and how it is used.", a: "View data", v: "outline" as const, fn: () => toast("Data summary ready", { kind: "info", body: "14 data categories · 3 consent records." }) },
                { i: Download, t: "Export my data", d: "Download a copy of your profile, applications and activity (JSON / PDF).", a: "Request export", v: "primary" as const, fn: () => toast("Export requested", { body: "We'll SMS you a secure download link." }) },
                { i: Trash2, t: "Delete my account", d: "Permanently erase your personal data. Anonymised statistics are kept.", a: "Delete account", v: "danger" as const, fn: () => setDeleteOpen(true) },
              ].map((x) => (
                <Card key={x.t} hover className="flex flex-col p-6">
                  <span className="grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary"><x.i className="size-6" /></span>
                  <h3 className="mt-4 font-bold">{x.t}</h3>
                  <p className="mt-1 flex-1 text-sm text-muted">{x.d}</p>
                  <Button variant={x.v} className="mt-5" onClick={x.fn}>{x.a}</Button>
                </Card>
              ))}
              <Card className="lg:col-span-3">
                <CardHeader title="Consent records" subtitle="Law No. 058/2021 on the Protection of Personal Data and Privacy" icon={ShieldCheck} />
                <div className="overflow-x-auto p-5">
                  <table className="w-full text-sm">
                    <thead className="text-left text-xs text-muted"><tr><th className="pb-2">Purpose</th><th className="pb-2">Status</th><th className="pb-2">Given on</th></tr></thead>
                    <tbody className="divide-y divide-line/70">
                      {[["Profile processing for recommendations", "Granted", "12 Nov 2026"], ["Anonymised analytics", "Granted", "12 Nov 2026"], ["SMS alerts", "Granted", "12 Nov 2026"], ["Share profile with employers", "Not granted", "—"]].map(([p, s, d]) => (
                        <tr key={p}><td className="py-2.5">{p}</td><td><Badge tone={s === "Granted" ? "green" : "gray"}>{s}</Badge></td><td className="text-muted">{d}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <Modal open={deleteOpen} onClose={() => setDeleteOpen(false)} title="Delete your account?">
        <p className="text-sm text-muted">This permanently deletes your profile, CV, applications and saved items within 30 days. This cannot be undone.</p>
        <Field label='Type "DELETE" to confirm' className="mt-4"><Input placeholder="DELETE" /></Field>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="outline" onClick={() => setDeleteOpen(false)}>Cancel</Button>
          <Button variant="danger" icon={Trash2} onClick={() => { setDeleteOpen(false); toast("Deletion scheduled", { kind: "warning", body: "You can cancel within 30 days." }); }}>Delete permanently</Button>
        </div>
      </Modal>
    </>
  );
}
