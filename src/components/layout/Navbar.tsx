"use client";

// Navbar.tsx
// ----------
// Komponen navigasi utama aplikasi.

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useAuth } from "@/lib/AuthContext";
import { BACKEND_DOCS_URL } from "@/lib/api";
import { LogOut, User, PenTool, Newspaper } from "lucide-react";

export function Navbar() {
  const { user, logout, isLoading } = useAuth();
  const pathname = usePathname();

  const isDashboardHome = pathname === "/dashboard";
  const isCopywritingPage = pathname?.startsWith("/dashboard/copywriting");

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/dashboard" className="flex items-center group">
            <Image
              src="/logo.png"
              alt="KumpulinYUK! Logo"
              width={40}
              height={40}
              className="object-contain h-20 w-auto"
            />
            <span className="text-gray-900 dark:text-white font-bold text-lg tracking-tight transition-colors">
              KumpulinYUK!
            </span>
          </Link>

          {/* Nav links + Theme Toggle */}
          <nav className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/dashboard"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                isDashboardHome
                  ? "bg-blue-600/15 text-blue-500 dark:text-blue-400"
                  : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              }`}
            >
              <Newspaper size={15} />
              <span>Berita</span>
            </Link>
            <Link
              href="/dashboard/copywriting"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                isCopywritingPage
                  ? "bg-violet-600/15 text-violet-500 dark:text-violet-400"
                  : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              }`}
            >
              <PenTool size={15} />
              <span>AI Copywriter</span>
            </Link>
            <a
              href={BACKEND_DOCS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-block text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white text-sm transition-colors mr-1"
            >
              API Docs
            </a>
            
            <div className="h-6 w-px bg-gray-200 dark:bg-gray-800 mx-2"></div>

            {/* Auth State */}
            {!isLoading && (
              <>
                {user ? (
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-sm text-[var(--foreground)] bg-[var(--muted)] px-3 py-1.5 rounded-full">
                      <User size={14} className="text-blue-500" />
                      <span className="font-medium">{user.name}</span>
                    </div>
                    <button
                      onClick={() => logout()}
                      className="text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-400 text-sm transition-colors flex items-center gap-1 cursor-pointer"
                      title="Logout"
                    >
                      <LogOut size={16} />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <Link
                      href="/login"
                      className="text-sm font-medium text-[var(--foreground)] hover:text-blue-500 transition-colors"
                    >
                      Masuk
                    </Link>
                    <Link
                      href="/register"
                      className="text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-full transition-colors"
                    >
                      Daftar
                    </Link>
                  </div>
                )}
              </>
            )}

            <div className="h-6 w-px bg-gray-200 dark:bg-gray-800 mx-2"></div>
            <ThemeToggle />
          </nav>
        </div>
      </div>
    </header>
  );
}
