"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/lib/AuthContext";
import {
  Newspaper,
  ArrowRight,
  CheckCircle,
  Sparkles,
  BookOpen,
  Zap,
  Globe,
  Search,
  TrendingUp,
  Clock,
  Star,
  Menu,
  X,
} from "lucide-react";

export default function LandingPage() {
  const { user } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div
      className="min-h-dvh bg-white text-gray-900 overflow-x-clip"
      style={{ fontFamily: "var(--font-inter)" }}
    >
      <div className="bg-[#1a3a5c] text-white text-[11px] sm:text-xs font-medium py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center">
          <span className="truncate">
            Agregator Berita Indonesia Berbasis AI
          </span>
          <span className="text-blue-300" aria-hidden="true">
            ·
          </span>
          <Link
            href="/register"
            className="underline underline-offset-2 hover:text-blue-200 transition-colors shrink-0 font-semibold"
          >
            Daftar Gratis
          </Link>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-3">
          <Link href="/" className="inline-flex items-center gap-2.5 min-h-11">
            <div className="w-8 h-8 rounded-lg bg-[#1a56db] flex items-center justify-center shrink-0">
              <Newspaper size={15} className="text-white" aria-hidden="true" />
            </div>
            <span className="text-base font-bold text-gray-900 tracking-tight">
              KumpulinYUK!
            </span>
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600"
          >
            <a
              href="#fitur"
              className="min-h-11 inline-flex items-center hover:text-gray-900 transition-colors"
            >
              Fitur
            </a>
            <a
              href="#sumber"
              className="min-h-11 inline-flex items-center hover:text-gray-900 transition-colors"
            >
              Sumber
            </a>
            <a
              href="#cara-kerja"
              className="min-h-11 inline-flex items-center hover:text-gray-900 transition-colors"
            >
              Cara Kerja
            </a>
            <a
              href="#harga"
              className="min-h-11 inline-flex items-center hover:text-gray-900 transition-colors"
            >
              Harga
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <Link
                href="/dashboard"
                className="min-h-11 text-sm font-semibold bg-[#1a56db] hover:bg-[#1a45c0] text-white px-4 rounded-lg transition-colors inline-flex items-center gap-1.5"
              >
                <span>Ke Dashboard</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="min-h-11 px-3 inline-flex items-center text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
                >
                  Masuk
                </Link>
                <Link
                  href="/register"
                  className="min-h-11 px-4 inline-flex items-center text-sm font-semibold bg-[#1a56db] hover:bg-[#1a45c0] text-white rounded-lg transition-colors"
                >
                  Daftar Sekarang
                </Link>
              </>
            )}
          </div>

          <div className="flex md:hidden items-center gap-1.5">
            {user ? (
              <Link
                href="/dashboard"
                className="min-h-11 px-3 inline-flex items-center text-xs font-semibold text-[#1a56db]"
              >
                Dashboard
              </Link>
            ) : (
              <Link
                href="/login"
                className="min-h-11 px-2.5 inline-flex items-center text-xs font-semibold text-gray-700 hover:text-gray-900"
              >
                Masuk
              </Link>
            )}
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={isMobileMenuOpen}
              aria-controls="landing-mobile-sidebar"
              className="min-h-11 px-3 inline-flex items-center gap-1.5 rounded-lg border border-gray-200 text-gray-800 text-xs font-semibold hover:bg-gray-50 active:scale-[0.98] transition-colors"
            >
              <Menu size={17} aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div
          id="landing-mobile-sidebar"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
          className="fixed inset-0 z-50 md:hidden flex"
        >
          <div
            className="fixed inset-0 bg-slate-950/55"
            onClick={closeMobileMenu}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[84vw] h-full bg-[#faf9f5] border-r border-gray-200 shadow-xl flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between px-4 h-14 border-b border-gray-200 bg-white">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#1a56db] flex items-center justify-center">
                    <Newspaper
                      size={14}
                      className="text-white"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="text-base font-bold text-gray-900 tracking-tight">
                    KumpulinYUK!
                  </span>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeMobileMenu}
                  aria-label="Tutup menu navigasi"
                  className="w-11 h-11 inline-flex items-center justify-center rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <div className="p-4">
                <p className="px-3 mb-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-gray-500">
                  Indeks Halaman
                </p>
                <nav aria-label="Menu mobile" className="flex flex-col gap-1">
                  {[
                    { num: "01", href: "#sumber", label: "Sumber Portal" },
                    { num: "02", href: "#fitur", label: "Fitur Platform" },
                    { num: "03", href: "#cara-kerja", label: "Cara Kerja" },
                    { num: "04", href: "#harga", label: "Paket Harga" },
                  ].map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="min-h-11 px-3 rounded-lg flex items-center justify-between text-sm font-semibold text-gray-800 hover:bg-white transition-colors"
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-gray-400">
                        {item.num}
                      </span>
                    </a>
                  ))}
                </nav>
              </div>
            </div>

            <div className="p-4 border-t border-gray-200 bg-white flex flex-col gap-2.5">
              {user ? (
                <Link
                  href="/dashboard"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full min-h-11 text-sm font-semibold bg-[#1a56db] hover:bg-[#1a45c0] text-white px-4 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Ke Dashboard</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full min-h-11 text-sm font-semibold border border-gray-300 text-gray-800 hover:bg-gray-50 px-4 rounded-lg transition-colors flex items-center justify-center"
                  >
                    Masuk ke Akun
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full min-h-11 text-sm font-semibold bg-[#1a3a5c] hover:bg-[#122a45] text-white px-4 rounded-lg transition-colors flex items-center justify-center"
                  >
                    Daftar Sekarang
                  </Link>
                </>
              )}
            </div>
          </aside>
        </div>
      )}

      <main>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-14 lg:pt-16 pb-12 sm:pb-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
            <div>
              <p className="text-xs sm:text-sm font-bold text-[#1a56db] uppercase tracking-widest mb-3 sm:mb-5">
                Sistem Agregator Berita
              </p>
              <h1 className="text-[2.25rem] sm:text-5xl md:text-6xl font-black text-gray-900 leading-[1.08] tracking-tight mb-4 sm:mb-6">
                Ubah cara kamu
                <br />
                Membuat <em className="not-italic text-[#1a56db]">Berita</em>
              </h1>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8 max-w-md">
                Dari Kompas sampai CNN Indonesia semua berita terkumpul otomatis, diringkas oleh AI, dan tersaji dalam satu dashboard yang rapi.
              </p>

              <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-3 mb-7 sm:mb-8">
                <Link
                  href="/register"
                  className="min-h-12 inline-flex items-center justify-center gap-2 bg-[#1a3a5c] hover:bg-[#122a45] text-white font-bold px-6 rounded-full text-sm transition-colors"
                >
                  Daftar Sekarang
                </Link>
                <Link
                  href="/login"
                  className="min-h-12 inline-flex items-center justify-center gap-2 border border-gray-300 hover:border-gray-400 text-gray-800 font-semibold px-6 rounded-full text-sm transition-colors"
                >
                  Sudah punya akun?
                </Link>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex -space-x-2 shrink-0" aria-hidden="true">
                  {[
                    "bg-blue-400",
                    "bg-indigo-500",
                    "bg-sky-400",
                    "bg-blue-600",
                  ].map((c, i) => (
                    <div
                      key={i}
                      className={`w-8 h-8 rounded-full ${c} border-2 border-white`}
                    />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 mb-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        className="text-yellow-400 fill-yellow-400"
                        aria-hidden="true"
                      />
                    ))}
                    <span className="text-sm font-bold ml-1">4.9</span>
                  </div>
                  <p className="text-xs text-gray-600">
                    dari <span className="font-semibold">500+</span> pengguna aktif
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:h-[440px]">
              <div className="bg-[#1a3a5c] rounded-2xl p-5 sm:p-6 flex flex-row sm:flex-col items-center sm:items-stretch justify-between gap-4 col-span-2 sm:col-span-1 sm:row-span-2">
                <div>
                  <p className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-1.5 sm:mb-2">
                    Artikel Hari Ini
                  </p>
                  <p className="text-4xl sm:text-5xl font-black text-white">
                    248+
                  </p>
                </div>
                <div className="bg-white/10 rounded-xl p-3 w-36 sm:w-auto shrink-0">
                  <div className="flex items-end gap-1 h-10 sm:h-12">
                    {[3, 5, 4, 7, 6, 9, 8].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-white/35 rounded-sm"
                        style={{ height: `${h * 10}%` }}
                      />
                    ))}
                  </div>
                  <p className="text-white/60 text-[11px] sm:text-xs mt-2">
                    Diperbarui tiap jam
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200/80 rounded-2xl p-4 sm:p-5 flex flex-col justify-between min-h-[150px] sm:min-h-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Sumber Aktif
                  </p>
                  <Globe
                    size={20}
                    className="text-[#1a56db] shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-3">
                  <p className="text-3xl sm:text-4xl font-black text-gray-900">
                    5+
                  </p>
                  <p className="text-xs text-gray-600 mt-1">
                    Portal terpercaya
                  </p>
                </div>
              </div>

              <div className="bg-[#1a56db] rounded-2xl p-4 sm:p-5 flex flex-col justify-between min-h-[150px] sm:min-h-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] sm:text-xs font-bold text-blue-100 uppercase tracking-wider">
                    Waktu Hemat
                  </p>
                  <TrendingUp
                    size={20}
                    className="text-white/60 shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-3">
                  <p className="text-3xl sm:text-4xl font-black text-white">
                    ~4 Jam
                  </p>
                  <p className="text-xs text-blue-100 mt-1">
                    per hari vs manual
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="sumber"
          className="border-y border-gray-100 py-8 sm:py-10 bg-white overflow-hidden relative"
        >
          <style>{`
            @keyframes marquee {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
            }
            .animate-marquee {
              animation: marquee 25s linear infinite;
              display: flex;
              width: max-content;
            }
          `}</style>

          <div className="max-w-5xl mx-auto px-4 sm:px-6 mb-5 sm:mb-7 relative z-10">
            <p className="text-center text-[11px] sm:text-xs font-bold text-gray-500 uppercase tracking-widest">
              Dikumpulkan dari portal berita terpercaya
            </p>
          </div>

          <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div className="flex animate-marquee items-center gap-10 sm:gap-16 md:gap-24 px-6">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="flex items-center gap-10 sm:gap-16 md:gap-24"
              >
                <img
                  src="/kompas.jpg"
                  alt="Kompas"
                  width={620}
                  height={295}
                  className="h-8 sm:h-10 md:h-14 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                />
                <img
                  src="/detik.png"
                  alt="Detik"
                  width={654}
                  height={305}
                  className="h-6 sm:h-7 md:h-9 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                />
                <img
                  src="/cnn.png"
                  alt="CNN Indonesia"
                  width={1280}
                  height={903}
                  className="h-6 sm:h-7 md:h-9 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                />
                <img
                  src="/liputan6.png"
                  alt="Liputan 6"
                  width={1024}
                  height={264}
                  className="h-6 sm:h-7 md:h-9 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                />
                <img
                  src="/kumparan.png"
                  alt="Kumparan"
                  width={640}
                  height={234}
                  className="h-6 sm:h-7 md:h-9 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </section>

        <section
          id="fitur"
          className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-24"
        >
          <div className="text-center mb-3 sm:mb-4">
            <p className="text-xs font-bold text-[#1a56db] uppercase tracking-widest">
              Tentang Platform
            </p>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-gray-900 text-center mb-3 leading-tight">
            Satu dashboard untuk
            <br />
            semua kebutuhan beritamu
          </h2>
          <p className="text-gray-600 text-sm sm:text-base text-center mb-8 sm:mb-14 max-w-lg mx-auto">
            Singkirkan hambatan yang membuat kamu tertinggal berita penting setiap hari.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="sm:col-span-2 bg-[#1a3a5c] rounded-2xl p-6 sm:p-8 flex flex-col justify-between min-h-[200px] sm:min-h-[220px]">
              <div>
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center mb-4 sm:mb-5">
                  <Zap size={20} className="text-white" aria-hidden="true" />
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white mb-2">
                  Agregasi Otomatis
                </h3>
                <p className="text-white/75 text-sm leading-relaxed max-w-md">
                  Sistem scraper mengumpulkan berita dari 5 portal nasional berdasarkan tanggal dan kategori yang kamu pilih tanpa duplikasi.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 mt-5 sm:mt-6">
                {["Kompas", "Detik", "CNN", "Liputan6", "Kumparan"].map((s) => (
                  <span
                    key={s}
                    className="bg-white/10 text-white/85 text-xs font-semibold px-3 py-1 rounded-full"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="sm:col-span-2 lg:col-span-1 bg-blue-50 border border-blue-100 rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 bg-[#1a56db] rounded-xl flex items-center justify-center mb-4 sm:mb-5">
                  <Sparkles
                    size={20}
                    className="text-white"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-lg sm:text-xl font-black text-gray-900 mb-2">
                  Ringkasan AI
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Setiap artikel diringkas padat lengkap dengan tag SEO sehingga intinya langsung terbaca dalam hitungan detik.
                </p>
              </div>
              <div className="bg-white border border-blue-100 rounded-xl p-3 mt-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="text-xs font-semibold text-gray-600">
                    Ringkasan AI
                  </span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full mb-1.5">
                  <div className="h-full bg-[#1a56db] rounded-full w-4/5" />
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full mb-1.5">
                  <div className="h-full bg-[#1a56db] rounded-full w-3/5" />
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full">
                  <div className="h-full bg-[#1a56db] rounded-full w-2/4" />
                </div>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200/70 rounded-2xl p-5 sm:p-7 flex sm:flex-col items-start gap-4 sm:gap-0">
              <div className="w-10 h-10 bg-gray-200 rounded-xl flex items-center justify-center shrink-0 sm:mb-5">
                <Search
                  size={19}
                  className="text-gray-700"
                  aria-hidden="true"
                />
              </div>
              <div>
                <h3 className="text-base sm:text-xl font-black text-gray-900 mb-1.5 sm:mb-2">
                  Filter Cerdas
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Saring berita berdasarkan sumber portal, tanggal terbit, atau rubrik sesuai kebutuhanmu.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200/70 rounded-2xl p-5 sm:p-7 flex sm:flex-col items-start gap-4 sm:gap-0">
              <div className="w-10 h-10 bg-gray-200 rounded-xl flex items-center justify-center shrink-0 sm:mb-5">
                <BookOpen
                  size={19}
                  className="text-gray-700"
                  aria-hidden="true"
                />
              </div>
              <div>
                <h3 className="text-base sm:text-xl font-black text-gray-900 mb-1.5 sm:mb-2">
                  Tulis Ulang & Baca Penuh
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Buka sumber asli atau susun ulang naskah berita baru berstruktur piramida terbalik dari dashboard.
                </p>
              </div>
            </div>

            <div className="sm:col-span-2 lg:col-span-1 bg-gray-50 border border-gray-200/70 rounded-2xl p-5 sm:p-7 flex sm:flex-col items-start gap-4 sm:gap-0">
              <div className="w-10 h-10 bg-gray-200 rounded-xl flex items-center justify-center shrink-0 sm:mb-5">
                <Clock size={19} className="text-gray-700" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base sm:text-xl font-black text-gray-900 mb-1.5 sm:mb-2">
                  Studio Copywriting
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Dilengkapi 59 kerangka copywriting profesional siap pakai untuk publikasi media sosial dan korporat.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="cara-kerja"
          className="bg-[#f8fafc] border-y border-gray-100 py-14 sm:py-20 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="mb-8 sm:mb-14">
              <p className="text-xs font-bold text-[#1a56db] uppercase tracking-widest mb-2.5">
                Cara Kerja
              </p>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-gray-900 leading-tight">
                Mulai baca cerdas
                <br />
                dalam 3 langkah
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {[
                {
                  num: "01",
                  title: "Daftar Akun",
                  desc: "Buat akun gratis dalam 1 menit. Verifikasi kode email, dan akun kamu langsung aktif.",
                  bg: "bg-[#1a3a5c]",
                  textColor: "text-white",
                  numColor: "text-white/15",
                  descColor: "text-white/75",
                  span: "",
                },
                {
                  num: "02",
                  title: "Pilih Sumber",
                  desc: "Pilih tanggal terbit dan portal berita yang ingin kamu pantau, satu atau semuanya sekaligus.",
                  bg: "bg-white border border-gray-200",
                  textColor: "text-gray-900",
                  numColor: "text-gray-100",
                  descColor: "text-gray-600",
                  span: "",
                },
                {
                  num: "03",
                  title: "Baca & Kelola",
                  desc: "Semua berita tersaji rapi di meja redaksi. Ringkas, tulis ulang draf, atau buat copy publikasi.",
                  bg: "bg-[#1a56db]",
                  textColor: "text-white",
                  numColor: "text-white/20",
                  descColor: "text-white/85",
                  span: "sm:col-span-2 lg:col-span-1",
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className={`${step.bg} ${step.span} rounded-2xl p-6 sm:p-8 relative overflow-hidden`}
                >
                  <p
                    aria-hidden="true"
                    className={`text-6xl sm:text-8xl font-black ${step.numColor} absolute -top-3 -right-1 leading-none select-none`}
                  >
                    {step.num}
                  </p>
                  <div className="relative">
                    <span
                      className={`inline-block font-mono text-xs font-bold mb-2 ${step.descColor}`}
                    >
                      Langkah {step.num}
                    </span>
                    <h3
                      className={`text-xl sm:text-2xl font-black ${step.textColor} mb-2.5`}
                    >
                      {step.title}
                    </h3>
                    <p className={`text-sm ${step.descColor} leading-relaxed`}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="harga"
          className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-24"
        >
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-xs font-bold text-[#1a56db] uppercase tracking-widest mb-2.5">
              Paket Harga
            </p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-3 leading-tight">
              Mulai gratis,
              <br />
              upgrade sesuai kebutuhan
            </h2>
            <p className="text-gray-600 text-sm sm:text-base max-w-md mx-auto">
              Tidak perlu kartu kredit untuk memulai. Upgrade kapan saja.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto items-stretch">
            <div className="border border-gray-200 rounded-2xl p-6 sm:p-8 flex flex-col">
              <p className="text-sm font-bold text-gray-500 mb-1.5">Gratis</p>
              <p className="text-3xl sm:text-4xl font-black text-gray-900 mb-1">
                Rp 0
              </p>
              <p className="text-xs text-gray-500 mb-6">Selamanya gratis</p>
              <ul className="space-y-2.5 mb-7 flex-1">
                {[
                  "20 artikel per hari",
                  "3 sumber berita",
                  "Dashboard dasar",
                  "Update berkala",
                ].map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2.5 text-sm text-gray-700"
                  >
                    <CheckCircle
                      size={15}
                      className="text-gray-400 mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/register"
                className="w-full min-h-11 inline-flex items-center justify-center border border-gray-300 hover:border-gray-400 text-gray-800 font-semibold rounded-xl text-sm transition-colors"
              >
                Mulai Gratis
              </Link>
            </div>

            <div className="bg-[#1a3a5c] rounded-2xl p-6 sm:p-8 flex flex-col relative mt-2 md:mt-0">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-[#1a56db] text-white text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap">
                  Paling Populer
                </span>
              </div>
              <p className="text-sm font-bold text-blue-300 mb-1.5">Pro</p>
              <p className="text-3xl sm:text-4xl font-black text-white mb-1">
                Rp 29.000
              </p>
              <p className="text-xs text-white/60 mb-6">per bulan</p>
              <ul className="space-y-2.5 mb-7 flex-1">
                {[
                  "Artikel tidak terbatas",
                  "Semua 5+ sumber berita",
                  "Ringkasan AI setiap artikel",
                  "Studio Copywriting penuh",
                  "Filter & rubrik lengkap",
                ].map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2.5 text-sm text-white/90"
                  >
                    <CheckCircle
                      size={15}
                      className="text-blue-300 mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/register"
                className="w-full min-h-11 inline-flex items-center justify-center bg-white hover:bg-gray-100 text-[#1a3a5c] font-bold rounded-xl text-sm transition-colors"
              >
                Coba 7 Hari Gratis
              </Link>
            </div>

            <div className="md:col-span-2 lg:col-span-1 border border-gray-200 rounded-2xl p-6 sm:p-8 flex flex-col">
              <p className="text-sm font-bold text-gray-500 mb-1.5">Pro+</p>
              <p className="text-3xl sm:text-4xl font-black text-gray-900 mb-1">
                Rp 59.000
              </p>
              <p className="text-xs text-gray-500 mb-6">per bulan</p>
              <ul className="space-y-2.5 mb-7 flex-1">
                {[
                  "Semua fitur Pro",
                  "Generate draf jurnalistik penuh",
                  "Simpan & arsip artikel",
                  "59 template copywriting",
                  "Prioritas dukungan",
                ].map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2.5 text-sm text-gray-700"
                  >
                    <CheckCircle
                      size={15}
                      className="text-[#1a56db] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/register"
                className="w-full min-h-11 inline-flex items-center justify-center border border-gray-300 hover:border-gray-400 text-gray-800 font-semibold rounded-xl text-sm transition-colors"
              >
                Pilih Pro+
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-[#1a3a5c] py-14 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <p className="text-xs font-bold text-blue-300 uppercase tracking-widest mb-3">
              Siap Memulai?
            </p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white mb-4 sm:mb-5 leading-tight">
              Baca berita lebih cerdas
              <br />
              mulai hari ini
            </h2>
            <p className="text-white/75 text-sm sm:text-base mb-7 sm:mb-8 max-w-md mx-auto leading-relaxed">
              Kumpulkan berita harian, ringkas poin utamanya, dan susun naskah publikasi dari satu dashboard.
            </p>
            <Link
              href="/register"
              className="min-h-12 inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-[#1a3a5c] font-bold px-8 rounded-full text-sm transition-colors w-full sm:w-auto"
            >
              <span>Buat Akun Gratis</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <div className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-white/65">
              {[
                "Gratis untuk memulai",
                "Tanpa kartu kredit",
                "Aktif dalam 1 menit",
              ].map((t) => (
                <span key={t} className="font-medium">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#111d2e] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded bg-[#1a56db] flex items-center justify-center">
              <Newspaper size={11} className="text-white" aria-hidden="true" />
            </div>
            <span className="font-bold text-white">KumpulinYUK!</span>
          </div>
          <p className="text-gray-400 text-xs sm:text-sm text-center">
            © 2026 KumpulinYUK!: Agregator Berita Indonesia
          </p>
          <div className="flex items-center gap-5 text-gray-400">
            <Link
              href="/login"
              className="min-h-11 inline-flex items-center hover:text-white transition-colors"
            >
              Masuk
            </Link>
            <Link
              href="/register"
              className="min-h-11 inline-flex items-center hover:text-white transition-colors"
            >
              Daftar
            </Link>
            <a
              href="#harga"
              className="min-h-11 inline-flex items-center hover:text-white transition-colors"
            >
              Harga
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
