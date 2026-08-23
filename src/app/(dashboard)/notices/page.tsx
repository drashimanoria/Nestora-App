"use client";
import { useState, useEffect } from "react";
import { formatDate } from "@/lib/utils";
import { useTheme } from "@/hooks/useTheme";

interface Notice {
  id: string;
  title: string;
  content: string;
  isImportant: boolean;
  createdAt: string;
  author: { name: string };
}

export default function NoticesPage() {
  const { theme } = useTheme();
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const t = (dark: string, light: string) => theme === "dark" ? dark : light;

  useEffect(() => {
    fetch("/api/notices")
      .then((r) => r.json())
      .then((data) => { if (data.success) setNotices(data.data); })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="max-w-3xl space-y-3">{[1,2,3].map(i => <div key={i} className={`rounded-xl h-24 animate-pulse ${t("bg-[#1a1a2e]", "bg-white border border-[#f0e6e0]")}`}></div>)}</div>;

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className={`text-xl font-bold ${t("text-white", "text-[#2d2d3a]")}`}>Notice Board</h1>
        <p className={`text-sm mt-1 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Society announcements and updates</p>
      </div>

      {notices.length === 0 ? (
        <div className={`rounded-xl p-8 text-center card-glow ${t("bg-[#1a1a2e] border border-[#2a2a4a]", "bg-white border border-[#f0e6e0]")}`}>
          <p className={`text-sm ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>No notices yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notices.map((notice) => (
            <div key={notice.id}
              className={`rounded-xl p-5 transition-colors duration-200 card-glow ${
                notice.isImportant
                  ? theme === "dark" ? "bg-[#1a1a2e] border border-[#fbbf24]/20 shadow-glow-sea" : "bg-white border border-[#e0a830]/20"
                  : t("bg-[#1a1a2e] border border-[#2a2a4a]", "bg-white border border-[#f0e6e0]")
              }`}>
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  {notice.isImportant && (
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold ${theme === "dark" ? "bg-[#fbbf24]/15 text-[#fbbf24]" : "bg-[#e0a830]/15 text-[#b08520]"}`}>★ Important</span>
                  )}
                  <h3 className={`text-sm font-semibold ${t("text-white", "text-[#2d2d3a]")}`}>{notice.title}</h3>
                </div>
              </div>
              <p className={`text-sm leading-relaxed ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{notice.content}</p>
              <p className={`text-xs mt-3 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>
                By {notice.author.name} · {formatDate(notice.createdAt)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
