"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, MailCheck, Phone, Send } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button, Field, Input } from "@/components/ui";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  return (
    <div>
      <div className="lg:hidden"><Logo /></div>
      <Link href="/login" className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline lg:mt-0"><ArrowLeft className="size-4" /> Back to sign in</Link>
      <AnimatePresence mode="wait">
        {!sent ? (
          <motion.div key="form" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <h1 className="mt-6 text-3xl font-extrabold tracking-tight">Reset your password</h1>
            <p className="mt-2 text-muted">Enter your phone number or email and we&apos;ll send you a reset code.</p>
            <form className="mt-8 space-y-4" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <Field label="Phone number or email"><Input icon={Phone} placeholder="+250 78X XXX XXX or you@example.rw" required /></Field>
              <Button type="submit" size="lg" className="w-full" icon={Send}>Send reset code</Button>
            </form>
          </motion.div>
        ) : (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mt-10 text-center">
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.5 }} className="mx-auto grid size-20 place-items-center rounded-3xl bg-secondary-soft text-primary">
              <MailCheck className="size-10" />
            </motion.span>
            <h1 className="mt-6 text-2xl font-extrabold">Check your messages</h1>
            <p className="mt-2 text-muted">If an account exists, a reset code is on its way. It expires in 10 minutes.</p>
            <Button variant="outline" className="mt-8" onClick={() => setSent(false)}>Use a different number</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
