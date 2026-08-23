"use client";
import { useState, useEffect } from "react";
import { formatDate } from "@/lib/utils";
import { useTheme } from "@/hooks/useTheme";

interface Notice {
  id: string; title: string; content: string; isImportant: boolean;
  createdAt: string; author: { name: string };
}

export default function AdminNoticesPage() {
  const { theme } = useTheme();
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", content: "", isImportant: false });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const t = (dark: string, light: string) => theme === "dark" ? dark : light;

  const fetchNotices = () => {
    fetch("/api/notices").then((r) => r.json()).then((data) => { if (data.success) setNotices(data.data); }).finally(() => setLoading(false));
  };
  useEffect(() => { fetchNotices(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setError(""); setSaving(true);
    const res = await fetch("/api/notices", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    const data = await res.json();
    if (data.success) { setForm({ title: "", content: "", isImportant: false }); setShowForm(false); fetchNotices(); }
    else { setError(data.error); }
    setSaving(false);
  };

  const cardClass = t("bg-[#1a1a2e]", "bg-white border border-[#f0e6e0]");
  const inputClass = `w-full px-4 py-2.5 rounded-xl text-sm transition-all duration-200 ${t("bg-[#12121e] border border-[#2a2a4a] text-white placeholder-[#94a3b8] focus:border-[#6c5ce7]", "bg-[#faf8f6] border border-[#f0e6e0] text-[#2d2d3a] placeholder-[#7a7a8a] focus:border-[#d4748a]")}`;

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className={`text-xl font-bold ${t("text-white", "text-[#2d2d3a]")}`}>Notice Board</h1>
          <p className={`text-sm mt-1 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{notices.length} notices posted</p>
        </div>
        <button onClick={() => setShowForm(!showForm)}
          className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${theme === "dark" ? "bg-gradient-to-r from-[#6c5ce7] to-[#00b4d8] text-white hover:shadow-glow-purple" : "bg-gradient-to-r from-[#d4748a] to-[#c9839a] text-white hover:shadow-glow-pink"}`}>
          {showForm ? "Cancel" : "+ New Notice"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className={`rounded-xl p-5 mb-4 space-y-4 card-glow ${cardClass} ${theme === "dark" ? "border border-[#2a2a4a]" : ""}`}>
          {error && <div className={`px-4 py-3 rounded-xl text-sm ${t("bg-[#f87171]/10 text-[#f87171]", "bg-[#d45a5a]/10 text-[#d45a5a]")}`}>{error}</div>}
          <div>
            <label className={`block text-sm font-medium mb-2 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Title</label>
            <input type="text" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={inputClass} placeholder="Notice title" />
          </div>
          <div>
            <label className={`block text-sm font-medium mb-2 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Content</label>
            <textarea required rows={4} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className={`${inputClass} resize-none`} placeholder="Notice content" />
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="important" checked={form.isImportant} onChange={(e) => setForm({ ...form, isImportant: e.target.checked })} className="rounded" />
            <label htmlFor="important" className={`text-sm ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Mark as important (sends email to all residents)</label>
          </div>
          <button type="submit" disabled={saving}
            className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 disabled:opacity-50 ${theme === "dark" ? "bg-gradient-to-r from-[#6c5ce7] to-[#00b4d8] text-white" : "bg-gradient-to-r from-[#d4748a] to-[#c9839a] text-white"}`}>
            {saving ? "Posting..." : "Post Notice"}
          </button>
        </form>
      )}

      {loading ? (
        <div className="space-y-3">{[1,2,3].map(i => <div key={i} className={`rounded-xl h-24 animate-pulse ${t("bg-[#1a1a2e]", "bg-white border border-[#f0e6e0]")}`}></div>)}</div>
      ) : notices.length === 0 ? (
        <div className={`rounded-xl p-8 text-center card-glow ${cardClass} ${theme === "dark" ? "border border-[#2a2a4a]" : ""}`}>
          <p className={`text-sm ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>No notices yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notices.map((notice) => (
            <div key={notice.id} className={`rounded-xl p-4 card-glow ${cardClass} ${notice.isImportant ? (theme === "dark" ? "border border-[#fbbf24]/20" : "border border-[#e0a830]/20") : (theme === "dark" ? "border border-[#2a2a4a]" : "")}`}>
              <div className="flex items-center gap-2 mb-1">
                {notice.isImportant && <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${theme === "dark" ? "bg-[#fbbf24]/15 text-[#fbbf24]" : "bg-[#e0a830]/15 text-[#b08520]"}`}>★ Important</span>}
                <h3 className={`text-sm font-semibold ${t("text-white", "text-[#2d2d3a]")}`}>{notice.title}</h3>
              </div>
              <p className={`text-xs mt-1 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{notice.content}</p>
              <p className={`text-[10px] mt-2 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>By {notice.author.name} · {formatDate(notice.createdAt)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
