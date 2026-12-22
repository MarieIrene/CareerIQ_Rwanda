"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import {
  ArrowRight, BarChart3, Bot, BriefcaseBusiness, Building2, Check, ChevronDown, Compass, Database,
  Eye, FileSearch, Fingerprint, Gauge, Globe, GraduationCap, HandCoins, Landmark, Languages, LineChart,
  Lightbulb, Lock, MapPin, MessageSquareText, PlayCircle, Radar, Scale, School, ShieldCheck, Smartphone,
  Sparkles, Store, Target, Telescope, TrendingUp, UserRound, Users, Wifi, WifiOff, Zap, Star, Quote,
} from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { Navbar } from "@/components/landing/navbar";
import { Logo } from "@/components/logo";
import { Badge, CountUp, LinkButton, Reveal, ScoreRing } from "@/components/ui";
import { cn } from "@/lib/utils";

const spark = [12, 18, 15, 22, 28, 26, 34, 40, 38, 47, 52, 58].map((v, i) => ({ i, v }));

/* ================================================================ Hero */
function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 600], [0, -80]);
  const y2 = useTransform(scrollY, [0, 600], [0, -140]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-[#0e5f73] pt-32 pb-24 text-white sm:pt-40 lg:pb-32">
      <div className="bg-grid-light absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="absolute top-20 -left-32 size-[420px] animate-float-slow rounded-full bg-secondary/25 blur-[110px]" />
      <div className="absolute -right-20 bottom-0 size-[380px] animate-float rounded-full bg-[#0ea5e9]/25 blur-[110px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-secondary-soft backdrop-blur">
              <span className="relative flex size-2"><span className="absolute inset-0 animate-ping rounded-full bg-secondary" /><span className="relative size-2 rounded-full bg-secondary" /></span>
              Opportunity Intelligence for Rwanda
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl lg:text-[3.6rem]"
          >
            Smarter careers.<br />
            Stronger businesses.<br />
            <span className="text-gradient-light">Powered by data &amp; AI.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            CareerIQ Rwanda brings together labour market data, economic indicators and AI forecasting to help job seekers,
            students, entrepreneurs, institutions and policymakers make better decisions — in Kinyarwanda, English and French.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }} className="mt-8 flex flex-wrap gap-3">
            <LinkButton href="/register" variant="mint" size="lg" iconRight={ArrowRight}>Create free account</LinkButton>
            <LinkButton href="/dashboard" size="lg" className="border border-white/20 bg-white/10 text-white backdrop-blur hover:bg-white/20" icon={PlayCircle}>Explore live demo</LinkButton>
          </motion.div>
          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }} className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
            {[{ i: Smartphone, t: "Web, Android, USSD & SMS" }, { i: Languages, t: "3 languages" }, { i: ShieldCheck, t: "Privacy-first" }].map((x) => (
              <li key={x.t} className="flex items-center gap-2"><x.i className="size-4 text-secondary" />{x.t}</li>
            ))}
          </motion.ul>
        </div>

        {/* Floating product preview */}
        <div className="relative mx-auto h-[440px] w-full max-w-[540px] sm:h-[480px]">
          <motion.div style={{ y: y1 }} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="glass absolute inset-x-4 top-6 rounded-3xl border border-white/40 p-5 text-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)] sm:inset-x-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-muted">Your top career match</p>
                <p className="text-lg font-bold">Data Analyst <span className="text-xs font-medium text-muted">ISCO 2511</span></p>
              </div>
              <ScoreRing value={87} size={58} />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[{ k: "Demand", v: "Very high" }, { k: "Salary", v: "650k–1.6M" }, { k: "5-yr growth", v: "+34%" }].map((s) => (
                <div key={s.k} className="rounded-xl bg-primary-soft/70 px-2 py-2.5">
                  <p className="text-[10px] font-semibold text-muted uppercase">{s.k}</p>
                  <p className="text-sm font-bold text-primary">{s.v}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 h-24">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={spark} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="hero-a" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#14b8a6" stopOpacity={0.45} />
                      <stop offset="1" stopColor="#14b8a6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="v" stroke="#164e63" strokeWidth={2} fill="url(#hero-a)" animationDuration={1800} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[11px] text-muted">Vacancies for data roles, last 12 months (demo)</p>
          </motion.div>

          <motion.div style={{ y: y2 }} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.5 }}
            className="absolute right-0 bottom-10 w-60 animate-float rounded-2xl border border-white/50 bg-white p-4 text-ink shadow-lift sm:w-64">
            <div className="flex items-center gap-2">
              <span className="grid size-8 place-items-center rounded-lg bg-secondary-soft text-primary"><Lightbulb className="size-4" /></span>
              <p className="text-xs font-bold">New opportunity</p>
              <Badge tone="green" className="ml-auto">92</Badge>
            </div>
            <p className="mt-2 text-sm font-semibold leading-snug">Solar cold storage for horticulture</p>
            <p className="mt-1 flex items-center gap-1 text-xs text-muted"><MapPin className="size-3" /> Nyagatare · Eastern</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.7 }}
            className="absolute bottom-0 left-0 w-56 animate-float-slow rounded-2xl border border-white/20 bg-primary-dark/80 p-4 shadow-lift backdrop-blur-xl sm:w-60">
            <div className="flex items-center gap-2 text-secondary"><Bot className="size-4" /><span className="text-xs font-bold">AI Assistant</span></div>
            <p className="mt-2 text-xs leading-relaxed text-white/85">“Learning SQL and Power BI could raise your fit for 14 open roles in Kigali.”</p>
          </motion.div>
        </div>
      </div>

      <svg className="absolute right-0 bottom-0 left-0 text-canvas" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
        <path fill="currentColor" d="M0,64 C240,16 480,0 720,24 C960,48 1200,80 1440,40 L1440,80 L0,80 Z" />
      </svg>
    </section>
  );
}

/* ================================================================ Integrations marquee */
function Integrations() {
  const items = [
    { i: Database, t: "NISR Labour Force Survey" }, { i: Landmark, t: "MIFOTRA" }, { i: Building2, t: "RDB business registry" },
    { i: Fingerprint, t: "NIDA ID verification" }, { i: BriefcaseBusiness, t: "National job portals" }, { i: HandCoins, t: "MTN MoMo" },
    { i: HandCoins, t: "Airtel Money" }, { i: MessageSquareText, t: "SMS / USSD gateways" }, { i: LineChart, t: "Economic indicators" },
  ];
  return (
    <section className="py-10">
      <p className="text-center text-xs font-semibold tracking-[0.18em] text-muted uppercase">Designed to integrate with national data sources & services*</p>
      <div className="mask-fade-x mt-6 overflow-hidden">
        <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
          {[...items, ...items].map((x, i) => (
            <span key={i} className="flex items-center gap-2 rounded-full border border-line bg-white/80 px-4 py-2 text-sm font-medium text-ink/80 shadow-soft">
              <x.i className="size-4 text-primary" />{x.t}
            </span>
          ))}
        </div>
      </div>
      <p className="mt-3 text-center text-[11px] text-muted">*Subject to data-sharing agreements</p>
    </section>
  );
}

/* ================================================================ Stats */
function Stats() {
  const s = [
    { v: 30, s: "", l: "Districts covered", i: MapPin },
    { v: 436, s: "", l: "ISCO-08 occupations mapped", i: BriefcaseBusiness },
    { v: 12, s: "", l: "Economic sectors tracked", i: BarChart3 },
    { v: 5, s: "-yr", l: "Forecast horizon", i: Telescope },
  ];
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {s.map((x, i) => (
          <Reveal key={x.l} delay={i * 0.08} className="rounded-2xl border border-line bg-white/80 p-6 text-center shadow-soft backdrop-blur">
            <x.i className="mx-auto size-6 text-primary/70" />
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-gradient sm:text-4xl"><CountUp to={x.v} suffix={x.s} /></p>
            <p className="mt-1 text-sm text-muted">{x.l}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ================================================================ Features */
const FEATURES = [
  { i: Compass, t: "Career Intelligence", d: "AI career recommendations, fit scores, skills-gap analysis and training paths matched to real demand.", tag: "For individuals" },
  { i: BarChart3, t: "Labour Market Intelligence", d: "Vacancies, demand and supply by sector, occupation, skill and district — classified with ISCO-08.", tag: "Real-time" },
  { i: LineChart, t: "Economic & Socioeconomic Trends", d: "GDP, inflation, trade, investment, population and urbanisation trends — linked to jobs.", tag: "Macro view" },
  { i: Telescope, t: "Predictive Analytics & Foresight", d: "1, 3 and 5-year forecasts of occupations and skills, with confidence and scenario analysis.", tag: "AI forecasting" },
  { i: Radar, t: "Opportunity Intelligence", d: "Detect opportunities from environmental change, emerging needs, market gaps and future trends.", tag: "Signature" },
  { i: Store, t: "Market & Entrepreneurship", d: "Business ideas, market insight, registration & tax guidance and funding programmes.", tag: "For MSMEs" },
  { i: Building2, t: "Employer & Institution Tools", d: "Post vacancies, rank candidates, and align curricula with the skills employers demand.", tag: "For partners" },
  { i: Gauge, t: "Dashboards, Reports & Alerts", d: "Role-based dashboards with maps and charts. Export to PDF, Excel and CSV. Alerts via SMS & email.", tag: "Decision-ready" },
];

function Features() {
  return (
    <section id="features" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8">
      <Reveal className="mx-auto max-w-2xl text-center">
        <Badge tone="mint" icon={Sparkles}>One platform · eight intelligence modules</Badge>
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Everything you need to read the market — and act on it</h2>
        <p className="mt-4 text-muted">From a student choosing a course to a ministry planning skills policy, CareerIQ turns scattered data into clear, explainable guidance.</p>
      </Reveal>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f, i) => (
          <Reveal key={f.t} delay={(i % 4) * 0.07}>
            <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className={cn("group relative h-full overflow-hidden rounded-3xl border p-6 shadow-soft transition-shadow hover:shadow-lift",
                f.tag === "Signature" ? "border-primary-dark bg-gradient-to-br from-primary to-primary-dark text-white" : "border-line bg-white/85 backdrop-blur")}>
              <div className={cn("absolute -top-16 -right-16 size-40 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100", f.tag === "Signature" ? "bg-secondary/40" : "bg-secondary/30")} />
              <span className={cn("relative grid size-12 place-items-center rounded-2xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-6deg]",
                f.tag === "Signature" ? "bg-secondary text-primary-dark" : "bg-primary-soft text-primary")}>
                <f.i className="size-6" />
              </span>
              <p className={cn("relative mt-5 text-[11px] font-bold tracking-wider uppercase", f.tag === "Signature" ? "text-secondary" : "text-primary/60")}>{f.tag}</p>
              <h3 className="relative mt-1 text-lg font-bold">{f.t}</h3>
              <p className={cn("relative mt-2 text-sm leading-relaxed", f.tag === "Signature" ? "text-white/75" : "text-muted")}>{f.d}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ================================================================ How it works */
function HowItWorks() {
  const steps = [
    { i: UserRound, t: "Build your profile", d: "Register with phone, email or National ID. Add skills, education, location and goals." },
    { i: Database, t: "We analyse the market", d: "Vacancies, surveys and economic indicators are cleaned, classified and updated continuously." },
    { i: Bot, t: "AI matches & forecasts", d: "Models score careers, jobs and opportunities — and explain every recommendation in plain language." },
    { i: Target, t: "You take action", d: "Apply, train, launch a business or shape policy — with alerts when new opportunities appear." },
  ];
  return (
    <section id="how" className="relative scroll-mt-24 overflow-hidden bg-white/60 py-24">
      <div className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge icon={Zap}>How it works</Badge>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">From data to decision in four steps</h2>
        </Reveal>
        <div className="relative mt-16 grid gap-8 md:grid-cols-4">
          <div className="absolute top-8 right-[12%] left-[12%] hidden h-0.5 md:block">
            <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: "easeInOut" }}
              className="h-full origin-left bg-gradient-to-r from-primary via-[#14b8a6] to-secondary" />
          </div>
          {steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.15} className="relative text-center">
              <div className="relative mx-auto grid size-16 place-items-center rounded-2xl border-4 border-canvas bg-primary text-secondary shadow-lift">
                <s.i className="size-7" />
                <span className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-secondary text-[11px] font-extrabold text-primary-dark">{i + 1}</span>
              </div>
              <h3 className="mt-5 font-bold text-ink">{s.t}</h3>
              <p className="mx-auto mt-2 max-w-[240px] text-sm text-muted">{s.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================ Users */
const AUDIENCES = [
  { id: "seekers", i: BriefcaseBusiness, t: "Job seekers", h: "Find work that fits — and grows.", pts: ["Ranked job matches with fit scores", "Skills-gap analysis & free courses", "CV builder from your profile", "Alerts by SMS — no smartphone needed"] },
  { id: "students", i: GraduationCap, t: "Students & counsellors", h: "Choose a future with confidence.", pts: ["Careers by demand, salary & outlook", "5-year growth projections", "Programmes that lead to jobs", "Counsellor tools for guiding learners"] },
  { id: "entrepreneurs", i: Store, t: "Entrepreneurs & MSMEs", h: "Spot gaps before others do.", pts: ["Scored business opportunities", "Market insight by sector & district", "Registration, licensing & tax steps", "Grants, loans & incubation"] },
  { id: "institutions", i: School, t: "TVET & universities", h: "Teach the skills the market needs.", pts: ["Publish programmes to learners", "Skills demanded by employers", "Curriculum alignment insights", "Graduate outcome tracking"] },
  { id: "government", i: Landmark, t: "Government & partners", h: "Evidence for better policy.", pts: ["Indicators by district, gender & age", "Scenario analysis for policy", "Aligned to Vision 2050 & NST", "Exportable reports & partner API"] },
];

function Audiences() {
  const [active, setActive] = useState(AUDIENCES[0].id);
  const a = AUDIENCES.find((x) => x.id === active)!;
  return (
    <section id="users" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8">
      <Reveal className="mx-auto max-w-2xl text-center">
        <Badge icon={Users}>Who it&apos;s for</Badge>
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">Built for every part of Rwanda&apos;s economy</h2>
      </Reveal>
      <div className="no-scrollbar mt-10 flex justify-start gap-2 overflow-x-auto pb-2 md:justify-center">
        {AUDIENCES.map((x) => (
          <button key={x.id} onClick={() => setActive(x.id)}
            className={cn("relative flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors", active === x.id ? "text-white" : "bg-white/70 text-ink hover:bg-white")}>
            {active === x.id && <motion.span layoutId="aud-pill" className="absolute inset-0 rounded-full bg-primary shadow-lift" transition={{ type: "spring", bounce: 0.2 }} />}
            <x.i className="relative size-4" /><span className="relative">{x.t}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={a.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}
          className="mt-8 grid items-center gap-8 overflow-hidden rounded-3xl border border-line bg-white/85 p-6 shadow-soft backdrop-blur sm:p-10 lg:grid-cols-2">
          <div>
            <span className="grid size-14 place-items-center rounded-2xl bg-secondary-soft text-primary"><a.i className="size-7" /></span>
            <h3 className="mt-5 text-2xl font-extrabold tracking-tight sm:text-3xl">{a.h}</h3>
            <ul className="mt-6 space-y-3">
              {a.pts.map((p, i) => (
                <motion.li key={p} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.07 }} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-success/15 text-success"><Check className="size-3.5" /></span>
                  <span className="text-ink/90">{p}</span>
                </motion.li>
              ))}
            </ul>
            <LinkButton href="/register" className="mt-8" iconRight={ArrowRight}>Get started as {a.t.toLowerCase()}</LinkButton>
          </div>
          <div className="relative rounded-2xl bg-gradient-to-br from-primary-soft to-secondary-soft p-6">
            <div className="grid grid-cols-2 gap-3">
              {[{ l: "Match score", v: "87", i: Target }, { l: "Open roles", v: "1,284", i: BriefcaseBusiness }, { l: "Growth", v: "+24%", i: TrendingUp }, { l: "Districts", v: "30", i: MapPin }].map((k, i) => (
                <motion.div key={k.l} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 + i * 0.08 }} className="rounded-xl bg-white/90 p-4 shadow-soft">
                  <k.i className="size-5 text-primary" />
                  <p className="mt-3 text-2xl font-extrabold text-ink">{k.v}</p>
                  <p className="text-xs text-muted">{k.l}</p>
                </motion.div>
              ))}
            </div>
            <p className="mt-3 text-center text-[11px] text-muted">Illustrative preview</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

/* ================================================================ Access */
function Access() {
  return (
    <section id="access" className="relative scroll-mt-24 overflow-hidden bg-primary-dark py-24 text-white">
      <div className="bg-grid-light absolute inset-0 opacity-70" />
      <div className="absolute top-1/2 left-1/2 size-[600px] -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full border border-dashed border-white/10" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal>
          <Badge tone="dark" icon={Wifi}>Inclusive by design</Badge>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">No smartphone? No internet? <span className="text-secondary">Still included.</span></h2>
          <p className="mt-4 max-w-lg text-white/70">Core features work on any phone through USSD and SMS, and the Android app keeps saved content offline. Pages are built to load fast on 3G.</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {[{ i: Globe, t: "Responsive web", d: "Any browser, any screen" }, { i: Smartphone, t: "Android app", d: "Offline saved content" }, { i: MessageSquareText, t: "USSD menu", d: "Dial on any phone" }, { i: WifiOff, t: "SMS alerts", d: "Jobs & opportunities" }].map((c, i) => (
              <Reveal key={c.t} delay={i * 0.08} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur transition-colors hover:bg-white/10">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary/15 text-secondary"><c.i className="size-5" /></span>
                <span><span className="block font-semibold">{c.t}</span><span className="block text-sm text-white/60">{c.d}</span></span>
              </Reveal>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.2} className="mx-auto">
          <div className="relative w-[270px] animate-float-slow rounded-[2.6rem] border-[10px] border-[#0a2530] bg-[#0a2530] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]">
            <div className="absolute top-2 left-1/2 h-1.5 w-16 -translate-x-1/2 rounded-full bg-white/10" />
            <div className="min-h-[460px] rounded-[2rem] bg-gradient-to-b from-[#1b3a44] to-[#0f2a33] p-5 pt-10 font-mono text-[13px] text-secondary-soft">
              <p className="text-center text-xs text-white/40">USSD · *XYZ#</p>
              <div className="mt-4 rounded-xl bg-black/30 p-4 leading-relaxed">
                <p className="text-white">CareerIQ Rwanda</p>
                <p className="mt-2">1. Jobs near me</p>
                <p>2. My career matches</p>
                <p>3. Training & courses</p>
                <p>4. Business opportunities</p>
                <p>5. Market prices</p>
                <p>6. Language / Ururimi</p>
                <p className="mt-2 text-white/50">0. Exit</p>
              </div>
              <div className="mt-4 flex gap-2">
                <span className="flex-1 rounded-lg bg-white/10 py-2 text-center">Cancel</span>
                <span className="flex-1 rounded-lg bg-secondary py-2 text-center font-bold text-primary-dark">Send</span>
              </div>
              <div className="mt-5 rounded-xl border border-secondary/30 bg-secondary/10 p-3 text-xs">
                <p className="font-bold text-secondary">SMS · CareerIQ</p>
                <p className="mt-1 text-white/80">3 new jobs match you in Gasabo. Reply 1 to see them.</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================================================================ Trust */
function Trust() {
  const items = [
    { i: Lock, t: "Encrypted & secure", d: "TLS 1.2+ in transit, AES-256 at rest, MFA for administrators." },
    { i: ShieldCheck, t: "Law 058/2021 compliant", d: "Consent first, personal data hosted as the law permits, full data rights." },
    { i: Scale, t: "Fair AI", d: "Models tested for gender, age and location bias before release." },
    { i: Eye, t: "Explainable", d: "Every recommendation shows why — and the data it used." },
    { i: FileSearch, t: "Traceable data", d: "Every dataset carries its source, date and validation record." },
    { i: Languages, t: "Accessible", d: "WCAG 2.1 AA, plain language and three interface languages." },
  ];
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <Reveal className="mx-auto max-w-2xl text-center">
        <Badge tone="green" icon={ShieldCheck}>Trust & responsibility</Badge>
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">Responsible AI, built in from day one</h2>
      </Reveal>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((x, i) => (
          <Reveal key={x.t} delay={(i % 3) * 0.08} className="group flex gap-4 rounded-2xl border border-line bg-white/80 p-5 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary text-secondary transition-transform group-hover:scale-110"><x.i className="size-5" /></span>
            <span><span className="block font-bold text-ink">{x.t}</span><span className="mt-1 block text-sm text-muted">{x.d}</span></span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ================================================================ Personas */
function Personas() {
  const ps = [
    { n: "Graduate, Huye", r: "Job seeker persona", q: "I see which skills employers in my district want, and the free courses that teach them.", i: "GH" },
    { n: "Cooperative leader, Nyagatare", r: "Entrepreneur persona", q: "The opportunity score helps us compare ideas on demand, competition and start-up cost.", i: "CN" },
    { n: "Planning officer, Kigali", r: "Policy analyst persona", q: "District-level youth unemployment trends with forecasts help us target programmes.", i: "PK" },
  ];
  return (
    <section className="bg-white/60 py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge icon={Star}>Design personas</Badge>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">Designed around real needs</h2>
          <p className="mt-3 text-sm text-muted">Representative user personas used to design the platform.</p>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {ps.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.1} className="relative rounded-3xl border border-line bg-white p-6 shadow-soft">
              <Quote className="size-8 text-secondary" />
              <p className="mt-3 leading-relaxed text-ink/90">“{p.q}”</p>
              <div className="mt-6 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-primary to-[#0e7490] text-xs font-bold text-white">{p.i}</span>
                <span><span className="block text-sm font-bold">{p.n}</span><span className="block text-xs text-muted">{p.r}</span></span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================ Pricing */
function Pricing() {
  const plans = [
    { n: "Basic", p: "Free", per: "forever", d: "For every job seeker and student.", f: ["Profile & CV builder", "Career & job matching", "1-year forecasts", "AI assistant (limited)", "USSD & SMS access"], cta: "Start free" },
    { n: "Premium", p: "RWF 2,000", per: "/ month", d: "For ambitious individuals & entrepreneurs.", f: ["Everything in Basic", "3 & 5-year forecasts", "Unlimited AI assistant", "Opportunity alerts & scoring", "Premium CV templates & exports"], cta: "Upgrade with MoMo", featured: true },
    { n: "Institution", p: "Custom", per: "", d: "For employers, TVET, universities & government.", f: ["Employer & institution portals", "Analyst dashboards & reports", "Partner API access", "Scenario analysis", "Dedicated support & SLA"], cta: "Contact us" },
  ];
  return (
    <section id="pricing" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8">
      <Reveal className="mx-auto max-w-2xl text-center">
        <Badge icon={HandCoins}>Pricing</Badge>
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">Free for everyone. Premium when you need more.</h2>
        <p className="mt-3 text-muted">Pay in RWF with MTN Mobile Money or Airtel Money.</p>
      </Reveal>
      <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
        {plans.map((p, i) => (
          <Reveal key={p.n} delay={i * 0.1}>
            <div className={cn("relative flex h-full flex-col rounded-3xl border p-7 shadow-soft",
              p.featured ? "border-primary-dark bg-gradient-to-b from-primary to-primary-dark text-white shadow-lift lg:-translate-y-3" : "border-line bg-white/85")}>
              {p.featured && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary-dark shadow-glow">Most popular</span>}
              <p className={cn("font-bold", p.featured ? "text-secondary" : "text-primary")}>{p.n}</p>
              <p className="mt-3"><span className="text-4xl font-extrabold tracking-tight">{p.p}</span> <span className={p.featured ? "text-white/60" : "text-muted"}>{p.per}</span></p>
              <p className={cn("mt-2 text-sm", p.featured ? "text-white/70" : "text-muted")}>{p.d}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {p.f.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check className={cn("mt-0.5 size-4 shrink-0", p.featured ? "text-secondary" : "text-success")} />{f}
                  </li>
                ))}
              </ul>
              <LinkButton href="/register" variant={p.featured ? "mint" : "outline"} className="mt-8 w-full">{p.cta}</LinkButton>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ================================================================ FAQ */
function FAQ() {
  const qs = [
    { q: "Is CareerIQ Rwanda free to use?", a: "Yes. Core features — profile, CV builder, job and career matching, 1-year forecasts and USSD/SMS access — are free. Premium adds longer-horizon forecasts, unlimited AI assistance and opportunity alerts." },
    { q: "Where does the data come from?", a: "From national sources such as NISR surveys, MIFOTRA, RDB and job portals (subject to agreements), employer postings and user-reported data. Every dataset records its source and date." },
    { q: "How is my personal data protected?", a: "We collect consent before processing, encrypt data in transit and at rest, anonymise data used for analytics, and let you view, export or delete your data at any time — in line with Law No. 058/2021." },
    { q: "Can I use it without a smartphone?", a: "Yes. Dial the USSD code on any phone to browse jobs, career matches, training and opportunities, and receive alerts by SMS." },
    { q: "How accurate are the forecasts?", a: "Every forecast shows its confidence range and the data used. Accuracy depends on the quality and frequency of available data, and models are retrained whenever new data arrives." },
    { q: "Which languages are supported?", a: "The interface and AI assistant support Kinyarwanda, English and French." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 px-5 pb-24 sm:px-8">
      <Reveal className="text-center">
        <Badge>FAQ</Badge>
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">Frequently asked questions</h2>
      </Reveal>
      <div className="mt-10 space-y-3">
        {qs.map((x, i) => (
          <Reveal key={x.q} delay={i * 0.04}>
            <div className={cn("overflow-hidden rounded-2xl border bg-white/85 transition-colors", open === i ? "border-primary/30 shadow-soft" : "border-line")}>
              <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-ink">
                {x.q}
                <ChevronDown className={cn("size-5 shrink-0 text-primary transition-transform duration-300", open === i && "rotate-180")} />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                    <p className="px-5 pb-5 text-sm leading-relaxed text-muted">{x.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ================================================================ CTA + Footer */
function CTA() {
  return (
    <section className="px-5 pb-24 sm:px-8">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary via-primary-dark to-[#0a2a35] px-6 py-16 text-center text-white sm:px-12">
        <div className="bg-grid-light absolute inset-0" />
        <div className="absolute -top-20 -left-20 size-72 animate-float rounded-full bg-secondary/30 blur-3xl" />
        <div className="absolute -right-20 -bottom-20 size-72 animate-float-slow rounded-full bg-[#0ea5e9]/30 blur-3xl" />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">Your next opportunity is already in the data.</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/70">Join CareerIQ Rwanda and let AI show you where the jobs, skills and markets are heading.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <LinkButton href="/register" variant="mint" size="lg" iconRight={ArrowRight}>Create free account</LinkButton>
            <LinkButton href="/dashboard" size="lg" className="border border-white/20 bg-white/10 text-white hover:bg-white/20">View demo dashboard</LinkButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  const cols = [
    { h: "Platform", l: [["Career intelligence", "/careers"], ["Labour market", "/labour-market"], ["Forecasts", "/forecasts"], ["Opportunities", "/opportunities"]] },
    { h: "For partners", l: [["Employers", "/employer"], ["Institutions", "/institution"], ["Reports", "/reports"], ["Partner API", "/admin"]] },
    { h: "Support", l: [["Help centre", "/help"], ["USSD & SMS", "/ussd"], ["Privacy & data", "/settings"], ["Contact", "/help"]] },
  ];
  return (
    <footer className="border-t border-line bg-white/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted">AI-powered career intelligence and labour market analytics for Rwanda. Aligned with Vision 2050 and the National Strategy for Transformation.</p>
        </div>
        {cols.map((c) => (
          <div key={c.h}>
            <p className="text-sm font-bold text-ink">{c.h}</p>
            <ul className="mt-3 space-y-2">
              {c.l.map(([t, h]) => <li key={t}><Link href={h} className="text-sm text-muted transition-colors hover:text-primary">{t}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-muted sm:flex-row sm:justify-between sm:px-8">
          <span>© 2026 CareerIQ Rwanda · Final-year project</span>
          <span>Kinyarwanda · English · Français</span>
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <div className="overflow-x-clip">
      <Navbar />
      <main id="main">
        <Hero />
        <Integrations />
        <Stats />
        <Features />
        <HowItWorks />
        <Audiences />
        <Access />
        <Trust />
        <Personas />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
