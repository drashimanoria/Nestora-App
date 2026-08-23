"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CATEGORY_LABELS, ComplaintCategory, Priority } from "@/types";
import { CATEGORY_ICONS } from "@/components/CategoryIcons";
import { useTheme } from "@/hooks/useTheme";

export default function NewComplaintPage() {
  const router = useRouter();
  const { theme } = useTheme();
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<ComplaintCategory | "">("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("MEDIUM");
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const t = (dark: string, light: string) => theme === "dark" ? dark : light;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    const valid = selected.filter((f) => f.size <= 5 * 1024 * 1024 && f.type.startsWith("image/"));
    if (valid.length + files.length > 5) { setError("Maximum 5 photos allowed"); return; }
    setError("");
    setFiles((prev) => [...prev, ...valid]);
  };

  const removeFile = (index: number) => setFiles((prev) => prev.filter((_, i) => i !== index));

  const canProceed = () => {
    if (step === 1) return title.trim().length >= 5;
    if (step === 2) return category !== "";
    if (step === 3) return description.trim().length >= 10;
    return true;
  };

  const handleSubmit = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/complaints", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim(), category, description: description.trim(), priority }),
      });
      const data = await res.json();
      if (!data.success) { setError(data.error); setLoading(false); return; }
      const complaintId = data.data.id;
      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("complaintId", complaintId);
        await fetch("/api/upload", { method: "POST", body: formData });
      }
      router.push(`/complaints/${complaintId}`);
    } catch { setError("Failed to create complaint. Please try again."); }
    finally { setLoading(false); }
  };

  const priorityOptions: { value: Priority; label: string; desc: string; color: string }[] = [
    { value: "LOW", label: "Low", desc: "Minor issue, not urgent", color: t("border-[#00d68f]/30 bg-[#00d68f]/10 text-[#00d68f]", "border-[#4caf7d]/30 bg-[#4caf7d]/10 text-[#3a8a60]") },
    { value: "MEDIUM", label: "Medium", desc: "Needs attention within a few days", color: t("border-[#fbbf24]/30 bg-[#fbbf24]/10 text-[#fbbf24]", "border-[#e0a830]/30 bg-[#e0a830]/10 text-[#b08520]") },
    { value: "HIGH", label: "High", desc: "Urgent, needs immediate attention", color: t("border-[#f87171]/30 bg-[#f87171]/10 text-[#f87171]", "border-[#d45a5a]/30 bg-[#d45a5a]/10 text-[#d45a5a]") },
  ];

  const steps = ["Title", "Category", "Details", "Priority", "Photos"];
  const cardClass = t("bg-[#1a1a2e] border border-[#2a2a4a]", "bg-white border border-[#f0e6e0]");
  const inputClass = `w-full px-3 sm:px-4 py-2.5 rounded-xl text-sm transition-all duration-200 gradient-border ${t("bg-[#12121e] border border-[#2a2a4a] text-white placeholder-[#94a3b8] focus:border-[#6c5ce7]", "bg-[#faf8f6] border border-[#f0e6e0] text-[#2d2d3a] placeholder-[#7a7a8a] focus:border-[#d4748a]")}`;

  return (
    <div className="max-w-2xl">
      <div className="mb-4 sm:mb-6">
        <Link href="/complaints" className={`text-sm mb-2 inline-block ${t("text-[#94a3b8] hover:text-white", "text-[#7a7a8a] hover:text-[#2d2d3a]")}`}>← Back to complaints</Link>
        <h1 className={`text-lg sm:text-xl font-bold ${t("text-white", "text-[#2d2d3a]")}`}>Report an Issue</h1>
        <p className={`text-xs sm:text-sm mt-1 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Fill in the details step by step</p>
      </div>

      {/* Step indicator — numbers on mobile, numbers+labels on desktop */}
      <div className="flex items-center gap-0.5 sm:gap-1 mb-5 sm:mb-6 overflow-x-auto">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center shrink-0">
            <div className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold transition-all duration-200 ${i + 1 === step ? (theme === "dark" ? "bg-[#6c5ce7] text-white shadow-glow-purple" : "bg-[#d4748a] text-white") : i + 1 < step ? (theme === "dark" ? "bg-[#6c5ce7]/20 text-[#a29bfe]" : "bg-[#d4748a]/10 text-[#d4748a]") : t("bg-[#2a2a4a] text-[#94a3b8]", "bg-[#f0e6e0] text-[#7a7a8a]")}`}>{i + 1}</div>
            <span className={`hidden sm:inline text-[10px] ml-1 ${i + 1 === step ? (theme === "dark" ? "text-[#a29bfe]" : "text-[#d4748a]") + " font-semibold" : t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{s}</span>
            {i < steps.length - 1 && <div className={`w-4 sm:w-6 h-px mx-0.5 sm:mx-1 ${t("bg-[#2a2a4a]", "bg-[#f0e6e0]")}`} />}
          </div>
        ))}
      </div>

      <div className={`rounded-xl p-4 sm:p-6 card-glow transition-colors duration-200 ${cardClass}`}>
        {error && (
          <div className={`px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm mb-4 ${t("bg-[#f87171]/10 text-[#f87171] border border-[#f87171]/20", "bg-[#d45a5a]/10 text-[#d45a5a] border border-[#d45a5a]/20")}`}>{error}</div>
        )}

        {step === 1 && (
          <div>
            <label htmlFor="title" className={`block text-sm font-medium mb-2 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>What is the problem?</label>
            <input id="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Water leaking from kitchen ceiling" className={inputClass} autoFocus />
            <p className={`text-xs mt-1.5 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{title.length} characters (min 5)</p>
          </div>
        )}

        {step === 2 && (
          <div>
            <label className={`block text-sm font-medium mb-3 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Category</label>
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              {Object.entries(CATEGORY_LABELS).map(([key, label]) => {
                const Icon = CATEGORY_ICONS[key];
                const isActive = category === key;
                return (
                  <button key={key} type="button" onClick={() => setCategory(key as ComplaintCategory)}
                    className={`flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3.5 rounded-xl text-left transition-all duration-300 border ${isActive
                      ? theme === "dark" ? "border-[#6c5ce7]/40 bg-[#6c5ce7]/10 text-[#a29bfe] font-medium shadow-glow-purple scale-[1.02]" : "border-[#d4748a]/40 bg-[#d4748a]/10 text-[#d4748a] font-medium shadow-glow-pink scale-[1.02]"
                      : t("border-[#2a2a4a] text-[#94a3b8] hover:bg-[#22223a] hover:border-[#2a2a4a]/80", "border-[#f0e6e0] text-[#7a7a8a] hover:bg-[#fdf2f0] hover:border-[#f0e6e0]/80")
                    }`}>
                    <span className={`shrink-0 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center transition-colors duration-300 ${isActive ? (theme === "dark" ? "text-[#a29bfe]" : "text-[#d4748a]") : (theme === "dark" ? "text-[#94a3b8]" : "text-[#7a7a8a]")}`}>
                      {Icon && <Icon active={isActive} />}
                    </span>
                    <span className="text-xs sm:text-sm">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <label htmlFor="description" className={`block text-sm font-medium mb-2 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Describe the problem in detail</label>
            <textarea id="description" rows={5} value={description} onChange={(e) => setDescription(e.target.value)}
              placeholder="Include location, when it started, and how it affects you." className={`${inputClass} resize-none`} autoFocus />
            <p className={`text-xs mt-1.5 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{description.length} characters (min 10)</p>
          </div>
        )}

        {step === 4 && (
          <div>
            <label className={`block text-sm font-medium mb-3 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>How urgent is this?</label>
            <div className="space-y-2">
              {priorityOptions.map((opt) => (
                <button key={opt.value} type="button" onClick={() => setPriority(opt.value)}
                  className={`w-full px-4 py-3 rounded-xl text-left border-2 transition-all duration-200 ${priority === opt.value ? opt.color : t("border-[#2a2a4a] text-[#94a3b8] hover:bg-[#22223a]", "border-[#f0e6e0] text-[#7a7a8a] hover:bg-[#fdf2f0]")}`}>
                  <p className="text-sm font-medium">{opt.label}</p>
                  <p className="text-xs opacity-70">{opt.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 5 && (
          <div>
            <label className={`block text-sm font-medium mb-1 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Photos (optional)</label>
            <p className={`text-xs mb-3 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Add photos to help explain the issue</p>
            <div className={`border-2 border-dashed rounded-xl p-4 sm:p-6 text-center transition-colors ${t("border-[#2a2a4a] hover:border-[#6c5ce7]/30", "border-[#f0e6e0] hover:border-[#d4748a]/30")}`}>
              <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple onChange={handleFileChange} className="hidden" id="file-upload" />
              <label htmlFor="file-upload" className="cursor-pointer">
                <p className={`text-xs sm:text-sm ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Tap to upload photos</p>
                <p className={`text-[10px] sm:text-xs mt-0.5 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>JPEG, PNG, WebP, GIF. Max 5MB each. Up to 5 photos.</p>
              </label>
            </div>
            {files.length > 0 && (
              <div className="mt-3 space-y-2">
                {files.map((file, i) => (
                  <div key={i} className={`flex items-center justify-between rounded-lg px-3 py-2 ${t("bg-[#12121e]", "bg-[#faf8f6]")}`}>
                    <span className={`text-xs truncate ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{file.name}</span>
                    <button type="button" onClick={() => removeFile(i)} className="text-xs text-[#f87171] hover:text-[#f87171]/80 ml-2 shrink-0">Remove</button>
                  </div>
                ))}
              </div>
            )}
            <p className={`text-xs mt-3 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>You can submit without photos if you want.</p>
          </div>
        )}

        <div className={`flex items-center justify-between mt-5 sm:mt-6 pt-4 border-t ${t("border-[#2a2a4a]", "border-[#f0e6e0]")}`}>
          {step > 1 ? (
            <button type="button" onClick={() => { setError(""); setStep(step - 1); }}
              className={`px-3 sm:px-4 py-2 text-xs sm:text-sm transition-colors ${t("text-[#94a3b8] hover:text-white", "text-[#7a7a8a] hover:text-[#2d2d3a]")}`}>← Back</button>
          ) : (
            <Link href="/complaints" className={`px-3 sm:px-4 py-2 text-xs sm:text-sm transition-colors ${t("text-[#94a3b8] hover:text-white", "text-[#7a7a8a] hover:text-[#2d2d3a]")}`}>Cancel</Link>
          )}
          {step < 5 ? (
            <button type="button" onClick={() => { setError(""); setStep(step + 1); }} disabled={!canProceed()}
              className={`px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 disabled:opacity-50 ${theme === "dark" ? "bg-gradient-to-r from-[#6c5ce7] to-[#00b4d8] text-white hover:shadow-glow-purple" : "bg-gradient-to-r from-[#d4748a] to-[#c9839a] text-white hover:shadow-glow-pink"}`}>Next</button>
          ) : (
            <button type="button" onClick={handleSubmit} disabled={loading}
              className={`px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 disabled:opacity-50 ${theme === "dark" ? "bg-gradient-to-r from-[#6c5ce7] to-[#00b4d8] text-white hover:shadow-glow-purple" : "bg-gradient-to-r from-[#d4748a] to-[#c9839a] text-white hover:shadow-glow-pink"}`}>
              {loading ? "Submitting..." : "Submit"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
