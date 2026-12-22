import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export const fmtRWF = (n: number) =>
  `RWF ${n >= 1_000_000 ? `${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1)}M` : n >= 1000 ? `${Math.round(n / 1000)}k` : n}`;

export const fmtNum = (n: number) => new Intl.NumberFormat("en-US").format(n);

export const fmtCompact = (n: number) =>
  new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n);

/** Tone for a 0–100 score: used with an icon/label, never colour alone */
export function scoreTone(score: number) {
  if (score >= 80) return { label: "Excellent", cls: "text-emerald-700 bg-emerald-50 ring-emerald-200" };
  if (score >= 65) return { label: "Strong", cls: "text-primary bg-primary-soft ring-line" };
  if (score >= 50) return { label: "Fair", cls: "text-warning-ink bg-warning ring-amber-200" };
  return { label: "Low", cls: "text-error bg-red-50 ring-red-200" };
}
