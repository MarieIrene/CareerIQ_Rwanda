import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-9", className)} aria-hidden>
      <defs>
        <linearGradient id="lm-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#164e63" />
          <stop offset="1" stopColor="#0e3443" />
        </linearGradient>
        <linearGradient id="lm-fg" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#14b8a6" />
          <stop offset="1" stopColor="#5eead4" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#lm-bg)" />
      {/* rising bars = market intelligence */}
      <rect x="9" y="22" width="4.5" height="9" rx="1.5" fill="#5eead4" opacity="0.45" />
      <rect x="16" y="17" width="4.5" height="14" rx="1.5" fill="#5eead4" opacity="0.7" />
      <rect x="23" y="12" width="4.5" height="19" rx="1.5" fill="url(#lm-fg)" />
      {/* spark = opportunity */}
      <circle cx="31" cy="9.5" r="3" fill="#5eead4" />
      <path d="M10 19 L18 13.5 L24 15.5 L30 9.5" stroke="#d5faf3" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ light = false, className, href = "/" }: { light?: boolean; className?: string; href?: string }) {
  return (
    <Link href={href} className={cn("group flex items-center gap-2.5", className)} aria-label="CareerIQ Rwanda home">
      <LogoMark className="transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-105" />
      <span className="leading-none">
        <span className={cn("block text-[17px] font-extrabold tracking-tight", light ? "text-white" : "text-ink")}>
          Career<span className={light ? "text-secondary" : "text-primary"}>IQ</span>
        </span>
        <span className={cn("block text-[10px] font-semibold tracking-[0.22em] uppercase", light ? "text-white/60" : "text-muted")}>Rwanda</span>
      </span>
    </Link>
  );
}
