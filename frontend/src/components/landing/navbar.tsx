"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Globe, Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { LinkButton } from "@/components/ui";
import { useApp } from "@/components/providers/app-provider";
import { LANGS } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#features", label: "Platform" },
  { href: "#how", label: "How it works" },
  { href: "#users", label: "Who it's for" },
  { href: "#access", label: "Access" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { lang, setLang } = useApp();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl px-4 transition-all duration-500 sm:px-5",
          scrolled ? "glass border border-line/80 shadow-lift" : "border border-transparent bg-transparent",
        )}
      >
        <Logo light={!scrolled} />
        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className={cn("rounded-lg px-3 py-2 text-sm font-medium transition-colors", scrolled ? "text-ink/80 hover:bg-primary-soft hover:text-primary" : "text-white/80 hover:bg-white/10 hover:text-white")}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setLang(LANGS[(LANGS.findIndex((l) => l.code === lang) + 1) % LANGS.length].code)}
            className={cn("hidden items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-semibold sm:flex", scrolled ? "text-ink hover:bg-primary-soft" : "text-white hover:bg-white/10")}
            aria-label="Switch language"
          >
            <Globe className="size-4" /> {LANGS.find((l) => l.code === lang)?.short}
          </button>
          <Link href="/login" className={cn("hidden rounded-lg px-3 py-2 text-sm font-semibold sm:block", scrolled ? "text-primary hover:bg-primary-soft" : "text-white hover:bg-white/10")}>
            Sign in
          </Link>
          <LinkButton href="/register" variant={scrolled ? "primary" : "mint"} size="md" className="hidden sm:inline-flex">Get started free</LinkButton>
          <button onClick={() => setOpen(true)} className={cn("rounded-lg p-2 lg:hidden", scrolled ? "text-ink" : "text-white")} aria-label="Open menu">
            <Menu className="size-6" />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-primary-dark/60 backdrop-blur-md" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}
              className="relative m-3 rounded-3xl border border-line bg-white p-5 shadow-lift"
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button onClick={() => setOpen(false)} className="rounded-lg p-2 text-ink hover:bg-primary-soft" aria-label="Close menu"><X className="size-5" /></button>
              </div>
              <ul className="mt-4 grid gap-1">
                {LINKS.map((l, i) => (
                  <motion.li key={l.href} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                    <a href={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 font-medium text-ink hover:bg-primary-soft">{l.label}</a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <LinkButton href="/login" variant="outline">Sign in</LinkButton>
                <LinkButton href="/register">Get started</LinkButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
