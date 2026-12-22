"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  Bot, BriefcaseBusiness, Copy, GraduationCap, History, Lightbulb, Mic, Paperclip, Plus, RotateCcw, Send,
  Sparkles, ThumbsDown, ThumbsUp, TrendingUp, UserRound, ShieldCheck, ArrowUpRight,
} from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { Avatar, Badge, Card } from "@/components/ui";
import { USER } from "@/lib/data";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface Msg { id: number; from: "user" | "ai"; text: string; links?: { label: string; href: string }[] }

const SUGGESTIONS: Record<Lang, { icon: typeof Bot; text: string }[]> = {
  en: [
    { icon: TrendingUp, text: "Which careers are growing fastest in Rwanda?" },
    { icon: GraduationCap, text: "What should I learn to become a data analyst?" },
    { icon: Lightbulb, text: "Suggest a business I can start with RWF 1 million" },
    { icon: BriefcaseBusiness, text: "Find internships near Gasabo" },
  ],
  rw: [
    { icon: TrendingUp, text: "Ni iyihe myuga irimo gutera imbere mu Rwanda?" },
    { icon: GraduationCap, text: "Nakwiga iki kugira ngo mbe umusesenguzi w'amakuru?" },
    { icon: Lightbulb, text: "Ni ubuhe bucuruzi natangiza n'amafaranga miliyoni imwe?" },
    { icon: BriefcaseBusiness, text: "Nshakira imenyerezamwuga hafi ya Gasabo" },
  ],
  fr: [
    { icon: TrendingUp, text: "Quels métiers progressent le plus au Rwanda ?" },
    { icon: GraduationCap, text: "Que dois-je apprendre pour devenir analyste de données ?" },
    { icon: Lightbulb, text: "Quelle entreprise lancer avec 1 million RWF ?" },
    { icon: BriefcaseBusiness, text: "Trouver des stages près de Gasabo" },
  ],
};

function reply(text: string, lang: Lang): Omit<Msg, "id" | "from"> {
  const t = text.toLowerCase();
  if (/(grow|imbere|progress)/.test(t))
    return {
      text: {
        en: "Based on current vacancy trends and our 5-year forecast, the fastest-growing occupations are:\n\n1. **Solar PV Technician** — +41% (energy access programmes)\n2. **Data Analyst** — +34% (digital transformation)\n3. **Cybersecurity Specialist** — +31%\n4. **Software Developer** — +29%\n\nYour statistics background makes Data Analyst your strongest match (87% fit).",
        rw: "Dushingiye ku myanya y'akazi iriho n'iteganyamigambi ry'imyaka 5, imyuga irimo gutera imbere cyane ni:\n\n1. **Umutekinisiye w'ingufu z'izuba** — +41%\n2. **Umusesenguzi w'amakuru** — +34%\n3. **Inzobere mu mutekano w'ikoranabuhanga** — +31%\n4. **Umukoresha wa porogaramu** — +29%\n\nUbumenyi bwawe mu mibare butuma Umusesenguzi w'amakuru ari wo ukubereye cyane (87%).",
        fr: "D'après les offres actuelles et nos prévisions à 5 ans, les métiers en plus forte croissance sont :\n\n1. **Technicien solaire PV** — +41 %\n2. **Analyste de données** — +34 %\n3. **Spécialiste en cybersécurité** — +31 %\n4. **Développeur logiciel** — +29 %\n\nVotre formation en statistiques fait d'Analyste de données votre meilleur choix (87 %).",
      }[lang],
      links: [{ label: "Open forecasts", href: "/forecasts" }, { label: "My career matches", href: "/careers" }],
    };
  if (/(learn|data analyst|wiga|apprendre|analyste|musesenguzi)/.test(t))
    return {
      text: {
        en: "To reach a Data Analyst role, focus on these gaps (in order of impact):\n\n• **Data visualisation** (55 → 80) — Power BI course, 4 weeks\n• **Python** (48 → 75) — TVET Kicukiro, 10 weeks\n• **SQL** (62 → 85) — free online, 6 weeks\n\nCompleting all three would raise your fit from 87% to about 98%.",
        rw: "Kugira ngo ube Umusesenguzi w'amakuru, wibande kuri ibi:\n\n• **Kwerekana amakuru mu mashusho** (55 → 80) — Power BI, ibyumweru 4\n• **Python** (48 → 75) — TVET Kicukiro, ibyumweru 10\n• **SQL** (62 → 85) — ku buntu kuri murandasi, ibyumweru 6",
        fr: "Pour devenir Analyste de données, comblez ces écarts :\n\n• **Visualisation de données** (55 → 80) — Power BI, 4 semaines\n• **Python** (48 → 75) — TVET Kicukiro, 10 semaines\n• **SQL** (62 → 85) — gratuit en ligne, 6 semaines",
      }[lang],
      links: [{ label: "Skills gap analysis", href: "/skills-gap" }, { label: "Browse courses", href: "/training" }],
    };
  if (/(business|bucuruzi|entreprise|million|miliyoni)/.test(t))
    return {
      text: {
        en: "With about RWF 1 million and your data skills, two strong options are:\n\n1. **Data services for cooperatives & SACCOs** (Huye) — score 82, entry cost low, competition low.\n2. **Digital skills training hub** (Rusizi) — score 79, strong youth demand.\n\nYou may qualify for the *Youth Enterprise Guarantee Scheme* (up to 75% loan cover).",
        rw: "Ufite hafi miliyoni imwe n'ubumenyi mu makuru, amahirwe abiri meza ni:\n\n1. **Serivisi z'amakuru ku makoperative na SACCO** (Huye) — amanota 82.\n2. **Ikigo cyigisha ikoranabuhanga** (Rusizi) — amanota 79.",
        fr: "Avec environ 1 million RWF et vos compétences en données :\n\n1. **Services de données pour coopératives et SACCO** (Huye) — score 82.\n2. **Centre de formation numérique** (Rusizi) — score 79.",
      }[lang],
      links: [{ label: "Opportunity discovery", href: "/opportunities" }, { label: "Funding programmes", href: "/funding" }],
    };
  if (/(intern|job|akazi|imenyereza|stage|emploi)/.test(t))
    return {
      text: {
        en: "I found **3 internships and 4 jobs** within 15 km of Gasabo that fit you above 75%. The best is *Junior Data Analyst* at Inzira Analytics (91% fit, hybrid, RWF 700k–1M). Shall I set up an SMS alert for new ones?",
        rw: "Nabonye **imenyerezamwuga 3 n'akazi 4** hafi ya Gasabo bikubereye hejuru ya 75%. Akarusha ni *Junior Data Analyst* muri Inzira Analytics (91%).",
        fr: "J'ai trouvé **3 stages et 4 emplois** près de Gasabo correspondant à plus de 75 %. Le meilleur : *Junior Data Analyst* chez Inzira Analytics (91 %).",
      }[lang],
      links: [{ label: "View jobs", href: "/jobs" }],
    };
  return {
    text: {
      en: "I can help with careers, skills, jobs, training, labour market trends and business opportunities in Rwanda. Try asking about growing careers, what to learn, or business ideas for your budget.",
      rw: "Nshobora kugufasha ku myuga, ubumenyi, akazi, amahugurwa, isoko ry'umurimo n'amahirwe y'ubucuruzi mu Rwanda.",
      fr: "Je peux vous aider sur les carrières, compétences, emplois, formations, tendances du marché et opportunités d'affaires au Rwanda.",
    }[lang],
  };
}

function Rich({ text }: { text: string }) {
  return (
    <div className="space-y-2 text-sm leading-relaxed">
      {text.split("\n\n").map((para, i) => (
        <p key={i} className="whitespace-pre-line">
          {para.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((seg, j) =>
            seg.startsWith("**") ? <strong key={j} className="font-semibold">{seg.slice(2, -2)}</strong> : seg.startsWith("*") ? <em key={j}>{seg.slice(1, -1)}</em> : seg,
          )}
        </p>
      ))}
    </div>
  );
}

let seq = 1;

export default function AssistantPage() {
  const { lang, setLang, toast } = useApp();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [msgs, typing]);

  const send = (text: string) => {
    if (!text.trim() || typing) return;
    setMsgs((m) => [...m, { id: seq++, from: "user", text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMsgs((m) => [...m, { id: seq++, from: "ai", ...reply(text, lang) }]);
      setTyping(false);
    }, 1100);
  };

  const history = ["Growing careers in Kigali", "CV tips for NGOs", "Agri-business funding", "Python vs. SQL first?"];

  return (
    <div className="grid h-[calc(100vh-8.5rem)] gap-6 lg:h-[calc(100vh-7.5rem)] xl:grid-cols-[260px_1fr]">
      <Card className="hidden flex-col p-4 xl:flex">
        <button onClick={() => setMsgs([])} className="flex items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-sm font-semibold text-white hover:bg-primary-dark"><Plus className="size-4" />New conversation</button>
        <p className="mt-6 mb-2 flex items-center gap-2 px-1 text-xs font-semibold tracking-wide text-muted uppercase"><History className="size-3.5" />Recent</p>
        <ul className="space-y-1">
          {history.map((h) => <li key={h}><button onClick={() => send(h)} className="w-full truncate rounded-lg px-3 py-2 text-left text-sm text-ink/80 hover:bg-primary-soft">{h}</button></li>)}
        </ul>
        <div className="mt-auto rounded-xl border border-secondary/40 bg-secondary-soft/60 p-3 text-xs text-primary-dark">
          <p className="flex items-center gap-1.5 font-semibold"><ShieldCheck className="size-4" />Private & explainable</p>
          <p className="mt-1 text-primary-dark/80">Answers use your profile and CareerIQ data. Conversations are never shared with employers.</p>
        </div>
      </Card>

      <Card className="flex min-h-0 flex-col overflow-hidden">
        {/* header */}
        <div className="flex items-center gap-3 border-b border-line px-4 py-3 sm:px-5">
          <span className="relative grid size-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-primary-dark text-secondary">
            <Bot className="size-5" /><span className="absolute -right-0.5 -bottom-0.5 size-3 rounded-full bg-success ring-2 ring-white" />
          </span>
          <div className="flex-1"><p className="font-semibold">CareerIQ Assistant</p><p className="text-xs text-muted">AI career & market advisor</p></div>
          <div className="flex rounded-xl border border-line bg-canvas p-0.5" role="radiogroup" aria-label="Assistant language">
            {(["rw", "en", "fr"] as Lang[]).map((l) => (
              <button key={l} role="radio" aria-checked={lang === l} onClick={() => setLang(l)} className={cn("rounded-lg px-2.5 py-1 text-xs font-bold uppercase", lang === l ? "bg-primary text-white" : "text-muted")}>{l}</button>
            ))}
          </div>
          <button onClick={() => setMsgs([])} className="rounded-lg p-2 text-muted hover:bg-primary-soft" aria-label="Reset conversation"><RotateCcw className="size-4" /></button>
        </div>

        {/* messages */}
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-8">
          {msgs.length === 0 ? (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mx-auto flex max-w-2xl flex-col items-center pt-4 text-center sm:pt-10">
              <motion.span animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity }} className="relative grid size-20 place-items-center rounded-[1.6rem] bg-gradient-to-br from-primary to-primary-dark text-secondary shadow-lift">
                <span className="absolute inset-0 animate-pulse-ring rounded-[1.6rem] bg-secondary/30" />
                <Sparkles className="relative size-9" />
              </motion.span>
              <h2 className="mt-6 text-2xl font-extrabold tracking-tight">{{ en: "How can I help you today?", rw: "Nagufasha iki uyu munsi?", fr: "Comment puis-je vous aider ?" }[lang]}</h2>
              <p className="mt-2 text-sm text-muted">{{ en: "Ask about careers, skills, jobs or business opportunities.", rw: "Baza ku myuga, ubumenyi, akazi cyangwa amahirwe y'ubucuruzi.", fr: "Posez vos questions sur les carrières, compétences et opportunités." }[lang]}</p>
              <div className="mt-8 grid w-full gap-3 sm:grid-cols-2">
                {SUGGESTIONS[lang].map((s, i) => (
                  <motion.button key={s.text} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.06 }} onClick={() => send(s.text)}
                    className="group flex items-start gap-3 rounded-2xl border border-line bg-white/80 p-4 text-left text-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-soft">
                    <s.icon className="mt-0.5 size-4 shrink-0 text-primary" /><span className="flex-1">{s.text}</span><ArrowUpRight className="size-4 text-muted opacity-0 transition-opacity group-hover:opacity-100" />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : (
            <div className="mx-auto max-w-3xl space-y-6">
              <AnimatePresence initial={false}>
                {msgs.map((m) => (
                  <motion.div key={m.id} initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} className={cn("flex gap-3", m.from === "user" && "flex-row-reverse")}>
                    {m.from === "ai" ? <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-secondary"><Bot className="size-4" /></span> : <Avatar initials={USER.initials} />}
                    <div className={cn("max-w-[85%]", m.from === "user" && "text-right")}>
                      <div className={cn("inline-block rounded-2xl px-4 py-3 text-left", m.from === "user" ? "rounded-tr-sm bg-primary text-white" : "rounded-tl-sm border border-line bg-white shadow-soft")}>
                        <Rich text={m.text} />
                      </div>
                      {m.links && (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {m.links.map((l) => <Link key={l.href} href={l.href} className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary-soft px-3 py-1 text-xs font-semibold text-primary hover:bg-primary hover:text-white">{l.label}<ArrowUpRight className="size-3" /></Link>)}
                        </div>
                      )}
                      {m.from === "ai" && (
                        <div className="mt-1.5 flex gap-1 text-muted">
                          {[{ i: Copy, l: "Copy", f: () => { navigator.clipboard?.writeText(m.text); toast("Copied", { kind: "info" }); } }, { i: ThumbsUp, l: "Helpful", f: () => toast("Thanks for the feedback") }, { i: ThumbsDown, l: "Not helpful", f: () => toast("Thanks — we'll improve", { kind: "info" }) }].map((b) => (
                            <button key={b.l} onClick={b.f} aria-label={b.l} className="rounded-md p-1.5 hover:bg-primary-soft hover:text-primary"><b.i className="size-3.5" /></button>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {typing && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
                  <span className="grid size-9 place-items-center rounded-xl bg-primary text-secondary"><Bot className="size-4" /></span>
                  <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm border border-line bg-white px-4 py-3">
                    {[0, 1, 2].map((i) => <motion.span key={i} className="size-2 rounded-full bg-primary/60" animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }} transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }} />)}
                  </div>
                </motion.div>
              )}
              <div ref={endRef} />
            </div>
          )}
        </div>

        {/* composer */}
        <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="border-t border-line p-3 sm:p-4">
          <div className="mx-auto flex max-w-3xl items-end gap-2 rounded-2xl border border-line bg-white p-2 shadow-soft transition focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10">
            <button type="button" className="rounded-xl p-2 text-muted hover:bg-primary-soft hover:text-primary" aria-label="Attach CV" onClick={() => toast("Attach your CV for personalised feedback", { kind: "info" })}><Paperclip className="size-5" /></button>
            <textarea
              rows={1} value={input} onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }}
              placeholder={{ en: "Ask anything about careers or markets…", rw: "Baza ikibazo cyose…", fr: "Posez votre question…" }[lang]}
              className="max-h-32 min-h-[40px] flex-1 resize-none bg-transparent py-2 text-sm outline-none placeholder:text-muted"
            />
            <button type="button" className="rounded-xl p-2 text-muted hover:bg-primary-soft hover:text-primary" aria-label="Voice input" onClick={() => toast("Listening… (voice input)", { kind: "info" })}><Mic className="size-5" /></button>
            <motion.button whileTap={{ scale: 0.9 }} type="submit" disabled={!input.trim() || typing} aria-label="Send" className="grid size-10 place-items-center rounded-xl bg-primary text-white transition disabled:opacity-40">
              <Send className="size-4" />
            </motion.button>
          </div>
          <p className="mt-2 flex items-center justify-center gap-1.5 text-center text-[11px] text-muted">
            <Badge tone="gray" icon={UserRound}>Personalised</Badge> AI can make mistakes — check important decisions with a career counsellor.
          </p>
        </form>
      </Card>
    </div>
  );
}
