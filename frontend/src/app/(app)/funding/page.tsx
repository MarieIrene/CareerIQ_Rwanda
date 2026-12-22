"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Banknote, Building, CalendarClock, CheckCircle2, Gift, HandCoins, Handshake, Package, Rocket, Send, ShieldCheck } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { Badge, Button, Card, Chip, PageHeader, ScoreRing, StatCard } from "@/components/ui";
import { FUNDING } from "@/lib/data";

const KIND_ICON: Record<string, typeof Gift> = { Grant: Gift, Loan: Banknote, "Loan guarantee": ShieldCheck, Incubation: Rocket, "In-kind": Package, "Matching grant": Handshake };

export default function FundingPage() {
  const { toast } = useApp();
  const [kind, setKind] = useState("All");
  const list = FUNDING.filter((f) => kind === "All" || f.kind === kind).sort((a, b) => b.match - a.match);
  return (
    <>
      <PageHeader icon={HandCoins} title="Funding & Support" subtitle="Grants, loans, guarantees and incubation programmes relevant to your profile and business." />
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard accent label="Programmes matched" value={FUNDING.length} icon={HandCoins} />
        <StatCard label="Grants available" value={2} icon={Gift} />
        <StatCard label="Closing in 60 days" value={4} icon={CalendarClock} />
        <StatCard label="Applications submitted" value={1} icon={Send} />
      </div>
      <div className="no-scrollbar my-6 flex gap-2 overflow-x-auto">
        {["All", "Grant", "Loan", "Loan guarantee", "Incubation", "In-kind", "Matching grant"].map((k) => <Chip key={k} active={kind === k} onClick={() => setKind(k)}>{k}</Chip>)}
      </div>
      <motion.div layout className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence>
          {list.map((f, i) => {
            const Icon = KIND_ICON[f.kind] ?? Building;
            return (
              <motion.div layout key={f.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0, transition: { delay: i * 0.05 } }} exit={{ opacity: 0, scale: 0.95 }}>
                <Card hover className="flex h-full flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-primary to-primary-dark text-secondary"><Icon className="size-6" /></span>
                    <ScoreRing value={f.match} size={52} stroke={5} label="Eligibility match" />
                  </div>
                  <Badge tone="mint" className="mt-4 w-fit">{f.kind}</Badge>
                  <h3 className="mt-2 text-lg font-bold">{f.name}</h3>
                  <p className="text-xs text-muted">{f.provider}</p>
                  <dl className="mt-4 space-y-2 text-sm">
                    <div className="flex justify-between gap-3"><dt className="text-muted">Amount</dt><dd className="text-right font-semibold">{f.amount}</dd></div>
                    <div className="flex justify-between gap-3"><dt className="text-muted">Deadline</dt><dd className="font-semibold">{f.deadline}</dd></div>
                  </dl>
                  <p className="mt-3 flex gap-2 rounded-xl bg-canvas p-3 text-xs"><CheckCircle2 className="size-4 shrink-0 text-success" />{f.eligibility}</p>
                  <div className="mt-auto flex gap-2 pt-5">
                    <Button className="flex-1" size="sm" onClick={() => toast("Application started", { body: "Your profile details were pre-filled." })}>Apply</Button>
                    <Button variant="outline" size="sm" onClick={() => toast("Deadline reminder set", { kind: "info" })}><CalendarClock className="size-4" /></Button>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
      <p className="mt-6 text-center text-xs text-muted">Programme names and terms shown are illustrative for this prototype.</p>
    </>
  );
}
