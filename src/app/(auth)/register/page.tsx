"use client";
import { useState } from "react";
import Link from "next/link";
import { useTheme } from "@/hooks/useTheme";

export default function RegisterPage() {
  const { theme } = useTheme();
  const [form, setForm] = useState({ name: "", email: "", password: "", flatNumber: "", phone: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [registered, setRegistered] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState("");
  const [emailSent, setEmailSent] = useState(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setRegisteredEmail(form.email);
        setEmailSent(data.emailSent !== false);
        setRegistered(true);
      } else {
        setError(data.error || "Registration failed");
      }
    } catch { setError("Something went wrong. Please try again."); }
    finally { setLoading(false); }
  };

  const update = (field: string, value: string) => setForm((prev) => ({ ...prev, [field]: value }));

  const t = (dark: string, light: string) => theme === "dark" ? dark : light;

  const inputClass = `w-full px-4 py-2.5 rounded-xl text-sm transition-all duration-200 gradient-border ${t("bg-[#12121e] border border-[#2a2a4a] text-white placeholder-[#94a3b8] focus:border-[#6c5ce7]", "bg-[#faf8f6] border border-[#f0e6e0] text-[#2d2d3a] placeholder-[#7a7a8a] focus:border-[#d4748a]")}`;

  if (registered) {
    return (
      <div className={`min-h-screen flex items-center justify-center px-4 transition-colors duration-200 ${t("bg-[#0a0a12]", "bg-[#faf8f6]")}`}>
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 ${emailSent ? t("bg-gradient-to-br from-[#6c5ce7] to-[#00b4d8] shadow-glow-purple", "bg-gradient-to-br from-[#d4748a] to-[#c9839a] shadow-glow-pink") : t("bg-[#f59e0b]/20", "bg-[#f59e0b]/20")}`}>
              {emailSent ? (
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              ) : (
                <svg className="w-8 h-8 text-[#f59e0b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              )}
            </div>
            <h1 className={`text-2xl font-bold ${t("text-white", "text-[#2d2d3a]")}`}>{emailSent ? "Check your email" : "Almost there!"}</h1>
          </div>

          <div className={`rounded-2xl p-8 transition-colors duration-200 ${t("bg-[#1a1a2e] border border-[#2a2a4a] shadow-card-dark", "bg-white border border-[#f0e6e0] shadow-card-light")}`}>
            {emailSent ? (
              <>
                <div className={`mb-6 px-4 py-3 rounded-xl text-sm ${t("bg-[#6c5ce7]/10 text-[#a29bfe] border border-[#6c5ce7]/20", "bg-[#d4748a]/10 text-[#d4748a] border border-[#d4748a]/20")}`}>
                  <p className="font-medium mb-1">Verification email sent to:</p>
                  <p className={t("text-white", "text-[#2d2d3a]")}>{registeredEmail}</p>
                </div>

                <div className={`p-4 rounded-xl ${t("bg-[#12121e]", "bg-[#faf8f6]")}`}>
                  <h3 className={`text-sm font-semibold mb-2 ${t("text-white", "text-[#2d2d3a]")}`}>Next steps:</h3>
                  <ol className={`text-sm space-y-2 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>
                    <li className="flex items-start gap-2"><span className="font-bold text-[#6c5ce7]">1.</span>Open your email inbox</li>
                    <li className="flex items-start gap-2"><span className="font-bold text-[#6c5ce7]">2.</span>Click the &quot;Verify Email&quot; button</li>
                    <li className="flex items-start gap-2"><span className="font-bold text-[#6c5ce7]">3.</span>You&apos;ll be redirected to login</li>
                  </ol>
                </div>
                <p className={`text-xs text-center mt-3 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Check spam folder if you don&apos;t see it.</p>
              </>
            ) : (
              <>
                <div className={`mb-6 px-4 py-3 rounded-xl text-sm ${t("bg-[#f59e0b]/10 text-[#f59e0b] border border-[#f59e0b]/20", "bg-[#f59e0b]/10 text-[#b45309] border border-[#f59e0b]/20")}`}>
                  <p className="font-medium mb-1">Account created, but verification email couldn&apos;t be sent.</p>
                  <p className={t("text-[#94a3b8]", "text-[#7a7a8a]")}>Don&apos;t worry — you can resend it from the login page.</p>
                </div>
                <p className={`text-sm mb-4 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Go to login, enter your email and password. You&apos;ll see a &quot;Resend verification email&quot; button.</p>
              </>
            )}

            <Link href="/login"
              className={`block w-full py-3 rounded-xl text-sm font-semibold text-center transition-all duration-200 mt-4 ${theme === "dark" ? "bg-gradient-to-r from-[#6c5ce7] to-[#00b4d8] text-white hover:shadow-glow-purple" : "bg-gradient-to-r from-[#d4748a] to-[#c9839a] text-white hover:shadow-glow-pink"}`}>
              Go to Sign in
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex items-center justify-center px-4 transition-colors duration-200 ${t("bg-[#0a0a12]", "bg-[#faf8f6]")}`}>
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className={`inline-flex items-center gap-1.5 text-xs mb-4 transition-colors ${t("text-[#94a3b8] hover:text-white", "text-[#7a7a8a] hover:text-[#2d2d3a]")}`}>← Back to home</Link>
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold mx-auto mb-4 ${theme === "dark" ? "bg-gradient-to-br from-[#6c5ce7] to-[#00b4d8] text-white shadow-glow-purple" : "bg-gradient-to-br from-[#d4748a] to-[#c9839a] text-white shadow-glow-pink"}`}>N</div>
          <h1 className={`text-2xl font-bold ${t("text-white", "text-[#2d2d3a]")}`}>Create Account</h1>
          <p className={`text-sm mt-1 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Register as a resident</p>
        </div>

        <div className={`rounded-2xl p-8 transition-colors duration-200 ${t("bg-[#1a1a2e] border border-[#2a2a4a] shadow-card-dark", "bg-white border border-[#f0e6e0] shadow-card-light")}`}>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className={`px-4 py-3 rounded-xl text-sm ${t("bg-[#f87171]/10 text-[#f87171] border border-[#f87171]/20", "bg-[#d45a5a]/10 text-[#d45a5a] border border-[#d45a5a]/20")}`}>{error}</div>
            )}

            <div>
              <label htmlFor="name" className={`block text-xs font-medium mb-1.5 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Full name</label>
              <input id="name" type="text" required value={form.name} onChange={(e) => update("name", e.target.value)} className={inputClass} placeholder="Your full name" />
            </div>
            <div>
              <label htmlFor="reg-email" className={`block text-xs font-medium mb-1.5 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Email</label>
              <input id="reg-email" type="email" required value={form.email} onChange={(e) => update("email", e.target.value)} className={inputClass} placeholder="you@example.com" />
            </div>
            <div>
              <label htmlFor="reg-password" className={`block text-xs font-medium mb-1.5 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Password</label>
              <input id="reg-password" type="password" required value={form.password} onChange={(e) => update("password", e.target.value)} className={inputClass} placeholder="At least 8 characters" />
            </div>
            <div>
              <label htmlFor="flatNumber" className={`block text-xs font-medium mb-1.5 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Flat number</label>
              <input id="flatNumber" type="text" required value={form.flatNumber} onChange={(e) => update("flatNumber", e.target.value)} className={inputClass} placeholder="e.g. A-302" />
            </div>
            <div>
              <label htmlFor="phone" className={`block text-xs font-medium mb-1.5 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Phone (optional)</label>
              <input id="phone" type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} className={inputClass} placeholder="+91 98765 43210" />
            </div>

            <button type="submit" disabled={loading}
              className={`w-full py-3 rounded-xl text-sm font-semibold transition-all duration-200 disabled:opacity-50 ${theme === "dark" ? "bg-gradient-to-r from-[#6c5ce7] to-[#00b4d8] text-white hover:shadow-glow-purple" : "bg-gradient-to-r from-[#d4748a] to-[#c9839a] text-white hover:shadow-glow-pink"}`}>
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <div className={`mt-6 pt-5 border-t ${t("border-[#2a2a4a]", "border-[#f0e6e0]")}`}>
            <p className={`text-center text-sm ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>
              Already have an account?{" "}
              <Link href="/login" className={`font-semibold ${theme === "dark" ? "text-[#a29bfe] hover:text-[#6c5ce7]" : "text-[#d4748a] hover:text-[#c9839a]"}`}>Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
