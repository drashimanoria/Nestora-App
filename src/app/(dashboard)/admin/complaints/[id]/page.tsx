"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { CATEGORY_LABELS, STATUS_LABELS, PRIORITY_LABELS, VALID_TRANSITIONS } from "@/types";
import { useTheme } from "@/hooks/useTheme";

interface HistoryEntry {
  id: string; action: string; oldStatus: string | null; newStatus: string | null;
  oldPriority: string | null; newPriority: string | null; note: string | null;
  createdAt: string; actor: { name: string; role: string };
}
interface Complaint {
  id: string; complaintNumber: string; title: string; category: string; description: string;
  status: string; priority: string; createdAt: string; resolvedAt: string | null;
  resident: { name: string; flatNumber: string; email: string; phone: string | null };
  history: HistoryEntry[]; attachments: { id: string; fileUrl: string; filename: string }[];
}

export default function AdminComplaintDetailPage() {
  const params = useParams();
  const { theme } = useTheme();
  const [complaint, setComplaint] = useState<Complaint | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusNote, setStatusNote] = useState("");
  const [statusLoading, setStatusLoading] = useState(false);
  const [priorityLoading, setPriorityLoading] = useState(false);

  const t = (dark: string, light: string) => theme === "dark" ? dark : light;

  const fetchComplaint = () => {
    fetch(`/api/complaints/${params.id}`)
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then((data) => { if (data.success) setComplaint(data.data); else setError(data.error); })
      .catch(() => setError("Complaint not found"))
      .finally(() => setLoading(false));
  };
  useEffect(() => { fetchComplaint(); }, [params.id]);

  const updateStatus = async (newStatus: string) => {
    if (!complaint) return;
    setStatusLoading(true);
    const res = await fetch(`/api/complaints/${complaint.id}/status`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: newStatus, note: statusNote || undefined }) });
    const data = await res.json();
    if (data.success) { setStatusNote(""); fetchComplaint(); } else { alert(data.error); }
    setStatusLoading(false);
  };

  const updatePriority = async (newPriority: string) => {
    if (!complaint) return;
    setPriorityLoading(true);
    await fetch(`/api/complaints/${complaint.id}/priority`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ priority: newPriority }) });
    fetchComplaint();
    setPriorityLoading(false);
  };

  const statusColor = (s: string) => s === "OPEN" ? t("bg-[#00b4d8]/15 text-[#48cae4]", "bg-[#7ebdc3]/15 text-[#5a9ea3]") : s === "IN_PROGRESS" ? t("bg-[#fbbf24]/15 text-[#fbbf24]", "bg-[#e0a830]/15 text-[#b08520]") : t("bg-[#00d68f]/15 text-[#00d68f]", "bg-[#4caf7d]/15 text-[#3a8a60]");
  const priorityColor = (p: string) => p === "HIGH" ? t("bg-[#f87171]/15 text-[#f87171]", "bg-[#d45a5a]/15 text-[#d45a5a]") : p === "MEDIUM" ? t("bg-[#fbbf24]/15 text-[#fbbf24]", "bg-[#e0a830]/15 text-[#b08520]") : t("bg-[#00d68f]/15 text-[#00d68f]", "bg-[#4caf7d]/15 text-[#3a8a60]");
  const cardClass = t("bg-[#1a1a2e]", "bg-white border border-[#f0e6e0]");
  const inputClass = `w-full px-3 py-2 rounded-xl text-xs resize-none transition-all duration-200 ${t("bg-[#12121e] border border-[#2a2a4a] text-white placeholder-[#94a3b8] focus:border-[#6c5ce7]", "bg-[#faf8f6] border border-[#f0e6e0] text-[#2d2d3a] placeholder-[#7a7a8a] focus:border-[#d4748a]")}`;

  if (loading) return <div className="max-w-4xl space-y-4">{[1,2,3].map(i => <div key={i} className={`rounded-xl h-32 animate-pulse ${cardClass}`} />)}</div>;
  if (error || !complaint) return (
    <div className="max-w-4xl"><div className={`rounded-xl p-6 sm:p-8 text-center card-glow ${cardClass} ${theme === "dark" ? "border border-[#2a2a4a]" : ""}`}>
      <p className={`text-sm ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{error || "Not found"}</p>
      <Link href="/admin/complaints" className={`text-sm font-medium mt-2 inline-block ${t("text-[#a29bfe] hover:text-[#6c5ce7]", "text-[#d4748a] hover:text-[#c9839a]")}`}>← Back</Link>
    </div></div>
  );

  const allowedNext = VALID_TRANSITIONS[complaint.status as keyof typeof VALID_TRANSITIONS] || [];

  return (
    <div className="max-w-4xl">
      <div className="mb-3 sm:mb-4"><Link href="/admin/complaints" className={`text-xs sm:text-sm ${t("text-[#94a3b8] hover:text-white", "text-[#7a7a8a] hover:text-[#2d2d3a]")}`}>← Back to complaints</Link></div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4">
        <div className="lg:col-span-2 space-y-3 sm:space-y-4">
          <div className={`rounded-xl p-4 sm:p-5 card-glow ${cardClass} ${theme === "dark" ? "border border-[#2a2a4a]" : ""}`}>
            <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3 flex-wrap">
              <span className={`text-xs sm:text-sm font-mono font-semibold ${t("text-white", "text-[#2d2d3a]")}`}>{complaint.complaintNumber}</span>
              <span className={`inline-flex items-center px-1.5 sm:px-2 py-0.5 rounded-md text-[10px] sm:text-xs font-semibold ${statusColor(complaint.status)}`}>{STATUS_LABELS[complaint.status as keyof typeof STATUS_LABELS]}</span>
              <span className={`inline-flex items-center px-1.5 sm:px-2 py-0.5 rounded-md text-[10px] sm:text-xs font-semibold ${priorityColor(complaint.priority)}`}>{PRIORITY_LABELS[complaint.priority as keyof typeof PRIORITY_LABELS]}</span>
              <span className={`text-[10px] sm:text-xs ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{CATEGORY_LABELS[complaint.category as keyof typeof CATEGORY_LABELS]}</span>
            </div>
            <h1 className={`text-sm sm:text-base font-bold mb-2 ${t("text-white", "text-[#2d2d3a]")}`}>{complaint.title}</h1>
            <p className={`text-xs sm:text-sm leading-relaxed ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{complaint.description}</p>
            <p className={`text-[10px] sm:text-xs mt-3 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Filed {formatDate(complaint.createdAt)}</p>
          </div>

          <div className={`rounded-xl p-4 sm:p-5 card-glow ${cardClass} ${theme === "dark" ? "border border-[#2a2a4a]" : ""}`}>
            <h2 className={`text-xs sm:text-sm font-semibold mb-3 sm:mb-4 ${t("text-white", "text-[#2d2d3a]")}`}>Activity History</h2>
            <div className="space-y-0">
              {complaint.history.map((entry, i) => (
                <div key={entry.id} className="flex gap-2.5 sm:gap-3 pb-3 sm:pb-4 last:pb-0">
                  <div className="flex flex-col items-center">
                    <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${entry.action === "STATUS_CHANGE" ? t("bg-[#00b4d8]", "bg-[#7ebdc3]") : entry.action === "PRIORITY_CHANGE" ? t("bg-[#fbbf24]", "bg-[#e0a830]") : t("bg-[#94a3b8]", "bg-[#7a7a8a]")}`} />
                    {i < complaint.history.length - 1 && <div className={`w-px flex-1 mt-1 ${t("bg-[#2a2a4a]", "bg-[#f0e6e0]")}`} />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={`text-xs sm:text-sm ${t("text-white", "text-[#2d2d3a]")}`}>
                      {entry.action === "CREATED" && "Complaint created"}
                      {entry.action === "STATUS_CHANGE" && `Status: ${entry.oldStatus?.replace("_", " ")} → ${entry.newStatus?.replace("_", " ")}`}
                      {entry.action === "PRIORITY_CHANGE" && `Priority: ${entry.oldPriority} → ${entry.newPriority}`}
                    </p>
                    {entry.note && <p className={`text-[10px] sm:text-xs mt-0.5 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{entry.note}</p>}
                    <p className={`text-[9px] sm:text-[10px] mt-1 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>by {entry.actor.name} · {formatDate(entry.createdAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-3 sm:space-y-4">
          <div className={`rounded-xl p-3 sm:p-4 card-glow ${cardClass} ${theme === "dark" ? "border border-[#2a2a4a]" : ""}`}>
            <h3 className={`text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider mb-2 sm:mb-3 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Resident</h3>
            <p className={`text-xs sm:text-sm font-semibold ${t("text-white", "text-[#2d2d3a]")}`}>{complaint.resident.name}</p>
            <p className={`text-[10px] sm:text-xs ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Flat {complaint.resident.flatNumber}</p>
            <p className={`text-[10px] sm:text-xs ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{complaint.resident.email}</p>
            {complaint.resident.phone && <p className={`text-[10px] sm:text-xs ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{complaint.resident.phone}</p>}
          </div>

          {allowedNext.length > 0 && (
            <div className={`rounded-xl p-3 sm:p-4 card-glow ${cardClass} ${theme === "dark" ? "border border-[#2a2a4a]" : ""}`}>
              <h3 className={`text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider mb-2 sm:mb-3 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Update Status</h3>
              <textarea value={statusNote} onChange={(e) => setStatusNote(e.target.value)} placeholder="Add a note (optional)" rows={2} className={`${inputClass} mb-2`} />
              <div className="space-y-1.5">
                {allowedNext.map((next) => (
                  <button key={next} onClick={() => updateStatus(next)} disabled={statusLoading}
                    className={`w-full px-3 py-2 text-xs font-semibold rounded-xl transition-colors disabled:opacity-50 ${next === "IN_PROGRESS" ? t("bg-[#fbbf24]/10 text-[#fbbf24] hover:bg-[#fbbf24]/20", "bg-[#e0a830]/10 text-[#b08520] hover:bg-[#e0a830]/20") : t("bg-[#00d68f]/10 text-[#00d68f] hover:bg-[#00d68f]/20", "bg-[#4caf7d]/10 text-[#3a8a60] hover:bg-[#4caf7d]/20")}`}>
                    {statusLoading ? "Updating..." : `Move to ${next.replace("_", " ")}`}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className={`rounded-xl p-3 sm:p-4 card-glow ${cardClass} ${theme === "dark" ? "border border-[#2a2a4a]" : ""}`}>
            <h3 className={`text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider mb-2 sm:mb-3 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Priority</h3>
            <div className="space-y-1.5">
              {["LOW", "MEDIUM", "HIGH"].map((p) => (
                <button key={p} onClick={() => updatePriority(p)} disabled={priorityLoading || complaint.priority === p}
                  className={`w-full px-3 py-1.5 text-[10px] sm:text-xs font-semibold rounded-xl transition-colors disabled:opacity-50 ${complaint.priority === p ? t("bg-[#2a2a4a] text-[#94a3b8] cursor-default", "bg-[#f0e6e0] text-[#7a7a8a] cursor-default") : p === "HIGH" ? t("bg-[#f87171]/10 text-[#f87171] hover:bg-[#f87171]/20", "bg-[#d45a5a]/10 text-[#d45a5a] hover:bg-[#d45a5a]/20") : p === "MEDIUM" ? t("bg-[#fbbf24]/10 text-[#fbbf24] hover:bg-[#fbbf24]/20", "bg-[#e0a830]/10 text-[#b08520] hover:bg-[#e0a830]/20") : t("bg-[#00d68f]/10 text-[#00d68f] hover:bg-[#00d68f]/20", "bg-[#4caf7d]/10 text-[#3a8a60] hover:bg-[#4caf7d]/20")}`}>
                  {p === complaint.priority ? `${PRIORITY_LABELS[p as keyof typeof PRIORITY_LABELS]} (current)` : PRIORITY_LABELS[p as keyof typeof PRIORITY_LABELS]}
                </button>
              ))}
            </div>
          </div>

          {complaint.attachments.length > 0 && (
            <div className={`rounded-xl p-3 sm:p-4 card-glow ${cardClass} ${theme === "dark" ? "border border-[#2a2a4a]" : ""}`}>
              <h3 className={`text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider mb-2 sm:mb-3 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Photos ({complaint.attachments.length})</h3>
              <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                {complaint.attachments.map((att) => (
                  <a key={att.id} href={att.fileUrl} target="_blank" rel="noopener noreferrer" className={`block rounded-lg overflow-hidden ${t("border border-[#2a2a4a]", "border border-[#f0e6e0]")}`}>
                    <div className={`aspect-square ${t("bg-[#12121e]", "bg-[#faf8f6]")}`}><img src={att.fileUrl} alt={att.filename} className="w-full h-full object-cover" /></div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
