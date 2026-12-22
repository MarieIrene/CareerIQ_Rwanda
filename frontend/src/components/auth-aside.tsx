"use client";

import { motion } from "motion/react";
import { BarChart3, Lightbulb, ShieldCheck, Target } from "lucide-react";
import { Logo } from "./logo";

export function AuthAside() {
  const pts = [
    { i: Target, t: "Personalised career & job matches" },
    { i: BarChart3, t: "Live labour market intelligence for all 30 districts" },
    { i: Lightbulb, t: "AI-detected business opportunities" },
    { i: ShieldCheck, t: "Your data protected under Law No. 058/2021" },
  ];
  return (
    <aside className="relative hidden overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-[#0e5f73] p-12 text-white lg:flex lg:flex-col">
      <div className="bg-grid-light absolute inset-0" />
      <div className="absolute -bottom-32 -left-20 size-[420px] animate-float-slow rounded-full bg-secondary/25 blur-[100px]" />
      <div className="absolute top-10 right-0 size-72 animate-float rounded-full bg-[#0ea5e9]/25 blur-[90px]" />
      <div className="relative"><Logo light /></div>
      <div className="relative my-auto max-w-md">
        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl leading-tight font-extrabold tracking-tight">
          Make your next move <span className="text-gradient-light">with confidence.</span>
        </motion.h2>
        <ul className="mt-10 space-y-4">
          {pts.map((p, i) => (
            <motion.li key={p.t} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.1 }} className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl border border-white/15 bg-white/10 text-secondary backdrop-blur"><p.i className="size-5" /></span>
              <span className="text-white/85">{p.t}</span>
            </motion.li>
          ))}
        </ul>
      </div>
      <p className="relative text-xs text-white/50">© 2026 CareerIQ Rwanda · Kinyarwanda · English · Français</p>
    </aside>
  );
}
