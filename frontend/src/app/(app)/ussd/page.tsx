"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Delete, MessageSquareText, Phone, PhoneOff, Signal, Smartphone, WifiOff, BatteryFull, Hash } from "lucide-react";
import { Badge, Card, CardHeader, PageHeader } from "@/components/ui";
import { cn } from "@/lib/utils";

type Node = { text: string; options?: Record<string, string>; end?: boolean };

const MENU: Record<string, Node> = {
  root: { text: "CareerIQ Rwanda\n1. Jobs near me\n2. My career matches\n3. Training & courses\n4. Business opportunities\n5. Market prices\n6. Ururimi / Language\n0. Exit", options: { "1": "jobs", "2": "careers", "3": "training", "4": "opps", "5": "prices", "6": "lang", "0": "exit" } },
  jobs: { text: "Jobs in Gasabo (fit):\n1. Junior Data Analyst 91%\n2. M&E Officer 86%\n3. BI Intern 82%\n9. More\n0. Back", options: { "1": "job1", "2": "job1", "3": "job1", "0": "root", "9": "jobs" } },
  job1: { text: "Junior Data Analyst\nInzira Analytics, Gasabo\nRWF 700k-1M/month\n1. Apply with my profile\n2. SMS me details\n0. Back", options: { "1": "applied", "2": "smsed", "0": "jobs" } },
  applied: { text: "Application sent! You will receive an SMS when the employer responds.", end: true },
  smsed: { text: "Job details sent by SMS. Thank you for using CareerIQ.", end: true },
  careers: { text: "Top careers for you:\n1. Data Analyst 87%\n2. M&E Officer 82%\n3. Digital Marketer 71%\n0. Back", options: { "1": "skills", "2": "skills", "3": "skills", "0": "root" } },
  skills: { text: "To improve, learn:\n- SQL (free, 6 wks)\n- Power BI (4 wks)\n1. SMS me course list\n0. Back", options: { "1": "smsed", "0": "careers" } },
  training: { text: "Courses near you:\n1. Python - TVET Kicukiro\n2. SQL - Online (free)\n3. Solar PV - IPRC\n0. Back", options: { "1": "enrol", "2": "enrol", "3": "enrol", "0": "root" } },
  enrol: { text: "Enrolment request sent. The provider will call you within 2 days.", end: true },
  opps: { text: "Opportunities (score):\n1. Data services for co-ops 82\n2. Solar cold storage 86\n3. Irrigation install 80\n0. Back", options: { "1": "smsed", "2": "smsed", "3": "smsed", "0": "root" } },
  prices: { text: "Kigali prices today (RWF/kg):\nMaize 438\nBeans 890\nTomato 600\nIrish potato 410\n0. Back", options: { "0": "root" } },
  lang: { text: "Hitamo ururimi:\n1. Ikinyarwanda\n2. English\n3. Français\n0. Back", options: { "1": "langok", "2": "langok", "3": "langok", "0": "root" } },
  langok: { text: "Ururimi rwahinduwe. Murakoze!", end: true },
  exit: { text: "Thank you for using CareerIQ Rwanda. Murakoze!", end: true },
};

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];

export default function UssdPage() {
  const [dial, setDial] = useState("");
  const [session, setSession] = useState<string | null>(null);
  const [input, setInput] = useState("");

  const press = (k: string) => (session ? setInput((v) => (v + k).slice(0, 3)) : setDial((v) => (v + k).slice(0, 12)));
  const call = () => {
    if (session) {
      const node = MENU[session];
      if (node.end) { setSession(null); setInput(""); return; }
      const next = node.options?.[input];
      setSession(next ?? session);
      setInput("");
    } else if (dial.length > 0) {
      setSession("root"); setDial("");
    }
  };
  const hang = () => { setSession(null); setInput(""); setDial(""); };
  const node = session ? MENU[session] : null;

  return (
    <>
      <PageHeader icon={Smartphone} title="USSD & SMS Access" subtitle="Every Rwandan can use CareerIQ — even on a basic phone with no internet. Try the simulator below." />
      <div className="grid items-start gap-8 lg:grid-cols-[360px_1fr]">
        {/* Phone */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mx-auto w-[320px] rounded-[2.6rem] border-[10px] border-[#0a2530] bg-[#0a2530] p-1 shadow-[0_40px_80px_-30px_rgba(14,52,67,0.7)]">
          <div className="rounded-[2rem] bg-gradient-to-b from-[#1b3a44] to-[#0f2a33] p-4">
            <div className="flex items-center justify-between px-1 text-[10px] text-white/60"><span className="flex items-center gap-1"><Signal className="size-3" />MTN RW</span><span>10:24</span><BatteryFull className="size-3.5" /></div>
            <div className="mt-3 h-[260px] overflow-hidden rounded-2xl bg-black/35 p-4 font-mono text-[13px] leading-relaxed text-secondary-soft">
              <AnimatePresence mode="wait">
                {node ? (
                  <motion.div key={session} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex h-full flex-col">
                    <p className="flex-1 whitespace-pre-line">{node.text}</p>
                    {!node.end && <p className="mt-2 border-t border-white/10 pt-2 text-white">&gt; {input}<span className="animate-pulse">_</span></p>}
                  </motion.div>
                ) : (
                  <motion.div key="dial" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex h-full flex-col items-center justify-center text-center">
                    <p className="text-[11px] text-white/40">Dial the CareerIQ code</p>
                    <p className="mt-2 min-h-[2.5rem] text-3xl tracking-widest text-white">{dial || "*XYZ#"}</p>
                    <p className="mt-4 text-[10px] text-white/40">Type any code, then press the green button</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {KEYS.map((k) => (
                <motion.button key={k} whileTap={{ scale: 0.88 }} onClick={() => press(k)} className="h-12 rounded-xl bg-white/10 text-lg font-semibold text-white transition hover:bg-white/20">{k}</motion.button>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <motion.button whileTap={{ scale: 0.9 }} onClick={call} aria-label={session ? "Send" : "Call"} className="grid h-12 place-items-center rounded-xl bg-success text-white"><Phone className="size-5" /></motion.button>
              <motion.button whileTap={{ scale: 0.9 }} onClick={() => (session ? setInput((v) => v.slice(0, -1)) : setDial((v) => v.slice(0, -1)))} aria-label="Delete" className="grid h-12 place-items-center rounded-xl bg-white/10 text-white"><Delete className="size-5" /></motion.button>
              <motion.button whileTap={{ scale: 0.9 }} onClick={hang} aria-label="End" className="grid h-12 place-items-center rounded-xl bg-error text-white"><PhoneOff className="size-5" /></motion.button>
            </div>
          </div>
        </motion.div>

        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            {[{ i: Hash, t: "USSD menu", d: "Browse jobs, careers, courses and prices on any phone" }, { i: MessageSquareText, t: "SMS alerts", d: "Matches, interviews and deadlines straight to your phone" }, { i: WifiOff, t: "Works offline", d: "No data bundle or smartphone required" }].map((x, i) => (
              <motion.div key={x.t} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.07 }}>
                <Card hover className="h-full p-5"><span className="grid size-10 place-items-center rounded-xl bg-primary text-secondary"><x.i className="size-5" /></span><p className="mt-3 font-semibold">{x.t}</p><p className="mt-1 text-sm text-muted">{x.d}</p></Card>
              </motion.div>
            ))}
          </div>
          <Card>
            <CardHeader title="SMS commands" subtitle="Send to the CareerIQ short code" icon={MessageSquareText} />
            <div className="grid gap-3 p-5 sm:grid-cols-2">
              {[["AKAZI", "Latest jobs that match you"], ["JOBS GASABO", "Jobs in a district"], ["AMAHUGURWA", "Courses near you"], ["IGICIRO MAIZE", "Today's market price"], ["AMAHIRWE", "New business opportunities"], ["STOP", "Unsubscribe from alerts"]].map(([c, d]) => (
                <div key={c} className="flex items-center gap-3 rounded-xl border border-line/70 p-3"><code className="rounded-lg bg-primary-dark px-2 py-1 text-xs font-bold text-secondary">{c}</code><span className="text-sm text-muted">{d}</span></div>
              ))}
            </div>
          </Card>
          <Card>
            <CardHeader title="Recent SMS" icon={Smartphone} />
            <div className="space-y-3 p-5">
              {["CareerIQ: 3 new jobs match you in Gasabo. Top: Junior Data Analyst (91%). Reply 1 for details.", "CareerIQ: Interview with Inzira Analytics on 24 Dec at 10:00. Reply Y to confirm.", "CareerIQ: SQL for Data Analysis (free) starts 5 Jan. Reply ENROL to join."].map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className={cn("max-w-md rounded-2xl rounded-tl-sm bg-primary-soft px-4 py-3 text-sm")}>{m}</motion.div>
              ))}
              <Badge tone="gray">Delivered via SMS gateway · 160 characters</Badge>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
