"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { LANGS } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * Language picker dropdown. `light` = white text for dark backgrounds;
 * `full` = bordered field showing the full language name (for forms/settings).
 */
export function LanguageMenu({ light = false, full = false, className }: { light?: boolean; full?: boolean; className?: string }) {
  const { lang, setLang } = useApp();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = LANGS.find((l) => l.code === lang);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${current?.label}`}
        className={cn(
          "flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-semibold transition-colors",
          full
            ? "min-w-44 border border-line bg-canvas py-1.5 pl-3 pr-2.5 hover:border-primary/40"
            : light ? "text-white hover:bg-white/10" : "text-ink hover:bg-primary-soft",
        )}
      >
        <Globe className={cn("size-4", !light && "text-primary")} />
        <span className={cn(full && "flex-1 text-left")}>{full ? current?.label : current?.short}</span>
        <ChevronDown className={cn("size-3.5 opacity-70 transition-transform", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label="Choose language"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className="glass absolute right-0 top-full z-50 mt-2 w-48 origin-top-right overflow-hidden rounded-2xl border border-line p-1.5 text-ink shadow-lift"
          >
            {LANGS.map((l) => (
              <li key={l.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={l.code === lang}
                  onClick={() => { setLang(l.code); setOpen(false); }}
                  className={cn("flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-primary-soft", l.code === lang && "bg-primary-soft/70 font-semibold")}
                >
                  <span className="grid w-7 place-items-center rounded-md bg-primary-soft py-0.5 text-[10px] font-bold text-primary">{l.short}</span>
                  <span className="flex-1">{l.label}</span>
                  {l.code === lang && <Check className="size-4 text-primary" />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
