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
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
          Memuat daftar artikel dari database...
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-64 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div
        role="alert"
        className="rounded-xl bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900/60 p-8 sm:p-12 flex flex-col items-center justify-center text-center"
      >
        <AlertCircle
          className="w-10 h-10 text-red-600 dark:text-red-400 mb-3"
          aria-hidden="true"
        />
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5">
          Daftar artikel gagal dimuat
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mb-5">
          {error?.message ||
            "Koneksi ke server backend terputus. Pastikan server FastAPI aktif lalu muat ulang."}
        </p>
        <button
          type="button"
          onClick={() => refetch()}
          className="inline-flex items-center gap-2 min-h-11 px-5 rounded-lg bg-[#1a3a5c] hover:bg-[#132c47] text-white text-sm font-semibold transition-colors"
        >
          <RefreshCw className="w-4 h-4" aria-hidden="true" />
          <span>Muat Ulang Artikel</span>
        </button>
      </div>
    );
  }

  if (!data || data.articles.length === 0) {
    return (
      <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 sm:p-14 flex flex-col items-center justify-center text-center">
        <Newspaper
          className="w-10 h-10 text-slate-400 dark:text-slate-500 mb-3"
          aria-hidden="true"
        />
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5">
          Belum ada artikel yang cocok
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
          {filters.date
            ? "Belum ada berita tersimpan untuk kombinasi filter ini. Klik tombol Mulai Scrape Berita di atas untuk mengambil artikel dari portal."
            : "Pilih tanggal terbit pada panel filter di atas, lalu jalankan pengambilan berita untuk mengisi daftar ini."}
        </p>
      </div>
    );
  }

  return (
    <section aria-label="Daftar artikel berita">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5 pb-3 border-b border-slate-200 dark:border-slate-800">
        <p className="text-slate-600 dark:text-slate-400 text-sm">
          Menampilkan{" "}
          <span className="text-slate-900 dark:text-white font-semibold">
            {data.articles.length}
          </span>{" "}
          dari{" "}
          <span className="text-slate-900 dark:text-white font-semibold">
            {data.total}
          </span>{" "}
          artikel
          {isFetching && (
            <span className="ml-2 text-[#1a56db] dark:text-blue-400 text-xs font-medium">
              (Memperbarui...)
            </span>
          )}
        </p>
        <span className="text-slate-500 dark:text-slate-400 text-xs font-semibold">
          Urutan: Terbaru diambil
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        {data.articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>

      {data.total_pages > 1 && (
        <nav
          aria-label="Navigasi halaman artikel"
          className="flex flex-wrap items-center justify-center gap-2"
        >
          <button
            type="button"
            onClick={() => onPageChange(data.page - 1)}
            disabled={data.page <= 1}
            className="min-h-11 px-4 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-sm font-semibold disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            Sebelumnya
          </button>
          <span className="inline-flex items-center min-h-11 px-4 text-slate-700 dark:text-slate-300 text-sm font-medium">
            Halaman {data.page} dari {data.total_pages}
          </span>
          <button
            type="button"
            onClick={() => onPageChange(data.page + 1)}
            disabled={data.page >= data.total_pages}
            className="min-h-11 px-4 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-sm font-semibold disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            Berikutnya
          </button>
        </nav>
      )}
    </section>
  );
}
