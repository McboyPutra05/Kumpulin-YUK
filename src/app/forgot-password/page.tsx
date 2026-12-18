"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { requestPasswordReset, confirmPasswordReset } from "@/lib/api";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

type RecoveryStep = "request" | "reset" | "done";

function ForgotPasswordContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get("email") || "";
  const { user, token, isLoading: authLoading } = useAuth();

  const [step, setStep] = useState<RecoveryStep>("request");
  const [email, setEmail] = useState(initialEmail);
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [error, setError] = useState("");
  const [infoMessage, setInfoMessage] = useState("");

  useEffect(() => {
    if (!authLoading && user && token) {
      router.replace("/dashboard");
    }
  }, [authLoading, user, token, router]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const handleRequestCode = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError("Masukkan alamat email akun Anda terlebih dahulu.");
      return;
    }

    setError("");
    setInfoMessage("");
    setIsSubmitting(true);

    try {
      const res = await requestPasswordReset(trimmedEmail);
      setEmail(trimmedEmail);
      setInfoMessage(res.message);
      setStep("reset");
      setCooldown(60);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Permintaan kode pemulihan gagal diproses. Periksa koneksi Anda lalu coba lagi."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendCode = async () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || cooldown > 0 || isResending) return;

    setError("");
    setInfoMessage("");
    setIsResending(true);

    try {
      const res = await requestPasswordReset(trimmedEmail);
      setInfoMessage(res.message);
      setCooldown(60);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Gagal mengirim ulang kode pemulihan."
      );
    } finally {
      setIsResending(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (code.length !== 6) {
      setError("Masukkan 6 digit kode angka yang dikirim ke email Anda.");
      return;
    }
    if (newPassword.length < 8) {
      setError("Kata sandi baru minimal terdiri dari 8 karakter.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Konfirmasi kata sandi belum sama dengan kata sandi baru.");
      return;
    }

    setIsSubmitting(true);
    try {
      await confirmPasswordReset({
        email: email.trim(),
        code,
        new_password: newPassword,
      });
      setStep("done");
      setTimeout(() => {
        router.push("/login?reset=success");
      }, 1800);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Gagal memperbarui kata sandi. Periksa kembali kode pemulihan Anda."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSkipToCodeStep = () => {
    if (!email.trim()) {
      setError("Isi alamat email Anda terlebih dahulu sebelum memasukkan kode.");
      return;
    }
    setError("");
    setInfoMessage("");
    setStep("reset");
  };

  const passwordLongEnough = newPassword.length >= 8;
  const passwordsMatch =
    confirmPassword.length > 0 && newPassword === confirmPassword;

  return (
    <div className="min-h-dvh bg-[#faf9f5] dark:bg-slate-950 text-slate-900 dark:text-slate-100 lg:grid lg:grid-cols-12">
      <header className="lg:hidden border-b border-[#dcd8ce] dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="max-w-xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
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
              className="h-8 w-auto object-contain"
            />
            <span className="text-base font-bold text-slate-900 dark:text-white tracking-tight">
              KumpulinYUK!
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 min-h-11 px-3 rounded-lg text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Halaman Masuk</span>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <aside className="hidden lg:flex lg:col-span-5 bg-[#1a3a5c] text-white p-10 xl:p-14 flex-col justify-between">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-3 min-h-11 mb-12"
          >
            <img
              src="/logo.png"
              alt="Logo KumpulinYUK!"
              width={42}
              height={28}
              fetchPriority="high"
              className="h-8 w-auto object-contain bg-white rounded px-1 py-0.5"
            />
            <span className="text-lg font-bold tracking-tight text-white">
              KumpulinYUK!
            </span>
          </Link>

          <h2 className="font-editorial text-3xl xl:text-4xl font-bold leading-tight mb-4">
            Pulihkan akses ke meja redaksi akun Anda.
          </h2>
          <p className="text-sm xl:text-base text-blue-100 leading-relaxed max-w-md mb-8">
            Kami menggunakan verifikasi kode 6 digit melalui email terdaftar agar hanya pemilik akun yang dapat mengganti kata sandi.
          </p>

          <ol className="space-y-4 text-sm text-blue-100 border-t border-white/15 pt-6 max-w-md">
            <li className="flex items-start gap-3">
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-white/15 text-white shrink-0 mt-0.5">
                01
              </span>
              <span>
                Masukkan email akun Anda untuk meminta kode pemulihan yang berlaku selama 10 menit.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-white/15 text-white shrink-0 mt-0.5">
                02
              </span>
              <span>
                Salin 6 digit kode dari kotak masuk email, lalu tetapkan kata sandi baru minimal 8 karakter.
              </span>
            </li>
          </ol>
        </div>

        <div className="pt-6 border-t border-white/15">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 min-h-11 px-3 -ml-3 rounded-lg text-sm font-semibold text-white hover:bg-white/10 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke halaman masuk</span>
          </Link>
        </div>
      </aside>

      <main className="lg:col-span-7 flex flex-col justify-between px-4 py-6 sm:px-6 sm:py-10 lg:p-10 xl:p-14">
        <div className="hidden lg:flex items-center justify-end">
          <ThemeToggle />
        </div>

        <div className="w-full max-w-xl lg:max-w-lg mx-auto my-auto">
          <div className="mb-5">
            <p className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#1a56db] dark:text-blue-400 mb-1">
              Pemulihan Akses
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-1.5">
              Atur ulang kata sandi
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {step === "request" &&
                "Masukkan email yang terdaftar pada akun KumpulinYUK! untuk menerima kode pemulihan."}
              {step === "reset" &&
                "Periksa kotak masuk atau folder Spam email Anda, lalu masukkan kode 6 digit beserta kata sandi baru."}
              {step === "done" &&
                "Kata sandi akun Anda sudah diperbarui dan siap digunakan."}
            </p>
          </div>

          <ol
            aria-label="Tahapan pemulihan kata sandi"
            className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6"
          >
            <li
              className={cn(
                "px-3.5 py-2.5 rounded-lg border text-xs font-semibold flex items-center gap-2.5",
                step === "request"
                  ? "bg-[#1a3a5c] border-[#1a3a5c] text-white dark:bg-blue-950/80 dark:border-blue-600 dark:text-blue-100"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
              )}
            >
              <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-black/15 dark:bg-white/10">
                01
              </span>
              <span>Kirim kode ke email</span>
            </li>
            <li
              className={cn(
                "px-3.5 py-2.5 rounded-lg border text-xs font-semibold flex items-center gap-2.5",
                step === "reset" || step === "done"
                  ? "bg-[#1a3a5c] border-[#1a3a5c] text-white dark:bg-blue-950/80 dark:border-blue-600 dark:text-blue-100"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
              )}
            >
              <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-black/15 dark:bg-white/10">
                02
              </span>
              <span>Buat kata sandi baru</span>
            </li>
          </ol>

          <div className="bg-white dark:bg-slate-900 border border-[#dcd8ce] dark:border-slate-800 rounded-xl p-5 sm:p-7 shadow-2xs">
            {error && (
              <div
                role="alert"
                className="mb-5 p-3.5 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-red-700 dark:text-red-300 text-xs sm:text-sm flex items-start gap-2.5"
              >
                <AlertCircle
                  className="w-4 h-4 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{error}</span>
              </div>
            )}

            {infoMessage && !error && step === "reset" && (
              <div
                role="status"
                className="mb-5 p-3.5 rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 text-[#1a3a5c] dark:text-blue-200 text-xs sm:text-sm flex items-start gap-2.5"
              >
                <Mail className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{infoMessage}</span>
              </div>
            )}

            {step === "request" && (
              <form onSubmit={handleRequestCode} className="space-y-4">
                <div>
                  <label
                    htmlFor="recovery-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Alamat email terdaftar
                  </label>
                  <div className="relative">
                    <Mail
                      size={17}
                      aria-hidden="true"
                      className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    />
                    <input
                      id="recovery-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="nama@domain.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError("");
                      }}
                      className="w-full min-h-12 pl-10 pr-4 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-12 px-5 rounded-lg bg-[#1a56db] hover:bg-[#1648b8] active:bg-[#133da0] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        size={17}
                        className="animate-spin"
                        aria-hidden="true"
                      />
                      <span>Mengirim kode pemulihan...</span>
                    </>
                  ) : (
                    <span>Kirim Kode Pemulihan</span>
                  )}
                </button>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={handleSkipToCodeStep}
                    className="inline-flex items-center min-h-11 px-2 -ml-2 rounded-lg text-xs font-semibold text-[#1a56db] dark:text-blue-400 hover:underline text-left"
                  >
                    Sudah punya kode 6 digit?
                  </button>
                  <Link
                    href="/login"
                    className="inline-flex items-center min-h-11 px-2 -ml-2 sm:ml-0 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  >
                    Batal dan kembali masuk
                  </Link>
                </div>
              </form>
            )}

            {step === "reset" && (
              <form onSubmit={handleResetPassword} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs">
                  <div className="min-w-0">
                    <span className="text-slate-500 dark:text-slate-400 block">
                      Email tujuan:
                    </span>
                    <strong className="text-slate-900 dark:text-white truncate block">
                      {email}
                    </strong>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setStep("request");
                      setCode("");
                      setError("");
                    }}
                    className="min-h-11 px-3 rounded-lg text-xs font-semibold text-[#1a56db] dark:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
                  >
                    Ubah Email
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="recovery-code"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Kode pemulihan (6 digit angka)
                  </label>
                  <input
                    id="recovery-code"
                    type="text"
                    required
                    maxLength={6}
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    placeholder="000000"
                    value={code}
                    onChange={(e) => {
                      setCode(e.target.value.replace(/\D/g, ""));
                      if (error) setError("");
                    }}
                    className="w-full min-h-12 px-4 text-center text-xl tracking-[0.45em] font-mono rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600"
                  />
                </div>

                <div>
                  <label
                    htmlFor="new-password"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Kata sandi baru
                  </label>
                  <div className="relative flex items-center">
                    <Lock
                      size={17}
                      aria-hidden="true"
                      className="text-slate-400 absolute left-3.5 pointer-events-none"
                    />
                    <input
                      id="new-password"
                      type={showNewPassword ? "text" : "password"}
                      required
                      minLength={8}
                      autoComplete="new-password"
                      placeholder="Minimal 8 karakter"
                      value={newPassword}
                      onChange={(e) => {
                        setNewPassword(e.target.value);
                        if (error) setError("");
                      }}
                      className="w-full min-h-12 pl-10 pr-12 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword((prev) => !prev)}
                      aria-label={
                        showNewPassword
                          ? "Sembunyikan kata sandi baru"
                          : "Tampilkan kata sandi baru"
                      }
                      className="w-11 h-11 absolute right-0.5 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                    >
                      {showNewPassword ? (
                        <EyeOff size={17} aria-hidden="true" />
                      ) : (
                        <Eye size={17} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="confirm-new-password"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Ulangi kata sandi baru
                  </label>
                  <div className="relative flex items-center">
                    <Lock
                      size={17}
                      aria-hidden="true"
                      className="text-slate-400 absolute left-3.5 pointer-events-none"
                    />
                    <input
                      id="confirm-new-password"
                      type={showConfirmPassword ? "text" : "password"}
                      required
                      minLength={8}
                      autoComplete="new-password"
                      placeholder="Ketik ulang kata sandi baru"
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        if (error) setError("");
                      }}
                      className="w-full min-h-12 pl-10 pr-12 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      aria-label={
                        showConfirmPassword
                          ? "Sembunyikan konfirmasi kata sandi"
                          : "Tampilkan konfirmasi kata sandi"
                      }
                      className="w-11 h-11 absolute right-0.5 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={17} aria-hidden="true" />
                      ) : (
                        <Eye size={17} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400 pt-0.5">
                  <li
                    className={cn(
                      passwordLongEnough &&
                        "text-emerald-700 dark:text-emerald-400 font-medium"
                    )}
                  >
                    {passwordLongEnough ? "Terpenuhi:" : "Syarat:"} panjang minimal 8 karakter
                  </li>
                  {confirmPassword.length > 0 && (
                    <li
                      className={cn(
                        passwordsMatch
                          ? "text-emerald-700 dark:text-emerald-400 font-medium"
                          : "text-red-600 dark:text-red-400"
                      )}
                    >
                      {passwordsMatch
                        ? "Terpenuhi: kedua kolom kata sandi sudah sama"
                        : "Belum cocok: pastikan kedua kolom kata sandi sama persis"}
                    </li>
                  )}
                </ul>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-12 px-5 rounded-lg bg-[#1a56db] hover:bg-[#1648b8] active:bg-[#133da0] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        size={17}
                        className="animate-spin"
                        aria-hidden="true"
                      />
                      <span>Menyimpan kata sandi...</span>
                    </>
                  ) : (
                    <span>Simpan Kata Sandi Baru</span>
                  )}
                </button>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={handleResendCode}
                    disabled={cooldown > 0 || isResending}
                    className="inline-flex items-center gap-1.5 min-h-11 px-2 -ml-2 rounded-lg text-xs font-semibold text-[#1a56db] dark:text-blue-400 disabled:text-slate-400 dark:disabled:text-slate-500 transition-colors"
                  >
                    {isResending ? (
                      <Loader2
                        size={14}
                        className="animate-spin"
                        aria-hidden="true"
                      />
                    ) : (
                      <RefreshCw size={14} aria-hidden="true" />
                    )}
                    <span>
                      {cooldown > 0
                        ? `Kirim ulang kode (${cooldown} detik)`
                        : "Kirim ulang kode"}
                    </span>
                  </button>

                  <Link
                    href="/login"
                    className="inline-flex items-center min-h-11 px-2 -ml-2 sm:ml-0 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  >
                    Kembali ke halaman masuk
                  </Link>
                </div>
              </form>
            )}

            {step === "done" && (
              <div role="status" className="py-4 text-center space-y-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 size={24} aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-1">
                    Kata sandi baru tersimpan
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    Mengarahkan Anda kembali ke halaman masuk...
                  </p>
                </div>
                <Link
                  href="/login?reset=success"
                  className="w-full min-h-12 px-5 rounded-lg bg-[#1a3a5c] hover:bg-[#132c47] text-white text-sm font-semibold inline-flex items-center justify-center transition-colors"
                >
                  Masuk Sekarang
                </Link>
              </div>
            )}
          </div>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 text-center mt-6">
          Belum memiliki akun?{" "}
          <Link
            href="/register"
            className="inline-flex items-center min-h-11 px-1 font-semibold text-[#1a56db] dark:text-blue-400 hover:underline"
          >
            Daftar akun baru
          </Link>
        </p>
      </main>
    </div>
  );
}

export default function ForgotPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh flex items-center justify-center bg-slate-50 dark:bg-slate-950">
          <Loader2
            className="animate-spin text-[#1a56db] dark:text-blue-400"
            size={28}
            aria-hidden="true"
          />
        </div>
      }
    >
      <ForgotPasswordContent />
    </Suspense>
  );
}
