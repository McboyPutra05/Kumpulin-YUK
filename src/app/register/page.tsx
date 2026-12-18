"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import { AlertModal } from "@/components/ui/AlertModal";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useAuth } from "@/lib/AuthContext";
import { registerUser } from "@/lib/api";
import { cn } from "@/lib/utils";

function evaluatePasswordStrength(pw: string): {
  score: number;
  label: string;
} {
  if (!pw) return { score: 0, label: "Belum diisi" };
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score += 1;
  if (/\d/.test(pw)) score += 1;
  if (pw.length >= 12 || /[^A-Za-z0-9]/.test(pw)) score += 1;

  const labels = ["Sangat pendek", "Lemah", "Cukup", "Kuat", "Sangat kuat"];
  return { score: Math.max(1, score), label: labels[Math.max(1, score)] };
}

export default function RegisterPage() {
  const router = useRouter();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

  useEffect(() => {
    if (user) {
      router.replace("/dashboard");
    }
  }, [user, router]);

  const strength = useMemo(
    () => evaluatePasswordStrength(formData.password),
    [formData.password]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (formData.password.length < 8) {
      setError("Kata sandi minimal terdiri dari 8 karakter.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Konfirmasi kata sandi belum sama dengan kata sandi utama.");
      return;
    }

    setIsLoading(true);
    try {
      await registerUser({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      router.push(`/verify?email=${encodeURIComponent(formData.email)}`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Pendaftaran gagal.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AlertModal
        isOpen={showAlert}
        onClose={() => setShowAlert(false)}
        title="Segera Hadir"
        message="Pendaftaran instan dengan akun Google akan hadir pada pembaruan berikutnya. Silakan daftar menggunakan email."
      />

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
                className="h-7 w-auto object-contain"
              />
              <span className="text-base font-bold text-slate-900 dark:text-white tracking-tight">
                KumpulinYUK!
              </span>
            </Link>

            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="inline-flex items-center min-h-11 px-3 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Masuk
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

            <p className="font-mono text-xs uppercase tracking-widest text-blue-200 mb-3">
              Pendaftaran Akun
            </p>
            <h2 className="font-editorial text-3xl xl:text-4xl font-bold leading-tight mb-4">
              Buka meja redaksi pribadi Anda dalam satu menit.
            </h2>
            <p className="text-sm xl:text-base text-blue-100 leading-relaxed max-w-md mb-8">
              Setiap akun mendapatkan akses langsung ke pengumpul berita 5 portal nasional, perangkum 140 karakter, penulis draf jurnalistik, dan 59 template copywriting.
            </p>

            <ul className="space-y-3 text-sm text-blue-100 border-t border-white/15 pt-6 max-w-md">
              <li>Verifikasi cepat memakai 6 digit kode ke email Anda.</li>
              <li>Tersedia dalam tampilan kertas terang maupun mode gelap.</li>
            </ul>
          </div>

          <div className="pt-6 border-t border-white/15 flex items-center justify-between gap-4">
            <span className="text-xs text-blue-200">Sudah terdaftar?</span>
            <Link
              href="/login"
              className="inline-flex items-center justify-center min-h-11 px-4 rounded-lg border border-white/30 text-sm font-semibold text-white hover:bg-white hover:text-[#1a3a5c] transition-colors"
            >
              Masuk ke Akun
            </Link>
          </div>
        </aside>

        <main className="lg:col-span-7 flex flex-col justify-between px-4 py-6 sm:px-6 sm:py-10 lg:p-10 xl:p-14">
          <div className="hidden lg:flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-2 min-h-11 px-3 -ml-3 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Halaman Depan</span>
            </Link>
            <ThemeToggle />
          </div>

          <div className="w-full max-w-xl lg:max-w-md mx-auto my-auto">
            <div className="mb-5">
              <p className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#1a56db] dark:text-blue-400 mb-1">
                Akun Baru
              </p>
              <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-1.5">
                Buat Akun Redaksi
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Isi data berikut, lalu konfirmasi 6 digit kode yang kami kirim ke email Anda.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-[#dcd8ce] dark:border-slate-800 rounded-xl p-5 sm:p-7 shadow-2xs">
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

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="register-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Nama lengkap
                  </label>
                  <div className="relative">
                    <User
                      size={17}
                      aria-hidden="true"
                      className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    />
                    <input
                      id="register-name"
                      type="text"
                      required
                      minLength={2}
                      autoComplete="name"
                      placeholder="Nama Anda"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full min-h-12 pl-10 pr-4 bg-[#faf9f5] dark:bg-slate-950 border border-[#dcd8ce] dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="register-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Alamat email aktif
                  </label>
                  <div className="relative">
                    <Mail
                      size={17}
                      aria-hidden="true"
                      className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    />
                    <input
                      id="register-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="nama@domain.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full min-h-12 pl-10 pr-4 bg-[#faf9f5] dark:bg-slate-950 border border-[#dcd8ce] dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                  <div>
                    <label
                      htmlFor="register-password"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Buat kata sandi
                    </label>
                    <div className="relative flex items-center">
                      <Lock
                        size={17}
                        aria-hidden="true"
                        className="text-slate-400 absolute left-3.5 pointer-events-none"
                      />
                      <input
                        id="register-password"
                        type={showPassword ? "text" : "password"}
                        required
                        minLength={8}
                        autoComplete="new-password"
                        placeholder="Minimal 8 karakter"
                        value={formData.password}
                        onChange={(e) =>
                          setFormData({ ...formData, password: e.target.value })
                        }
                        className="w-full min-h-12 pl-10 pr-12 bg-[#faf9f5] dark:bg-slate-950 border border-[#dcd8ce] dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword
                            ? "Sembunyikan kata sandi"
                            : "Tampilkan kata sandi"
                        }
                        className="w-11 h-11 absolute right-0.5 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                      >
                        {showPassword ? (
                          <EyeOff size={17} aria-hidden="true" />
                        ) : (
                          <Eye size={17} aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="register-confirm-password"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Ulangi kata sandi
                    </label>
                    <div className="relative flex items-center">
                      <Lock
                        size={17}
                        aria-hidden="true"
                        className="text-slate-400 absolute left-3.5 pointer-events-none"
                      />
                      <input
                        id="register-confirm-password"
                        type={showConfirm ? "text" : "password"}
                        required
                        minLength={8}
                        autoComplete="new-password"
                        placeholder="Ketik ulang sandi"
                        value={formData.confirmPassword}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            confirmPassword: e.target.value,
                          })
                        }
                        className="w-full min-h-12 pl-10 pr-12 bg-[#faf9f5] dark:bg-slate-950 border border-[#dcd8ce] dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirm((prev) => !prev)}
                        aria-label={
                          showConfirm
                            ? "Sembunyikan konfirmasi kata sandi"
                            : "Tampilkan konfirmasi kata sandi"
                        }
                        className="w-11 h-11 absolute right-0.5 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                      >
                        {showConfirm ? (
                          <EyeOff size={17} aria-hidden="true" />
                        ) : (
                          <Eye size={17} aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div aria-live="polite">
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4].map((level) => (
                      <div
                        key={level}
                        className={cn(
                          "h-1.5 flex-1 rounded-full transition-colors",
                          strength.score >= level
                            ? strength.score <= 1
                              ? "bg-red-500"
                              : strength.score === 2
                                ? "bg-amber-500"
                                : "bg-emerald-600"
                            : "bg-[#e5e1d8] dark:bg-slate-800"
                        )}
                      />
                    ))}
                    <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400 ml-2 shrink-0">
                      {strength.label}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full min-h-12 px-5 bg-[#1a56db] hover:bg-[#1648b8] active:bg-[#133da0] text-white text-sm font-semibold rounded-lg transition-colors disabled:opacity-60 inline-flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <Loader2
                        size={17}
                        className="animate-spin"
                        aria-hidden="true"
                      />
                      <span>Mendaftarkan akun...</span>
                    </>
                  ) : (
                    <span>Daftar & Kirim Kode Verifikasi</span>
                  )}
                </button>
              </form>

              <div className="my-5 flex items-center gap-3">
                <div className="h-px flex-1 bg-[#ece8df] dark:bg-slate-800" />
                <span className="text-[11px] font-mono uppercase text-slate-400">
                  atau
                </span>
                <div className="h-px flex-1 bg-[#ece8df] dark:bg-slate-800" />
              </div>

              <button
                type="button"
                onClick={() => setShowAlert(true)}
                className="w-full min-h-12 px-4 bg-[#faf9f5] dark:bg-slate-950 border border-[#dcd8ce] dark:border-slate-700 hover:bg-[#f0ede5] dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-3"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span>Daftar dengan Google</span>
              </button>
            </div>
          </div>

          <p className="mt-6 text-center text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Sudah memiliki akun?{" "}
            <Link
              href="/login"
              className="inline-flex items-center min-h-11 px-1 text-[#1a56db] dark:text-blue-400 hover:underline font-semibold"
            >
              Masuk di sini
            </Link>
          </p>
        </main>
      </div>
    </>
  );
}
