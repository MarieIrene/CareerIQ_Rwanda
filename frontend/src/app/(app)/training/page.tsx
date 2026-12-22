"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Award, BookOpen, Clock, GraduationCap, Languages, Laptop, MapPin, Search, Sparkles, Star, Users, Wrench, School, Presentation } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { Badge, Button, Card, Chip, Input, PageHeader, StatCard } from "@/components/ui";
import { COURSES, USER } from "@/lib/data";
import { cn, fmtRWF } from "@/lib/utils";

const TYPE_ICON = { Online: Laptop, TVET: Wrench, University: School, Bootcamp: Sparkles, Workshop: Presentation } as const;

export default function TrainingPage() {
  const { toast } = useApp();
  const [type, setType] = useState("All");
  const [free, setFree] = useState(false);
  const [q, setQ] = useState("");
  const gapSkills = ["SQL", "Python", "Data visualisation", "Git"];
  const list = COURSES.filter((c) => (type === "All" || c.type === type) && (!free || c.cost === 0) && (c.title + c.skill).toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <PageHeader icon={GraduationCap} title="Training & Courses" subtitle="Programmes from TVET centres, universities and online partners that close your skill gaps." />
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard label="Recommended for you" value={list.filter((c) => gapSkills.includes(c.skill)).length} icon={Sparkles} />
        <StatCard label="Free programmes" value={COURSES.filter((c) => c.cost === 0).length} icon={Award} />
        <StatCard label="Training providers" value={146} icon={School} hint="TVET, universities, online" />
        <StatCard label="Learners enrolled (2026)" value={38420} icon={Users} trend={14} />
      </div>

      <Card className="my-6 p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="flex-1"><Input icon={Search} placeholder="Search courses or skills…" value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {["All", "Online", "TVET", "University", "Bootcamp", "Workshop"].map((t) => <Chip key={t} active={type === t} onClick={() => setType(t)}>{t}</Chip>)}
            <Chip active={free} onClick={() => setFree(!free)} icon={Award}>Free only</Chip>
          </div>
        </div>
      </Card>

      <motion.div layout className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        <AnimatePresence>
          {list.map((c, i) => {
            const Icon = TYPE_ICON[c.type as keyof typeof TYPE_ICON] ?? BookOpen;
            const rec = gapSkills.includes(c.skill);
            return (
              <motion.div key={c.id} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0, transition: { delay: i * 0.04 } }} exit={{ opacity: 0, scale: 0.95 }}>
                <Card hover className="group flex h-full flex-col overflow-hidden">
                  <div className={cn("relative h-28 overflow-hidden bg-gradient-to-br p-4", i % 3 === 0 ? "from-primary to-[#0e7490]" : i % 3 === 1 ? "from-[#0e7490] to-[#14b8a6]" : "from-primary-dark to-primary")}>
                    <div className="bg-grid-light absolute inset-0" />
                    <Icon className="absolute -right-3 -bottom-3 size-24 text-white/10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-8deg]" />
                    <div className="relative flex gap-1.5">
                      <Badge tone="dark">{c.type}</Badge>
                      {rec && <Badge tone="mint" icon={Sparkles}>Closes your gap</Badge>}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-bold leading-snug">{c.title}</h3>
                    <p className="mt-1 flex items-center gap-1 text-xs text-muted"><MapPin className="size-3" />{c.provider}</p>
                    <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
                      <span className="flex items-center gap-1"><Clock className="size-3.5" />{c.duration}</span>
                      <span className="flex items-center gap-1"><Languages className="size-3.5" />{c.language}</span>
                      <span className="flex items-center gap-1"><Star className="size-3.5 fill-amber-400 text-amber-400" />{c.rating}</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5"><Badge tone="gray">{c.level}</Badge>{c.certified && <Badge tone="green" icon={Award}>Certificate</Badge>}</div>
                    <div className="mt-auto flex items-center justify-between pt-5">
                      <span className="text-lg font-extrabold text-primary">{c.cost === 0 ? "Free" : fmtRWF(c.cost)}</span>
                      <Button size="sm" onClick={() => toast(`Enrolment request sent`, { body: `${c.provider} will contact ${USER.name.split(" ")[0]} by SMS.` })}>Enrol</Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
