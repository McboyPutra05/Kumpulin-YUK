"use client";

import { useEffect, useRef, useState } from "react";
import { X, Copy, CheckCheck, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

interface GeneratedArticleModalProps {
  isOpen: boolean;
  onClose: () => void;
  articleTitle: string;
  generatedContent: string;
}

export function GeneratedArticleModal({
  isOpen,
  onClose,
  articleTitle,
  generatedContent,
}: GeneratedArticleModalProps) {
  const [copied, setCopied] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === overlayRef.current) {
      onClose();
    }
  };

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedContent);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = generatedContent;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  const lines = generatedContent.split("\n").filter((l) => l.trim() !== "");
  const titleLine = lines[0] || "";
  const bodyLines = lines.slice(1);

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="generated-article-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75"
    >
      <div className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl">
        <div className="flex items-start justify-between gap-3 p-4 sm:p-5 shrink-0 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3 min-w-0">
            <div className="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60">
              <FileText
                className="w-4 h-4 text-[#1a56db] dark:text-blue-400"
                aria-hidden="true"
              />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1a56db] dark:text-blue-400">
                Draf Artikel Jurnalistik
              </p>
              <p
                id="generated-article-modal-title"
                className="text-sm font-semibold truncate text-slate-900 dark:text-slate-200"
                title={articleTitle}
              >
                Sumber: {articleTitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup draf artikel"
            className="shrink-0 w-11 h-11 -mr-1 -mt-1 rounded-lg inline-flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto p-4 sm:p-6 flex-1 space-y-4">
          {titleLine && (
            <h2 className="text-lg sm:text-xl font-bold leading-snug text-slate-900 dark:text-white pb-4 border-b border-slate-200 dark:border-slate-800">
              {titleLine.replace(/^#+\s*/, "")}
            </h2>
          )}

          <div className="space-y-3">
            {bodyLines.map((paragraph, idx) => {
              const trimmed = paragraph.trim();
              if (trimmed.startsWith("## ") || trimmed.startsWith("### ")) {
                return (
                  <h3
                    key={idx}
                    className="text-base font-semibold pt-2 text-slate-800 dark:text-slate-200"
                  >
                    {trimmed.replace(/^#+\s*/, "")}
                  </h3>
                );
              }
              if (trimmed.startsWith('"') || trimmed.startsWith("\u201C")) {
                return (
                  <blockquote
                    key={idx}
                    className="pl-4 py-1 text-sm italic leading-relaxed border-l-2 border-[#1a56db] dark:border-blue-400 text-slate-700 dark:text-slate-300"
                  >
                    {trimmed}
                  </blockquote>
                );
              }
              return (
                <p
                  key={idx}
                  className="text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                >
                  {trimmed}
                </p>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-6 py-4 shrink-0 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Periksa kembali akurasi kutipan dan data sebelum publikasi.
          </span>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={handleCopy}
              className={cn(
                "inline-flex items-center gap-1.5 text-xs font-semibold px-4 min-h-11 rounded-lg border transition-colors",
                copied
                  ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700"
                  : "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"
              )}
            >
              {copied ? (
                <>
                  <CheckCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Salin Artikel</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="text-xs font-semibold px-4 min-h-11 rounded-lg bg-[#1a3a5c] hover:bg-[#132c47] text-white transition-colors"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
