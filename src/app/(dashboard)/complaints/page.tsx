"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { timeAgo } from "@/lib/utils";
import { CATEGORY_LABELS, STATUS_LABELS, PRIORITY_LABELS } from "@/types";
import { useTheme } from "@/hooks/useTheme";

interface Complaint {
  id: string; complaintNumber: string; title: string; category: string;
  status: string; priority: string; createdAt: string;
}

export default function ComplaintsPage() {
  const { theme } = useTheme();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const t = (dark: string, light: string) => theme === "dark" ? dark : light;

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ page: String(page), limit: "15" });
    if (statusFilter) params.set("status", statusFilter);
    fetch(`/api/complaints?${params}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) {
          setComplaints(data.data.complaints);
          setTotalPages(data.data.pagination.totalPages);
        }
      })
      .finally(() => setLoading(false));
  }, [statusFilter, page]);

  const statusColor = (s: string) => s === "OPEN" ? t("bg-[#00b4d8]/15 text-[#48cae4]", "bg-[#7ebdc3]/15 text-[#5a9ea3]") : s === "IN_PROGRESS" ? t("bg-[#fbbf24]/15 text-[#fbbf24]", "bg-[#e0a830]/15 text-[#b08520]") : t("bg-[#00d68f]/15 text-[#00d68f]", "bg-[#4caf7d]/15 text-[#3a8a60]");
  const priorityColor = (p: string) => p === "HIGH" ? t("bg-[#f87171]/15 text-[#f87171]", "bg-[#d45a5a]/15 text-[#d45a5a]") : p === "MEDIUM" ? t("bg-[#fbbf24]/15 text-[#fbbf24]", "bg-[#e0a830]/15 text-[#b08520]") : t("bg-[#00d68f]/15 text-[#00d68f]", "bg-[#4caf7d]/15 text-[#3a8a60]");

  return (
    <div className="max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 sm:mb-6">
        <div>
          <h1 className={`text-lg sm:text-xl font-bold ${t("text-white", "text-[#2d2d3a]")}`}>My Complaints</h1>
          <p className={`text-xs sm:text-sm mt-1 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>View and track your maintenance requests</p>
        </div>
        <Link href="/complaints/new" className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${theme === "dark" ? "bg-gradient-to-r from-[#6c5ce7] to-[#00b4d8] text-white hover:shadow-glow-purple" : "bg-gradient-to-r from-[#d4748a] to-[#c9839a] text-white hover:shadow-glow-pink"}`}>
          + New Complaint
        </Link>
      </div>

      <div className="flex gap-1.5 sm:gap-2 mb-4 overflow-x-auto pb-1">
        {["", "OPEN", "IN_PROGRESS", "RESOLVED"].map((status) => (
          <button key={status} onClick={() => { setStatusFilter(status); setPage(1); }}
            className={`px-2.5 sm:px-3 py-1.5 text-[10px] sm:text-xs font-medium rounded-lg transition-all duration-200 shrink-0 ${statusFilter === status
              ? theme === "dark" ? "bg-[#6c5ce7]/20 text-[#a29bfe] border border-[#6c5ce7]/30" : "bg-[#d4748a]/10 text-[#d4748a] border border-[#d4748a]/30"
              : t("bg-[#1a1a2e] text-[#94a3b8] border border-[#2a2a4a] hover:bg-[#22223a]", "bg-white text-[#7a7a8a] border border-[#f0e6e0] hover:bg-[#fdf2f0]")
            }`}>
            {status ? STATUS_LABELS[status as keyof typeof STATUS_LABELS] : "All"}
          </button>
        ))}
      </div>

      <div className={`rounded-xl transition-colors duration-200 card-glow ${t("bg-[#1a1a2e]", "bg-white border border-[#f0e6e0]")}`}>
        {loading ? (
          <div className={`p-6 sm:p-8 text-center text-xs sm:text-sm ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Loading...</div>
        ) : complaints.length === 0 ? (
          <div className="p-6 sm:p-8 text-center">
            <p className={`text-xs sm:text-sm ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>No complaints found.</p>
            <Link href="/complaints/new" className={`text-xs sm:text-sm font-medium mt-1 inline-block ${t("text-[#a29bfe] hover:text-[#6c5ce7]", "text-[#d4748a] hover:text-[#c9839a]")}`}>Report an issue</Link>
          </div>
        ) : (
          <div className={`divide-y ${t("divide-[#2a2a4a]", "divide-[#f0e6e0]")}`}>
            {complaints.map((c) => (
              <Link key={c.id} href={`/complaints/${c.id}`}
                className={`flex items-center justify-between px-4 sm:px-5 py-3 sm:py-3.5 transition-colors ${t("hover:bg-[#22223a]", "hover:bg-[#fdf2f0]")}`}>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 sm:gap-2 mb-1 flex-wrap">
                    <span className={`text-[10px] sm:text-xs font-mono ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{c.complaintNumber}</span>
                    <span className={`inline-flex items-center px-1.5 sm:px-2 py-0.5 rounded-md text-[9px] sm:text-[10px] font-semibold ${statusColor(c.status)}`}>{STATUS_LABELS[c.status as keyof typeof STATUS_LABELS]}</span>
                    <span className={`inline-flex items-center px-1.5 sm:px-2 py-0.5 rounded-md text-[9px] sm:text-[10px] font-semibold ${priorityColor(c.priority)}`}>{PRIORITY_LABELS[c.priority as keyof typeof PRIORITY_LABELS]}</span>
                    <span className={`text-[9px] sm:text-[10px] ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{CATEGORY_LABELS[c.category as keyof typeof CATEGORY_LABELS]}</span>
                  </div>
                  <p className={`text-xs sm:text-sm font-medium truncate ${t("text-white", "text-[#2d2d3a]")}`}>{c.title}</p>
                </div>
                <span className={`text-[10px] sm:text-xs ml-3 sm:ml-4 shrink-0 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{timeAgo(c.createdAt)}</span>
              </Link>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className={`flex items-center justify-between px-4 sm:px-5 py-3 border-t ${t("border-[#2a2a4a]", "border-[#f0e6e0]")}`}>
            <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} className={`text-[10px] sm:text-xs ${t("text-[#94a3b8] hover:text-white", "text-[#7a7a8a] hover:text-[#2d2d3a]")} disabled:opacity-30`}>← Prev</button>
            <span className={`text-[10px] sm:text-xs ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{page}/{totalPages}</span>
            <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages} className={`text-[10px] sm:text-xs ${t("text-[#94a3b8] hover:text-white", "text-[#7a7a8a] hover:text-[#2d2d3a]")} disabled:opacity-30`}>Next →</button>
          </div>
        )}
      </div>
    </div>
  );
}
