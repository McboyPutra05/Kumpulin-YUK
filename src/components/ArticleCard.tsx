"use client";

import { useState } from "react";
import { Article } from "@/types/article";
import { cn, formatDateIndonesian, getSourceLabel } from "@/lib/utils";
import {
  ExternalLink,
  Clock,
  Loader2,
  FileText,
  Tag,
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
  className?: string;
}

export function ArticleCard({ article, className }: ArticleCardProps) {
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
          "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6",
          "hover:border-slate-300 dark:hover:border-slate-700 transition-colors",
          "flex flex-col",
          className
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-[#1a3a5c] text-white uppercase tracking-wide">
              {getSourceLabel(article.source)}
            </span>
            {article.category && (
              <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 capitalize">
                {article.category}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-xs">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            <time dateTime={article.published_date}>
              {formatDateIndonesian(article.published_date)}
            </time>
          </div>
        </div>

        <h3 className="text-slate-900 dark:text-white font-bold text-base sm:text-[17px] leading-snug mb-3 line-clamp-3">
          {article.title}
        </h3>

        {isSummarized && summary ? (
          <div className="mb-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1a56db] dark:text-blue-400 mb-1.5">
              <AlignLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ringkasan</span>
            </div>
            <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
              {summary}
            </p>
          </div>
        ) : (
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 leading-relaxed">
            Belum ada ringkasan. Gunakan tombol Ringkas di bawah untuk membuat intisari 140 karakter.
          </p>
        )}

        {isSummarized && tags && tags.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap mb-4">
            <Tag
              className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0"
              aria-hidden="true"
            />
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-block text-xs px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/50 text-[#1a56db] dark:text-blue-300 border border-blue-200/70 dark:border-blue-900 font-medium"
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

        <div className="mt-auto pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 min-h-11 px-2 -ml-2 rounded-lg text-xs font-semibold text-[#1a56db] dark:text-blue-400 hover:underline"
          >
            <span>Baca sumber asli</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={() => setIsDeleteModalOpen(true)}
              disabled={isDeleting}
              aria-label={`Hapus artikel ${article.title}`}
              title="Hapus artikel"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 hover:border-red-300 dark:hover:border-red-700 transition-colors disabled:opacity-50"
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
                title="Ringkas artikel"
                className="inline-flex items-center gap-1.5 min-h-11 px-3 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold transition-colors disabled:opacity-50"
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
                  ? "bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-[#1a3a5c] dark:text-blue-200 hover:bg-blue-100 dark:hover:bg-blue-900/60"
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
                  <span>Lihat Draf</span>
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
        message={`Hapus artikel "${article.title}" dari database? Tindakan ini tidak dapat dibatalkan.`}
        confirmText="Ya, Hapus"
        cancelText="Batal"
        isDestructive={true}
        isLoading={isDeleting}
      />
    </>
  );
}
