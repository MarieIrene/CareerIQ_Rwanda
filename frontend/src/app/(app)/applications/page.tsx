"use client";

import { motion } from "motion/react";
import { Bookmark, CalendarClock, CheckCircle2, Handshake, KanbanSquare, Send, Star, XCircle, ListChecks } from "lucide-react";
import { Badge, Card, PageHeader, StatCard } from "@/components/ui";
import { APPLICATIONS } from "@/lib/data";
import { cn } from "@/lib/utils";

const COLUMNS = [
  { id: "Saved", icon: Bookmark, tone: "bg-slate-400" },
  { id: "Applied", icon: Send, tone: "bg-series-1" },
  { id: "Shortlisted", icon: ListChecks, tone: "bg-series-4" },
  { id: "Interview", icon: CalendarClock, tone: "bg-series-5" },
  { id: "Offer", icon: Handshake, tone: "bg-success" },
  { id: "Not selected", icon: XCircle, tone: "bg-error" },
] as const;

export default function ApplicationsPage() {
  return (
    <>
      <PageHeader icon={KanbanSquare} title="Application Tracker" subtitle="Follow every application from saved to offer. Status updates also arrive by SMS." />
      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard label="Total applications" value={APPLICATIONS.length} icon={Send} />
        <StatCard label="Response rate" value={67} suffix="%" icon={CheckCircle2} trend={9} />
        <StatCard label="Interviews" value={1} icon={CalendarClock} hint="Next: 24 Dec, 10:00" />
        <StatCard accent label="Offers" value={1} icon={Star} />
      </div>
      <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0">
        {COLUMNS.map((col, ci) => {
          const items = APPLICATIONS.filter((a) => a.stage === col.id);
          return (
            <motion.div key={col.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: ci * 0.06 }} className="w-72 shrink-0">
              <div className="mb-3 flex items-center gap-2 px-1">
                <span className={cn("size-2.5 rounded-full", col.tone)} />
                <col.icon className="size-4 text-muted" />
                <p className="text-sm font-semibold">{col.id}</p>
                <span className="ml-auto rounded-full bg-white px-2 text-xs font-bold text-muted ring-1 ring-line">{items.length}</span>
              </div>
              <div className="min-h-[200px] space-y-3 rounded-2xl border border-dashed border-line bg-white/40 p-2.5">
                {items.map((a) => (
                  <Card key={a.id} hover className="cursor-grab p-4 active:cursor-grabbing">
                    <p className="font-semibold leading-snug">{a.job}</p>
                    <p className="text-xs text-muted">{a.company}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <Badge tone={col.id === "Offer" ? "green" : col.id === "Not selected" ? "red" : col.id === "Interview" ? "amber" : "teal"} icon={col.icon}>{col.id}</Badge>
                      <span className="text-[11px] text-muted">{a.date}</span>
                    </div>
                  </Card>
                ))}
                {!items.length && <p className="py-8 text-center text-xs text-muted">Nothing here yet</p>}
              </div>
            </motion.div>
          );
        })}
      </div>
    </>
  );
}
