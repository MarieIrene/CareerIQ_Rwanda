"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer, Tooltip } from "recharts";
import { ArrowRight, CalendarRange, CheckCircle2, Clock, GraduationCap, Route, Target, TriangleAlert, Star } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { Badge, Button, Card, CardHeader, PageHeader, Progress, ScoreRing, Select, StatCard } from "@/components/ui";
import { ChartCard, ChartTooltip, SERIES } from "@/components/charts";
import { COURSES, OCCUPATIONS, careerFit, userLevel } from "@/lib/data";
import { fmtRWF } from "@/lib/utils";

export default function SkillsGapPage() {
  const { toast } = useApp();
  const [target, setTarget] = useState("data-analyst");
  const occ = OCCUPATIONS.find((o) => o.id === target)!;

  const rows = useMemo(() => occ.skills.map((s) => ({ skill: s.name, required: s.level, you: userLevel(s.name), gap: Math.max(0, s.level - userLevel(s.name)) })), [occ]);
  const gaps = rows.filter((r) => r.gap > 0).sort((a, b) => b.gap - a.gap);
  const met = rows.length - gaps.length;
  const weeks = gaps.reduce((a, g) => a + Math.ceil(g.gap / 8), 0);

  return (
    <>
      <PageHeader icon={Target} title="Skills Gap Analysis" subtitle="Compare your skills with a target occupation and get a personalised learning path."
        actions={<div className="w-64"><Select value={target} onChange={(e) => setTarget(e.target.value)} aria-label="Target occupation">{OCCUPATIONS.map((o) => <option key={o.id} value={o.id}>{o.title}</option>)}</Select></div>} />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard accent label="Readiness for role" value={careerFit(occ)} suffix="%" icon={Target} />
        <StatCard label="Skills met" value={met} suffix={` / ${rows.length}`} icon={CheckCircle2} />
        <StatCard label="Skills to develop" value={gaps.length} icon={TriangleAlert} />
        <StatCard label="Est. time to close" value={weeks} suffix=" weeks" icon={Clock} hint="At ~5 hrs/week" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-5">
        <ChartCard className="xl:col-span-3" title={`You vs. ${occ.title}`} subtitle="Proficiency, 0–100" icon={Target} height={340}
          legend={[{ label: "Required", color: SERIES[0] }, { label: "You", color: SERIES[1] }]}
          table={{ columns: ["Skill", "Required", "You", "Gap"], rows: rows.map((r) => [r.skill, r.required, r.you, r.gap]) }}>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={rows} outerRadius="72%">
              <PolarGrid stroke="rgb(22 78 99 / 0.12)" />
              <PolarAngleAxis dataKey="skill" tick={{ fill: "#0b2f3b", fontSize: 11 }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Radar name="Required" dataKey="required" stroke={SERIES[0]} fill={SERIES[0]} fillOpacity={0.12} strokeWidth={2} />
              <Radar name="You" dataKey="you" stroke={SERIES[1]} fill={SERIES[1]} fillOpacity={0.22} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </ChartCard>

        <Card className="xl:col-span-2">
          <CardHeader title="Priority gaps" subtitle="Biggest impact on your fit score first" icon={TriangleAlert} />
          <ul className="space-y-4 p-5">
            {gaps.length === 0 && <li className="text-sm text-success">You meet every requirement for this role 🎉</li>}
            {gaps.map((g, i) => (
              <motion.li key={g.skill} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold">{g.skill}</span>
                  <Badge tone={g.gap > 30 ? "red" : g.gap > 15 ? "amber" : "teal"}>−{g.gap} pts</Badge>
                </div>
                <Progress value={(g.you / g.required) * 100} className="mt-2" tone={g.gap > 30 ? "error" : "primary"} label={`${g.skill} progress`} />
              </motion.li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader title="Your learning path" subtitle="Courses sequenced to close your gaps fastest" icon={Route} action={<Button size="sm" icon={CalendarRange} onClick={() => toast("Learning plan saved", { body: "We'll remind you weekly by SMS." })}>Save plan</Button>} />
        <ol className="relative m-5 space-y-4 border-l-2 border-dashed border-primary/25 pl-8">
          {gaps.map((g, i) => {
            const c = COURSES.find((x) => x.skill === g.skill);
            return (
              <motion.li key={g.skill} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="relative">
                <span className="absolute top-3 -left-[45px] grid size-7 place-items-center rounded-full bg-primary text-xs font-bold text-white ring-4 ring-canvas">{i + 1}</span>
                <Card hover className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary-soft text-primary"><GraduationCap className="size-5" /></span>
                  <div className="flex-1">
                    <p className="font-semibold">{c?.title ?? `${g.skill} — short course`}</p>
                    <p className="text-xs text-muted">{c ? `${c.provider} · ${c.duration} · ${c.type}` : "Self-paced online · 3 weeks"}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    {c && <span className="flex items-center gap-1 text-xs text-muted"><Star className="size-3.5 fill-amber-400 text-amber-400" />{c.rating}</span>}
                    <Badge tone={!c || c.cost === 0 ? "green" : "teal"}>{!c || c.cost === 0 ? "Free" : fmtRWF(c.cost)}</Badge>
                    <ScoreRing value={Math.min(99, careerFit(occ) + (i + 1) * 4)} size={42} stroke={4} label="Fit after course" />
                    <Button size="sm" iconRight={ArrowRight} onClick={() => toast("Enrolment request sent")}>Enrol</Button>
                  </div>
                </Card>
              </motion.li>
            );
          })}
        </ol>
      </Card>
    </>
  );
}
