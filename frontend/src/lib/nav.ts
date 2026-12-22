import {
  LayoutDashboard, UserRound, FileText, Compass, Target, GraduationCap, BriefcaseBusiness,
  KanbanSquare, Bot, BarChart3, LineChart, Telescope, Lightbulb, Store, HandCoins,
  Building2, School, FileBarChart, Bell, ShieldCheck, Settings, Smartphone, LifeBuoy,
  type LucideIcon,
} from "lucide-react";
import type { DictKey } from "./i18n";

export type Role = "jobseeker" | "student" | "entrepreneur" | "employer" | "institution" | "analyst" | "admin";

export const ROLES: { id: Role; label: string; desc: string }[] = [
  { id: "jobseeker", label: "Job Seeker", desc: "Youth, graduates, unemployed & informal workers" },
  { id: "student", label: "Student / Counsellor", desc: "Explore careers and guide learners" },
  { id: "entrepreneur", label: "Entrepreneur / MSME", desc: "Entrepreneurs, cooperatives & MSMEs" },
  { id: "employer", label: "Employer", desc: "Post vacancies and find talent" },
  { id: "institution", label: "Training Institution", desc: "TVET & universities aligning curricula" },
  { id: "analyst", label: "Policy Analyst", desc: "Ministries, statistics offices, partners" },
  { id: "admin", label: "Administrator", desc: "Manage users, data and models" },
];

export interface NavItem {
  key: DictKey;
  href: string;
  icon: LucideIcon;
  roles: Role[] | "all";
  badge?: string;
}

export interface NavGroup {
  key: DictKey;
  items: NavItem[];
}

const PEOPLE: Role[] = ["jobseeker", "student"];

export const NAV: NavGroup[] = [
  {
    key: "overview",
    items: [
      { key: "dashboard", href: "/dashboard", icon: LayoutDashboard, roles: "all" },
      { key: "assistant", href: "/assistant", icon: Bot, roles: "all", badge: "AI" },
    ],
  },
  {
    key: "career",
    items: [
      { key: "profile", href: "/profile", icon: UserRound, roles: [...PEOPLE, "entrepreneur"] },
      { key: "cv", href: "/cv-builder", icon: FileText, roles: PEOPLE },
      { key: "careers", href: "/careers", icon: Compass, roles: PEOPLE },
      { key: "skills", href: "/skills-gap", icon: Target, roles: PEOPLE },
      { key: "training", href: "/training", icon: GraduationCap, roles: [...PEOPLE, "entrepreneur"] },
      { key: "jobs", href: "/jobs", icon: BriefcaseBusiness, roles: PEOPLE, badge: "9" },
      { key: "applications", href: "/applications", icon: KanbanSquare, roles: ["jobseeker"] },
    ],
  },
  {
    key: "intelligence",
    items: [
      { key: "labour", href: "/labour-market", icon: BarChart3, roles: "all" },
      { key: "economy", href: "/economy", icon: LineChart, roles: ["analyst", "admin", "entrepreneur", "institution", "student"] },
      { key: "forecasts", href: "/forecasts", icon: Telescope, roles: "all" },
      { key: "opportunities", href: "/opportunities", icon: Lightbulb, roles: ["jobseeker", "entrepreneur", "analyst", "student"], badge: "New" },
    ],
  },
  {
    key: "enterprise",
    items: [
      { key: "business", href: "/business", icon: Store, roles: ["entrepreneur", "jobseeker"] },
      { key: "funding", href: "/funding", icon: HandCoins, roles: ["entrepreneur", "jobseeker"] },
    ],
  },
  {
    key: "partners",
    items: [
      { key: "employer", href: "/employer", icon: Building2, roles: ["employer", "admin"] },
      { key: "institution", href: "/institution", icon: School, roles: ["institution", "admin"] },
      { key: "reports", href: "/reports", icon: FileBarChart, roles: ["analyst", "admin", "institution", "employer"] },
    ],
  },
  {
    key: "system",
    items: [
      { key: "notifications", href: "/notifications", icon: Bell, roles: "all" },
      { key: "admin", href: "/admin", icon: ShieldCheck, roles: ["admin"] },
      { key: "ussd", href: "/ussd", icon: Smartphone, roles: "all" },
      { key: "settings", href: "/settings", icon: Settings, roles: "all" },
      { key: "help", href: "/help", icon: LifeBuoy, roles: "all" },
    ],
  },
];

export function navFor(role: Role) {
  return NAV.map((g) => ({
    ...g,
    items: g.items.filter((i) => i.roles === "all" || i.roles.includes(role)),
  })).filter((g) => g.items.length > 0);
}
