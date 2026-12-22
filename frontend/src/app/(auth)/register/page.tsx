"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft, ArrowRight, BriefcaseBusiness, Building2, Check, Fingerprint, GraduationCap, Landmark,
  Mail, MessageSquareText, Phone, School, ShieldCheck, Store, PartyPopper,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { Button, Field, Input, Select, Tabs } from "@/components/ui";
import { useApp } from "@/components/providers/app-provider";
import { DISTRICTS, PROVINCES } from "@/lib/data";
import type { Role } from "@/lib/nav";
import { cn } from "@/lib/utils";

const ROLE_CARDS: { id: Role; t: string; d: string; i: typeof Phone }[] = [
  { id: "jobseeker", t: "Job seeker", d: "Find jobs & build skills", i: BriefcaseBusiness },
  { id: "student", t: "Student / Counsellor", d: "Explore careers", i: GraduationCap },
  { id: "entrepreneur", t: "Entrepreneur / MSME", d: "Grow a business", i: Store },
  { id: "employer", t: "Employer", d: "Hire talent", i: Building2 },
  { id: "institution", t: "Training institution", d: "Align curricula", i: School },
  { id: "analyst", t: "Government / Analyst", d: "Policy insight", i: Landmark },
];

const STEPS = ["Account", "Role", "Verify", "Details", "Consent"];

export default function RegisterPage() {
  const [step, setStep] = useState(0);
  const [method, setMethod] = useState<"phone" | "email" | "nid">("phone");
  const [role, setRoleLocal] = useState<Role>("jobseeker");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [province, setProvince] = useState("Kigali City");
  const [consent, setConsent] = useState({ terms: false, processing: false, analytics: true, sms: true });
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const router = useRouter();
  const { setRole, toast } = useApp();

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  return (
    <div>
      <div className="lg:hidden"><Logo /></div>

      {step < STEPS.length && (
        <>
          <h1 className="mt-8 text-3xl font-extrabold tracking-tight lg:mt-0">Create your account</h1>
          <p className="mt-2 text-muted">Free forever. Takes less than two minutes.</p>
          {/* Stepper */}
          <ol className="mt-8 flex items-center">
            {STEPS.map((s, i) => (
              <li key={s} className="flex flex-1 items-center last:flex-none">
                <div className="flex flex-col items-center gap-1">
                  <motion.span
                    animate={{ scale: i === step ? 1.1 : 1 }}
                    className={cn("grid size-8 place-items-center rounded-full text-xs font-bold transition-colors",
                      i < step ? "bg-success text-white" : i === step ? "bg-primary text-white shadow-glow" : "bg-primary-soft text-muted")}
                  >
                    {i < step ? <Check className="size-4" /> : i + 1}
                  </motion.span>
                  <span className={cn("hidden text-[10px] font-semibold sm:block", i <= step ? "text-ink" : "text-muted")}>{s}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className="mx-1 mb-0 h-0.5 flex-1 overflow-hidden rounded bg-primary-soft sm:mb-4">
                    <motion.div className="h-full bg-success" animate={{ width: i < step ? "100%" : "0%" }} transition={{ duration: 0.4 }} />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </>
      )}

      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.3 }} className="mt-8">
          {step === 0 && (
            <form onSubmit={(e) => { e.preventDefault(); next(); }} className="space-y-4">
              <p className="text-sm font-semibold text-ink">Register with</p>
              <Tabs id="reg" className="w-full" value={method} onChange={setMethod} tabs={[{ id: "phone", label: "Phone", icon: Phone }, { id: "email", label: "Email", icon: Mail }, { id: "nid", label: "National ID", icon: Fingerprint }]} />
              <div className="grid grid-cols-2 gap-3">
                <Field label="First name"><Input required placeholder="Aline" /></Field>
                <Field label="Last name"><Input required placeholder="Uwase" /></Field>
              </div>
              {method === "phone" && <Field label="Phone number" hint="We'll send a 6-digit code by SMS."><Input type="tel" icon={Phone} required placeholder="+250 78X XXX XXX" /></Field>}
              {method === "email" && <Field label="Email"><Input type="email" icon={Mail} required placeholder="you@example.rw" /></Field>}
              {method === "nid" && <Field label="National ID" hint="Verified with NIDA. We never store your full ID in plain text."><Input icon={Fingerprint} required placeholder="16-digit ID number" /></Field>}
              <Field label="Create password" hint="At least 8 characters with a number."><Input type="password" required minLength={8} placeholder="••••••••" /></Field>
              <Button type="submit" size="lg" className="w-full" iconRight={ArrowRight}>Continue</Button>
            </form>
          )}

          {step === 1 && (
            <div>
              <p className="text-sm font-semibold text-ink">I am joining as…</p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {ROLE_CARDS.map((r) => (
                  <motion.button whileTap={{ scale: 0.97 }} key={r.id} onClick={() => setRoleLocal(r.id)} aria-pressed={role === r.id}
                    className={cn("relative rounded-2xl border p-4 text-left transition-all", role === r.id ? "border-primary bg-primary-soft shadow-soft ring-2 ring-primary/20" : "border-line bg-white/80 hover:border-primary/40")}>
                    {role === r.id && <span className="absolute top-3 right-3 grid size-5 place-items-center rounded-full bg-primary text-white"><Check className="size-3" /></span>}
                    <r.i className="size-6 text-primary" />
                    <p className="mt-3 text-sm font-bold text-ink">{r.t}</p>
                    <p className="text-xs text-muted">{r.d}</p>
                  </motion.button>
                ))}
              </div>
              <div className="mt-6 flex gap-3">
                <Button variant="outline" size="lg" icon={ArrowLeft} onClick={back}>Back</Button>
                <Button size="lg" className="flex-1" iconRight={ArrowRight} onClick={next}>Continue</Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="text-center">
              <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-secondary-soft text-primary"><MessageSquareText className="size-8" /></span>
              <h2 className="mt-4 text-xl font-bold">Enter verification code</h2>
              <p className="mt-1 text-sm text-muted">We sent a 6-digit code to +250 78X XXX 412</p>
              <div className="mt-6 flex justify-center gap-2">
                {otp.map((v, i) => (
                  <input
                    key={i}
                    ref={(el) => { otpRefs.current[i] = el; }}
                    value={v}
                    inputMode="numeric"
                    maxLength={1}
                    aria-label={`Digit ${i + 1}`}
                    onChange={(e) => {
                      const d = e.target.value.replace(/\D/g, "");
                      const n = [...otp]; n[i] = d; setOtp(n);
                      if (d && i < 5) otpRefs.current[i + 1]?.focus();
                    }}
                    onKeyDown={(e) => { if (e.key === "Backspace" && !otp[i] && i > 0) otpRefs.current[i - 1]?.focus(); }}
                    className="size-12 rounded-xl border border-line bg-white text-center text-xl font-bold text-ink transition focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-none"
                  />
                ))}
              </div>
              <p className="mt-4 text-sm text-muted">Didn&apos;t get it? <button className="font-semibold text-primary hover:underline" onClick={() => toast("New code sent", { kind: "info" })}>Resend code</button></p>
              <div className="mt-6 flex gap-3">
                <Button variant="outline" size="lg" icon={ArrowLeft} onClick={back}>Back</Button>
                <Button size="lg" className="flex-1" iconRight={ArrowRight} onClick={next} disabled={otp.join("").length < 6}>Verify</Button>
              </div>
              <p className="mt-3 text-xs text-muted">Demo: type any 6 digits.</p>
            </div>
          )}

          {step === 3 && (
            <form onSubmit={(e) => { e.preventDefault(); next(); }} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Field label="Province">
                  <Select value={province} onChange={(e) => setProvince(e.target.value)}>{PROVINCES.map((p) => <option key={p}>{p}</option>)}</Select>
                </Field>
                <Field label="District">
                  <Select>{DISTRICTS.filter((d) => d.province === province).map((d) => <option key={d.name}>{d.name}</option>)}</Select>
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Gender"><Select><option>Female</option><option>Male</option><option>Prefer not to say</option></Select></Field>
                <Field label="Age group"><Select><option>16–24</option><option>25–34</option><option>35–44</option><option>45+</option></Select></Field>
              </div>
              <Field label="Preferred language"><Select><option>Ikinyarwanda</option><option>English</option><option>Français</option></Select></Field>
              <Field label="Highest education"><Select><option>Primary</option><option>Secondary (A-Level)</option><option>TVET certificate</option><option>Bachelor&apos;s degree</option><option>Master&apos;s or higher</option><option>None</option></Select></Field>
              <div className="flex gap-3">
                <Button type="button" variant="outline" size="lg" icon={ArrowLeft} onClick={back}>Back</Button>
                <Button type="submit" size="lg" className="flex-1" iconRight={ArrowRight}>Continue</Button>
              </div>
            </form>
          )}

          {step === 4 && (
            <div className="space-y-3">
              <div className="flex items-start gap-3 rounded-2xl border border-secondary/40 bg-secondary-soft/60 p-4">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" />
                <p className="text-sm text-primary-dark">Under Law No. 058/2021 we need your consent before processing personal data. You can change these choices any time in Settings.</p>
              </div>
              {([
                ["terms", "I accept the Terms of Use and Privacy Policy", true],
                ["processing", "I consent to processing of my profile to receive recommendations", true],
                ["analytics", "Use my anonymised data to improve labour market statistics", false],
                ["sms", "Send me job and opportunity alerts by SMS", false],
              ] as const).map(([k, label, req]) => (
                <label key={k} className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-white/80 p-3 hover:border-primary/40">
                  <input type="checkbox" checked={consent[k]} onChange={(e) => setConsent({ ...consent, [k]: e.target.checked })} className="mt-0.5 size-4 accent-primary" />
                  <span className="text-sm text-ink">{label} {req && <span className="text-error">*</span>}</span>
                </label>
              ))}
              <div className="flex gap-3 pt-2">
                <Button variant="outline" size="lg" icon={ArrowLeft} onClick={back}>Back</Button>
                <Button size="lg" className="flex-1" disabled={!consent.terms || !consent.processing} onClick={() => { setRole(role); next(); }}>Create account</Button>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="text-center">
              <motion.span initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", bounce: 0.55 }} className="mx-auto grid size-24 place-items-center rounded-[2rem] bg-gradient-to-br from-primary to-primary-dark text-secondary shadow-lift">
                <PartyPopper className="size-12" />
              </motion.span>
              <h1 className="mt-6 text-3xl font-extrabold tracking-tight">You&apos;re all set!</h1>
              <p className="mt-2 text-muted">Your account is ready. Let&apos;s build your profile so the AI can find your best matches.</p>
              <Button size="lg" className="mt-8 w-full" iconRight={ArrowRight} onClick={() => router.push("/dashboard")}>Go to my dashboard</Button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {step < STEPS.length && (
        <p className="mt-8 text-center text-sm text-muted">Already have an account? <Link href="/login" className="font-semibold text-primary hover:underline">Sign in</Link></p>
      )}
    </div>
  );
}
