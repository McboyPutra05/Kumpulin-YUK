"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Skeleton } from "@/components/ui/Skeleton";
import { useAuth } from "@/lib/AuthContext";
import {
  LogOut,
  Menu,
  X,
  PenTool,
  Newspaper,
  Home,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { user, logout, isLoading } = useAuth();
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const isDashboardHome = pathname === "/dashboard";
  const isCopywritingPage = Boolean(
    pathname?.startsWith("/dashboard/copywriting")
  );

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isSidebarOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSidebarOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isSidebarOpen]);

  const closeSidebar = () => {
    setIsSidebarOpen(false);
    triggerRef.current?.focus();
  };

  const navItems = [
    {
      href: "/dashboard",
      label: "Meja Berita",
      shortLabel: "Berita",
      icon: Newspaper,
      active: isDashboardHome,
    },
    {
      href: "/dashboard/copywriting",
      label: "Studio Copywriting",
      shortLabel: "Copywriter",
      icon: PenTool,
      active: isCopywritingPage,
    },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#dcd8ce] dark:border-slate-800 bg-[#faf9f5]/95 dark:bg-slate-950/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 md:h-16 gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2.5 min-h-11 shrink-0"
            >
              <Image
                src="/logo.png"
                alt="Logo KumpulinYUK!"
                width={42}
                height={28}
                className="object-contain h-7 md:h-8 w-auto"
              />
              <div className="flex items-baseline gap-2">
                <span className="text-slate-900 dark:text-white font-bold text-base sm:text-lg tracking-tight">
                  KumpulinYUK!
                </span>
                <span className="hidden sm:inline-block text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Redaksi
                </span>
              </div>
            </Link>

            <nav
              aria-label="Navigasi ruang kerja"
              className="hidden md:flex items-center gap-2"
            >
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={item.active ? "page" : undefined}
                    className={cn(
                      "inline-flex items-center gap-2 px-3.5 min-h-11 rounded-lg text-sm transition-colors border",
                      item.active
                        ? "bg-[#1a3a5c] text-white font-semibold border-[#1a3a5c] dark:bg-blue-950/80 dark:text-blue-100 dark:border-blue-700"
                        : "border-transparent text-slate-700 hover:text-slate-900 hover:bg-black/5 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-900 font-medium"
                    )}
                  >
                    <Icon size={16} aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              <div
                className="h-6 w-px bg-[#dcd8ce] dark:bg-slate-800 mx-2"
                aria-hidden="true"
              />

              {isLoading ? (
                <Skeleton className="h-10 w-28 rounded-lg" />
              ) : user ? (
                <div className="flex items-center gap-2">
                  <div className="inline-flex items-center gap-2 px-3 min-h-11 rounded-lg bg-white dark:bg-slate-900 border border-[#dcd8ce] dark:border-slate-800 text-sm text-slate-800 dark:text-slate-200">
                    <span
                      aria-hidden="true"
                      className="w-6 h-6 rounded bg-[#1a3a5c] text-white text-xs font-bold inline-flex items-center justify-center"
                    >
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                    <span className="font-medium max-w-[140px] truncate">
                      {user.name}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => logout()}
                    aria-label="Keluar dari akun"
                    title="Keluar"
                    className="w-11 h-11 inline-flex items-center justify-center rounded-lg border border-[#dcd8ce] dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 hover:text-red-600 hover:border-red-300 dark:text-slate-300 dark:hover:text-red-400 dark:hover:border-red-800 transition-colors"
                  >
                    <LogOut size={17} aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    href="/login"
                    className="inline-flex items-center px-3.5 min-h-11 rounded-lg text-sm font-medium text-slate-700 hover:bg-black/5 dark:text-slate-200 dark:hover:bg-slate-900 transition-colors"
                  >
                    Masuk
                  </Link>
                  <Link
                    href="/register"
                    className="inline-flex items-center px-4 min-h-11 rounded-lg text-sm font-semibold bg-[#1a56db] hover:bg-[#1648b8] text-white transition-colors"
                  >
                    Daftar Akun
                  </Link>
                </div>
              )}

              <ThemeToggle />
            </nav>

            <div className="flex md:hidden items-center gap-2">
              <ThemeToggle />
              <button
                ref={triggerRef}
                type="button"
                onClick={() => setIsSidebarOpen(true)}
                aria-label="Buka menu navigasi"
                aria-expanded={isSidebarOpen}
                aria-controls="dashboard-mobile-sidebar"
                className="min-h-11 px-3 inline-flex items-center gap-1.5 rounded-lg border border-[#dcd8ce] dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-[0.98] transition-colors"
              >
                <Menu className="w-4 h-4" aria-hidden="true" />
                <span>Menu</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <nav
        aria-label="Navigasi cepat bawah"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-slate-950/95 backdrop-blur-sm border-t border-[#dcd8ce] dark:border-slate-800 px-2 pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-3 gap-1 max-w-md mx-auto py-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={cn(
                  "min-h-12 px-2 rounded-lg flex flex-col items-center justify-center gap-0.5 text-[11px] transition-colors",
                  item.active
                    ? "bg-[#1a3a5c] text-white font-bold dark:bg-blue-950/80 dark:text-blue-200"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-medium"
                )}
              >
                <Icon size={17} aria-hidden="true" />
                <span>{item.shortLabel}</span>
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => setIsSidebarOpen(true)}
            aria-expanded={isSidebarOpen}
            aria-controls="dashboard-mobile-sidebar"
            className="min-h-12 px-2 rounded-lg flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <Menu size={17} aria-hidden="true" />
            <span>Akun & Menu</span>
          </button>
        </div>
      </nav>

      {isSidebarOpen && (
        <div
          id="dashboard-mobile-sidebar"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi mobile"
          className="fixed inset-0 z-50 md:hidden flex"
        >
          <div
            className="fixed inset-0 bg-slate-950/65"
            onClick={closeSidebar}
            aria-hidden="true"
          />

          <aside className="relative z-10 w-72 max-w-[84vw] h-full bg-[#faf9f5] dark:bg-slate-900 border-r border-[#dcd8ce] dark:border-slate-800 shadow-xl flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between px-4 h-14 border-b border-[#dcd8ce] dark:border-slate-800 bg-white dark:bg-slate-950">
                <div>
                  <span className="font-bold text-base text-slate-900 dark:text-white tracking-tight block">
                    KumpulinYUK!
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Indeks Ruang Kerja
                  </span>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeSidebar}
                  aria-label="Tutup menu navigasi"
                  className="w-11 h-11 inline-flex items-center justify-center rounded-lg text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-4">
                <p className="px-3 mb-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Meja Kerja
                </p>
                <nav aria-label="Menu utama mobile" className="space-y-1.5">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsSidebarOpen(false)}
                        aria-current={item.active ? "page" : undefined}
                        className={cn(
                          "flex items-center gap-3 px-3.5 min-h-11 rounded-lg text-sm transition-colors border-l-2",
                          item.active
                            ? "bg-white dark:bg-blue-950/60 border-[#1a56db] dark:border-blue-400 text-[#1a3a5c] dark:text-blue-200 font-bold shadow-2xs"
                            : "border-transparent text-slate-700 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-800 font-medium"
                        )}
                      >
                        <Icon size={17} aria-hidden="true" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}

                  <Link
                    href="/"
                    onClick={() => setIsSidebarOpen(false)}
                    className="flex items-center gap-3 px-3.5 min-h-11 rounded-lg text-sm font-medium border-l-2 border-transparent text-slate-700 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-800 transition-colors"
                  >
                    <Home size={17} aria-hidden="true" />
                    <span>Halaman Depan</span>
                  </Link>
                </nav>
              </div>
            </div>

            <div className="p-4 border-t border-[#dcd8ce] dark:border-slate-800 bg-white dark:bg-slate-950/70">
              <p className="px-1 mb-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Sesi Redaksi
              </p>
              {isLoading ? (
                <Skeleton className="h-11 w-full rounded-lg" />
              ) : user ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3 px-2 py-1.5">
                    <span
                      aria-hidden="true"
                      className="w-9 h-9 rounded-lg bg-[#1a3a5c] text-white text-sm font-bold inline-flex items-center justify-center shrink-0"
                    >
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                        {user.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSidebarOpen(false);
                      logout();
                    }}
                    className="w-full min-h-11 px-4 rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50/50 dark:bg-slate-900 text-red-700 dark:text-red-400 hover:bg-red-100/70 dark:hover:bg-red-950/40 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <LogOut size={16} aria-hidden="true" />
                    <span>Keluar dari Akun</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-2">
                  <Link
                    href="/login"
                    onClick={() => setIsSidebarOpen(false)}
                    className="w-full min-h-11 px-4 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm font-semibold inline-flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    Masuk
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setIsSidebarOpen(false)}
                    className="w-full min-h-11 px-4 rounded-lg bg-[#1a56db] hover:bg-[#1648b8] text-white text-sm font-semibold inline-flex items-center justify-center transition-colors"
                  >
                    Daftar Akun
                  </Link>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
