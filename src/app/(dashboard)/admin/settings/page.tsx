"use client";
import { useState, useEffect } from "react";
import { useTheme } from "@/hooks/useTheme";

export default function AdminSettingsPage() {
  const { theme } = useTheme();
  const [threshold, setThreshold] = useState(3);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const t = (dark: string, light: string) => theme === "dark" ? dark : light;

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => { if (data.success) setThreshold(data.data.overdueThresholdDays); })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true); setMessage("");
    const res = await fetch("/api/settings", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ overdueThresholdDays: threshold }) });
    const data = await res.json();
    if (data.success) setMessage("Settings saved successfully.");
    else setMessage(data.error);
    setSaving(false);
  };

  const cardClass = t("bg-[#1a1a2e]", "bg-white border border-[#f0e6e0]");
  const inputClass = `w-20 px-3 py-1.5 rounded-xl text-sm text-center transition-all duration-200 ${t("bg-[#12121e] border border-[#2a2a4a] text-white focus:border-[#6c5ce7]", "bg-[#faf8f6] border border-[#f0e6e0] text-[#2d2d3a] focus:border-[#d4748a]")}`;

  if (loading) return <div className="max-w-xl"><div className={`rounded-xl h-40 animate-pulse ${cardClass} ${theme === "dark" ? "border border-[#2a2a4a]" : ""}`} /></div>;

  return (
    <div className="max-w-xl">
      <div className="mb-6">
        <h1 className={`text-xl font-bold ${t("text-white", "text-[#2d2d3a]")}`}>Settings</h1>
        <p className={`text-sm mt-1 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Configure system behavior</p>
      </div>

      <div className={`rounded-xl p-5 card-glow ${cardClass} ${theme === "dark" ? "border border-[#2a2a4a]" : ""}`}>
        <h2 className={`text-sm font-semibold mb-4 ${t("text-white", "text-[#2d2d3a]")}`}>Overdue Detection</h2>
        <p className={`text-xs mb-4 leading-relaxed ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>
          Complaints that remain unresolved past this threshold are flagged as overdue.
          The current rule: a complaint is overdue if its status is not RESOLVED and
          more than {threshold} days have passed since it was created.
        </p>
        <div className="flex items-center gap-3 mb-4">
          <label htmlFor="threshold" className={`text-sm ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Threshold (days):</label>
          <input id="threshold" type="number" min={1} max={30} value={threshold} onChange={(e) => setThreshold(parseInt(e.target.value) || 3)} className={inputClass} />
        </div>
        <button onClick={handleSave} disabled={saving}
          className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 disabled:opacity-50 ${theme === "dark" ? "bg-gradient-to-r from-[#6c5ce7] to-[#00b4d8] text-white hover:shadow-glow-purple" : "bg-gradient-to-r from-[#d4748a] to-[#c9839a] text-white hover:shadow-glow-pink"}`}>
          {saving ? "Saving..." : "Save Settings"}
        </button>
        {message && (
          <p className={`text-xs mt-3 ${message.includes("success") ? t("text-[#00d68f]", "text-[#3a8a60]") : t("text-[#f87171]", "text-[#d45a5a]")}`}>{message}</p>
        )}
      </div>
    </div>
  );
}
