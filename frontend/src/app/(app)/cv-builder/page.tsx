"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Download, FileText, FileUp, Languages, LayoutTemplate, Mail, MapPin, Phone, Sparkles, Wand2, CheckCircle2, Lightbulb } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { Badge, Button, Card, CardHeader, Chip, PageHeader, Toggle } from "@/components/ui";
import { USER } from "@/lib/data";
import { cn } from "@/lib/utils";

const TEMPLATES = [
  { id: "modern", name: "Modern", premium: false },
  { id: "classic", name: "Classic", premium: false },
  { id: "minimal", name: "Minimal", premium: true },
] as const;
type T = (typeof TEMPLATES)[number]["id"];

export default function CvBuilderPage() {
  const { toast } = useApp();
  const [tpl, setTpl] = useState<T>("modern");
  const [lang, setLang] = useState("English");
  const [sections, setSections] = useState({ summary: true, skills: true, experience: true, education: true, languages: true, references: false });
  const [summary, setSummary] = useState("Statistics graduate with hands-on survey and data analysis experience. Skilled in Excel, SQL and statistical reporting; eager to turn data into decisions for agriculture and public policy.");

  const modern = tpl === "modern";
  return (
    <>
      <PageHeader icon={FileText} title="CV Builder" subtitle="Generate a professional CV from your profile in one click — or upload your existing CV."
        actions={<>
          <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-line bg-white/70 px-4 text-sm font-semibold hover:bg-white">
            <FileUp className="size-4" /> Upload CV<input type="file" accept=".pdf,.doc,.docx" className="sr-only" onChange={() => toast("CV uploaded", { body: "We extracted 12 skills and 2 roles into your profile." })} />
          </label>
          <Button icon={Download} onClick={() => window.print()}>Download PDF</Button>
        </>} />

      <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
        <div className="space-y-6">
          <Card>
            <CardHeader title="Template" icon={LayoutTemplate} />
            <div className="grid grid-cols-3 gap-3 p-5">
              {TEMPLATES.map((t) => (
                <button key={t.id} onClick={() => setTpl(t.id)} aria-pressed={tpl === t.id}
                  className={cn("group relative rounded-xl border p-2 text-xs font-semibold transition-all", tpl === t.id ? "border-primary ring-2 ring-primary/20" : "border-line hover:border-primary/40")}>
                  <div className="aspect-[3/4] overflow-hidden rounded-md bg-canvas p-1.5">
                    <div className={cn("h-3 rounded-sm", t.id === "modern" ? "bg-primary" : t.id === "classic" ? "bg-ink/70" : "bg-line")} />
                    {[...Array(5)].map((_, i) => <div key={i} className="mt-1.5 h-1 rounded-sm bg-line" style={{ width: `${90 - i * 12}%` }} />)}
                  </div>
                  <span className="mt-2 block">{t.name}</span>
                  {t.premium && <span className="absolute top-1 right-1 rounded bg-secondary px-1 text-[9px] font-bold text-primary-dark">PRO</span>}
                </button>
              ))}
            </div>
          </Card>
          <Card>
            <CardHeader title="Sections" icon={CheckCircle2} />
            <ul className="space-y-3 p-5">
              {(Object.keys(sections) as (keyof typeof sections)[]).map((k) => (
                <li key={k} className="flex items-center justify-between text-sm capitalize">
                  {k}<Toggle label={`Show ${k}`} checked={sections[k]} onChange={(v) => setSections({ ...sections, [k]: v })} />
                </li>
              ))}
            </ul>
          </Card>
          <Card>
            <CardHeader title="Language" icon={Languages} />
            <div className="flex flex-wrap gap-2 p-5">
              {["English", "Kinyarwanda", "Français"].map((l) => <Chip key={l} active={lang === l} onClick={() => setLang(l)}>{l}</Chip>)}
            </div>
          </Card>
          <Card className="border-secondary/50 bg-gradient-to-br from-secondary-soft/70 to-white">
            <CardHeader title="AI suggestions" icon={Sparkles} />
            <ul className="space-y-3 p-5 text-sm">
              {["Quantify impact: “Collected data from 1,200 households”.", "Add “Power BI” — requested in 62% of matching vacancies.", "Lead with your strongest skill: Statistics."].map((s) => (
                <li key={s} className="flex gap-2"><Lightbulb className="mt-0.5 size-4 shrink-0 text-primary" />{s}</li>
              ))}
            </ul>
            <div className="px-5 pb-5">
              <Button variant="primary" icon={Wand2} className="w-full" onClick={() => { setSummary("Results-driven statistics graduate who collected and analysed data from 1,200+ households. Proficient in Excel, SQL and statistical reporting, turning evidence into practical decisions for agriculture and public policy."); toast("Summary improved by AI"); }}>
                Improve my summary
              </Button>
            </div>
          </Card>
        </div>

        {/* Preview */}
        <motion.div key={tpl} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="mx-auto w-full max-w-[820px]">
          <div className="mb-3 flex items-center justify-between"><Badge tone="mint">Live preview · {lang}</Badge><span className="text-xs text-muted">A4 · auto-saved</span></div>
          <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-lift">
            <div className={cn("grid", modern ? "md:grid-cols-[240px_1fr]" : "")}>
              {modern ? (
                <aside className="bg-gradient-to-b from-primary to-primary-dark p-7 text-white">
                  <div className="grid size-20 place-items-center rounded-full bg-white/15 text-2xl font-bold">{USER.initials}</div>
                  <h2 className="mt-4 text-xl font-bold">{USER.name}</h2>
                  <p className="text-sm text-secondary">Data Analyst</p>
                  <div className="mt-6 space-y-2 text-xs text-white/80">
                    <p className="flex items-center gap-2"><Phone className="size-3.5" />{USER.phone}</p>
                    <p className="flex items-center gap-2"><Mail className="size-3.5" />{USER.email}</p>
                    <p className="flex items-center gap-2"><MapPin className="size-3.5" />{USER.district}, Kigali</p>
                  </div>
                  {sections.skills && (
                    <div className="mt-8">
                      <p className="text-xs font-bold tracking-wider text-secondary uppercase">Skills</p>
                      <div className="mt-3 space-y-2.5">
                        {USER.skills.slice(0, 6).map((s) => (
                          <div key={s.name}><p className="text-xs">{s.name}</p><div className="mt-1 h-1 rounded-full bg-white/15"><div className="h-full rounded-full bg-secondary" style={{ width: `${s.level}%` }} /></div></div>
                        ))}
                      </div>
                    </div>
                  )}
                  {sections.languages && (
                    <div className="mt-8"><p className="text-xs font-bold tracking-wider text-secondary uppercase">Languages</p><p className="mt-2 text-xs text-white/80">Kinyarwanda (native) · English (fluent) · French (basic)</p></div>
                  )}
                </aside>
              ) : (
                <header className="border-b border-line p-7 text-center">
                  <h2 className={cn("text-2xl font-bold", tpl === "classic" ? "font-serif" : "")}>{USER.name}</h2>
                  <p className="text-sm text-primary">Data Analyst</p>
                  <p className="mt-2 text-xs text-muted">{USER.phone} · {USER.email} · {USER.district}, Kigali</p>
                </header>
              )}
              <div className={cn("space-y-6 p-7", tpl === "classic" && "font-serif")}>
                {sections.summary && (
                  <section><h3 className="border-b border-line pb-1 text-sm font-bold tracking-wider text-primary uppercase">Profile</h3><p className="mt-2 text-sm leading-relaxed text-ink/90">{summary}</p></section>
                )}
                {sections.experience && (
                  <section>
                    <h3 className="border-b border-line pb-1 text-sm font-bold tracking-wider text-primary uppercase">Experience</h3>
                    {USER.experience.map((e) => (
                      <div key={e.role} className="mt-3">
                        <div className="flex flex-wrap justify-between gap-2"><p className="font-semibold">{e.role}</p><p className="text-xs text-muted">{e.period}</p></div>
                        <p className="text-xs text-muted">{e.org} · {e.place}</p>
                        <ul className="mt-1 list-disc pl-5 text-sm text-ink/85"><li>Collected and cleaned survey data using digital tools.</li><li>Produced weekly summary reports for supervisors.</li></ul>
                      </div>
                    ))}
                  </section>
                )}
                {sections.education && (
                  <section>
                    <h3 className="border-b border-line pb-1 text-sm font-bold tracking-wider text-primary uppercase">Education</h3>
                    <div className="mt-3 flex flex-wrap justify-between gap-2"><p className="font-semibold">BSc Applied Statistics</p><p className="text-xs text-muted">2021 – 2025</p></div>
                    <p className="text-xs text-muted">{USER.institution}</p>
                  </section>
                )}
                {!modern && sections.skills && (
                  <section><h3 className="border-b border-line pb-1 text-sm font-bold tracking-wider text-primary uppercase">Skills</h3><p className="mt-2 text-sm">{USER.skills.slice(0, 8).map((s) => s.name).join(" · ")}</p></section>
                )}
                {sections.references && (
                  <section><h3 className="border-b border-line pb-1 text-sm font-bold tracking-wider text-primary uppercase">References</h3><p className="mt-2 text-sm text-muted">Available on request.</p></section>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
}
