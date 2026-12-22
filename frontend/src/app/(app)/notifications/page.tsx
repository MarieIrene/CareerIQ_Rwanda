"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Bell, BellOff, BriefcaseBusiness, CheckCheck, GraduationCap, HandCoins, Lightbulb, LineChart, Mail,
  MessageSquareText, MonitorSmartphone, ShieldAlert, Trash2, Settings2,
} from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { Badge, Button, Card, CardHeader, EmptyState, PageHeader, Tabs, Toggle } from "@/components/ui";
import { NOTIFICATIONS } from "@/lib/data";
import { cn } from "@/lib/utils";

const TYPE = {
  opportunity: { i: Lightbulb, c: "bg-secondary-soft text-primary" },
  job: { i: BriefcaseBusiness, c: "bg-primary-soft text-primary" },
  training: { i: GraduationCap, c: "bg-sky-50 text-sky-700" },
  market: { i: LineChart, c: "bg-violet-50 text-violet-700" },
  funding: { i: HandCoins, c: "bg-warning text-warning-ink" },
  security: { i: ShieldAlert, c: "bg-red-50 text-error" },
} as const;

const CHANNEL_ICON = { SMS: MessageSquareText, Email: Mail, "In-app": MonitorSmartphone } as const;

export default function NotificationsPage() {
  const { toast } = useApp();
  const [items, setItems] = useState(NOTIFICATIONS.map((n) => ({ ...n })));
  const [tab, setTab] = useState<"all" | "unread">("all");
  const [prefs, setPrefs] = useState<Record<string, Record<string, boolean>>>({
    "Job matches": { SMS: true, Email: true, "In-app": true },
    "New opportunities": { SMS: true, Email: false, "In-app": true },
    "Training & courses": { SMS: false, Email: true, "In-app": true },
    "Funding deadlines": { SMS: true, Email: true, "In-app": true },
    "Market updates": { SMS: false, Email: true, "In-app": true },
    "Security alerts": { SMS: true, Email: true, "In-app": true },
  });
  const shown = items.filter((n) => tab === "all" || n.unread);
  const unread = items.filter((n) => n.unread).length;

  return (
    <>
      <PageHeader icon={Bell} title="Notifications" subtitle="Alerts by SMS, email and in-app message — you choose what you receive and where."
        actions={<Button variant="outline" icon={CheckCheck} onClick={() => { setItems(items.map((n) => ({ ...n, unread: false }))); toast("All marked as read", { kind: "info" }); }}>Mark all read</Button>} />
      <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <div>
          <Tabs id="notif" className="mb-4" value={tab} onChange={setTab} tabs={[{ id: "all", label: "All", count: items.length }, { id: "unread", label: "Unread", count: unread }]} />
          <div className="space-y-3">
            <AnimatePresence initial={false}>
              {shown.map((n) => {
                const T = TYPE[n.type as keyof typeof TYPE];
                const C = CHANNEL_ICON[n.channel as keyof typeof CHANNEL_ICON];
                return (
                  <motion.div key={n.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 60, height: 0, marginTop: 0 }}>
                    <Card className={cn("group flex gap-4 p-4", n.unread && "border-primary/25 bg-gradient-to-r from-secondary-soft/50 to-white")}>
                      <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl", T.c)}><T.i className="size-5" /></span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-semibold">{n.title}</p>
                          {n.unread && <span className="mt-1.5 size-2.5 shrink-0 rounded-full bg-primary" aria-label="Unread" />}
                        </div>
                        <p className="mt-0.5 text-sm text-muted">{n.body}</p>
                        <div className="mt-2 flex items-center gap-2 text-xs text-muted"><span>{n.time}</span><Badge tone="gray" icon={C}>{n.channel}</Badge></div>
                      </div>
                      <button aria-label="Delete notification" onClick={() => setItems(items.filter((x) => x.id !== n.id))} className="self-start rounded-lg p-1.5 text-muted opacity-0 transition group-hover:opacity-100 hover:bg-red-50 hover:text-error focus:opacity-100"><Trash2 className="size-4" /></button>
                    </Card>
                  </motion.div>
                );
              })}
            </AnimatePresence>
            {!shown.length && <EmptyState icon={BellOff} title="You're all caught up" body="New alerts about jobs, opportunities and training will appear here." />}
          </div>
        </div>

        <Card className="h-fit">
          <CardHeader title="Delivery preferences" subtitle="SMS works on any phone" icon={Settings2} />
          <div className="overflow-x-auto p-5">
            <table className="w-full text-sm">
              <thead><tr className="text-xs text-muted"><th className="pb-3 text-left font-medium">Alert type</th>{(["SMS", "Email", "In-app"] as const).map((c) => { const I = CHANNEL_ICON[c]; return <th key={c} className="pb-3 font-medium"><span className="flex flex-col items-center gap-1"><I className="size-4" />{c}</span></th>; })}</tr></thead>
              <tbody className="divide-y divide-line/70">
                {Object.entries(prefs).map(([k, v]) => (
                  <tr key={k}>
                    <td className="py-3 pr-2">{k}</td>
                    {(["SMS", "Email", "In-app"] as const).map((c) => (
                      <td key={c} className="py-3 text-center"><span className="inline-flex"><Toggle label={`${k} by ${c}`} checked={v[c]} onChange={(val) => setPrefs({ ...prefs, [k]: { ...v, [c]: val } })} /></span></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-xs text-muted">Quiet hours: no SMS between 21:00 and 07:00. Security alerts are always sent.</p>
            <Button className="mt-4 w-full" onClick={() => toast("Preferences saved")}>Save preferences</Button>
          </div>
        </Card>
      </div>
    </>
  );
}
