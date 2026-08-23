"use client";
import Link from "next/link";

const features = [
  { icon: "◈", title: "Smart Complaint Tracking", desc: "Report issues with photos, track every update in real-time. Never lose sight of what matters." },
  { icon: "◉", title: "Complete Audit Trail", desc: "Every action is recorded. Full history of status changes, notes, and timestamps — no guessing." },
  { icon: "⏱", title: "Overdue Detection", desc: "Configurable thresholds automatically flag ignored complaints. Nothing falls through the cracks." },
  { icon: "★", title: "Notice Board", desc: "Admins broadcast important updates. Residents stay informed with instant email notifications." },
  { icon: "📊", title: "Analytics Dashboard", desc: "Category breakdowns, priority distribution, trend charts, and recurring issue insights at a glance." },
  { icon: "✉", title: "Email Notifications", desc: "Automatic emails on status changes and important notices. Everyone stays in the loop." },
  { icon: "🔒", title: "Role-Based Access", desc: "Residents see their own complaints. Admins manage everything. Authorization enforced server-side." },
  { icon: "⚙", title: "Configurable Settings", desc: "Adjust overdue thresholds and system behavior without touching code. Built for real operations." },
];

const steps = [
  { num: "01", title: "Report", desc: "Resident describes the issue, picks a category, sets urgency, and optionally attaches photos." },
  { num: "02", title: "Assign", desc: "Admin reviews the complaint, sets priority, and moves it to In Progress with a note." },
  { num: "03", title: "Resolve", desc: "Issue gets fixed, admin marks it Resolved. Full history preserved. Email sent automatically." },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a12] text-white overflow-hidden">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a12]/80 backdrop-blur-xl border-b border-[#2a2a4a]/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-[#6c5ce7] to-[#00b4d8] flex items-center justify-center text-sm font-bold shadow-glow-purple">N</div>
            <span className="text-base sm:text-lg font-bold tracking-tight">Nestora</span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/login" className="hidden sm:block px-4 py-2 text-sm font-medium text-[#94a3b8] hover:text-white transition-colors">Sign in</Link>
            <Link href="/register" className="px-3 sm:px-5 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-gradient-to-r from-[#6c5ce7] to-[#00b4d8] text-white hover:shadow-glow-purple transition-all duration-200">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-24 sm:pt-32 pb-20 sm:pb-32 px-4 sm:px-6 min-h-[80vh] sm:min-h-[85vh] flex items-center">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img src="/images/society-hero.jpg" alt="" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a12]/70 via-[#0a0a12]/85 to-[#0a0a12]" />
          <div className="absolute -top-40 -right-40 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] rounded-full bg-[#6c5ce7]/8 blur-[120px]" />
          <div className="absolute top-40 -left-40 w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] rounded-full bg-[#00b4d8]/8 blur-[120px]" />
        </div>

        <div className="max-w-6xl mx-auto relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="mb-6 sm:mb-8">
              <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none">
                <span className="bg-gradient-to-r from-[#6c5ce7] via-[#a29bfe] to-[#00b4d8] bg-clip-text text-transparent drop-shadow-2xl">
                  NESTORA
                </span>
              </h1>
              <div className="mt-2 sm:mt-3 flex items-center justify-center gap-2 sm:gap-3">
                <div className="h-px w-6 sm:w-12 bg-gradient-to-r from-transparent to-[#6c5ce7]/50" />
                <p className="text-[9px] sm:text-xs font-semibold uppercase tracking-[0.15em] sm:tracking-[0.25em] text-[#94a3b8]">Society Maintenance Platform</p>
                <div className="h-px w-6 sm:w-12 bg-gradient-to-l from-transparent to-[#00b4d8]/50" />
              </div>
            </div>

            <p className="text-sm sm:text-lg text-[#94a3b8] leading-relaxed mb-6 sm:mb-8 max-w-xl mx-auto px-2">
              Replace scattered WhatsApp messages and lost complaints with a structured platform where every issue is tracked, every update is recorded, and nothing is forgotten.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Link href="/register" className="w-full sm:w-auto px-7 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#6c5ce7] to-[#00b4d8] text-white hover:shadow-glow-purple transition-all duration-200 shadow-lg shadow-[#6c5ce7]/20 text-center">
                Start Free
              </Link>
              <Link href="/login" className="w-full sm:w-auto px-7 py-3 rounded-xl text-sm font-semibold border border-[#2a2a4a] text-[#94a3b8] hover:text-white hover:border-[#6c5ce7]/30 transition-all duration-200 text-center">
                Sign in
              </Link>
            </div>
          </div>

          {/* Dashboard mockup */}
          <div className="mt-12 sm:mt-16 relative max-w-4xl mx-auto">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#6c5ce7]/20 to-[#00b4d8]/20 rounded-2xl blur-xl" />
            <div className="relative bg-[#12121e] border border-[#2a2a4a] rounded-2xl overflow-hidden shadow-2xl">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-[#2a2a4a]">
                <div className="w-2.5 h-2.5 rounded-full bg-[#f87171]/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#fbbf24]/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#00d68f]/60" />
                <div className="flex-1 text-center">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#0a0a12] border border-[#2a2a4a] text-[10px] text-[#94a3b8]">
                    nestora.app/dashboard
                  </div>
                </div>
              </div>
              <div className="p-3 sm:p-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 mb-4 sm:mb-6">
                  {[
                    { label: "Total", value: "24", color: "text-white" },
                    { label: "Open", value: "8", color: "text-[#00b4d8]" },
                    { label: "In Progress", value: "6", color: "text-[#fbbf24]" },
                    { label: "Resolved", value: "10", color: "text-[#00d68f]" },
                  ].map((s) => (
                    <div key={s.label} className="bg-[#1a1a2e] border border-[#2a2a4a] rounded-xl p-2 sm:p-3">
                      <p className="text-[9px] sm:text-[10px] text-[#94a3b8] mb-0.5 sm:mb-1">{s.label}</p>
                      <p className={`text-base sm:text-xl font-bold ${s.color}`}>{s.value}</p>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
                  <div className="md:col-span-2 bg-[#1a1a2e] border border-[#2a2a4a] rounded-xl p-3 sm:p-4">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-xs font-semibold">Recent Complaints</p>
                      <p className="text-[10px] text-[#94a3b8]">View all →</p>
                    </div>
                    {["Water leakage in A-302", "Elevator making noise", "Corridor light not working"].map((item, i) => (
                      <div key={i} className="flex items-center justify-between py-2 border-t border-[#2a2a4a]/50">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-[10px] font-mono text-[#94a3b8] shrink-0">SM-{1040 + i}</span>
                          <span className="text-xs text-white truncate">{item}</span>
                        </div>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium shrink-0 ml-2 ${i === 0 ? "bg-[#00b4d8]/15 text-[#48cae4]" : i === 1 ? "bg-[#fbbf24]/15 text-[#fbbf24]" : "bg-[#00d68f]/15 text-[#00d68f]"}`}>
                          {i === 0 ? "Open" : i === 1 ? "In Progress" : "Resolved"}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="hidden md:block bg-[#1a1a2e] border border-[#2a2a4a] rounded-xl p-4">
                    <p className="text-xs font-semibold mb-3">Priority</p>
                    <div className="space-y-2">
                      {[{ l: "High", v: 3, c: "#f87171" }, { l: "Medium", v: 8, c: "#fbbf24" }, { l: "Low", v: 5, c: "#00d68f" }].map((p) => (
                        <div key={p.l}>
                          <div className="flex justify-between text-[10px] mb-0.5">
                            <span className="text-[#94a3b8]">{p.l}</span>
                            <span className="text-white font-medium">{p.v}</span>
                          </div>
                          <div className="h-1.5 bg-[#0a0a12] rounded-full overflow-hidden">
                            <div className="h-full rounded-full" style={{ width: `${(p.v / 8) * 100}%`, backgroundColor: p.c }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Society life grid */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-6 sm:mb-8 justify-center">
            <div className="h-px flex-1 max-w-[60px] sm:max-w-[80px] bg-gradient-to-r from-transparent to-[#6c5ce7]/30" />
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#94a3b8]">Spaces we maintain</p>
            <div className="h-px flex-1 max-w-[60px] sm:max-w-[80px] bg-gradient-to-l from-transparent to-[#6c5ce7]/30" />
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 sm:gap-3">
            {[
              { img: "/images/building.jpg", label: "Towers" },
              { img: "/images/garden.jpg", label: "Gardens" },
              { img: "/images/pool.jpg", label: "Pool" },
              { img: "/images/playground.jpg", label: "Play Area" },
              { img: "/images/parking.jpg", label: "Parking" },
              { img: "/images/lobby.jpg", label: "Lobby" },
              { img: "/images/gym.jpg", label: "Gym" },
              { img: "/images/security.jpg", label: "Security" },
            ].map((item) => (
              <div key={item.label} className="group relative overflow-hidden rounded-xl aspect-square">
                <img src={item.img} alt={item.label} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a12] via-[#0a0a12]/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <p className="absolute bottom-1 sm:bottom-2 left-1 sm:left-2 right-1 sm:right-2 text-[8px] sm:text-[10px] font-semibold text-white text-center">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What is Nestora */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 sm:gap-16 items-center">
            <div>
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#6c5ce7] mb-2 sm:mb-3">What is Nestora</p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-5 leading-tight">
                A maintenance platform built for how societies actually work
              </h2>
              <p className="text-sm sm:text-base text-[#94a3b8] leading-relaxed mb-4">
                Apartment societies deal with dozens of maintenance issues every month. Without a system, complaints get lost in WhatsApp groups, admins can&apos;t track what&apos;s overdue, and residents have no visibility into progress.
              </p>
              <p className="text-sm sm:text-base text-[#94a3b8] leading-relaxed">
                Nestora fixes this with a clean, structured workflow: residents report issues, admins manage them through a defined lifecycle, and every action is recorded for full accountability.
              </p>
            </div>
            <div className="space-y-3 sm:space-y-4">
              {[
                { icon: "🏗", label: "Built for real operations", detail: "Not a toy project — designed around actual society maintenance workflows" },
                { icon: "📐", label: "Structured complaint lifecycle", detail: "Open → In Progress → Resolved, with backend-enforced transitions" },
                { icon: "🔍", label: "Full traceability", detail: "Every status change, priority update, and note is permanently recorded" },
              ].map((item) => (
                <div key={item.label} className="flex gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-[#12121e] border border-[#2a2a4a] hover:border-[#6c5ce7]/20 transition-colors">
                  <span className="text-xl sm:text-2xl shrink-0">{item.icon}</span>
                  <div>
                    <p className="text-xs sm:text-sm font-semibold mb-0.5">{item.label}</p>
                    <p className="text-[11px] sm:text-xs text-[#94a3b8]">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Nestora */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#0d0d18] relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] sm:w-[800px] h-[200px] sm:h-[400px] rounded-full bg-[#6c5ce7]/5 blur-[150px]" />
        </div>
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-10 sm:mb-16">
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#00b4d8] mb-2 sm:mb-3">Why Nestora</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">The problems it solves</h2>
            <p className="text-sm sm:text-base text-[#94a3b8] max-w-lg mx-auto px-2">Most societies manage maintenance through scattered messages, personal calls, and memory. Nestora replaces all of that with structure.</p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {[
              { title: "Complaints get buried", before: "WhatsApp groups flood with dozens of messages. Important issues disappear. Nobody knows what's been addressed.", after: "Every complaint is categorized, prioritized, and tracked. Nothing gets buried." },
              { title: "No accountability", before: "When did someone report this? Who was supposed to fix it? When? There's no record of anything.", after: "Full audit trail. Every action timestamped. Complete history visible to residents and admins." },
              { title: "Overdue complaints pile up", before: "Old complaints sit forgotten. Nobody knows which issues have been waiting too long.", after: "Configurable overdue detection flags ignored complaints. Admins see what needs attention first." },
            ].map((item) => (
              <div key={item.title} className="rounded-xl bg-[#12121e] border border-[#2a2a4a] p-4 sm:p-5 hover:border-[#6c5ce7]/20 transition-colors">
                <h3 className="text-sm font-bold mb-3">{item.title}</h3>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <span className="text-[#f87171] text-xs mt-0.5 shrink-0">✗</span>
                    <p className="text-xs text-[#94a3b8] leading-relaxed">{item.before}</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-[#00d68f] text-xs mt-0.5 shrink-0">✓</span>
                    <p className="text-xs text-[#94a3b8] leading-relaxed">{item.after}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-16">
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#6c5ce7] mb-2 sm:mb-3">How it works</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Three steps. That&apos;s it.</h2>
            <p className="text-sm sm:text-base text-[#94a3b8] max-w-lg mx-auto px-2">No complex onboarding. No training required. The workflow makes sense immediately.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6 sm:gap-6">
            {steps.map((step) => (
              <div key={step.num} className="text-center p-4 sm:p-6">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#6c5ce7] to-[#00b4d8] flex items-center justify-center text-base sm:text-lg font-bold mx-auto mb-4 sm:mb-5 shadow-glow-purple">{step.num}</div>
                <h3 className="text-base sm:text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-xs sm:text-sm text-[#94a3b8] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Society image divider */}
      <section className="relative h-32 sm:h-48 overflow-hidden">
        <img src="/images/society-hero.jpg" alt="Modern apartment society" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a12] via-transparent to-[#0d0d18]" />
      </section>

      {/* Features */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#0d0d18]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-16">
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#00b4d8] mb-2 sm:mb-3">Features</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Everything you need</h2>
            <p className="text-sm sm:text-base text-[#94a3b8] max-w-lg mx-auto px-2">Built with engineering discipline, not just feature count.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {features.map((f) => (
              <div key={f.title} className="p-4 sm:p-5 rounded-xl bg-[#12121e] border border-[#2a2a4a] hover:border-[#6c5ce7]/20 transition-all duration-200 group">
                <span className="text-lg sm:text-xl block mb-2 sm:mb-3 group-hover:scale-110 transition-transform">{f.icon}</span>
                <h3 className="text-xs sm:text-sm font-bold mb-1 sm:mb-1.5">{f.title}</h3>
                <p className="text-[11px] sm:text-xs text-[#94a3b8] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech stack */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#6c5ce7] mb-2 sm:mb-3">Built with</p>
            <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Modern, reliable stack</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {["Next.js", "TypeScript", "Prisma", "SQLite", "Tailwind CSS", "Gmail SMTP", "JWT Auth", "bcrypt"].map((tech) => (
              <span key={tech} className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-[#12121e] border border-[#2a2a4a] text-[11px] sm:text-xs font-medium text-[#94a3b8] hover:border-[#6c5ce7]/20 transition-colors">{tech}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Ready to organize your society?</h2>
          <p className="text-sm sm:text-base text-[#94a3b8] mb-6 sm:mb-8 px-2">Set up takes two minutes. No credit card. No complex onboarding.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link href="/register" className="w-full sm:w-auto px-8 py-3 sm:py-3.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#6c5ce7] to-[#00b4d8] text-white hover:shadow-glow-purple transition-all duration-200 shadow-lg shadow-[#6c5ce7]/20 text-center">
              Create your account
            </Link>
            <Link href="/login" className="w-full sm:w-auto px-8 py-3 sm:py-3.5 rounded-xl text-sm font-semibold border border-[#2a2a4a] text-[#94a3b8] hover:text-white hover:border-[#6c5ce7]/30 transition-all duration-200 text-center">
              Sign in
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#2a2a4a]/50 py-6 sm:py-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#6c5ce7] to-[#00b4d8] flex items-center justify-center text-[10px] font-bold">N</div>
            <span className="text-sm font-semibold">Nestora</span>
          </div>
          <p className="text-[10px] text-[#94a3b8]">Society Maintenance Platform</p>
        </div>
      </footer>
    </div>
  );
}
