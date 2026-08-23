"use client";
import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useTheme } from "@/hooks/useTheme";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const verified = searchParams.get("verified");
  const { theme } = useTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailNotVerified, setEmailNotVerified] = useState(false);
  const [unverifiedEmail, setUnverifiedEmail] = useState("");
  const [resendLoading, setResendLoading] = useState(false);
  const [resendMessage, setResendMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setEmailNotVerified(false);
    setResendMessage("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
      const data = await res.json();
      if (data.success) {
        router.push(data.data.role === "ADMIN" ? "/admin/complaints" : "/dashboard");
        router.refresh();
      } else if (data.emailNotVerified) {
        setEmailNotVerified(true);
        setUnverifiedEmail(data.email || email);
        setError("");
      } else {
        setError(data.error || "Login failed");
      }
    } catch { setError("Something went wrong. Please try again."); }
    finally { setLoading(false); }
  };

  const handleResendVerification = async () => {
    setResendLoading(true);
    setResendMessage("");
    try {
      const res = await fetch("/api/auth/resend-verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: unverifiedEmail }),
      });
      const data = await res.json();
      setResendMessage(data.message || "Verification email sent!");
    } catch {
      setResendMessage("Failed to send. Please try again.");
    } finally {
      setResendLoading(false);
    }
  };

  const t = (dark: string, light: string) => theme === "dark" ? dark : light;
  const inputClass = `w-full px-4 py-2.5 rounded-xl text-sm transition-all duration-200 gradient-border ${t("bg-[#12121e] border border-[#2a2a4a] text-white placeholder-[#94a3b8] focus:border-[#6c5ce7]", "bg-[#faf8f6] border border-[#f0e6e0] text-[#2d2d3a] placeholder-[#7a7a8a] focus:border-[#d4748a]")}`;

  return (
    <div className={`min-h-screen flex items-center justify-center px-4 transition-colors duration-200 ${t("bg-[#0a0a12]", "bg-[#faf8f6]")}`}>
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className={`inline-flex items-center gap-1.5 text-xs mb-4 transition-colors ${t("text-[#94a3b8] hover:text-white", "text-[#7a7a8a] hover:text-[#2d2d3a]")}`}>← Back to home</Link>
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold mx-auto mb-4 ${theme === "dark" ? "bg-gradient-to-br from-[#6c5ce7] to-[#00b4d8] text-white shadow-glow-purple" : "bg-gradient-to-br from-[#d4748a] to-[#c9839a] text-white shadow-glow-pink"}`}>N</div>
          <h1 className={`text-2xl font-bold ${t("text-white", "text-[#2d2d3a]")}`}>Welcome back</h1>
          <p className={`text-sm mt-1 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Sign in to your account</p>
        </div>

        <div className={`rounded-2xl p-8 transition-colors duration-200 ${t("bg-[#1a1a2e] border border-[#2a2a4a] shadow-card-dark", "bg-white border border-[#f0e6e0] shadow-card-light")}`}>
          {verified && (
            <div className={`mb-4 px-4 py-3 rounded-xl text-sm ${t("bg-[#00d68f]/10 text-[#00d68f] border border-[#00d68f]/20", "bg-[#4caf7d]/10 text-[#4caf7d] border border-[#4caf7d]/20")}`}>
              ✅ Email verified successfully! You can now sign in.
            </div>
          )}

          {emailNotVerified && (
            <div className={`mb-4 px-4 py-4 rounded-xl ${t("bg-[#f59e0b]/10 border border-[#f59e0b]/20", "bg-[#f59e0b]/10 border border-[#f59e0b]/20")}`}>
              <div className="flex items-start gap-3">
                <span className="text-lg">⚠️</span>
                <div className="flex-1">
                  <p className={`text-sm font-medium mb-1 ${t("text-[#f59e0b]", "text-[#b45309]")}`}>Email not verified</p>
                  <p className={`text-xs mb-3 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>
                    Please verify <strong className={t("text-white", "text-[#2d2d3a]")}>{unverifiedEmail}</strong> before logging in. Check your inbox for the verification link.
                  </p>
                  {resendMessage ? (
                    <p className={`text-xs ${t("text-[#00d68f]", "text-[#4caf7d]")}`}>{resendMessage}</p>
                  ) : (
                    <button
                      onClick={handleResendVerification}
                      disabled={resendLoading}
                      className={`text-xs font-semibold transition-colors ${theme === "dark" ? "text-[#a29bfe] hover:text-[#6c5ce7]" : "text-[#d4748a] hover:text-[#c9839a]"}`}
                    >
                      {resendLoading ? "Sending..." : "Resend verification email →"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {!emailNotVerified && error && (
            <div className={`mb-4 px-4 py-3 rounded-xl text-sm ${t("bg-[#f87171]/10 text-[#f87171] border border-[#f87171]/20", "bg-[#d45a5a]/10 text-[#d45a5a] border border-[#d45a5a]/20")}`}>{error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className={`block text-xs font-medium mb-1.5 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Email</label>
              <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} placeholder="you@example.com" />
            </div>
            <div>
              <label htmlFor="password" className={`block text-xs font-medium mb-1.5 ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Password</label>
              <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} placeholder="Enter your password" />
            </div>
            <button type="submit" disabled={loading}
              className={`w-full py-3 rounded-xl text-sm font-semibold transition-all duration-200 disabled:opacity-50 ${theme === "dark" ? "bg-gradient-to-r from-[#6c5ce7] to-[#00b4d8] text-white hover:shadow-glow-purple" : "bg-gradient-to-r from-[#d4748a] to-[#c9839a] text-white hover:shadow-glow-pink"}`}>
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <div className={`mt-6 pt-5 border-t ${t("border-[#2a2a4a]", "border-[#f0e6e0]")}`}>
            <p className={`text-center text-sm ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>
              Don&apos;t have an account?{" "}
              <Link href="/register" className={`font-semibold ${theme === "dark" ? "text-[#a29bfe] hover:text-[#6c5ce7]" : "text-[#d4748a] hover:text-[#c9839a]"}`}>Register</Link>
            </p>
          </div>

          <div className={`mt-4 p-3 rounded-xl ${t("bg-[#12121e]", "bg-[#faf8f6]")}`}>
            <p className={`text-[10px] font-medium mb-1 ${t("text-[#6c5ce7]", "text-[#d4748a]")}`}>Demo accounts:</p>
            <p className={`text-[10px] ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Resident: resident.demo@example.com / Demo@1234</p>
            <p className={`text-[10px] ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Admin: admin.demo@example.com / Demo@1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><p className="text-sm text-gray-400">Loading...</p></div>}>
      <LoginForm />
    </Suspense>
  );
}
