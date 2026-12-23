"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { CheckCircle2, Info, TriangleAlert, X } from "lucide-react";
import type { Lang, DictKey } from "@/lib/i18n";
import { translate } from "@/lib/i18n";
import { ROLES, type Role } from "@/lib/nav";

type ToastKind = "success" | "info" | "warning";
interface Toast { id: number; kind: ToastKind; title: string; body?: string }

interface Prefs { fontSize: "md" | "lg" | "xl"; contrast: "normal" | "high"; reduceMotion: boolean }

interface Ctx {
  role: Role;
  setRole: (r: Role) => void;
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: DictKey) => string;
  prefs: Prefs;
  setPrefs: (p: Partial<Prefs>) => void;
  toast: (title: string, opts?: { body?: string; kind?: ToastKind }) => void;
}

const AppCtx = createContext<Ctx | null>(null);

export function useApp() {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}

let toastSeq = 0;

export function AppProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<Role>("jobseeker");
  const [lang, setLangState] = useState<Lang>("en");
  const [prefs, setPrefsState] = useState<Prefs>({ fontSize: "md", contrast: "normal", reduceMotion: false });
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Restore persisted preferences after mount
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("ciq-prefs") ?? "{}");
      /* eslint-disable react-hooks/set-state-in-effect -- hydrate from localStorage once */
      if (ROLES.some((r) => r.id === saved.role)) setRoleState(saved.role);
      if (saved.lang) setLangState(saved.lang);
      if (saved.prefs) setPrefsState((p) => ({ ...p, ...saved.prefs }));
      /* eslint-enable react-hooks/set-state-in-effect */
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem("ciq-prefs", JSON.stringify({ role, lang, prefs }));
    const el = document.documentElement;
    el.lang = lang === "rw" ? "rw" : lang;
    el.dataset.font = prefs.fontSize;
    el.dataset.contrast = prefs.contrast;
    el.dataset.motion = prefs.reduceMotion ? "reduced" : "full";
  }, [role, lang, prefs]);

  const toast = useCallback<Ctx["toast"]>((title, opts) => {
    const id = ++toastSeq;
    setToasts((t) => [...t, { id, title, body: opts?.body, kind: opts?.kind ?? "success" }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4200);
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      role,
      setRole: setRoleState,
      lang,
      setLang: setLangState,
      t: (k) => translate(k, lang),
      prefs,
      setPrefs: (p) => setPrefsState((old) => ({ ...old, ...p })),
      toast,
    }),
    [role, lang, prefs, toast],
  );

  return (
    <AppCtx.Provider value={value}>
      <MotionConfig reducedMotion={prefs.reduceMotion ? "always" : "user"}>
        {children}
        <div aria-live="polite" className="pointer-events-none fixed right-4 bottom-4 z-[100] flex w-[min(380px,calc(100vw-2rem))] flex-col gap-2">
          <AnimatePresence>
            {toasts.map((t) => (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 60, transition: { duration: 0.2 } }}
                className="glass pointer-events-auto flex items-start gap-3 rounded-2xl border border-line p-4 shadow-lift"
              >
                {t.kind === "success" && <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" />}
                {t.kind === "info" && <Info className="mt-0.5 size-5 shrink-0 text-primary" />}
                {t.kind === "warning" && <TriangleAlert className="mt-0.5 size-5 shrink-0 text-warning-ink" />}
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-ink">{t.title}</p>
                  {t.body && <p className="mt-0.5 text-sm text-muted">{t.body}</p>}
                </div>
                <button
                  aria-label="Dismiss"
                  onClick={() => setToasts((x) => x.filter((y) => y.id !== t.id))}
                  className="rounded-md p-1 text-muted hover:bg-primary-soft"
                >
                  <X className="size-4" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </MotionConfig>
    </AppCtx.Provider>
  );
}
