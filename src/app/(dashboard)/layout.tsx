"use client";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { SafeUser } from "@/types";
import { useTheme } from "@/hooks/useTheme";

function Sidebar({ user, onLogout, onNavigate }: { user: SafeUser; onLogout: () => void; onNavigate: () => void }) {
  const pathname = usePathname();
  const isAdmin = user.role === "ADMIN";
  const { theme } = useTheme();

  const t = (dark: string, light: string) => theme === "dark" ? dark : light;

  const residentLinks = [
    { href: "/dashboard", label: "Dashboard", icon: "◈" },
    { href: "/complaints", label: "My Complaints", icon: "◉" },
    { href: "/complaints/new", label: "Report Issue", icon: "✦" },
    { href: "/notices", label: "Notices", icon: "◎" },
  ];

  const adminLinks = [
    { href: "/admin/analytics", label: "Dashboard", icon: "◈" },
    { href: "/admin/complaints", label: "All Complaints", icon: "◉" },
    { href: "/admin/notices", label: "Notices", icon: "◎" },
    { href: "/admin/settings", label: "Settings", icon: "⚙" },
  ];

  const links = isAdmin ? adminLinks : residentLinks;

  const handleLinkClick = () => {
    onNavigate();
  };

  return (
    <aside className={`w-60 h-screen flex flex-col fixed left-0 top-0 z-30 transition-colors duration-200 ${t("bg-[#12121e] border-r border-[#2a2a4a]", "bg-white border-r border-[#f0e6e0]")}`}>
      {/* Logo */}
      <div className="px-5 py-5 sm:py-6">
        <Link href="/" className="block" onClick={handleLinkClick}>
          <div className="flex items-center gap-2.5">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${theme === "dark" ? "bg-gradient-to-br from-[#6c5ce7] to-[#00b4d8] text-white" : "bg-gradient-to-br from-[#d4748a] to-[#c9839a] text-white"}`}>N</div>
            <div>
              <h1 className={`text-sm font-semibold ${t("text-white", "text-[#2d2d3a]")}`}>Nestora</h1>
              <p className={`text-[10px] ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{isAdmin ? "Admin Panel" : `Flat ${user.flatNumber}`}</p>
            </div>
          </div>
        </Link>
      </div>

      <div className={`mx-5 h-px ${theme === "dark" ? "bg-gradient-to-r from-[#6c5ce7] via-[#00b4d8] to-transparent" : "bg-gradient-to-r from-[#d4748a] via-[#e8a0b2] to-transparent"}`} />

      <nav className="flex-1 py-3 sm:py-4 px-3">
        <p className={`text-[10px] font-medium uppercase tracking-wider px-3 mb-2 ${theme === "dark" ? "text-[#6c5ce7]" : "text-[#d4748a]"}`}>Navigation</p>
        {links.map((link) => {
          const isActive = pathname === link.href || (link.href !== "/" && link.href !== "/admin/complaints" && pathname.startsWith(link.href));
          return (
            <Link key={link.href + link.label} href={link.href} onClick={handleLinkClick}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg mb-0.5 text-sm transition-all duration-200 ${isActive
                ? theme === "dark" ? "bg-[#6c5ce7]/15 text-[#a29bfe] font-medium" : "bg-[#d4748a]/10 text-[#d4748a] font-medium"
                : t("text-[#94a3b8] hover:bg-[#22223a] hover:text-white", "text-[#7a7a8a] hover:bg-[#fdf2f0] hover:text-[#2d2d3a]")
              }`}>
              <span className={`text-xs ${isActive ? (theme === "dark" ? "text-[#00b4d8]" : "text-[#d4748a]") : ""}`}>{link.icon}</span>
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className={`px-4 py-3 sm:py-4 border-t ${t("border-[#2a2a4a]", "border-[#f0e6e0]")}`}>
        <div className="flex items-center gap-2.5 mb-2 sm:mb-3">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${theme === "dark" ? "bg-[#6c5ce7]/20 text-[#a29bfe]" : "bg-[#d4748a]/10 text-[#d4748a]"}`}>
            {user.name.charAt(0)}
          </div>
          <div className="min-w-0">
            <p className={`text-xs font-medium truncate ${t("text-white", "text-[#2d2d3a]")}`}>{user.name}</p>
            <p className={`text-[10px] truncate ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>{user.email}</p>
          </div>
        </div>
        <button onClick={onLogout}
          className={`w-full text-left text-xs px-3 py-2 rounded-lg transition-colors ${t("text-[#94a3b8] hover:bg-[#22223a] hover:text-[#f87171]", "text-[#7a7a8a] hover:bg-[#fdf2f0] hover:text-[#d45a5a]")}`}>
          Sign out →
        </button>
      </div>
    </aside>
  );
}

function Topbar({ unreadCount, onToggleMobile }: { unreadCount: number; onToggleMobile: () => void }) {
  const { theme, toggleTheme } = useTheme();
  const t = (dark: string, light: string) => theme === "dark" ? dark : light;

  return (
    <header className={`h-12 sm:h-14 flex items-center justify-between px-4 sm:px-5 fixed top-0 right-0 left-0 md:left-60 z-20 transition-colors duration-200 ${t("bg-[#12121e]/80 backdrop-blur-xl border-b border-[#2a2a4a]", "bg-white/80 backdrop-blur-xl border-b border-[#f0e6e0]")}`}>
      <button onClick={onToggleMobile}
        className={`md:hidden p-1.5 sm:p-2 rounded-lg ${t("text-[#94a3b8] hover:bg-[#22223a]", "text-[#7a7a8a] hover:bg-[#fdf2f0]")}`}>☰</button>
      <div className="flex-1" />
      <div className="flex items-center gap-1.5 sm:gap-2">
        <button onClick={toggleTheme}
          className={`p-1.5 sm:p-2 rounded-lg transition-colors ${theme === "dark" ? "text-[#a29bfe] hover:bg-[#22223a]" : "text-[#d4748a] hover:bg-[#fdf2f0]"}`}
          title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
          {theme === "dark" ? "☀" : "☽"}
        </button>
        <Link href="/notifications"
          className={`relative p-1.5 sm:p-2 rounded-lg transition-colors ${t("text-[#94a3b8] hover:bg-[#22223a] hover:text-white", "text-[#7a7a8a] hover:bg-[#fdf2f0] hover:text-[#2d2d3a]")}`}>
          🔔
          {unreadCount > 0 && (
            <span className={`absolute -top-0.5 -right-0.5 w-4 h-4 text-white text-[9px] font-bold rounded-full flex items-center justify-center ${theme === "dark" ? "bg-[#6c5ce7]" : "bg-[#d4748a]"}`}>
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SafeUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const router = useRouter();
  const pathname = usePathname();
  const { theme } = useTheme();
  const t = (dark: string, light: string) => theme === "dark" ? dark : light;

  // Auto-close sidebar on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    fetch("/api/auth/me").then((r) => r.json()).then((data) => {
      if (data.success) setUser(data.data);
      else router.push("/login");
    }).catch(() => router.push("/login")).finally(() => setLoading(false));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!user) return;
    fetch("/api/notifications").then((r) => r.json()).then((data) => {
      if (data.success) setUnreadCount(data.data.unreadCount);
    }).catch(() => {});
  }, [user]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${t("bg-[#0a0a12]", "bg-[#faf8f6]")}`}>
        <div className={`text-sm ${t("text-[#94a3b8]", "text-[#7a7a8a]")}`}>Loading...</div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className={`min-h-screen transition-colors duration-200 ${t("bg-[#0a0a12]", "bg-[#faf8f6]")}`}>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-20 md:hidden" onClick={() => setMobileOpen(false)} />
      )}
      {/* Sidebar — hidden off-screen on mobile, always visible on desktop */}
      <div className={`fixed left-0 top-0 z-30 w-60 transition-transform duration-300 ease-in-out md:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <Sidebar user={user} onLogout={handleLogout} onNavigate={() => setMobileOpen(false)} />
      </div>
      <Topbar unreadCount={unreadCount} onToggleMobile={() => setMobileOpen(!mobileOpen)} />
      <main className="md:ml-60 pt-12 sm:pt-14 min-h-screen">
        <div className="p-4 sm:p-5 md:p-7">{children}</div>
      </main>
    </div>
  );
}
