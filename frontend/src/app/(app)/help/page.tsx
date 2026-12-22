"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  BookOpen, ChevronDown, LifeBuoy, Mail, MessageCircle, Phone, PlayCircle, Search, Send, ShieldCheck,
  Smartphone, UserRound, BriefcaseBusiness, Lightbulb, Clock,
} from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { Button, Card, CardHeader, Field, LinkButton, PageHeader, Select } from "@/components/ui";
import { cn } from "@/lib/utils";

const TOPICS = [
  { i: UserRound, t: "Account & profile", n: 12 }, { i: BriefcaseBusiness, t: "Jobs & applications", n: 18 }, { i: Lightbulb, t: "Opportunities & business", n: 9 },
  { i: Smartphone, t: "USSD & SMS", n: 7 }, { i: ShieldCheck, t: "Privacy & data", n: 10 }, { i: PlayCircle, t: "Video tutorials", n: 14 },
];

const FAQS = [
  { q: "How is my fit score calculated?", a: "It combines how well your skills match the requirements (70%) with current market demand (30%). Gender, age and home district are never used to rank you." },
  { q: "How do I verify my phone number?", a: "During registration we send a 6-digit code by SMS. Enter it within 10 minutes. You can request a new code from the verification screen." },
  { q: "Can I use CareerIQ without internet?", a: "Yes — dial the USSD code on any phone or use SMS commands. The Android app also keeps saved content available offline." },
  { q: "How do I delete my data?", a: "Go to My Profile → Privacy & data → Delete my account. Your data is erased within 30 days; anonymised statistics are kept." },
  { q: "How do I pay for Premium?", a: "Go to Settings → Upgrade and pay with MTN Mobile Money or Airtel Money. You'll approve the payment on your phone with your PIN." },
];

export default function HelpPage() {
  const { toast } = useApp();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      <Card className="relative mb-8 overflow-hidden border-primary-dark bg-gradient-to-br from-primary to-primary-dark px-6 py-12 text-center text-white">
        <div className="bg-grid-light absolute inset-0" />
        <div className="absolute -bottom-20 left-1/4 size-72 animate-float rounded-full bg-secondary/25 blur-3xl" />
        <div className="relative mx-auto max-w-xl">
          <LifeBuoy className="mx-auto size-10 text-secondary" />
          <h1 className="mt-4 text-3xl font-extrabold">How can we help?</h1>
          <p className="mt-2 text-white/70">Search guides in Kinyarwanda, English and French.</p>
          <div className="relative mt-6"><Search className="absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted" /><input placeholder="e.g. how to apply for a job" className="h-14 w-full rounded-2xl border-0 bg-white pr-4 pl-12 text-ink shadow-lift outline-none focus:ring-4 focus:ring-secondary/40" /></div>
        </div>
      </Card>

      <PageHeader title="Browse topics" />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        {TOPICS.map((t, i) => (
          <motion.div key={t.t} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card hover className="h-full cursor-pointer p-5 text-center">
              <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary"><t.i className="size-6" /></span>
              <p className="mt-3 text-sm font-semibold">{t.t}</p><p className="text-xs text-muted">{t.n} articles</p>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_400px]">
        <Card>
          <CardHeader title="Frequently asked questions" icon={BookOpen} />
          <div className="space-y-2 p-5">
            {FAQS.map((f, i) => (
              <div key={f.q} className={cn("rounded-xl border transition-colors", open === i ? "border-primary/30 bg-primary-soft/30" : "border-line")}>
                <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold">{f.q}<ChevronDown className={cn("size-4 shrink-0 text-primary transition-transform", open === i && "rotate-180")} /></button>
                <AnimatePresence initial={false}>{open === i && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden px-4 pb-4 text-sm text-muted">{f.a}</motion.p>}</AnimatePresence>
              </div>
            ))}
          </div>
        </Card>
        <div className="space-y-6">
          <Card>
            <CardHeader title="Contact support" icon={MessageCircle} />
            <form className="space-y-3 p-5" onSubmit={(e) => { e.preventDefault(); toast("Message sent", { body: "We usually reply within 24 hours." }); }}>
              <Field label="Topic"><Select><option>Account</option><option>Jobs</option><option>Payments</option><option>Data & privacy</option><option>Other</option></Select></Field>
              <Field label="Message"><textarea required rows={4} className="w-full rounded-xl border border-line bg-white/80 p-3 text-sm focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-none" /></Field>
              <Button type="submit" className="w-full" icon={Send}>Send message</Button>
            </form>
          </Card>
          <Card className="p-5">
            <div className="space-y-3 text-sm">
              <p className="flex items-center gap-3"><Phone className="size-4 text-primary" />Toll-free helpline (demo)</p>
              <p className="flex items-center gap-3"><Mail className="size-4 text-primary" />support@careeriq.example</p>
              <p className="flex items-center gap-3"><Clock className="size-4 text-primary" />Mon–Fri 8:00–17:00 CAT</p>
            </div>
            <LinkButton href="/assistant" variant="secondary" className="mt-4 w-full">Ask the AI assistant</LinkButton>
          </Card>
        </div>
      </div>
    </>
  );
}
