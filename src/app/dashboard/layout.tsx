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

  // Loading state saat verifikasi autentikasi
  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-200">
        <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800 shadow-2xl flex flex-col items-center max-w-sm text-center">
          <Loader2 className="w-10 h-10 text-blue-500 animate-spin mb-4" />
          <h2 className="text-lg font-semibold text-white mb-1">Memeriksa Akses</h2>
          <p className="text-xs text-slate-400">Harap tunggu, memverifikasi sesi login Anda...</p>
        </div>
      </div>
    );
  }

  // Jika tidak memiliki token atau user, jangan tampilkan isi dashboard sama sekali
  if (!token || !user) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-200">
        <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800 shadow-2xl flex flex-col items-center max-w-sm text-center">
          <ShieldAlert className="w-10 h-10 text-amber-500 mb-4 animate-bounce" />
          <h2 className="text-lg font-semibold text-white mb-1">Akses Terbatas</h2>
          <p className="text-xs text-slate-400 mb-4">
            Anda harus login terlebih dahulu untuk mengakses halaman dashboard.
          </p>
          <div className="flex items-center gap-2 text-xs text-blue-400">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            <span>Mengarahkan ke halaman login...</span>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
