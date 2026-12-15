"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/AuthContext";
import { Loader2, ShieldAlert } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, token, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && (!token || !user)) {
      router.replace("/login?redirect=/dashboard");
    }
  }, [isLoading, token, user, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-4 text-slate-800 dark:text-slate-200">
        <div className="p-8 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center max-w-sm w-full text-center">
          <Loader2
            className="w-8 h-8 text-[#1a56db] dark:text-blue-400 animate-spin mb-4"
            aria-hidden="true"
          />
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1">
            Memeriksa Sesi Login
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Memverifikasi akses akun Anda ke ruang kerja.
          </p>
        </div>
      </div>
    );
  }

  if (!token || !user) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-4 text-slate-800 dark:text-slate-200">
        <div className="p-8 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center max-w-sm w-full text-center">
          <ShieldAlert
            className="w-8 h-8 text-amber-600 dark:text-amber-400 mb-4"
            aria-hidden="true"
          />
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1">
            Sesi Diperlukan
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
            Silakan masuk terlebih dahulu untuk membuka dashboard.
          </p>
          <div className="flex items-center gap-2 text-xs text-[#1a56db] dark:text-blue-400 font-medium">
            <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
            <span>Mengarahkan ke halaman login...</span>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
