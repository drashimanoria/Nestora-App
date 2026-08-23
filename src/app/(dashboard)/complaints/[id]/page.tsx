"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { CATEGORY_LABELS, STATUS_LABELS, PRIORITY_LABELS } from "@/types";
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

export default function ComplaintDetailPage() {
  const params = useParams();
  const { theme } = useTheme();
  const [complaint, setComplaint] = useState<Complaint | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showDelete, setShowDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const res = await fetch(`/api/complaints/${params.id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) router.push("/complaints");
      else { alert(data.error); setShowDelete(false); }
    } catch { alert("Failed to delete complaint"); setShowDelete(false); }
    setDeleting(false);
  };

  const t = (dark: string, light: string) => theme === "dark" ? dark : light;

  useEffect(() => {
    fetch(`/api/complaints/${params.id}`)
      .then((r) => { if (!r.ok) throw new Error("Not found"); return r.json(); })
      .then((data) => { if (data.success) setComplaint(data.data); else setError(data.error); })
      .catch(() => setError("Complaint not found"))
      .finally(() => setLoading(false));
  }, [params.id]);

  const statusColor = (s: string) => s === "OPEN" ? t("bg-[#00b4d8]/15 text-[#48cae4]", "bg-[#7ebdc3]/15 text-[#5a9ea3]") : s === "IN_PROGRESS" ? t("bg-[#fbbf24]/15 text-[#fbbf24]", "bg-[#e0a830]/15 text-[#b08520]") : t("bg-[#00d68f]/15 text-[#00d68f]", "bg-[#4caf7d]/15 text-[#3a8a60]");
  const priorityColor = (p: string) => p === "HIGH" ? t("bg-[#f87171]/15 text-[#f87171]", "bg-[#d45a5a]/15 text-[#d45a5a]") : p === "MEDIUM" ? t("bg-[#fbbf24]/15 text-[#fbbf24]", "bg-[#e0a830]/15 text-[#b08520]") : t("bg-[#00d68f]/15 text-[#00d68f]", "bg-[#4caf7d]/15 text-[#3a8a60]");
  const cardClass = t("bg-[#1a1a2e] border border-[#2a2a4a]", "bg-white border border-[#f0e6e0]");

  if (loading) return <div className="max-w-3xl space-y-4">{[1, 2].map(i => <div key={i} className={`rounded-xl h-32 animate-pulse ${t("bg-[#1a1a2e]", "bg-white border border-[#f0e6e0]")}`} />)}</div>;

  if (error || !complaint) return (
    <div className="max-w-3xl">
      <div className={`rounded-xl p-6 sm:p-8 text-center card-glow ${cardClass}`}>
        <p className={`text-sm ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{error || "Not found"}</p>
        <Link href="/complaints" className={`text-sm font-medium mt-2 inline-block ${t("text-[#a29bfe] hover:text-[#6c5ce7]", "text-[#d4748a] hover:text-[#c9839a]")}`}>← Back to complaints</Link>
      </div>
    </div>
  );

  return (
    <div className="max-w-3xl">
      <div className="mb-3 sm:mb-4"><Link href="/complaints" className={`text-xs sm:text-sm ${t("text-[#94a3b8] hover:text-white", "text-[#7a7a8a] hover:text-[#2d2d3a]")}`}>← Back to complaints</Link></div>

      <div className={`rounded-xl p-4 sm:p-5 mb-3 sm:mb-4 card-glow ${cardClass}`}>
        <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3 flex-wrap">
          <span className={`text-xs sm:text-sm font-mono font-semibold ${t("text-white", "text-[#2d2d3a]")}`}>{complaint.complaintNumber}</span>
          <span className={`inline-flex items-center px-1.5 sm:px-2 py-0.5 rounded-md text-[10px] sm:text-xs font-semibold ${statusColor(complaint.status)}`}>{STATUS_LABELS[complaint.status as keyof typeof STATUS_LABELS]}</span>
          <span className={`inline-flex items-center px-1.5 sm:px-2 py-0.5 rounded-md text-[10px] sm:text-xs font-semibold ${priorityColor(complaint.priority)}`}>{PRIORITY_LABELS[complaint.priority as keyof typeof PRIORITY_LABELS]}</span>
          <span className={`text-[10px] sm:text-xs ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{CATEGORY_LABELS[complaint.category as keyof typeof CATEGORY_LABELS]}</span>
        </div>
        <h1 className={`text-sm sm:text-base font-bold mb-2 ${t("text-white", "text-[#2d2d3a]")}`}>{complaint.title}</h1>
        <p className={`text-xs sm:text-sm leading-relaxed ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{complaint.description}</p>
        <div className={`flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 mt-3 text-[10px] sm:text-xs ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>
          <span>Filed {formatDate(complaint.createdAt)}</span>
          {complaint.resolvedAt && <span>Resolved {formatDate(complaint.resolvedAt)}</span>}
        </div>
      </div>

      {complaint.status === "OPEN" && (
        <div className="mb-3 sm:mb-4">
          {!showDelete ? (
            <button onClick={() => setShowDelete(true)}
              className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ${t("text-[#f87171]/70 hover:text-[#f87171] hover:bg-[#f87171]/10", "text-[#d45a5a]/70 hover:text-[#d45a5a] hover:bg-[#d45a5a]/10")}`}>
              Delete complaint
            </button>
          ) : (
            <div className={`flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 p-3 rounded-xl ${t("bg-[#f87171]/5 border border-[#f87171]/20", "bg-[#d45a5a]/5 border border-[#d45a5a]/20")}`}>
              <p className={`text-xs ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Delete this complaint? This cannot be undone.</p>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={handleDelete} disabled={deleting}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors disabled:opacity-50 ${t("bg-[#f87171]/20 text-[#f87171] hover:bg-[#f87171]/30", "bg-[#d45a5a]/20 text-[#d45a5a] hover:bg-[#d45a5a]/30")}`}>
                  {deleting ? "Deleting..." : "Yes, delete"}
                </button>
                <button onClick={() => setShowDelete(false)}
                  className={`px-3 py-1 text-xs rounded-lg transition-colors ${t("text-[#94a3b8] hover:text-white hover:bg-[#22223a]", "text-[#7a7a8a] hover:text-[#2d2d3a] hover:bg-[#f0e6e0]")}`}>
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {complaint.attachments.length > 0 && (
        <div className={`rounded-xl p-4 sm:p-5 mb-3 sm:mb-4 card-glow ${cardClass}`}>
          <h2 className={`text-xs sm:text-sm font-semibold mb-3 ${t("text-white", "text-[#2d2d3a]")}`}>Photos</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
            {complaint.attachments.map((att) => (
              <a key={att.id} href={att.fileUrl} target="_blank" rel="noopener noreferrer"
                className={`block rounded-xl overflow-hidden transition-colors ${t("border border-[#2a2a4a] hover:border-[#6c5ce7]/30", "border border-[#f0e6e0] hover:border-[#d4748a]/30")}`}>
                <div className={`aspect-square ${t("bg-[#12121e]", "bg-[#faf8f6]")}`}><img src={att.fileUrl} alt={att.filename} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} /></div>
                <p className={`text-[9px] sm:text-[10px] px-2 py-1 truncate ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{att.filename}</p>
              </a>
            ))}
          </div>
        </div>
      )}

      <div className={`rounded-xl p-4 sm:p-5 card-glow ${cardClass}`}>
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
                  {entry.action === "STATUS_CHANGE" && <span>Status: {entry.oldStatus?.replace("_", " ")} → {entry.newStatus?.replace("_", " ")}</span>}
                  {entry.action === "PRIORITY_CHANGE" && <span>Priority: {entry.oldPriority} → {entry.newPriority}</span>}
                </p>
                {entry.note && <p className={`text-[10px] sm:text-xs mt-0.5 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{entry.note}</p>}
                <p className={`text-[9px] sm:text-[10px] mt-1 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>by {entry.actor.name} · {formatDate(entry.createdAt)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
