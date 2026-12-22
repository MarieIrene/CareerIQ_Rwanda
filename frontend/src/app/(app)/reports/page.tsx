"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  CalendarClock, CheckCircle2, Download, FileBarChart, FileSpreadsheet, FileText, FileType2, Loader2, Mail,
  Repeat, Sheet, Sparkles, Trash2, MapPinned, Users, Briefcase, LineChart,
} from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { Badge, Button, Card, CardHeader, Field, Input, PageHeader, Select } from "@/components/ui";
import { FilterBar, useFilters } from "@/components/filter-bar";
import { DEMAND_BY_SECTOR, DISTRICTS, LABOUR_TREND } from "@/lib/data";
import { cn } from "@/lib/utils";

const TEMPLATES = [
  { id: "youth", t: "Youth unemployment by district", d: "Rates, trends and hotspots", i: MapPinned },
  { id: "demand", t: "Labour demand by sector", d: "Vacancies, growth & top occupations", i: Briefcase },
  { id: "skills", t: "Skills shortages & surpluses", d: "For curriculum & policy planning", i: Users },
  { id: "economy", t: "Economic outlook brief", d: "GDP, inflation, trade & jobs link", i: LineChart },
];

const FORMATS = [{ id: "pdf", l: "PDF", i: FileText }, { id: "xlsx", l: "Excel", i: FileSpreadsheet }, { id: "csv", l: "CSV", i: Sheet }] as const;

const LIBRARY = [
  { n: "Youth unemployment by district — Q3 2026", f: "PDF", by: "analyst.keza", d: "21 Dec 2026", s: "2.4 MB" },
  { n: "Labour demand by sector — Nov 2026", f: "Excel", by: "you", d: "02 Dec 2026", s: "640 KB" },
  { n: "Skills shortages — Eastern Province", f: "PDF", by: "you", d: "18 Nov 2026", s: "1.8 MB" },
  { n: "Raw vacancies extract", f: "CSV", by: "system (scheduled)", d: "15 Nov 2026", s: "9.1 MB" },
];

function downloadCsv(name: string, rows: (string | number)[][]) {
  const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url; a.download = `${name}.csv`; a.click();
  URL.revokeObjectURL(url);
}

export default function ReportsPage() {
  const { toast } = useApp();
  const [filters, setFilters] = useFilters();
  const [tpl, setTpl] = useState("youth");
  const [fmt, setFmt] = useState<(typeof FORMATS)[number]["id"]>("pdf");
  const [busy, setBusy] = useState(false);

  const generate = () => {
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      if (fmt === "csv") {
        const rows: (string | number)[][] = tpl === "youth"
          ? [["District", "Province", "Youth unemployment %", "Unemployment %"], ...DISTRICTS.map((d) => [d.name, d.province, d.youthUnemployment, d.unemployment])]
          : tpl === "demand" ? [["Sector", "Vacancies", "Growth %"], ...DEMAND_BY_SECTOR.map((d) => [d.sector, d.vacancies, d.growth])]
          : [["Quarter", "Unemployment %", "Youth %", "LFPR %"], ...LABOUR_TREND.map((d) => [d.q, d.unemployment, d.youth, d.lfpr])];
        downloadCsv(`careeriq-${tpl}-report`, rows);
        toast("CSV downloaded", { body: "Illustrative demo data." });
      } else if (fmt === "pdf") {
        toast("Report ready", { body: "Opening print dialog — choose “Save as PDF”." });
        setTimeout(() => window.print(), 400);
      } else {
        toast("Excel report generated", { body: "Added to your report library." });
      }
    }, 1200);
  };

  return (
    <>
      <PageHeader icon={FileBarChart} title="Reports" subtitle="Build, export and schedule reports in PDF, Excel or CSV — filtered by region, district, sector, gender and age." />
      <FilterBar value={filters} onChange={setFilters} showExport={false} />

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader title="1. Choose a report" icon={Sparkles} />
          <div className="grid gap-3 p-5 sm:grid-cols-2">
            {TEMPLATES.map((t) => (
              <motion.button whileTap={{ scale: 0.98 }} key={t.id} onClick={() => setTpl(t.id)} aria-pressed={tpl === t.id}
                className={cn("flex items-start gap-3 rounded-2xl border p-4 text-left transition-all", tpl === t.id ? "border-primary bg-primary-soft/70 ring-2 ring-primary/15" : "border-line bg-white/70 hover:border-primary/40")}>
                <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl", tpl === t.id ? "bg-primary text-secondary" : "bg-primary-soft text-primary")}><t.i className="size-5" /></span>
                <span><span className="block font-semibold">{t.t}</span><span className="block text-xs text-muted">{t.d}</span></span>
                {tpl === t.id && <CheckCircle2 className="ml-auto size-5 shrink-0 text-primary" />}
              </motion.button>
            ))}
          </div>
          <CardHeader title="2. Include" icon={CheckCircle2} className="pt-2" />
          <div className="flex flex-wrap gap-3 p-5">
            {["Executive summary", "Charts", "District map", "Data tables", "Methodology & sources", "Forecasts"].map((x, i) => (
              <label key={x} className="flex items-center gap-2 rounded-xl border border-line bg-white/70 px-3 py-2 text-sm"><input type="checkbox" defaultChecked={i < 5} className="accent-primary" />{x}</label>
            ))}
          </div>
        </Card>

        <Card className="h-fit">
          <CardHeader title="3. Export" icon={Download} />
          <div className="space-y-5 p-5">
            <div className="grid grid-cols-3 gap-2">
              {FORMATS.map((f) => (
                <button key={f.id} onClick={() => setFmt(f.id)} aria-pressed={fmt === f.id}
                  className={cn("flex flex-col items-center gap-1.5 rounded-xl border py-3 text-sm font-semibold transition", fmt === f.id ? "border-primary bg-primary text-white" : "border-line hover:border-primary/40")}>
                  <f.i className="size-5" />{f.l}
                </button>
              ))}
            </div>
            <Field label="Report title"><Input defaultValue={TEMPLATES.find((t) => t.id === tpl)?.t} key={tpl} /></Field>
            <Field label="Language"><Select><option>English</option><option>Ikinyarwanda</option><option>Français</option></Select></Field>
            <Button size="lg" className="w-full" icon={busy ? Loader2 : Download} disabled={busy} onClick={generate}>{busy ? "Generating…" : `Generate ${FORMATS.find((f) => f.id === fmt)?.l}`}</Button>
            <div className="rounded-xl border border-line bg-canvas/60 p-4">
              <p className="flex items-center gap-2 text-sm font-semibold"><Repeat className="size-4 text-primary" />Schedule this report</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Select className="h-9 text-xs"><option>Monthly</option><option>Quarterly</option><option>Weekly</option></Select>
                <Button size="sm" variant="secondary" icon={Mail} onClick={() => toast("Report scheduled", { body: "Delivered by email on the 1st of each month." })}>Schedule</Button>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader title="Report library" subtitle="Every export is recorded in the audit log" icon={FileType2} />
        <ul className="divide-y divide-line/70 p-3">
          {LIBRARY.map((r) => (
            <li key={r.n} className="flex flex-wrap items-center gap-3 rounded-xl px-2 py-3 hover:bg-canvas/70">
              <span className="grid size-10 place-items-center rounded-xl bg-primary-soft text-primary">{r.f === "PDF" ? <FileText className="size-5" /> : r.f === "Excel" ? <FileSpreadsheet className="size-5" /> : <Sheet className="size-5" />}</span>
              <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{r.n}</p><p className="text-xs text-muted">{r.by} · {r.d} · {r.s}</p></div>
              <Badge tone="gray">{r.f}</Badge>
              {r.by.includes("scheduled") && <Badge tone="mint" icon={CalendarClock}>Scheduled</Badge>}
              <div className="flex gap-1">
                <button aria-label="Download" className="rounded-lg p-2 text-muted hover:bg-primary-soft hover:text-primary" onClick={() => toast("Download started", { kind: "info" })}><Download className="size-4" /></button>
                <button aria-label="Delete" className="rounded-lg p-2 text-muted hover:bg-red-50 hover:text-error"><Trash2 className="size-4" /></button>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}
