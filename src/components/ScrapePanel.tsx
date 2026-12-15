"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { triggerScrape } from "@/lib/api";
import {
  ArticleSource,
  ScrapeRequest,
  ScrapeStatusResponse,
  ArticleCategory,
} from "@/types/article";
import { cn } from "@/lib/utils";
import { Download, Loader2, CheckCircle2, XCircle, Info } from "lucide-react";

interface ScrapePanelProps {
  defaultDate?: Date;
  selectedSource: ArticleSource | "all";
  selectedCategories: ArticleCategory[] | "all";
  onScrapeDone?: () => void;
}

const ALL_SOURCES: ArticleSource[] = [
  "kompas",
  "detik",
  "cnnindonesia",
  "liputan6",
  "kumparan",
];

export function ScrapePanel({
  defaultDate,
  selectedSource,
  selectedCategories,
  onScrapeDone,
}: ScrapePanelProps) {
  const queryClient = useQueryClient();
  const [result, setResult] = useState<ScrapeStatusResponse | null>(null);

  const mutation = useMutation<ScrapeStatusResponse, Error, ScrapeRequest>({
    mutationFn: triggerScrape,
    onSuccess: (data) => {
      setResult(data);
      queryClient.invalidateQueries({ queryKey: ["articles"] });
      onScrapeDone?.();
    },
    onError: (error) => {
      setResult({
        task_id: "error",
        status: "failed",
        message:
          error.message ||
          "Gagal terhubung ke server backend. Pastikan API aktif.",
        articles_scraped: 0,
        articles_summarized: 0,
      });
    },
  });

  const handleScrape = () => {
    if (!defaultDate) return;
    setResult(null);

    const sourcesToScrape =
      selectedSource === "all" ? ALL_SOURCES : [selectedSource];
    const categoriesToScrape =
      selectedCategories === "all" ? undefined : selectedCategories;

    mutation.mutate({
      date: format(defaultDate, "yyyy-MM-dd"),
      sources: sourcesToScrape,
      category: categoriesToScrape,
    });
  };

  const isLoading = mutation.isPending;

  return (
    <section
      aria-label="Panel pengambilan berita"
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:px-5 sm:py-4 mb-8 space-y-3"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0">
            <Download
              className="w-5 h-5 text-[#1a3a5c] dark:text-slate-200"
              aria-hidden="true"
            />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Ambil Artikel Baru
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {defaultDate
                ? `Siap mengambil berita terbitan ${format(defaultDate, "yyyy-MM-dd")} sesuai filter portal & rubrik.`
                : "Pilih tanggal terbit di atas terlebih dahulu untuk mengaktifkan tombol pengambilan."}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleScrape}
          disabled={isLoading || !defaultDate}
          className={cn(
            "inline-flex items-center justify-center gap-2 px-5 min-h-11 rounded-lg text-sm font-semibold transition-colors w-full sm:w-auto shrink-0",
            isLoading || !defaultDate
              ? "bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
              : "bg-[#1a56db] hover:bg-[#1648b8] active:bg-[#133da0] text-white"
          )}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Memulai Pengambilan...</span>
            </>
          ) : (
            <span>Mulai Scrape Berita</span>
          )}
        </button>
      </div>

      {result && (
        <div
          role="status"
          className={cn(
            "flex items-start gap-2.5 rounded-lg px-3.5 py-2.5 text-xs border",
            result.status === "failed"
              ? "bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-900/60 text-red-700 dark:text-red-300"
              : result.status === "pending"
                ? "bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-900/60 text-[#1a3a5c] dark:text-blue-200"
                : "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900/60 text-emerald-800 dark:text-emerald-300"
          )}
        >
          {result.status === "failed" ? (
            <XCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          ) : result.status === "pending" ? (
            <Info className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <CheckCircle2
              className="w-4 h-4 shrink-0 mt-0.5"
              aria-hidden="true"
            />
          )}
          <span>{result.message}</span>
        </div>
      )}
    </section>
  );
}
