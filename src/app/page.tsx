"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/lib/AuthContext";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import {
  ArrowRight,
  Menu,
  X,
  Newspaper,
  FileText,
  Filter,
  PenTool,
} from "lucide-react";

const PORTAL_LOGOS = [
  {
    name: "Kompas.com",
    src: "/kompas.jpg",
    width: 620,
    height: 295,
    imgClass: "h-8 sm:h-9 w-auto object-contain",
  },
  {
    name: "Detik.com",
    src: "/detik.png",
    width: 654,
    height: 305,
    imgClass: "h-6 sm:h-7 w-auto object-contain",
  },
  {
    name: "CNN Indonesia",
    src: "/cnn.png",
    width: 1280,
    height: 903,
    imgClass: "h-7 sm:h-8 w-auto object-contain",
  },
  {
    name: "Liputan6",
    src: "/liputan6.png",
    width: 1024,
    height: 264,
    imgClass: "h-6 sm:h-7 w-auto object-contain",
  },
  {
    name: "Kumparan",
    src: "/kumparan.png",
    width: 640,
    height: 234,
    imgClass: "h-6 sm:h-7 w-auto object-contain",
  },
];

const RUBRICS = [
  "Nasional",
  "Teknologi",
  "Olahraga",
  "Otomotif",
  "Ekonomi & Bisnis",
  "Hiburan",
  "Edukasi",
  "Travel",
  "Trending",
];

const COPYWRITING_CATEGORIES = [
  { code: "PRD", name: "Product & Commercial Marketing", count: 10 },
  { code: "EDU", name: "Campus & Educational Institution", count: 10 },
  { code: "REC", name: "Recruitment & Career", count: 8 },
  { code: "EVT", name: "Event & Campaign", count: 6 },
  { code: "BRD", name: "Brand Awareness & Branding", count: 5 },
  { code: "ENG", name: "Engagement & Community", count: 5 },
  { code: "EDC", name: "Educational & Informative Content", count: 5 },
  { code: "INF", name: "Informational & Announcement", count: 4 },
  { code: "CSR", name: "Testimonial & Customer Relationship", count: 3 },
  { code: "COR", name: "Public Relations & Corporate", count: 3 },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Tentukan Tanggal, Portal, dan Rubrik",
    detail:
      "Pilih tanggal publikasi beserta satu atau seluruh portal berita nasional, lalu saring berdasarkan rubrik yang ingin dipantau.",
  },
  {
    step: "02",
    title: "Ambil dan Deduplikasi Artikel",
    detail:
      "Backend mengambil isi berita berdasarkan tanggal terbit dan melewatkan URL yang sudah tersimpan agar daftar bacaan tetap bersih.",
  },
  {
    step: "03",
    title: "Ringkas atau Tulis Ulang Draf Berita",
    detail:
      "Hasilkan ringkasan padat maksimal 140 karakter lengkap dengan 4 tag SEO, atau susun draf artikel baru berstruktur piramida terbalik.",
  },
  {
    step: "04",
    title: "Susun Copy Publikasi Media Sosial",
    detail:
      "Buka Studio Copywriting untuk mengubah topik atau agenda menjadi caption siap unggah menggunakan 59 template dan formula teruji.",
  },
];

const NAV_SECTIONS = [
  { href: "#sumber", label: "Sumber Portal" },
  { href: "#fitur", label: "Ruang Berita" },
  { href: "#copywriting", label: "Studio Copywriting" },
  { href: "#alur-kerja", label: "Alur Kerja" },
];

export default function LandingPage() {
  const { user } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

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

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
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
            <span className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
              KumpulinYUK!
            </span>
          </Link>

          <nav
            aria-label="Navigasi halaman utama"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            {NAV_SECTIONS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex items-center min-h-11 px-1 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <ThemeToggle />
            {user ? (
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center min-h-11 px-4 rounded-lg text-sm font-semibold bg-[#1a56db] hover:bg-[#1648b8] text-white transition-colors"
              >
                Buka Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center min-h-11 px-3.5 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
                >
                  Masuk
                </Link>
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center min-h-11 px-4 rounded-lg text-sm font-semibold bg-[#1a3a5c] hover:bg-[#132c47] text-white transition-colors"
                >
                  Buat Akun Gratis
                </Link>
              </>
            )}
          </div>

          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={isSidebarOpen}
              aria-controls="landing-mobile-sidebar"
              className="w-11 h-11 inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-[0.98] transition-colors"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {isSidebarOpen && (
        <div
          id="landing-mobile-sidebar"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi halaman utama"
          className="fixed inset-0 z-50 md:hidden flex"
        >
          <div
            className="fixed inset-0 bg-slate-950/65"
            onClick={closeSidebar}
            aria-hidden="true"
          />

          <aside className="relative z-10 w-72 max-w-[84vw] h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 shadow-xl flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between px-4 h-16 border-b border-slate-200 dark:border-slate-800">
                <span className="font-bold text-base text-slate-900 dark:text-white tracking-tight">
                  KumpulinYUK!
                </span>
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
                <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Bagian Halaman
                </p>
                <nav aria-label="Menu bagian halaman" className="space-y-1">
                  {NAV_SECTIONS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsSidebarOpen(false)}
                      className="flex items-center px-3.5 min-h-11 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>
            </div>

            <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 space-y-2">
              {user ? (
                <Link
                  href="/dashboard"
                  onClick={() => setIsSidebarOpen(false)}
                  className="w-full min-h-11 px-4 rounded-lg bg-[#1a56db] hover:bg-[#1648b8] text-white text-sm font-semibold inline-flex items-center justify-center transition-colors"
                >
                  Buka Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setIsSidebarOpen(false)}
                    className="w-full min-h-11 px-4 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm font-semibold inline-flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    Masuk ke Akun
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setIsSidebarOpen(false)}
                    className="w-full min-h-11 px-4 rounded-lg bg-[#1a3a5c] hover:bg-[#132c47] text-white text-sm font-semibold inline-flex items-center justify-center transition-colors"
                  >
                    Buat Akun Gratis
                  </Link>
                </>
              )}
            </div>
          </aside>
        </div>
      )}

      <main>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-14 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black text-slate-900 dark:text-white leading-[1.1] tracking-tight mb-5">
                Pantau 5 portal berita nasional, ringkas inti peristiwa, dan tulis ulang draf dalam satu meja kerja.
              </h1>
              <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
                Dirancang untuk tim redaksi, penulis konten, dan pengelola media sosial yang membutuhkan pemantauan berita harian berdasarkan tanggal dan rubrik tanpa berpindah-pindah tab portal.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-8">
                {user ? (
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-lg bg-[#1a56db] hover:bg-[#1648b8] text-white font-bold text-sm transition-colors"
                  >
                    <span>Buka Ruang Kerja</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                ) : (
                  <>
                    <Link
                      href="/register"
                      className="inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-lg bg-[#1a3a5c] hover:bg-[#132c47] text-white font-bold text-sm transition-colors"
                    >
                      <span>Buat Akun Gratis</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                    <Link
                      href="/login"
                      className="inline-flex items-center justify-center min-h-12 px-6 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-sm transition-colors"
                    >
                      Masuk ke Ruang Kerja
                    </Link>
                  </>
                )}
              </div>

              <dl className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200 dark:border-slate-800 max-w-lg">
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">
                    Portal Berita
                  </dt>
                  <dd className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-0.5">
                    5 Sumber
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">
                    Filter Rubrik
                  </dt>
                  <dd className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-0.5">
                    9 Topik
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">
                    Library Copy
                  </dt>
                  <dd className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-0.5">
                    59 Template
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                <div className="px-4 py-3 bg-[#1a3a5c] text-white flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-wide">
                    Contoh Kartu Meja Redaksi
                  </span>
                  <span className="text-[11px] text-blue-200 font-medium">
                    Pratinjau Alur Kerja
                  </span>
                </div>

                <div className="p-5 space-y-4">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-[#1a56db] text-white font-bold uppercase text-[10px]">
                        Kompas.com
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                        Ekonomi
                      </span>
                    </div>
                    <span className="text-slate-500 dark:text-slate-400">
                      Filter per Tanggal
                    </span>
                  </div>

                  <div>
                    <p className="text-base font-bold text-slate-900 dark:text-white leading-snug mb-2">
                      Pemerintah Percepat Integrasi Logistik Pelabuhan untuk Tekan Biaya Distribusi Pangan
                    </p>
                    <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                      <p className="text-[11px] font-semibold text-[#1a56db] dark:text-blue-400 mb-1">
                        Ringkasan 140 Karakter
                      </p>
                      <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        Kemenhub mengintegrasikan jadwal bongkar muat di 14 pelabuhan utama guna memangkas waktu tunggu distribusi bahan pokok antarwilayah.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {["#logistik nasional", "#pelabuhan", "#distribusi pangan", "#ekonomi"].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="text-[11px] px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/50 text-[#1a56db] dark:text-blue-300 border border-blue-200/70 dark:border-blue-900 font-medium"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>

                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                    <span>Output: Ringkasan + Draf Piramida Terbalik</span>
                    <span className="font-semibold text-[#1a3a5c] dark:text-blue-300">
                      Siap Salin
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="sumber"
          className="border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-12"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  5 Portal Berita Nasional yang Didukung
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Setiap artikel diverifikasi tanggal publikasinya sebelum disimpan agar hasil filter akurat.
                </p>
              </div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Deduplikasi otomatis berdasarkan URL artikel asli
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-8">
              {PORTAL_LOGOS.map((portal) => (
                <div
                  key={portal.name}
                  className="h-20 px-4 rounded-xl bg-white border border-slate-200 dark:border-slate-700 flex items-center justify-center"
                >
                  <img
                    src={portal.src}
                    alt={portal.name}
                    width={portal.width}
                    height={portal.height}
                    loading="lazy"
                    className={portal.imgClass}
                  />
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-6 border-t border-slate-200 dark:border-slate-800">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 mr-1">
                Rubrik terpetakan:
              </span>
              {RUBRICS.map((rubric) => (
                <span
                  key={rubric}
                  className="text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                >
                  {rubric}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section
          id="fitur"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-5">
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight mb-4">
                Dari pengambilan indeks berita hingga naskah jurnalistik utuh
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                Tidak perlu menyalin isi berita satu per satu. Pilih kombinasi tanggal, sumber portal, dan rubrik, lalu kelola ringkasan maupun penulisan ulang dari satu daftar artikel.
              </p>
              <Link
                href={user ? "/dashboard" : "/register"}
                className="inline-flex items-center justify-center min-h-11 px-5 rounded-lg bg-[#1a3a5c] hover:bg-[#132c47] text-white text-sm font-semibold transition-colors"
              >
                {user ? "Kelola Artikel di Dashboard" : "Mulai Kumpulkan Artikel"}
              </Link>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-xl p-6 sm:p-7 bg-[#1a3a5c] text-white">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                    <Filter size={18} className="text-white" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold">
                    Pengambilan Berita Terfilter per Tanggal & Rubrik
                  </h3>
                </div>
                <p className="text-sm text-blue-100 leading-relaxed">
                  Tarik daftar berita spesifik sesuai tanggal publikasi dari Kompas.com, Detik.com, CNN Indonesia, Liputan6, atau Kumparan. Proses pengambilan berjalan di latar belakang sehingga halaman dashboard tetap responsif.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 flex items-center justify-center mb-4">
                    <Newspaper
                      size={17}
                      className="text-[#1a56db] dark:text-blue-400"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    Ringkasan Padat & 4 Tag SEO
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Satu klik pada kartu artikel menghasilkan intisari maksimal 140 karakter beserta empat kata kunci pencarian yang tersimpan di database.
                  </p>
                </div>

                <div className="rounded-xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 flex items-center justify-center mb-4">
                    <FileText
                      size={17}
                      className="text-[#1a56db] dark:text-blue-400"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    Penulisan Ulang Gaya Jurnalistik
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Susun draf artikel baru dengan struktur piramida terbalik, lead 5W+1H, dan kutipan narasumber berdasarkan fakta artikel sumber.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="copywriting"
          className="bg-[#1a3a5c] text-white py-16 sm:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-200 mb-3">
                  <PenTool size={14} aria-hidden="true" />
                  <span>Studio Copywriting Terintegrasi</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-black leading-tight mb-4">
                  59 template copywriting siap pakai di 10 kategori industri
                </h2>
                <p className="text-blue-100 text-sm sm:text-base leading-relaxed mb-6">
                  Selain ruang redaksi berita, dashboard dilengkapi asisten copywriting yang mengacu pada pustaka formula AIDA, PAS, FAB, 4C, BAB, QUEST, FOMO, dan Storytelling, disesuaikan untuk Instagram, TikTok, LinkedIn, WhatsApp, Facebook, serta X.
                </p>
                <Link
                  href={user ? "/dashboard/copywriting" : "/register"}
                  className="inline-flex items-center justify-center min-h-11 px-5 rounded-lg bg-white hover:bg-slate-100 text-[#1a3a5c] font-bold text-sm transition-colors"
                >
                  {user ? "Buka Studio Copywriting" : "Coba Studio Copywriting"}
                </Link>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {COPYWRITING_CATEGORIES.map((cat) => (
                  <div
                    key={cat.code}
                    className="p-4 rounded-xl bg-white/10 border border-white/15 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <span className="text-[11px] font-mono font-bold text-blue-200 block">
                        {cat.code}
                      </span>
                      <p className="text-sm font-semibold text-white truncate">
                        {cat.name}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs font-semibold px-2.5 py-1 rounded-md bg-white/15 text-white">
                      {cat.count} template
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="alur-kerja"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
        >
          <div className="max-w-2xl mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight mb-3">
              Alur kerja dari pemantauan berita sampai naskah tayang
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
              Empat tahap kerja berurutan yang menggantikan proses buka-tutup puluhan halaman portal berita.
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {WORKFLOW_STEPS.map((item) => (
              <li
                key={item.step}
                className="rounded-xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-xs font-mono font-bold px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-[#1a3a5c] dark:text-blue-300 mb-4">
                    Tahap {item.step}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-14 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white mb-4 leading-tight">
              Siapkan meja redaksi dan pustaka copywriting Anda hari ini
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mb-8 max-w-xl mx-auto">
              Pendaftaran akun hanya memerlukan verifikasi kode email dan langsung membuka akses ke pengumpul berita 5 portal beserta Studio Copywriting.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              {user ? (
                <Link
                  href="/dashboard"
                  className="inline-flex items-center justify-center min-h-12 px-7 rounded-lg bg-[#1a56db] hover:bg-[#1648b8] text-white font-bold text-sm transition-colors"
                >
                  Buka Dashboard Sekarang
                </Link>
              ) : (
                <>
                  <Link
                    href="/register"
                    className="inline-flex items-center justify-center min-h-12 px-7 rounded-lg bg-[#1a3a5c] hover:bg-[#132c47] text-white font-bold text-sm transition-colors"
                  >
                    Buat Akun Gratis
                  </Link>
                  <Link
                    href="/login"
                    className="inline-flex items-center justify-center min-h-12 px-7 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-sm transition-colors"
                  >
                    Sudah Punya Akun? Masuk
                  </Link>
                </>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0f172a] text-slate-300 py-10 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="Logo KumpulinYUK!"
              width={36}
              height={24}
              loading="lazy"
              className="h-6 w-auto object-contain"
            />
            <span className="font-bold text-white">KumpulinYUK!</span>
          </div>
          <p className="text-slate-400 text-xs sm:text-sm text-center">
            KumpulinYUK!: Agregator Berita Indonesia & Studio Copywriting
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm">
            <a
              href="#sumber"
              className="inline-flex items-center min-h-11 px-1 text-slate-300 hover:text-white transition-colors"
            >
              Sumber
            </a>
            <a
              href="#fitur"
              className="inline-flex items-center min-h-11 px-1 text-slate-300 hover:text-white transition-colors"
            >
              Fitur
            </a>
            <Link
              href="/login"
              className="inline-flex items-center min-h-11 px-1 text-slate-300 hover:text-white transition-colors"
            >
              Masuk
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center min-h-11 px-1 text-slate-300 hover:text-white transition-colors"
            >
              Daftar
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
