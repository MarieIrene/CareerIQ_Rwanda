"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { ArrowRight, Eye, EyeOff, Fingerprint, KeyRound, Mail, Phone, Smartphone } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button, Field, Input, Tabs } from "@/components/ui";
import { useApp } from "@/components/providers/app-provider";

type Method = "phone" | "email" | "nid";

export default function LoginPage() {
  const [method, setMethod] = useState<Method>("phone");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useApp();

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="lg:hidden"><Logo /></div>
      <h1 className="mt-8 text-3xl font-extrabold tracking-tight text-ink lg:mt-0">Welcome back</h1>
      <p className="mt-2 text-muted">Sign in to continue to your dashboard.</p>

      <Tabs
        id="login"
        className="mt-8 w-full"
        value={method}
        onChange={setMethod}
        tabs={[{ id: "phone", label: "Phone", icon: Phone }, { id: "email", label: "Email", icon: Mail }, { id: "nid", label: "National ID", icon: Fingerprint }]}
      />

      <form
        className="mt-6 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          setLoading(true);
          setTimeout(() => { toast("Signed in successfully", { body: "Welcome back to CareerIQ Rwanda." }); router.push("/dashboard"); }, 900);
        }}
      >
        {method === "phone" && (
          <Field label="Phone number">
            <div className="flex gap-2">
              <span className="flex h-10 items-center rounded-xl border border-line bg-primary-soft px-3 text-sm font-semibold text-primary">+250</span>
              <Input type="tel" placeholder="78X XXX XXX" required inputMode="numeric" className="flex-1" />
            </div>
          </Field>
        )}
        {method === "email" && <Field label="Email address"><Input type="email" icon={Mail} placeholder="you@example.rw" required /></Field>}
        {method === "nid" && <Field label="National ID number" hint="16 digits. Verified securely with NIDA."><Input icon={Fingerprint} placeholder="1 1999 8 0000000 0 00" required inputMode="numeric" /></Field>}

        <Field label="Password">
          <div className="relative">
            <Input type={show ? "text" : "password"} icon={KeyRound} placeholder="••••••••" required />
            <button type="button" onClick={() => setShow(!show)} className="absolute top-1/2 right-3 -translate-y-1/2 text-muted hover:text-primary" aria-label={show ? "Hide password" : "Show password"}>
              {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
        </Field>

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-muted"><input type="checkbox" className="size-4 rounded accent-primary" /> Remember me</label>
          <Link href="/forgot-password" className="font-semibold text-primary hover:underline">Forgot password?</Link>
        </div>

        <Button type="submit" size="lg" className="w-full" iconRight={ArrowRight} disabled={loading}>
          {loading ? <span className="size-5 animate-spin rounded-full border-2 border-white/30 border-t-white" /> : "Sign in"}
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-muted"><span className="h-px flex-1 bg-line" />or<span className="h-px flex-1 bg-line" /></div>
      <Button variant="outline" size="lg" className="w-full" icon={Smartphone} onClick={() => toast("One-time code sent", { body: "Check your SMS for a 6-digit code.", kind: "info" })}>
        Sign in with SMS code
      </Button>

      <p className="mt-8 text-center text-sm text-muted">
        New to CareerIQ? <Link href="/register" className="font-semibold text-primary hover:underline">Create an account</Link>
      </p>
    </motion.div>
  );
}
