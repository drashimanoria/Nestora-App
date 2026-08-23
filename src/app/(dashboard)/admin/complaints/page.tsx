"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { timeAgo } from "@/lib/utils";
import { CATEGORY_LABELS, STATUS_LABELS, PRIORITY_LABELS } from "@/types";
import { useTheme } from "@/hooks/useTheme";

interface Complaint {
  id: string;
  complaintNumber: string;
  title: string;
  category: string;
  description: string;
  status: string;
  priority: string;
  createdAt: string;
  resident: { name: string; flatNumber: string };
}

export default function AdminComplaintsPage() {
  const { theme } = useTheme();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const t = (dark: string, light: string) => theme === "dark" ? dark : light;

  const fetchComplaints = () => {
    setLoading(true);
    const params = new URLSearchParams({ page: String(page), limit: "20" });
    if (statusFilter) params.set("status", statusFilter);
    if (priorityFilter) params.set("priority", priorityFilter);
    if (categoryFilter) params.set("category", categoryFilter);
    if (search) params.set("search", search);
    fetch(`/api/complaints?${params}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) { setComplaints(data.data.complaints); setTotalPages(data.data.pagination.totalPages); setTotal(data.data.pagination.total); }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchComplaints(); }, [statusFilter, priorityFilter, categoryFilter, page]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSearch = () => { setPage(1); fetchComplaints(); };

  const statusColor = (s: string) => s === "OPEN" ? t("bg-[#00b4d8]/15 text-[#48cae4]", "bg-[#7ebdc3]/15 text-[#5a9ea3]") : s === "IN_PROGRESS" ? t("bg-[#fbbf24]/15 text-[#fbbf24]", "bg-[#e0a830]/15 text-[#b08520]") : t("bg-[#00d68f]/15 text-[#00d68f]", "bg-[#4caf7d]/15 text-[#3a8a60]");
  const priorityColor = (p: string) => p === "HIGH" ? t("bg-[#f87171]/15 text-[#f87171]", "bg-[#d45a5a]/15 text-[#d45a5a]") : p === "MEDIUM" ? t("bg-[#fbbf24]/15 text-[#fbbf24]", "bg-[#e0a830]/15 text-[#b08520]") : t("bg-[#00d68f]/15 text-[#00d68f]", "bg-[#4caf7d]/15 text-[#3a8a60]");
  const inputClass = `flex-1 px-3 py-2 rounded-xl text-sm transition-all duration-200 ${t("bg-[#12121e] border border-[#2a2a4a] text-white placeholder-[#94a3b8] focus:border-[#6c5ce7]", "bg-[#faf8f6] border border-[#f0e6e0] text-[#2d2d3a] placeholder-[#7a7a8a] focus:border-[#d4748a]")}`;
  const selectClass = `px-3 py-1.5 text-xs rounded-xl transition-colors ${t("bg-[#1a1a2e] border border-[#2a2a4a] text-[#94a3b8]", "bg-white border border-[#f0e6e0] text-[#7a7a8a]")}`;
  const cardClass = t("bg-[#1a1a2e]", "bg-white border border-[#f0e6e0]");

  return (
    <div className="max-w-6xl">
      <div className="mb-6">
        <h1 className={`text-xl font-bold ${t("text-white", "text-[#2d2d3a]")}`}>All Complaints</h1>
        <p className={`text-sm mt-1 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{total} total complaints</p>
      </div>

      <div className="flex gap-2 mb-4">
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleSearch()} placeholder="Search by ID, title, name, flat, or description..." className={inputClass} />
        <button onClick={handleSearch} className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${theme === "dark" ? "bg-[#6c5ce7]/20 text-[#a29bfe] hover:bg-[#6c5ce7]/30" : "bg-[#d4748a]/10 text-[#d4748a] hover:bg-[#d4748a]/20"}`}>Search</button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }} className={selectClass}>
          <option value="">All Status</option><option value="OPEN">Open</option><option value="IN_PROGRESS">In Progress</option><option value="RESOLVED">Resolved</option>
        </select>
        <select value={priorityFilter} onChange={(e) => { setPriorityFilter(e.target.value); setPage(1); }} className={selectClass}>
          <option value="">All Priority</option><option value="HIGH">High</option><option value="MEDIUM">Medium</option><option value="LOW">Low</option>
        </select>
        <select value={categoryFilter} onChange={(e) => { setCategoryFilter(e.target.value); setPage(1); }} className={selectClass}>
          <option value="">All Categories</option>
          {Object.entries(CATEGORY_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>

      <div className={`rounded-xl overflow-hidden card-glow ${cardClass} ${theme === "dark" ? "border border-[#2a2a4a]" : ""}`}>
        {loading ? (
          <div className={`p-8 text-center text-sm ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Loading...</div>
        ) : complaints.length === 0 ? (
          <div className="p-8 text-center"><p className={`text-sm ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>No complaints match these filters.</p></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className={`border-b ${t("border-[#2a2a4a]", "border-[#f0e6e0]")}`}>
                  {["ID", "Title", "Resident", "Status", "Priority", "Date"].map((h) => (
                    <th key={h} className={`text-left px-4 py-2.5 text-[10px] font-semibold uppercase tracking-wider ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className={`divide-y ${t("divide-[#2a2a4a]", "divide-[#f0e6e0]")}`}>
                {complaints.map((c) => (
                  <tr key={c.id} className={`transition-colors ${t("hover:bg-[#22223a]", "hover:bg-[#fdf2f0]")}`}>
                    <td className="px-4 py-3">
                      <Link href={`/admin/complaints/${c.id}`} className={`font-mono text-xs font-semibold ${theme === "dark" ? "text-[#a29bfe] hover:text-[#6c5ce7]" : "text-[#d4748a] hover:text-[#c9839a]"}`}>{c.complaintNumber}</Link>
                    </td>
                    <td className="px-4 py-3">
                      <p className={`text-xs font-medium truncate max-w-[250px] ${t("text-white", "text-[#2d2d3a]")}`}>{c.title}</p>
                      <p className={`text-[10px] ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{CATEGORY_LABELS[c.category as keyof typeof CATEGORY_LABELS]}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className={`text-xs font-medium ${t("text-white", "text-[#2d2d3a]")}`}>{c.resident.name}</p>
                      <p className={`text-[10px] ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{c.resident.flatNumber}</p>
                    </td>
                    <td className="px-4 py-3"><span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold ${statusColor(c.status)}`}>{STATUS_LABELS[c.status as keyof typeof STATUS_LABELS]}</span></td>
                    <td className="px-4 py-3"><span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold ${priorityColor(c.priority)}`}>{PRIORITY_LABELS[c.priority as keyof typeof PRIORITY_LABELS]}</span></td>
                    <td className={`px-4 py-3 text-[10px] whitespace-nowrap ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{timeAgo(c.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {totalPages > 1 && (
          <div className={`flex items-center justify-between px-5 py-3 border-t ${t("border-[#2a2a4a]", "border-[#f0e6e0]")}`}>
            <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} className={`text-xs ${t("text-[#94a3b8] hover:text-white", "text-[#7a7a8a] hover:text-[#2d2d3a]")} disabled:opacity-30`}>← Previous</button>
            <span className={`text-xs ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Page {page} of {totalPages}</span>
            <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages} className={`text-xs ${t("text-[#94a3b8] hover:text-white", "text-[#7a7a8a] hover:text-[#2d2d3a]")} disabled:opacity-30`}>Next →</button>
          </div>
        )}
      </div>
    </div>
  );
}
