"use client";

import { useState } from "react";
import { Article } from "@/types/article";
import { cn, formatDateIndonesian, getSourceLabel } from "@/lib/utils";
import {
  ExternalLink,
  Loader2,
  FileText,
  AlignLeft,
  Trash2,
  AlertCircle,
} from "lucide-react";
import { generateArticle, summarizeArticle, deleteArticle } from "@/lib/api";
import { useQueryClient } from "@tanstack/react-query";
import { GeneratedArticleModal } from "@/components/GeneratedArticleModal";
import { ConfirmModal } from "@/components/ui/ConfirmModal";

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
  className?: string;
}

export function ArticleCard({
  article,
  featured = false,
  className,
}: ArticleCardProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<string>(
    article.generated_article ?? ""
  );
  const [isGenerated, setIsGenerated] = useState(article.is_generated);
  const [error, setError] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const queryClient = useQueryClient();

  const [isSummarizing, setIsSummarizing] = useState(false);
  const [isSummarized, setIsSummarized] = useState(article.is_summarized);
  const [summary, setSummary] = useState<string | null>(article.summary);
  const [tags, setTags] = useState<string[]>(article.tags ?? []);
  const [summarizeError, setSummarizeError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (isGenerated && generatedContent) {
      setIsModalOpen(true);
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const result = await generateArticle(article.id);

      if (result.status === "success" && result.generated_article) {
        setGeneratedContent(result.generated_article);
        setIsGenerated(true);
        setIsModalOpen(true);
      } else {
        setError(result.message || "Gagal menyusun draf artikel.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSummarize = async () => {
    setIsSummarizing(true);
    setSummarizeError(null);

    try {
      const result = await summarizeArticle(article.id);

      if (result.status === "success" && result.summary) {
        setSummary(result.summary);
        setTags(result.tags ?? []);
        setIsSummarized(true);
      } else {
        setSummarizeError(result.message || "Gagal meringkas artikel.");
      }
    } catch (err) {
      setSummarizeError(
        err instanceof Error ? err.message : "Terjadi kesalahan."
      );
    } finally {
      setIsSummarizing(false);
    }
  };

  const confirmDelete = async () => {
    setIsDeleting(true);
    setError(null);

    try {
      const result = await deleteArticle(article.id);
      if (result.status === "success") {
        queryClient.invalidateQueries({ queryKey: ["articles"] });
      } else {
        setError(result.message || "Gagal menghapus artikel.");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Terjadi kesalahan saat menghapus."
      );
    } finally {
      setIsDeleting(false);
      setIsDeleteModalOpen(false);
    }
  };

  return (
    <>
      <article
        className={cn(
          "bg-white dark:bg-slate-900 border border-[#dcd8ce] dark:border-slate-800 rounded-xl p-5 sm:p-6 flex flex-col transition-colors",
          featured &&
            "md:col-span-2 border-t-4 border-t-[#1a3a5c] dark:border-t-blue-500",
          className
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#ece8df] dark:border-slate-800/80 text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            {featured && (
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#1a56db] text-white">
                Sorotan Utama
              </span>
            )}
            <span className="font-mono text-[11px] font-bold uppercase tracking-wide text-[#1a3a5c] dark:text-blue-300">
              {getSourceLabel(article.source)}
            </span>
            {article.category && (
              <>
                <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">
                  /
                </span>
                <span className="text-xs font-medium text-slate-600 dark:text-slate-400 capitalize">
                  {article.category}
                </span>
              </>
            )}
          </div>
          <time
            dateTime={article.published_date}
            className="font-mono text-[11px] text-slate-500 dark:text-slate-400"
          >
            {formatDateIndonesian(article.published_date)}
          </time>
        </div>

        <h3
          className={cn(
            "font-editorial font-bold text-slate-900 dark:text-white leading-[1.3] mb-3",
            featured ? "text-xl sm:text-2xl" : "text-lg"
          )}
        >
          {article.title}
        </h3>

        {isSummarized && summary ? (
          <div className="mb-4 pl-3.5 pr-3 py-2.5 rounded-r-lg bg-[#f5f3ed] dark:bg-slate-950 border-l-2 border-[#1a3a5c] dark:border-blue-400">
            <p className="text-slate-800 dark:text-slate-200 text-sm leading-[1.65]">
              {summary}
            </p>
          </div>
        ) : (
          <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mb-4 leading-relaxed">
            Intisari belum dibuat. Tekan tombol <strong>Ringkas</strong> untuk mengekstrak pokok berita 140 karakter.
          </p>
        )}

        {isSummarized && tags && tags.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap mb-4">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-block text-[11px] font-mono px-2 py-0.5 rounded bg-[#f1efe9] dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {(error || summarizeError) && (
          <div
            role="alert"
            className="flex items-start gap-2 text-red-700 dark:text-red-300 text-xs mb-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 rounded-lg px-3 py-2"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{error || summarizeError}</span>
          </div>
        )}

        <div className="mt-auto pt-3 border-t border-[#ece8df] dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 min-h-11 px-2 -ml-2 rounded-lg text-xs font-semibold text-[#1a56db] dark:text-blue-400 hover:underline"
          >
            <span>Baca sumber</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={() => setIsDeleteModalOpen(true)}
              disabled={isDeleting}
              aria-label={`Hapus artikel ${article.title}`}
              title="Hapus artikel"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#f5f3ed] dark:bg-slate-800 border border-[#dcd8ce] dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 transition-colors disabled:opacity-50"
            >
              {isDeleting ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <Trash2 className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            {!isSummarized && (
              <button
                type="button"
                onClick={handleSummarize}
                disabled={isSummarizing}
                aria-label={`Ringkas artikel ${article.title}`}
                className="inline-flex items-center gap-1.5 min-h-11 px-3 rounded-lg bg-[#f5f3ed] dark:bg-slate-800 border border-[#dcd8ce] dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-[#e8e4da] dark:hover:bg-slate-700 text-xs font-semibold transition-colors disabled:opacity-50"
              >
                {isSummarizing ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <AlignLeft className="w-4 h-4" aria-hidden="true" />
                )}
                <span>Ringkas</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleGenerate}
              disabled={isGenerating}
              className={cn(
                "inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 min-h-11 rounded-lg transition-colors disabled:opacity-50",
                isGenerated
                  ? "bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-[#1a3a5c] dark:text-blue-200"
                  : "bg-[#1a3a5c] hover:bg-[#132c47] text-white"
              )}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Menyusun...</span>
                </>
              ) : isGenerated ? (
                <>
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Lihat Naskah</span>
                </>
              ) : (
                <>
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Tulis Ulang</span>
                </>
              )}
            </button>
          </div>
        </div>
      </article>

      <GeneratedArticleModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        articleTitle={article.title}
        generatedContent={generatedContent}
      />

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        title="Hapus Artikel"
        message={`Hapus artikel "${article.title}" dari arsip meja redaksi? Tindakan ini permanen.`}
        confirmText="Ya, Hapus"
        cancelText="Batal"
        isDestructive={true}
        isLoading={isDeleting}
      />
    </>
  );
}
