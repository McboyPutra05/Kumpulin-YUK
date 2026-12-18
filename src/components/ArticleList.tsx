"use client";

import { ArticleCard } from "@/components/ArticleCard";
import { Skeleton } from "@/components/ui/Skeleton";
import { useArticles } from "@/hooks/useArticles";
import { ArticleFilters } from "@/types/article";
import { AlertCircle, Newspaper, RefreshCw } from "lucide-react";

interface ArticleListProps {
  filters: ArticleFilters;
  onPageChange: (page: number) => void;
}

export function ArticleList({ filters, onPageChange }: ArticleListProps) {
  const { data, isLoading, isError, error, isFetching, refetch } = useArticles({
    filters,
    enabled: true,
  });

  if (isLoading) {
    return (
      <div aria-live="polite" aria-busy="true">
        <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-4">
          Menyiapkan lembaran artikel...
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Skeleton className="h-56 rounded-xl md:col-span-2" />
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-56 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div
        role="alert"
        className="rounded-xl bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900/60 p-8 sm:p-10 flex flex-col items-center justify-center text-center"
      >
        <AlertCircle
          className="w-9 h-9 text-red-600 dark:text-red-400 mb-3"
          aria-hidden="true"
        />
        <h2 className="font-editorial text-lg font-bold text-slate-900 dark:text-white mb-1.5">
          Arsip berita tidak dapat dihubungi
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mb-5">
          {error?.message ||
            "Koneksi ke server FastAPI terputus. Pastikan server backend aktif lalu muat ulang."}
        </p>
        <button
          type="button"
          onClick={() => refetch()}
          className="inline-flex items-center gap-2 min-h-11 px-5 rounded-lg bg-[#1a3a5c] hover:bg-[#132c47] text-white text-sm font-semibold transition-colors"
        >
          <RefreshCw className="w-4 h-4" aria-hidden="true" />
          <span>Muat Ulang Arsip</span>
        </button>
      </div>
    );
  }

  if (!data || data.articles.length === 0) {
    return (
      <div className="rounded-xl bg-white dark:bg-slate-900 border border-[#dcd8ce] dark:border-slate-800 p-8 sm:p-12 flex flex-col items-center justify-center text-center">
        <Newspaper
          className="w-9 h-9 text-slate-400 dark:text-slate-500 mb-3"
          aria-hidden="true"
        />
        <h2 className="font-editorial text-lg font-bold text-slate-900 dark:text-white mb-1.5">
          Meja berita masih kosong untuk filter ini
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
          {filters.date
            ? "Belum ada berita tersimpan pada tanggal tersebut. Buka panel Scrape untuk menarik berita langsung dari portal nasional."
            : "Pilih tanggal terbit pada panel kontrol, lalu tekan Mulai Scrape Berita untuk mengisi daftar bacaan."}
        </p>
      </div>
    );
  }

  return (
    <section aria-label="Daftar artikel berita">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2.5 border-b border-[#dcd8ce] dark:border-slate-800">
        <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm">
          Menampilkan{" "}
          <strong className="text-slate-900 dark:text-white">
            {data.articles.length}
          </strong>{" "}
          dari{" "}
          <strong className="text-slate-900 dark:text-white">
            {data.total}
          </strong>{" "}
          berita
          {isFetching && (
            <span className="ml-2 text-[#1a56db] dark:text-blue-400 text-xs font-medium">
              (Memperbarui...)
            </span>
          )}
        </p>
        <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Halaman {data.page}/{data.total_pages}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        {data.articles.map((article, index) => (
          <ArticleCard
            key={article.id}
            article={article}
            featured={data.page === 1 && index === 0}
          />
        ))}
      </div>

      {data.total_pages > 1 && (
        <nav
          aria-label="Navigasi halaman artikel"
          className="flex flex-wrap items-center justify-between sm:justify-center gap-2 pt-2 border-t border-[#dcd8ce] dark:border-slate-800"
        >
          <button
            type="button"
            onClick={() => onPageChange(data.page - 1)}
            disabled={data.page <= 1}
            className="min-h-11 px-4 rounded-lg border border-[#dcd8ce] dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-semibold disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            Sebelumnya
          </button>
          <span className="inline-flex items-center min-h-11 px-3 font-mono text-xs text-slate-700 dark:text-slate-300">
            {data.page} / {data.total_pages}
          </span>
          <button
            type="button"
            onClick={() => onPageChange(data.page + 1)}
            disabled={data.page >= data.total_pages}
            className="min-h-11 px-4 rounded-lg border border-[#dcd8ce] dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-semibold disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            Berikutnya
          </button>
        </nav>
      )}
    </section>
  );
}
