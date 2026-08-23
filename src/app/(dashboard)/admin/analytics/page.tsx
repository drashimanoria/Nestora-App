"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { CATEGORY_LABELS, PRIORITY_LABELS } from "@/types";
import { useTheme } from "@/hooks/useTheme";

interface DashboardData {
  total: number; open: number; inProgress: number; resolved: number; overdue: number;
  totalResidents: number;
  byCategory: { category: string; _count: number }[];
  byPriority: { priority: string; _count: number }[];
  overdueByCategory: { category: string; _count: number }[];
  trend: { date: string; created: number; resolved: number }[];
  recentActivity: { id: string; action: string; complaint: { complaintNumber: string }; actor: { name: string; role: string }; createdAt: string; note: string | null }[];
  thresholdDays: number;
}

export default function AdminAnalyticsPage() {
  const { theme } = useTheme();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const t = (dark: string, light: string) => theme === "dark" ? dark : light;

  useEffect(() => {
    fetch("/api/dashboard")
      .then((r) => r.json())
      .then((d) => { if (d.success) setData(d.data); })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="max-w-6xl space-y-4">{[1,2,3].map(i => <div key={i} className={`rounded-xl h-32 animate-pulse ${t("bg-[#1a1a2e]", "bg-white border border-[#f0e6e0]")}`} />)}</div>;
  if (!data) return <div className="max-w-6xl"><p className={`text-sm ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Failed to load dashboard.</p></div>;

  const maxCategory = Math.max(...data.byCategory.map(c => c._count), 1);
  const cardClass = t("bg-[#1a1a2e]", "bg-white border border-[#f0e6e0]");

  return (
    <div className="max-w-6xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className={`text-xl font-bold ${t("text-white", "text-[#2d2d3a]")}`}>Dashboard</h1>
          <p className={`text-sm mt-1 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Overview of all complaints and activity</p>
        </div>
        <Link href="/admin/complaints" className={`text-sm font-medium ${theme === "dark" ? "text-[#a29bfe] hover:text-[#6c5ce7]" : "text-[#d4748a] hover:text-[#c9839a]"}`}>View all complaints →</Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        {[
          { label: "Total", value: data.total, color: t("text-white", "text-[#2d2d3a]") },
          { label: "Open", value: data.open, color: t("text-[#00b4d8]", "text-[#5a9ea3]") },
          { label: "In Progress", value: data.inProgress, color: t("text-[#fbbf24]", "text-[#b08520]") },
          { label: "Resolved", value: data.resolved, color: t("text-[#00d68f]", "text-[#3a8a60]") },
          { label: "Overdue", value: data.overdue, color: t("text-[#f87171]", "text-[#d45a5a]") },
        ].map((s) => (
          <div key={s.label} className={`rounded-xl px-4 py-4 card-glow ${cardClass} ${theme === "dark" ? "border border-[#2a2a4a]" : ""}`}>
            <p className={`text-[10px] font-semibold uppercase tracking-wider mb-1 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{s.label}</p>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <div className={`rounded-xl p-5 card-glow ${cardClass} ${theme === "dark" ? "border border-[#2a2a4a]" : ""}`}>
          <h2 className={`text-sm font-semibold mb-4 ${t("text-white", "text-[#2d2d3a]")}`}>Issues by Category</h2>
          <div className="space-y-2.5">
            {data.byCategory.map((c) => (
              <div key={c.category}>
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-xs ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{CATEGORY_LABELS[c.category as keyof typeof CATEGORY_LABELS] || c.category}</span>
                  <span className={`text-xs font-semibold ${t("text-white", "text-[#2d2d3a]")}`}>{c._count}</span>
                </div>
                <div className={`h-2 rounded-full overflow-hidden ${t("bg-[#2a2a4a]", "bg-[#f0e6e0]")}`}>
                  <div className={`h-full rounded-full ${theme === "dark" ? "bg-gradient-to-r from-[#6c5ce7] to-[#00b4d8]" : "bg-gradient-to-r from-[#d4748a] to-[#c9839a]"}`} style={{ width: `${(c._count / maxCategory) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={`rounded-xl p-5 card-glow ${cardClass} ${theme === "dark" ? "border border-[#2a2a4a]" : ""}`}>
          <h2 className={`text-sm font-semibold mb-4 ${t("text-white", "text-[#2d2d3a]")}`}>Priority Distribution</h2>
          <div className="space-y-3">
            {data.byPriority.map((p) => (
              <div key={p.priority} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${p.priority === "HIGH" ? t("bg-[#f87171]", "bg-[#d45a5a]") : p.priority === "MEDIUM" ? t("bg-[#fbbf24]", "bg-[#e0a830]") : t("bg-[#00d68f]", "bg-[#4caf7d]")}`} />
                  <span className={`text-sm ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{PRIORITY_LABELS[p.priority as keyof typeof PRIORITY_LABELS]}</span>
                </div>
                <span className={`text-sm font-bold ${t("text-white", "text-[#2d2d3a]")}`}>{p._count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={`rounded-xl p-5 mb-4 card-glow ${cardClass} ${theme === "dark" ? "border border-[#2a2a4a]" : ""}`}>
        <h2 className={`text-sm font-semibold mb-4 ${t("text-white", "text-[#2d2d3a]")}`}>Complaint Trend (Last 30 Days)</h2>
        <div className="flex items-end gap-px h-24">
          {data.trend.slice(-30).map((d) => (
            <div key={d.date} className="flex-1 flex flex-col items-center gap-px" title={`${d.date}: ${d.created} created, ${d.resolved} resolved`}>
              <div className="flex gap-px items-end w-full h-full">
                <div className={`flex-1 rounded-t ${theme === "dark" ? "bg-[#00b4d8]" : "bg-[#7ebdc3]"}`} style={{ height: `${(d.created / 3) * 100}%`, minHeight: d.created > 0 ? "2px" : "0" }} />
                <div className={`flex-1 rounded-t ${theme === "dark" ? "bg-[#00d68f]" : "bg-[#4caf7d]"}`} style={{ height: `${(d.resolved / 3) * 100}%`, minHeight: d.resolved > 0 ? "2px" : "0" }} />
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-4 mt-2">
          <div className="flex items-center gap-1"><span className={`w-2 h-2 rounded ${theme === "dark" ? "bg-[#00b4d8]" : "bg-[#7ebdc3]"}`} /><span className={`text-[10px] ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Created</span></div>
          <div className="flex items-center gap-1"><span className={`w-2 h-2 rounded ${theme === "dark" ? "bg-[#00d68f]" : "bg-[#4caf7d]"}`} /><span className={`text-[10px] ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Resolved</span></div>
        </div>
      </div>

      {data.overdueByCategory.length > 0 && (
        <div className={`rounded-xl p-5 mb-4 card-glow ${cardClass} ${theme === "dark" ? "border border-[#2a2a4a]" : ""}`}>
          <h2 className={`text-sm font-semibold mb-1 ${t("text-white", "text-[#2d2d3a]")}`}>Overdue by Category</h2>
          <p className={`text-xs mb-4 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Unresolved complaints past the {data.thresholdDays}-day threshold</p>
          <div className="space-y-2">
            {data.overdueByCategory.map((c) => (
              <div key={c.category} className={`flex items-center justify-between py-1.5 last:border-0`}>
                <span className={`text-sm ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{CATEGORY_LABELS[c.category as keyof typeof CATEGORY_LABELS]}</span>
                <span className={`text-sm font-bold ${t("text-[#f87171]", "text-[#d45a5a]")}`}>{c._count} overdue</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className={`rounded-xl p-5 card-glow ${cardClass} ${theme === "dark" ? "border border-[#2a2a4a]" : ""}`}>
        <h2 className={`text-sm font-semibold mb-4 ${t("text-white", "text-[#2d2d3a]")}`}>Recent Activity</h2>
        <div className="space-y-3">
          {data.recentActivity.slice(0, 10).map((a) => (
            <div key={a.id} className={`flex items-start gap-3 pb-3 border-b ${t("border-[#2a2a4a]", "border-[#f0e6e0]")} last:border-0 last:pb-0`}>
              <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${a.action === "STATUS_CHANGE" ? t("bg-[#00b4d8]", "bg-[#7ebdc3]") : a.action === "PRIORITY_CHANGE" ? t("bg-[#fbbf24]", "bg-[#e0a830]") : t("bg-[#94a3b8]", "bg-[#7a7a8a]")}`} />
              <div className="min-w-0 flex-1">
                <p className={`text-xs ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>
                  <span className={`font-semibold ${t("text-white", "text-[#2d2d3a]")}`}>{a.actor.name}</span>{" "}
                  {a.action === "CREATED" && `created ${a.complaint.complaintNumber}`}
                  {a.action === "STATUS_CHANGE" && `updated ${a.complaint.complaintNumber}`}
                  {a.action === "PRIORITY_CHANGE" && `changed priority on ${a.complaint.complaintNumber}`}
                </p>
                {a.note && <p className={`text-[10px] mt-0.5 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{a.note}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
