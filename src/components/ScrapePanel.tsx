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
          "Gagal menghubungi server backend. Pastikan API aktif.",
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
      className="bg-[#1a3a5c] text-white rounded-xl p-4 space-y-3"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-blue-200 block mb-0.5">
            Penarikan Indeks
          </span>
          <h2 className="text-sm font-bold text-white">
            Ambil Berita Portal
          </h2>
          <p className="text-xs text-blue-100 mt-1 leading-relaxed">
            {defaultDate
              ? `Target terbitan ${format(defaultDate, "yyyy-MM-dd")}.`
              : "Pilih Tanggal Terbit lebih dulu untuk menjalankan scrape."}
          </p>
        </div>
        <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
          <Download className="w-4 h-4 text-white" aria-hidden="true" />
        </div>
      </div>

      <button
        type="button"
        onClick={handleScrape}
        disabled={isLoading || !defaultDate}
        className={cn(
          "w-full min-h-11 px-4 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors",
          isLoading || !defaultDate
            ? "bg-white/15 text-blue-200/70"
            : "bg-white hover:bg-slate-100 text-[#1a3a5c]"
        )}
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Menarik Berita...</span>
          </>
        ) : (
          <span>Mulai Scrape Berita</span>
        )}
      </button>

      {result && (
        <div
          role="status"
          className={cn(
            "flex items-start gap-2 rounded-lg px-3 py-2 text-xs border",
            result.status === "failed"
              ? "bg-red-950/70 border-red-400/40 text-red-100"
              : "bg-white/10 border-white/20 text-blue-50"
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
