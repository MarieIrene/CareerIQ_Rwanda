"use client";

import {
  useEffect, useId, useRef, useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode,
  type SelectHTMLAttributes,
} from "react";
import Link from "next/link";
import { AnimatePresence, animate, motion, useInView, type HTMLMotionProps } from "motion/react";
import { ArrowDownRight, ArrowUpRight, ChevronDown, X, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/* ---------------------------------------------------------------- Motion */

export const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

export const stagger = (delay = 0.07) => ({
  hidden: {},
  show: { transition: { staggerChildren: delay } },
});

export function Reveal({ children, className, delay = 0, ...rest }: HTMLMotionProps<"div"> & { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({ children, className, delay = 0.07 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div variants={stagger(delay)} initial="hidden" animate="show" className={className}>
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className, ...rest }: HTMLMotionProps<"div">) {
  return (
    <motion.div variants={fadeUp} className={className} {...rest}>
      {children}
    </motion.div>
  );
}

export function CountUp({ to, decimals = 0, prefix = "", suffix = "", duration = 1.4 }: {
  to: number; decimals?: number; prefix?: string; suffix?: string; duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        node.textContent = `${prefix}${v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, to, decimals, prefix, suffix, duration]);
  return <span ref={ref}>{prefix}{(0).toFixed(decimals)}{suffix}</span>;
}

/* ---------------------------------------------------------------- Primitives */

export function Card({ className, children, hover = false, ...rest }: HTMLMotionProps<"div"> & { hover?: boolean }) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, transition: { duration: 0.25 } } : undefined}
      className={cn(
        "min-w-0 rounded-2xl border border-line/80 bg-card/90 shadow-soft backdrop-blur-sm",
        hover && "transition-shadow duration-300 hover:shadow-lift hover:border-primary/25",
        className,
      )}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function CardHeader({ title, subtitle, icon: Icon, action, className }: {
  title: ReactNode; subtitle?: ReactNode; icon?: LucideIcon; action?: ReactNode; className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-start justify-between gap-3 p-5 pb-0", className)}>
      <div className="flex min-w-0 items-start gap-3">
        {Icon && (
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
            <Icon className="size-[18px]" />
          </span>
        )}
        <div className="min-w-0">
          <h3 className="font-semibold text-ink">{title}</h3>
          {subtitle && <p className="mt-0.5 text-sm text-muted">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}

type Variant = "primary" | "secondary" | "outline" | "ghost" | "mint" | "danger";
const variants: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-primary-dark shadow-[0_8px_20px_-8px_rgb(22_78_99/0.6)]",
  secondary: "bg-primary-soft text-primary hover:bg-[#d3e8ec]",
  outline: "border border-line bg-white/70 text-ink hover:border-primary/40 hover:bg-white",
  ghost: "text-primary hover:bg-primary-soft",
  mint: "bg-secondary text-primary-dark hover:brightness-95 shadow-[0_8px_24px_-8px_rgb(94_234_212/0.8)]",
  danger: "bg-error text-white hover:brightness-110",
};
const sizes = { sm: "h-8 px-3 text-xs gap-1.5", md: "h-10 px-4 text-sm gap-2", lg: "h-12 px-6 text-base gap-2" };

export function Button({ variant = "primary", size = "md", className, children, icon: Icon, iconRight: IconRight, ...rest }:
  ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: keyof typeof sizes; icon?: LucideIcon; iconRight?: LucideIcon }) {
  return (
    <button
      className={cn(
        "group/btn inline-flex shrink-0 items-center justify-center rounded-xl font-semibold whitespace-nowrap transition-all duration-200 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50",
        variants[variant], sizes[size], className,
      )}
      {...rest}
    >
      {Icon && <Icon className="size-4" />}
      {children}
      {IconRight && <IconRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" />}
    </button>
  );
}

export function LinkButton({ href, variant = "primary", size = "md", className, children, icon: Icon, iconRight: IconRight }: {
  href: string; variant?: Variant; size?: keyof typeof sizes; className?: string; children: ReactNode; icon?: LucideIcon; iconRight?: LucideIcon;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group/btn inline-flex shrink-0 items-center justify-center rounded-xl font-semibold whitespace-nowrap transition-all duration-200 active:scale-[0.97]",
        variants[variant], sizes[size], className,
      )}
    >
      {Icon && <Icon className="size-4" />}
      {children}
      {IconRight && <IconRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" />}
    </Link>
  );
}

type Tone = "teal" | "mint" | "green" | "red" | "amber" | "gray" | "dark";
const tones: Record<Tone, string> = {
  teal: "bg-primary-soft text-primary ring-line",
  mint: "bg-secondary-soft text-primary-dark ring-secondary/40",
  green: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  red: "bg-red-50 text-error ring-red-200",
  amber: "bg-warning text-warning-ink ring-amber-200",
  gray: "bg-slate-100 text-slate-600 ring-slate-200",
  dark: "bg-primary-dark text-secondary ring-primary-dark",
};

export function Badge({ tone = "teal", icon: Icon, children, className }: { tone?: Tone; icon?: LucideIcon; children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset whitespace-nowrap", tones[tone], className)}>
      {Icon && <Icon className="size-3.5" />}
      {children}
    </span>
  );
}

export function Trend({ value, suffix = "%", invert = false }: { value: number; suffix?: string; invert?: boolean }) {
  const good = invert ? value < 0 : value >= 0;
  const Icon = value >= 0 ? ArrowUpRight : ArrowDownRight;
  return (
    <span className={cn("inline-flex items-center gap-0.5 text-xs font-semibold", good ? "text-emerald-600" : "text-error")}>
      <Icon className="size-3.5" />
      {value > 0 ? "+" : ""}{value}{suffix}
    </span>
  );
}

export function StatCard({ label, value, decimals = 0, prefix, suffix, icon: Icon, trend, trendInvert, hint, accent = false }: {
  label: string; value: number; decimals?: number; prefix?: string; suffix?: string; icon: LucideIcon;
  trend?: number; trendInvert?: boolean; hint?: string; accent?: boolean;
}) {
  return (
    <Card hover className={cn("relative overflow-hidden p-5", accent && "border-primary-dark bg-primary text-white")}>
      <div className={cn("pointer-events-none absolute -top-10 -right-10 size-32 rounded-full blur-2xl", accent ? "bg-secondary/30" : "bg-secondary/20")} />
      <div className="relative flex items-start justify-between">
        <span className={cn("grid size-10 place-items-center rounded-xl", accent ? "bg-white/15 text-secondary" : "bg-primary-soft text-primary")}>
          <Icon className="size-5" />
        </span>
        {trend !== undefined && (
          <span className={cn("rounded-full px-2 py-0.5", accent ? "bg-white/90" : "bg-canvas")}>
            <Trend value={trend} invert={trendInvert} />
          </span>
        )}
      </div>
      <p className={cn("relative mt-4 text-sm", accent ? "text-white/75" : "text-muted")}>{label}</p>
      <p className="relative mt-1 text-2xl font-bold tracking-tight sm:text-[1.7rem]">
        <CountUp to={value} decimals={decimals} prefix={prefix} suffix={suffix} />
      </p>
      {hint && <p className={cn("relative mt-1 text-xs", accent ? "text-white/60" : "text-muted")}>{hint}</p>}
    </Card>
  );
}

export function PageHeader({ title, subtitle, icon: Icon, actions, eyebrow }: {
  title: string; subtitle?: string; icon?: LucideIcon; actions?: ReactNode; eyebrow?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
    >
      <div className="flex items-start gap-4">
        {Icon && (
          <span className="relative hidden size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-primary to-primary-dark text-secondary shadow-lift sm:grid">
            <Icon className="size-6" />
          </span>
        )}
        <div>
          {eyebrow && <p className="mb-1 text-xs font-semibold tracking-[0.14em] text-primary/70 uppercase">{eyebrow}</p>}
          <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{title}</h1>
          {subtitle && <p className="mt-1 max-w-2xl text-sm text-muted sm:text-base">{subtitle}</p>}
        </div>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </motion.div>
  );
}

export function Progress({ value, className, tone = "primary", label }: { value: number; className?: string; tone?: "primary" | "mint" | "success" | "error"; label?: string }) {
  const bar = { primary: "bg-gradient-to-r from-primary to-[#0e7490]", mint: "bg-gradient-to-r from-[#14b8a6] to-secondary", success: "bg-success", error: "bg-error" }[tone];
  return (
    <div role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={label} className={cn("h-2 w-full overflow-hidden rounded-full bg-primary-soft", className)}>
      <motion.div
        className={cn("h-full rounded-full", bar)}
        initial={{ width: 0 }}
        whileInView={{ width: `${Math.max(0, Math.min(100, value))}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}

export function ScoreRing({ value, size = 64, stroke = 6, label, dark = false }: { value: number; size?: number; stroke?: number; label?: string; dark?: boolean }) {
  const gid = useId();
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }} role="img" aria-label={`${label ?? "Score"} ${value} out of 100`}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} className={dark ? "stroke-white/15" : "stroke-primary-soft"} fill="none" />
        <motion.circle
          cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} fill="none" strokeLinecap="round"
          stroke={`url(#${gid})`}
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: c - (value / 100) * c }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={dark ? "#5eead4" : "#164e63"} />
            <stop offset="100%" stopColor={dark ? "#d5faf3" : "#14b8a6"} />
          </linearGradient>
        </defs>
      </svg>
      <span className={cn("absolute text-sm font-bold", dark ? "text-white" : "text-ink")} style={{ fontSize: size < 56 ? 12 : undefined }}>
        {value}
      </span>
    </div>
  );
}

export function Tabs<T extends string>({ tabs, value, onChange, className, id = "tabs" }: {
  tabs: { id: T; label: string; icon?: LucideIcon; count?: number }[]; value: T; onChange: (v: T) => void; className?: string; id?: string;
}) {
  return (
    <div role="tablist" className={cn("no-scrollbar inline-flex max-w-full gap-1 overflow-x-auto rounded-xl border border-line bg-white/70 p-1 backdrop-blur", className)}>
      {tabs.map((t) => {
        const active = t.id === value;
        return (
          <button
            key={t.id}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(t.id)}
            className={cn("relative flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors", active ? "text-white" : "text-muted hover:text-ink")}
          >
            {active && <motion.span layoutId={`${id}-pill`} className="absolute inset-0 rounded-lg bg-primary shadow-soft" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
            {t.icon && <t.icon className="relative size-4" />}
            <span className="relative">{t.label}</span>
            {t.count !== undefined && (
              <span className={cn("relative rounded-full px-1.5 text-[10px] font-bold", active ? "bg-white/20" : "bg-primary-soft text-primary")}>{t.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function Field({ label, hint, children, className }: { label: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

export function Input({ className, icon: Icon, ...rest }: InputHTMLAttributes<HTMLInputElement> & { icon?: LucideIcon }) {
  return (
    <div className="relative">
      {Icon && <Icon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />}
      <input
        className={cn(
          "h-10 w-full rounded-xl border border-line bg-white/80 px-3 text-sm text-ink placeholder:text-muted/70 transition focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-none",
          Icon && "pl-9", className,
        )}
        {...rest}
      />
    </div>
  );
}

export function Select({ className, children, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select
        className={cn("h-10 w-full appearance-none rounded-xl border border-line bg-white/80 pr-9 pl-3 text-sm text-ink transition focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-none", className)}
        {...rest}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted" />
    </div>
  );
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn("relative h-6 w-11 shrink-0 rounded-full transition-colors", checked ? "bg-primary" : "bg-line")}
    >
      <motion.span layout transition={{ type: "spring", stiffness: 500, damping: 32 }} className={cn("absolute top-0.5 size-5 rounded-full bg-white shadow", checked ? "right-0.5" : "left-0.5")} />
    </button>
  );
}

export function Chip({ active, onClick, children, icon: Icon }: { active?: boolean; onClick?: () => void; children: ReactNode; icon?: LucideIcon }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-all",
        active ? "border-primary bg-primary text-white shadow-soft" : "border-line bg-white/70 text-ink hover:border-primary/40",
      )}
    >
      {Icon && <Icon className="size-3.5" />}
      {children}
    </button>
  );
}

export function EmptyState({ icon: Icon, title, body, action }: { icon: LucideIcon; title: string; body?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-white/50 px-6 py-14 text-center">
      <span className="grid size-14 place-items-center rounded-2xl bg-primary-soft text-primary"><Icon className="size-7" /></span>
      <p className="mt-4 font-semibold text-ink">{title}</p>
      {body && <p className="mt-1 max-w-sm text-sm text-muted">{body}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Modal({ open, onClose, title, children, wide = false }: { open: boolean; onClose: () => void; title: string; children: ReactNode; wide?: boolean }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[90] flex items-end justify-center p-0 sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-primary-dark/45 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            role="dialog" aria-modal="true" aria-label={title}
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ type: "spring", bounce: 0.18, duration: 0.5 }}
            className={cn("relative max-h-[90vh] w-full overflow-y-auto rounded-t-3xl border border-line bg-white shadow-lift sm:rounded-3xl", wide ? "sm:max-w-3xl" : "sm:max-w-lg")}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-white/90 px-6 py-4 backdrop-blur">
              <h2 className="text-lg font-semibold text-ink">{title}</h2>
              <button onClick={onClose} aria-label="Close" className="rounded-lg p-1.5 text-muted hover:bg-primary-soft"><X className="size-5" /></button>
            </div>
            <div className="p-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Avatar({ initials, className }: { initials: string; className?: string }) {
  return (
    <span className={cn("grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-[#0e7490] text-xs font-bold text-white ring-2 ring-white", className)}>
      {initials}
    </span>
  );
}

export function Explain({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-secondary/40 bg-secondary-soft/60">
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-semibold text-primary-dark">
        Why am I seeing this?
        <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="px-3 pb-3 text-xs leading-relaxed text-primary-dark/85">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
