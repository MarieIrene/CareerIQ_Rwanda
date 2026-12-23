"use client";

import { useState } from "react";
import {  } from "motion/react";
import {
  Accessibility, Eye, Fingerprint, Globe, KeyRound, Laptop, LogOut, MonitorSmartphone, Settings, ShieldCheck, Smartphone, Type, Wifi, Contrast, Zap, Receipt,
} from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { Badge, Button, Card, CardHeader, PageHeader, Toggle } from "@/components/ui";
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

  return (
    <>
      <PageHeader icon={Settings} title="Settings" subtitle="Language, accessibility, security and privacy." />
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

      </div>
    </>
  );
}
