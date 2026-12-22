"use client";

import { useState } from "react";
import { Download, Filter, RotateCcw } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { Button, Select } from "./ui";
import { DISTRICTS, PROVINCES, SECTORS } from "@/lib/data";

export interface Filters { province: string; district: string; sector: string; gender: string; age: string; period: string }
export const DEFAULT_FILTERS: Filters = { province: "All", district: "All", sector: "All", gender: "All", age: "All", period: "Last 12 months" };

/** One filter row above the charts it controls. */
export function FilterBar({ value, onChange, showExport = true }: { value: Filters; onChange: (f: Filters) => void; showExport?: boolean }) {
  const { toast } = useApp();
  const set = (k: keyof Filters, v: string) => onChange({ ...value, [k]: v, ...(k === "province" ? { district: "All" } : {}) });
  const districts = DISTRICTS.filter((d) => value.province === "All" || d.province === value.province);
  const active = Object.entries(value).filter(([k, v]) => v !== DEFAULT_FILTERS[k as keyof Filters]).length;

  return (
    <div className="glass sticky top-[4.5rem] z-20 mb-6 rounded-2xl border border-line p-3 shadow-soft">
      <div className="flex flex-wrap items-center gap-2">
        <span className="flex items-center gap-1.5 px-1 text-sm font-semibold text-ink"><Filter className="size-4 text-primary" />Filters{active > 0 && <span className="rounded-full bg-primary px-1.5 text-[10px] text-white">{active}</span>}</span>
        <div className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          <Select aria-label="Period" value={value.period} onChange={(e) => set("period", e.target.value)} className="h-9 text-xs">
            {["Last 12 months", "Last 3 years", "Last 5 years", "Since 2019"].map((p) => <option key={p}>{p}</option>)}
          </Select>
          <Select aria-label="Province" value={value.province} onChange={(e) => set("province", e.target.value)} className="h-9 text-xs">
            <option value="All">All provinces</option>{PROVINCES.map((p) => <option key={p}>{p}</option>)}
          </Select>
          <Select aria-label="District" value={value.district} onChange={(e) => set("district", e.target.value)} className="h-9 text-xs">
            <option value="All">All districts</option>{districts.map((d) => <option key={d.name}>{d.name}</option>)}
          </Select>
          <Select aria-label="Sector" value={value.sector} onChange={(e) => set("sector", e.target.value)} className="h-9 text-xs">
            <option value="All">All sectors</option>{SECTORS.map((s) => <option key={s}>{s}</option>)}
          </Select>
          <Select aria-label="Gender" value={value.gender} onChange={(e) => set("gender", e.target.value)} className="h-9 text-xs">
            <option value="All">All genders</option><option>Female</option><option>Male</option>
          </Select>
          <Select aria-label="Age group" value={value.age} onChange={(e) => set("age", e.target.value)} className="h-9 text-xs">
            <option value="All">All ages</option><option>16–24</option><option>25–34</option><option>35–54</option><option>55+</option>
          </Select>
        </div>
        <div className="flex gap-2">
          {active > 0 && <Button variant="ghost" size="sm" icon={RotateCcw} onClick={() => onChange(DEFAULT_FILTERS)}>Reset</Button>}
          {showExport && <Button variant="outline" size="sm" icon={Download} onClick={() => toast("Export started", { body: "CSV with current filters will download shortly." })}>Export</Button>}
        </div>
      </div>
    </div>
  );
}

export function useFilters() {
  return useState<Filters>(DEFAULT_FILTERS);
}
