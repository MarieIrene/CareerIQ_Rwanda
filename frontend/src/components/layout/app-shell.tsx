"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  Bell, ChevronDown, ChevronsLeft, Command, Globe, LayoutDashboard, LogOut, Menu, Search, Sparkles,
  UserRound, X, Bot, BriefcaseBusiness, Lightbulb, BarChart3, ArrowRight, Check, FlaskConical, Crown,
} from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { Logo, LogoMark } from "@/components/logo";
import { Avatar } from "@/components/ui";
import { LANGS } from "@/lib/i18n";
import { navFor, ROLES, NAV } from "@/lib/nav";
import { NOTIFICATIONS, USER } from "@/lib/data";
import { cn } from "@/lib/utils";

function useClickOutside(ref: React.RefObject<HTMLElement | null>, cb: () => void) {
  useEffect(() => {
    const h = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && cb();
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [ref, cb]);
}

/* ------------------------------------------------------------ Sidebar */
function SidebarContent({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const { role, t } = useApp();
  const pathname = usePathname();
  const groups = navFor(role);

  return (
    <div className="flex h-full flex-col">
      <div className={cn("flex h-16 items-center px-4", collapsed && "justify-center px-0")}>
        {collapsed ? <Link href="/dashboard" aria-label="Dashboard"><LogoMark /></Link> : <Logo light href="/dashboard" />}
      </div>
      <nav className="no-scrollbar flex-1 space-y-5 overflow-y-auto px-3 py-4" aria-label="Main">
        {groups.map((g) => (
          <div key={g.key}>
            {!collapsed && <p className="mb-1.5 px-3 text-[10px] font-bold tracking-[0.16em] text-white/40 uppercase">{t(g.key)}</p>}
            <ul className="space-y-0.5">
              {g.items.map((item) => {
                const active = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      title={collapsed ? t(item.key) : undefined}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group relative flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                        active ? "text-primary-dark" : "text-white/70 hover:bg-white/[0.07] hover:text-white",
                        collapsed && "justify-center px-0",
                      )}
                    >
                      {active && (
                        <motion.span layoutId="nav-active" className="absolute inset-0 rounded-xl bg-gradient-to-r from-secondary to-[#a7f3e4] shadow-glow" transition={{ type: "spring", bounce: 0.18, duration: 0.5 }} />
                      )}
                      <item.icon className={cn("relative size-[18px] shrink-0 transition-transform group-hover:scale-110", active ? "text-primary-dark" : "text-secondary/80")} />
                      {!collapsed && <span className="relative truncate">{t(item.key)}</span>}
                      {!collapsed && item.badge && (
                        <span className={cn("relative ml-auto rounded-full px-1.5 py-px text-[10px] font-bold", active ? "bg-primary-dark text-secondary" : "bg-secondary/15 text-secondary")}>{item.badge}</span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      {!collapsed && (
        <div className="m-3 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-4">
          <div className="flex items-center gap-2 text-secondary"><Crown className="size-4" /><span className="text-xs font-bold tracking-wide uppercase">Premium</span></div>
          <p className="mt-1.5 text-xs leading-relaxed text-white/70">Unlock 5-year forecasts, unlimited CV exports and priority job alerts.</p>
          <Link href="/settings#billing" onClick={onNavigate} className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-secondary hover:underline">
            Upgrade with MoMo <ArrowRight className="size-3" />
          </Link>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------ Command palette */
function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useApp();
  const router = useRouter();
  const [q, setQ] = useState("");
  const all = useMemo(() => NAV.flatMap((g) => g.items), []);
  const results = all.filter((i) => t(i.key).toLowerCase().includes(q.toLowerCase()) || i.href.includes(q.toLowerCase()));

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[95] flex items-start justify-center p-4 pt-[12vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-primary-dark/40 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-white shadow-lift"
            role="dialog" aria-label="Search"
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search className="size-5 text-muted" />
              <input
                autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("search")}
                className="h-14 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && results[0]) { router.push(results[0].href); onClose(); }
                }}
              />
              <kbd className="rounded-md border border-line bg-canvas px-1.5 py-0.5 text-[10px] text-muted">ESC</kbd>
            </div>
            <ul className="max-h-80 overflow-y-auto p-2">
              {results.map((r) => (
                <li key={r.href}>
                  <button onClick={() => { router.push(r.href); onClose(); }} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm hover:bg-primary-soft">
                    <span className="grid size-8 place-items-center rounded-lg bg-primary-soft text-primary"><r.icon className="size-4" /></span>
                    <span className="flex-1 font-medium text-ink">{t(r.key)}</span>
                    <ArrowRight className="size-4 text-muted" />
                  </button>
                </li>
              ))}
              {!results.length && <li className="px-3 py-8 text-center text-sm text-muted">No results for “{q}”.</li>}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------ Topbar menus */
function Dropdown({ trigger, children, align = "right", width = "w-64" }: { trigger: (open: boolean) => ReactNode; children: (close: () => void) => ReactNode; align?: "left" | "right"; width?: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, () => setOpen(false));
  return (
    <div className="relative" ref={ref}>
      <div onClick={() => setOpen((o) => !o)}>{trigger(open)}</div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className={cn("glass absolute top-full z-50 mt-2 overflow-hidden rounded-2xl border border-line shadow-lift", width, align === "right" ? "right-0 origin-top-right" : "left-0 origin-top-left")}
          >
            {children(() => setOpen(false))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Topbar({ onMenu, onSearch }: { onMenu: () => void; onSearch: () => void }) {
  const { role, setRole, lang, setLang, t, toast } = useApp();
  const router = useRouter();
  const unread = NOTIFICATIONS.filter((n) => n.unread).length;
  const roleLabel = ROLES.find((r) => r.id === role)?.label;

  return (
    <header className="glass sticky top-0 z-40 flex h-16 items-center gap-2 border-b border-line/80 px-3 sm:gap-3 sm:px-6">
      <button onClick={onMenu} className="rounded-xl p-2 text-ink hover:bg-primary-soft lg:hidden" aria-label="Open menu"><Menu className="size-5" /></button>

      <button onClick={onSearch} aria-label="Search" className="group flex h-10 min-w-0 flex-1 items-center gap-2 rounded-xl border border-line bg-white/70 px-3 text-left text-sm text-muted transition hover:border-primary/30 hover:bg-white md:max-w-md">
        <Search className="size-4 shrink-0" />
        <span className="hidden truncate min-[420px]:inline">{t("search")}</span>
        <kbd className="ml-auto hidden items-center gap-0.5 rounded-md border border-line bg-canvas px-1.5 py-0.5 text-[10px] sm:flex"><Command className="size-3" />K</kbd>
      </button>

      <span className="hidden items-center gap-1 rounded-full border border-amber-200 bg-warning px-2.5 py-1 text-[11px] font-semibold text-warning-ink xl:inline-flex" title="All figures are illustrative sample data">
        <FlaskConical className="size-3.5" /> Demo data
      </span>

      <div className="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-2">
        {/* Role switcher (prototype) */}
        <Dropdown
          width="w-72"
          trigger={(open) => (
            <button className="hidden h-10 items-center gap-2 rounded-xl border border-line bg-white/70 px-3 text-sm font-medium text-ink hover:bg-white md:flex" aria-haspopup="menu">
              <Sparkles className="size-4 text-primary" />
              <span className="max-w-[140px] truncate">{roleLabel}</span>
              <ChevronDown className={cn("size-4 text-muted transition-transform", open && "rotate-180")} />
            </button>
          )}
        >
          {(close) => (
            <div className="p-2">
              <p className="px-3 pt-1 pb-2 text-[11px] font-semibold tracking-wide text-muted uppercase">View platform as</p>
              {ROLES.map((r) => (
                <button key={r.id} onClick={() => { setRole(r.id); close(); toast(`Switched to ${r.label} view`, { kind: "info" }); router.push("/dashboard"); }}
                  className={cn("flex w-full items-start gap-3 rounded-xl px-3 py-2 text-left hover:bg-primary-soft", r.id === role && "bg-primary-soft")}>
                  <span className="mt-0.5 grid size-5 place-items-center">{r.id === role && <Check className="size-4 text-primary" />}</span>
                  <span><span className="block text-sm font-semibold text-ink">{r.label}</span><span className="block text-xs text-muted">{r.desc}</span></span>
                </button>
              ))}
            </div>
          )}
        </Dropdown>

        {/* Language */}
        <Dropdown
          width="w-44"
          trigger={() => (
            <button className="flex h-10 items-center gap-1.5 rounded-xl px-2.5 text-sm font-semibold text-ink hover:bg-primary-soft" aria-label="Change language">
              <Globe className="size-4 text-primary" />
              {LANGS.find((l) => l.code === lang)?.short}
            </button>
          )}
        >
          {(close) => (
            <div className="p-1.5">
              {LANGS.map((l) => (
                <button key={l.code} onClick={() => { setLang(l.code); close(); }} className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-primary-soft">
                  {l.label}
                  {l.code === lang && <Check className="size-4 text-primary" />}
                </button>
              ))}
            </div>
          )}
        </Dropdown>

        {/* Notifications */}
        <Dropdown
          width="w-[min(360px,calc(100vw-1.5rem))]"
          trigger={() => (
            <button className="relative grid size-10 place-items-center rounded-xl text-ink hover:bg-primary-soft" aria-label={`${unread} unread notifications`}>
              <Bell className="size-5" />
              {unread > 0 && (
                <span className="absolute top-2 right-2 grid size-4 place-items-center rounded-full bg-error text-[9px] font-bold text-white">
                  <span className="absolute inset-0 animate-pulse-ring rounded-full bg-error" />
                  <span className="relative">{unread}</span>
                </span>
              )}
            </button>
          )}
        >
          {(close) => (
            <div>
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <p className="font-semibold text-ink">{t("notifications")}</p>
                <span className="text-xs font-semibold text-primary">{unread} new</span>
              </div>
              <ul className="max-h-80 overflow-y-auto">
                {NOTIFICATIONS.slice(0, 4).map((n) => (
                  <li key={n.id} className={cn("flex gap-3 border-b border-line/60 px-4 py-3", n.unread && "bg-secondary-soft/40")}>
                    <span className={cn("mt-1.5 size-2 shrink-0 rounded-full", n.unread ? "bg-primary" : "bg-line")} />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink">{n.title}</p>
                      <p className="truncate text-xs text-muted">{n.body}</p>
                      <p className="mt-0.5 text-[11px] text-muted/80">{n.time} · {n.channel}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link href="/notifications" onClick={close} className="block px-4 py-3 text-center text-sm font-semibold text-primary hover:bg-primary-soft">View all</Link>
            </div>
          )}
        </Dropdown>

        {/* User */}
        <Dropdown
          width="w-60"
          trigger={() => (
            <button className="flex items-center gap-2 rounded-xl p-1 pr-2 hover:bg-primary-soft" aria-label="Account menu">
              <Avatar initials={USER.initials} />
              <span className="hidden text-left leading-tight lg:block">
                <span className="block text-sm font-semibold text-ink">{USER.name}</span>
                <span className="block text-[11px] text-muted">{USER.district}, {USER.province}</span>
              </span>
            </button>
          )}
        >
          {(close) => (
            <div className="p-1.5">
              <div className="px-3 py-2 md:hidden">
                <p className="mb-1 text-[11px] font-semibold text-muted uppercase">Role</p>
                <select value={role} onChange={(e) => { setRole(e.target.value as typeof role); close(); router.push("/dashboard"); }} className="w-full rounded-lg border border-line bg-white px-2 py-1.5 text-sm">
                  {ROLES.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
                </select>
              </div>
              {[
                { href: "/profile", label: t("profile"), icon: UserRound },
                { href: "/dashboard", label: t("dashboard"), icon: LayoutDashboard },
              ].map((i) => (
                <Link key={i.href} href={i.href} onClick={close} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm hover:bg-primary-soft"><i.icon className="size-4 text-primary" />{i.label}</Link>
              ))}
              <Link href="/login" onClick={close} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-error hover:bg-red-50"><LogOut className="size-4" />{t("logout")}</Link>
            </div>
          )}
        </Dropdown>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------ Mobile bottom nav */
function BottomNav() {
  const pathname = usePathname();
  const items = [
    { href: "/dashboard", icon: LayoutDashboard, label: "Home" },
    { href: "/jobs", icon: BriefcaseBusiness, label: "Jobs" },
    { href: "/assistant", icon: Bot, label: "Assistant" },
    { href: "/opportunities", icon: Lightbulb, label: "Ideas" },
    { href: "/labour-market", icon: BarChart3, label: "Market" },
  ];
  return (
    <nav className="glass fixed inset-x-0 bottom-0 z-40 border-t border-line pb-[env(safe-area-inset-bottom)] lg:hidden" aria-label="Quick">
      <ul className="grid grid-cols-5">
        {items.map((i) => {
          const active = pathname === i.href;
          return (
            <li key={i.href}>
              <Link href={i.href} className={cn("relative flex flex-col items-center gap-0.5 py-2 text-[10px] font-semibold", active ? "text-primary" : "text-muted")}>
                {active && <motion.span layoutId="bottom-active" className="absolute top-0 h-0.5 w-8 rounded-full bg-primary" />}
                <i.icon className="size-5" />
                {i.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/* ------------------------------------------------------------ Shell */
export function AppShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setCmdOpen((o) => !o); }
      if (e.key === "Escape") setCmdOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="relative min-h-screen">
      {/* ambient background */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 right-[-10%] size-[520px] rounded-full bg-secondary/20 blur-[120px]" />
        <div className="absolute bottom-[-20%] left-[20%] size-[480px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)] opacity-60" />
      </div>

      {/* Desktop sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 80 : 268 }}
        transition={{ type: "spring", bounce: 0, duration: 0.4 }}
        className="fixed inset-y-0 left-0 z-30 hidden overflow-hidden bg-gradient-to-b from-primary to-primary-dark lg:block"
      >
        <div className="bg-grid-light pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-secondary/20 blur-3xl" />
        <div className="relative h-full"><SidebarContent collapsed={collapsed} /></div>
        <button
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="absolute top-5 right-3 hidden rounded-lg p-1 text-white/50 hover:bg-white/10 hover:text-white lg:block"
          style={{ right: collapsed ? 28 : 12, top: collapsed ? "auto" : 20, bottom: collapsed ? 20 : "auto" }}
        >
          <ChevronsLeft className={cn("size-4 transition-transform", collapsed && "rotate-180")} />
        </button>
      </motion.aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div className="fixed inset-0 z-50 bg-primary-dark/50 backdrop-blur-sm lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)} />
            <motion.aside
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "spring", bounce: 0, duration: 0.35 }}
              className="fixed inset-y-0 left-0 z-50 w-[280px] overflow-hidden bg-gradient-to-b from-primary to-primary-dark lg:hidden"
            >
              <button onClick={() => setMobileOpen(false)} className="absolute top-4 right-3 z-10 rounded-lg p-1.5 text-white/70 hover:bg-white/10" aria-label="Close menu"><X className="size-5" /></button>
              <SidebarContent collapsed={false} onNavigate={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className={cn("flex min-h-screen flex-col transition-[padding] duration-300", collapsed ? "lg:pl-20" : "lg:pl-[268px]")}>
        <Topbar onMenu={() => setMobileOpen(true)} onSearch={() => setCmdOpen(true)} />
        <main id="main" className="mx-auto w-full max-w-[1440px] flex-1 px-4 pt-6 pb-24 sm:px-6 lg:px-8 lg:pb-10">
          <motion.div key={pathname} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
            {children}
          </motion.div>
        </main>
        <footer className="hidden border-t border-line/70 px-8 py-4 text-xs text-muted lg:flex lg:justify-between">
          <span>© 2026 CareerIQ Rwanda · Final-year project prototype</span>
          <span>Compliant by design with Law No. 058/2021 on personal data protection</span>
        </footer>
      </div>

      <BottomNav />
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
    </div>
  );
}
