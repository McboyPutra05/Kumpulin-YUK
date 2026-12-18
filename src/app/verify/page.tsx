"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Mail,
  Loader2,
  RefreshCcw,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import { verifyEmailCode, resendVerificationCode } from "@/lib/api";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

function VerifyContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailParam = searchParams.get("email");

  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);

  useEffect(() => {
    if (!emailParam) {
      router.push("/login");
    }
  }, [emailParam, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (code.length !== 6) {
      setError("Kode verifikasi harus terdiri dari 6 digit angka.");
      return;
    }

    setIsLoading(true);
    try {
      await verifyEmailCode({ email: emailParam || "", code });

      setSuccess("Email terverifikasi. Mengarahkan ke halaman masuk...");
      setTimeout(() => {
        router.push("/login");
      }, 1800);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Gagal memverifikasi kode.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setError("");
    setSuccess("");
    setIsResending(true);

    try {
      await resendVerificationCode(emailParam || "");
      setSuccess("Kode verifikasi baru telah dikirim ke email Anda.");
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Gagal mengirim ulang kode."
      );
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="min-h-dvh flex flex-col justify-between bg-[#faf9f5] dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <header className="border-b border-[#dcd8ce] dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 min-h-11 shrink-0"
          >
            <img
              src="/logo.png"
              alt="Logo KumpulinYUK!"
              width={42}
              height={28}
              fetchPriority="high"
              className="h-7 w-auto object-contain"
            />
            <span className="text-base font-bold text-slate-900 dark:text-white tracking-tight">
              KumpulinYUK!
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 min-h-11 px-3 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Halaman Masuk</span>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="w-full max-w-md mx-auto px-4 py-8 my-auto">
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-[#dcd8ce] dark:border-slate-800 p-6 sm:p-8 shadow-2xs">
          <div className="mb-6">
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#1a3a5c] text-white mb-4">
              <Mail size={20} aria-hidden="true" />
            </div>
            <h1 className="font-editorial text-2xl font-bold text-slate-900 dark:text-white mb-1.5">
              Verifikasi Email Akun
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Masukkan 6 digit kode angka yang kami kirimkan ke{" "}
              <strong className="text-slate-900 dark:text-white break-all">
                {emailParam}
              </strong>
              .
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 p-3.5 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 rounded-lg text-red-700 dark:text-red-300 text-xs sm:text-sm flex items-start gap-2.5"
            >
              <AlertCircle
                className="w-4 h-4 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div
              role="status"
              className="mb-5 p-3.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/70 rounded-lg text-emerald-800 dark:text-emerald-200 text-xs sm:text-sm flex items-start gap-2.5"
            >
              <CheckCircle2
                className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="verify-otp-input"
                className="block text-xs font-mono font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2 text-center"
              >
                Kode 6 Digit
              </label>
              <input
                id="verify-otp-input"
                type="text"
                required
                maxLength={6}
                inputMode="numeric"
                autoComplete="one-time-code"
                className="w-full text-center text-2xl sm:text-3xl tracking-[0.35em] sm:tracking-[0.5em] font-mono py-3.5 bg-[#faf9f5] dark:bg-slate-950 border border-[#dcd8ce] dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600"
                placeholder="000000"
                value={code}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, "");
                  setCode(val);
                  setError("");
                  if (success.includes("dikirim")) setSuccess("");
                }}
              />
            </div>

            <button
              type="submit"
              disabled={
                isLoading || code.length !== 6 || success.includes("terverifikasi")
              }
              className="w-full min-h-12 px-5 bg-[#1a56db] hover:bg-[#1648b8] active:bg-[#133da0] text-white text-sm font-semibold rounded-lg transition-colors disabled:opacity-50 inline-flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2
                    size={17}
                    className="animate-spin"
                    aria-hidden="true"
                  />
                  <span>Memverifikasi...</span>
                </>
              ) : (
                <span>Aktifkan Akun</span>
              )}
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-[#ece8df] dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
            <span className="text-slate-500 dark:text-slate-400">
              Belum menerima kode?
            </span>
            <button
              type="button"
              onClick={handleResend}
              disabled={isResending || success.includes("terverifikasi")}
              className="min-h-11 px-3 rounded-lg font-semibold text-[#1a56db] dark:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 inline-flex items-center gap-1.5 transition-colors"
            >
              {isResending ? (
                <Loader2
                  size={14}
                  className="animate-spin"
                  aria-hidden="true"
                />
              ) : (
                <RefreshCcw size={14} aria-hidden="true" />
              )}
              <span>Kirim Ulang Kode</span>
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-slate-500 dark:text-slate-400 mt-4">
          Kode berlaku selama 10 menit. Periksa juga folder Spam bila belum masuk.
        </p>
      </main>

      <div className="h-4" aria-hidden="true" />
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh flex items-center justify-center bg-[#faf9f5] dark:bg-slate-950">
          <Loader2
            className="animate-spin text-[#1a56db] dark:text-blue-400"
            size={28}
            aria-hidden="true"
          />
        </div>
      }
    >
      <VerifyContent />
    </Suspense>
  );
}
