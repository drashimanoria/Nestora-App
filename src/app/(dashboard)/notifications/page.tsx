"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { timeAgo } from "@/lib/utils";
import { useTheme } from "@/hooks/useTheme";

interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  relatedComplaintId: string | null;
  relatedNoticeId: string | null;
  createdAt: string;
}

export default function NotificationsPage() {
  const { theme } = useTheme();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const t = (dark: string, light: string) => theme === "dark" ? dark : light;

  const fetchNotifications = () => {
    fetch("/api/notifications")
      .then((r) => r.json())
      .then((data) => { if (data.success) setNotifications(data.data.notifications); })
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchNotifications(); }, []);

  const markAsRead = async (id: string) => {
    await fetch(`/api/notifications/${id}/read`, { method: "PATCH" });
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  };

  const markAllRead = async () => {
    await fetch("/api/notifications/read-all", { method: "PATCH" });
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const handleClick = (n: Notification) => {
    if (!n.isRead) markAsRead(n.id);
    if (n.relatedComplaintId) router.push(`/complaints/${n.relatedComplaintId}`);
  };

  const typeIcon = (type: string) => {
    switch (type) {
      case "STATUS_CHANGE": return "↻";
      case "COMPLAINT_RESOLVED": return "✓";
      case "IMPORTANT_NOTICE": return "!";
      default: return "•";
    }
  };

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className={`text-xl font-bold ${t("text-white", "text-[#2d2d3a]")}`}>Notifications</h1>
          <p className={`text-sm mt-1 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Stay updated on your complaints</p>
        </div>
        {notifications.some((n) => !n.isRead) && (
          <button onClick={markAllRead} className={`text-xs font-medium ${theme === "dark" ? "text-[#a29bfe] hover:text-[#6c5ce7]" : "text-[#d4748a] hover:text-[#c9839a]"}`}>Mark all as read</button>
        )}
      </div>

      <div className={`rounded-xl transition-colors duration-200 card-glow ${t("bg-[#1a1a2e]", "bg-white border border-[#f0e6e0]")}`}>
        {loading ? (
          <div className={`p-8 text-center text-sm ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Loading...</div>
        ) : notifications.length === 0 ? (
          <div className="p-8 text-center">
            <p className={`text-sm ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>No notifications yet.</p>
          </div>
        ) : (
          <div className={`divide-y ${t("divide-[#2a2a4a]", "divide-[#f0e6e0]")}`}>
            {notifications.map((n) => (
              <button key={n.id} onClick={() => handleClick(n)}
                className={`w-full text-left px-5 py-3.5 transition-colors ${t("hover:bg-[#22223a]", "hover:bg-[#fdf2f0]")} ${!n.isRead ? (theme === "dark" ? "bg-[#6c5ce7]/5" : "bg-[#d4748a]/5") : ""}`}>
                <div className="flex items-start gap-3">
                  <span className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                    n.type === "IMPORTANT_NOTICE" ? theme === "dark" ? "bg-[#fbbf24]/15 text-[#fbbf24]" : "bg-[#e0a830]/15 text-[#b08520]"
                    : n.type === "COMPLAINT_RESOLVED" ? t("bg-[#00d68f]/15 text-[#00d68f]", "bg-[#4caf7d]/15 text-[#3a8a60]")
                    : t("bg-[#00b4d8]/15 text-[#48cae4]", "bg-[#7ebdc3]/15 text-[#5a9ea3]")
                  }`}>{typeIcon(n.type)}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className={`text-sm ${!n.isRead ? `font-semibold ${t("text-white", "text-[#2d2d3a]")}` : t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{n.title}</p>
                      {!n.isRead && <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${theme === "dark" ? "bg-[#6c5ce7]" : "bg-[#d4748a]"}`} />}
                    </div>
                    <p className={`text-xs mt-0.5 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{n.message}</p>
                    <p className={`text-[10px] mt-1 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{timeAgo(n.createdAt)}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
