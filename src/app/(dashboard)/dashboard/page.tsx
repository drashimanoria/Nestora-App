"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { timeAgo } from "@/lib/utils";
import { CATEGORY_LABELS, STATUS_LABELS, PRIORITY_LABELS } from "@/types";
import { useTheme } from "@/hooks/useTheme";
import { useAuth } from "@/hooks/useAuth";

interface Complaint {
  id: string;
  complaintNumber: string;
  title: string;
  category: string;
  status: string;
  priority: string;
  createdAt: string;
}

interface Stats {
  total: number;
  open: number;
  inProgress: number;
  resolved: number;
}

export default function ResidentDashboard() {
  const { theme } = useTheme();
  const { user } = useAuth();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [stats, setStats] = useState<Stats>({ total: 0, open: 0, inProgress: 0, resolved: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/complaints?limit=50").then((r) => r.json()).then((data) => {
      if (data.success) {
        const list = data.data.complaints;
        setComplaints(list.slice(0, 10));
        setStats({
          total: list.length,
          open: list.filter((c: Complaint) => c.status === "OPEN").length,
          inProgress: list.filter((c: Complaint) => c.status === "IN_PROGRESS").length,
          resolved: list.filter((c: Complaint) => c.status === "RESOLVED").length,
        });
      }
      setLoading(false);
    });
  }, []);

  const t = (dark: string, light: string) => theme === "dark" ? dark : light;

  const statusColor = (s: string) => s === "OPEN" ? t("bg-[#00b4d8]/15 text-[#48cae4]", "bg-[#7ebdc3]/15 text-[#5a9ea3]") : s === "IN_PROGRESS" ? t("bg-[#fbbf24]/15 text-[#fbbf24]", "bg-[#e0a830]/15 text-[#b08520]") : t("bg-[#00d68f]/15 text-[#00d68f]", "bg-[#4caf7d]/15 text-[#3a8a60]");
  const priorityColor = (p: string) => p === "HIGH" ? t("bg-[#f87171]/15 text-[#f87171]", "bg-[#d45a5a]/15 text-[#d45a5a]") : p === "MEDIUM" ? t("bg-[#fbbf24]/15 text-[#fbbf24]", "bg-[#e0a830]/15 text-[#b08520]") : t("bg-[#00d68f]/15 text-[#00d68f]", "bg-[#4caf7d]/15 text-[#3a8a60]");

  if (loading) {
    return <div className="space-y-4">{[1, 2, 3].map((i) => <div key={i} className={`rounded-xl h-20 animate-pulse ${t("bg-[#1a1a2e]", "bg-white border border-[#f0e6e0]")}`} />)}</div>;
  }

  return (
    <div className="max-w-4xl">
      <div className="mb-5 sm:mb-6">
        <h1 className={`text-lg sm:text-xl font-bold ${t("text-white", "text-[#2d2d3a]")}`}>
          {user ? `Good ${new Date().getHours() < 12 ? "morning" : new Date().getHours() < 17 ? "afternoon" : "evening"}, ${user.name.split(" ")[0]}.` : "Your Dashboard"}
        </h1>
        <p className={`text-xs sm:text-sm mt-1 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Track and manage your maintenance requests</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-5 sm:mb-6">
        {[
          { label: "Total", value: stats.total, accent: false },
          { label: "Open", value: stats.open, accent: true },
          { label: "In Progress", value: stats.inProgress, accent: true },
          { label: "Resolved", value: stats.resolved, accent: true },
        ].map((stat) => (
          <div key={stat.label} className={`rounded-xl px-3 sm:px-4 py-3 sm:py-4 transition-colors duration-200 card-glow ${t("bg-[#1a1a2e]", "bg-white border border-[#f0e6e0]")}`}>
            <p className={`text-[10px] sm:text-xs font-medium mb-0.5 sm:mb-1 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{stat.label}</p>
            <p className={`text-xl sm:text-2xl font-bold ${stat.accent ? (stat.label === "Open" ? t("text-[#00b4d8]", "text-[#5a9ea3]") : stat.label === "In Progress" ? t("text-[#fbbf24]", "text-[#b08520]") : t("text-[#00d68f]", "text-[#3a8a60]")) : t("text-white", "text-[#2d2d3a]")}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="mb-5 sm:mb-6">
        <Link href="/complaints/new" className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${theme === "dark" ? "bg-gradient-to-r from-[#6c5ce7] to-[#00b4d8] text-white hover:shadow-glow-purple" : "bg-gradient-to-r from-[#d4748a] to-[#c9839a] text-white hover:shadow-glow-pink"}`}>
          ✦ Report an Issue
        </Link>
      </div>

      <div className={`rounded-xl transition-colors duration-200 card-glow ${t("bg-[#1a1a2e]", "bg-white border border-[#f0e6e0]")}`}>
        <div className={`px-4 sm:px-5 py-3 sm:py-3.5 border-b ${t("border-[#2a2a4a]", "border-[#f0e6e0]")}`}>
          <h2 className={`text-xs sm:text-sm font-semibold ${t("text-white", "text-[#2d2d3a]")}`}>Recent Activity</h2>
        </div>
        {complaints.length === 0 ? (
          <div className="px-4 sm:px-5 py-10 sm:py-12 text-center">
            <p className={`text-xs sm:text-sm ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>No complaints yet.</p>
            <Link href="/complaints/new" className={`text-xs sm:text-sm font-medium mt-2 inline-block ${t("text-[#a29bfe] hover:text-[#6c5ce7]", "text-[#d4748a] hover:text-[#c9839a]")}`}>Report an issue to get started</Link>
          </div>
        ) : (
          <div className={`divide-y ${t("divide-[#2a2a4a]", "divide-[#f0e6e0]")}`}>
            {complaints.map((complaint) => (
              <Link key={complaint.id} href={`/complaints/${complaint.id}`}
                className={`flex items-center justify-between px-4 sm:px-5 py-3 sm:py-3.5 transition-colors ${t("hover:bg-[#22223a]", "hover:bg-[#fdf2f0]")}`}>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 sm:gap-2 mb-1 flex-wrap">
                    <span className={`text-[10px] sm:text-xs font-mono ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{complaint.complaintNumber}</span>
                    <span className={`inline-flex items-center px-1.5 sm:px-2 py-0.5 rounded-md text-[9px] sm:text-[10px] font-semibold ${statusColor(complaint.status)}`}>
                      {STATUS_LABELS[complaint.status as keyof typeof STATUS_LABELS]}
                    </span>
                    <span className={`inline-flex items-center px-1.5 sm:px-2 py-0.5 rounded-md text-[9px] sm:text-[10px] font-semibold ${priorityColor(complaint.priority)}`}>
                      {PRIORITY_LABELS[complaint.priority as keyof typeof PRIORITY_LABELS]}
                    </span>
                  </div>
                  <p className={`text-xs sm:text-sm font-medium truncate ${t("text-white", "text-[#2d2d3a]")}`}>{complaint.title}</p>
                  <p className={`text-[10px] sm:text-xs mt-0.5 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{CATEGORY_LABELS[complaint.category as keyof typeof CATEGORY_LABELS]}</p>
                </div>
                <span className={`text-[10px] sm:text-xs ml-3 sm:ml-4 shrink-0 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{timeAgo(complaint.createdAt)}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
