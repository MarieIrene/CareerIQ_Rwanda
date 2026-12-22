"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Accessibility, Check, CreditCard, Crown, Eye, Fingerprint, Globe, KeyRound, Laptop, Loader2, LogOut,
  MonitorSmartphone, Settings, ShieldCheck, Smartphone, Sparkles, Type, Wifi, Contrast, Zap, Receipt, CheckCircle2,
} from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { Badge, Button, Card, CardHeader, Field, Input, Modal, PageHeader, Toggle } from "@/components/ui";
import { LANGS } from "@/lib/i18n";
import { cn } from "@/lib/utils";

function Row({ icon: Icon, title, desc, children }: { icon: typeof Globe; title: string; desc?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary"><Icon className="size-4" /></span><div><p className="text-sm font-semibold">{title}</p>{desc && <p className="text-xs text-muted">{desc}</p>}</div></div>
      <div className="sm:shrink-0">{children}</div>
    </div>
  );
}

export default function SettingsPage() {
  const { lang, setLang, prefs, setPrefs, toast } = useApp();
  const [mfa, setMfa] = useState(false);
  const [saver, setSaver] = useState(true);
  const [offline, setOffline] = useState(true);
  const [pay, setPay] = useState(false);
  const [provider, setProvider] = useState<"mtn" | "airtel">("mtn");
  const [payStep, setPayStep] = useState<"form" | "waiting" | "done">("form");
  const [plan, setPlan] = useState<"monthly" | "yearly">("monthly");

  return (
    <>
      <PageHeader icon={Settings} title="Settings" subtitle="Language, accessibility, security, privacy and subscription." />
      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader title="Language & region" icon={Globe} />
          <div className="divide-y divide-line/70 px-5 pb-2">
            <Row icon={Globe} title="Interface language" desc="Also used by the AI assistant and SMS">
              <div className="flex rounded-xl border border-line bg-canvas p-1">
                {LANGS.map((l) => <button key={l.code} onClick={() => setLang(l.code)} className={cn("rounded-lg px-3 py-1.5 text-sm font-semibold", lang === l.code ? "bg-primary text-white shadow" : "text-muted")}>{l.label}</button>)}
              </div>
            </Row>
            <Row icon={Receipt} title="Currency & format" desc="Rwandan Franc (RWF) · DD/MM/YYYY"><Badge tone="teal">RWF</Badge></Row>
          </div>
        </Card>

        <Card>
          <CardHeader title="Accessibility" subtitle="WCAG 2.1 AA" icon={Accessibility} />
          <div className="divide-y divide-line/70 px-5 pb-2">
            <Row icon={Type} title="Text size">
              <div className="flex rounded-xl border border-line bg-canvas p-1">
                {(["md", "lg", "xl"] as const).map((s, i) => <button key={s} onClick={() => setPrefs({ fontSize: s })} className={cn("rounded-lg px-3 py-1 font-bold", prefs.fontSize === s ? "bg-primary text-white" : "text-muted")} style={{ fontSize: 12 + i * 3 }} aria-label={`Text size ${s}`}>A</button>)}
              </div>
            </Row>
            <Row icon={Contrast} title="High contrast" desc="Stronger borders and text"><Toggle label="High contrast" checked={prefs.contrast === "high"} onChange={(v) => setPrefs({ contrast: v ? "high" : "normal" })} /></Row>
            <Row icon={Zap} title="Reduce motion" desc="Turn off animations"><Toggle label="Reduce motion" checked={prefs.reduceMotion} onChange={(v) => setPrefs({ reduceMotion: v })} /></Row>
            <Row icon={Eye} title="Plain-language mode" desc="Simpler words and explanations"><Toggle label="Plain language" checked onChange={() => toast("Plain-language mode is on", { kind: "info" })} /></Row>
          </div>
        </Card>

        <Card>
          <CardHeader title="Security" icon={ShieldCheck} />
          <div className="divide-y divide-line/70 px-5 pb-2">
            <Row icon={KeyRound} title="Password" desc="Last changed 2 months ago"><Button size="sm" variant="outline" onClick={() => toast("Password reset code sent by SMS", { kind: "info" })}>Change</Button></Row>
            <Row icon={Fingerprint} title="Two-factor authentication" desc="SMS code or authenticator app"><Toggle label="Two-factor authentication" checked={mfa} onChange={(v) => { setMfa(v); toast(v ? "2FA enabled" : "2FA disabled", { kind: v ? "success" : "warning" }); }} /></Row>
            <div className="py-4">
              <p className="mb-3 text-sm font-semibold">Active sessions</p>
              {[{ i: Smartphone, d: "Android app · Kigali", t: "Now", cur: true }, { i: Laptop, d: "Chrome on Windows · Huye", t: "2 days ago" }].map((s) => (
                <div key={s.d} className="flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-canvas">
                  <s.i className="size-4 text-primary" /><span className="flex-1 text-sm">{s.d}</span><span className="text-xs text-muted">{s.t}</span>
                  {s.cur ? <Badge tone="green">This device</Badge> : <button className="rounded-lg p-1.5 text-muted hover:text-error" aria-label="Sign out session"><LogOut className="size-4" /></button>}
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="Data & connectivity" icon={Wifi} />
          <div className="divide-y divide-line/70 px-5 pb-2">
            <Row icon={Wifi} title="Data saver" desc="Lighter images & charts for 3G connections"><Toggle label="Data saver" checked={saver} onChange={setSaver} /></Row>
            <Row icon={MonitorSmartphone} title="Offline saved content" desc="Saved jobs, courses and CV available offline in the app"><Toggle label="Offline content" checked={offline} onChange={setOffline} /></Row>
            <Row icon={ShieldCheck} title="Privacy & my data" desc="Consent, export and deletion"><a href="/profile" className="text-sm font-semibold text-primary hover:underline">Manage</a></Row>
          </div>
        </Card>

        {/* Billing */}
        <Card id="billing" className="relative scroll-mt-24 overflow-hidden xl:col-span-2">
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-[#0a2a35]" />
          <div className="bg-grid-light absolute inset-0" />
          <div className="absolute -top-16 -right-16 size-64 animate-float-slow rounded-full bg-secondary/25 blur-3xl" />
          <div className="relative grid gap-6 p-6 text-white md:grid-cols-[1fr_auto] md:items-center sm:p-8">
            <div>
              <Badge tone="dark" icon={Crown}>Basic plan · Free</Badge>
              <h2 className="mt-3 text-2xl font-extrabold">Upgrade to Premium</h2>
              <ul className="mt-4 grid gap-2 text-sm text-white/85 sm:grid-cols-2">
                {["3 & 5-year forecasts", "Unlimited AI assistant", "Opportunity alerts & scoring", "Premium CV templates"].map((f) => <li key={f} className="flex items-center gap-2"><Check className="size-4 text-secondary" />{f}</li>)}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur">
              <div className="flex rounded-xl bg-black/20 p-1 text-sm">
                {(["monthly", "yearly"] as const).map((p) => <button key={p} onClick={() => setPlan(p)} className={cn("flex-1 rounded-lg px-3 py-1.5 font-semibold capitalize", plan === p ? "bg-white text-primary" : "text-white/70")}>{p}</button>)}
              </div>
              <p className="mt-4 text-3xl font-extrabold">RWF {plan === "monthly" ? "2,000" : "20,000"}<span className="text-sm font-medium text-white/60"> / {plan === "monthly" ? "month" : "year"}</span></p>
              {plan === "yearly" && <p className="text-xs text-secondary">Save RWF 4,000</p>}
              <Button variant="mint" className="mt-4 w-full" icon={CreditCard} onClick={() => { setPayStep("form"); setPay(true); }}>Pay with Mobile Money</Button>
            </div>
          </div>
        </Card>
      </div>

      <Modal open={pay} onClose={() => setPay(false)} title="Pay with Mobile Money">
        <AnimatePresence mode="wait">
          {payStep === "form" && (
            <motion.div key="f" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {([["mtn", "MTN Mobile Money", "bg-primary-soft text-primary"], ["airtel", "Airtel Money", "bg-secondary-soft text-primary-dark"]] as const).map(([id, l, c]) => (
                  <button key={id} onClick={() => setProvider(id)} aria-pressed={provider === id} className={cn("relative rounded-2xl border-2 p-4 text-left transition", provider === id ? "border-primary shadow-soft" : "border-line")}>
                    <span className={cn("grid size-10 place-items-center rounded-xl", c)}><Smartphone className="size-5" /></span>
                    <p className="mt-2 text-sm font-semibold">{l}</p>
                    {provider === id && <CheckCircle2 className="absolute top-3 right-3 size-5 text-primary" />}
                  </button>
                ))}
              </div>
              <Field label="Mobile Money number"><Input icon={Smartphone} defaultValue={provider === "mtn" ? "078X XXX 412" : "073X XXX 412"} key={provider} /></Field>
              <div className="flex items-center justify-between rounded-xl bg-canvas p-3 text-sm"><span>Premium · {plan}</span><b>RWF {plan === "monthly" ? "2,000" : "20,000"}</b></div>
              <Button className="w-full" size="lg" onClick={() => { setPayStep("waiting"); setTimeout(() => setPayStep("done"), 2200); }}>Request payment</Button>
              <p className="text-center text-xs text-muted">You will receive a prompt on your phone to approve with your PIN.</p>
            </motion.div>
          )}
          {payStep === "waiting" && (
            <motion.div key="w" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="py-8 text-center">
              <Loader2 className="mx-auto size-12 animate-spin text-primary" />
              <p className="mt-4 font-semibold">Waiting for approval…</p>
              <p className="text-sm text-muted">Approve the request on your phone with your Mobile Money PIN.</p>
            </motion.div>
          )}
          {payStep === "done" && (
            <motion.div key="d" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-6 text-center">
              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.5 }} className="mx-auto grid size-16 place-items-center rounded-full bg-success text-white"><Check className="size-8" /></motion.span>
              <p className="mt-4 text-lg font-bold">Welcome to Premium!</p>
              <p className="text-sm text-muted">Receipt sent by SMS. (Demo — no real payment was made.)</p>
              <Button className="mt-6" icon={Sparkles} onClick={() => setPay(false)}>Start exploring</Button>
            </motion.div>
          )}
        </AnimatePresence>
      </Modal>
    </>
  );
}
