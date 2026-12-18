"use client";

import { ArticleSource } from "@/types/article";
import { cn } from "@/lib/utils";

interface SourceFilterProps {
  selectedSource: ArticleSource | "all";
  onSourceChange: (source: ArticleSource | "all") => void;
  variant?: "card" | "rail";
}

const SOURCES: Array<{ value: ArticleSource | "all"; label: string }> = [
  { value: "all", label: "Semua Portal" },
  { value: "kompas", label: "Kompas.com" },
  { value: "detik", label: "Detik.com" },
  { value: "cnnindonesia", label: "CNN Indonesia" },
  { value: "liputan6", label: "Liputan6" },
  { value: "kumparan", label: "Kumparan" },
];

export function SourceFilter({
  selectedSource,
  onSourceChange,
  variant = "card",
}: SourceFilterProps) {
  if (variant === "rail") {
    return (
      <div
        role="group"
        aria-label="Filter sumber portal berita"
        className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 -mx-4 px-4 sm:mx-0 sm:px-0"
      >
        {SOURCES.map((source) => {
          const isSelected = selectedSource === source.value;
          return (
            <button
              key={source.value}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSourceChange(source.value)}
              className={cn(
                "shrink-0 min-h-11 px-3.5 rounded-lg text-xs font-semibold border transition-colors",
                isSelected
                  ? "bg-[#1a3a5c] border-[#1a3a5c] text-white dark:bg-blue-950/80 dark:border-blue-600 dark:text-blue-100"
                  : "bg-white dark:bg-slate-900 border-[#dcd8ce] dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-600"
              )}
            >
              {source.label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-labelledby="source-filter-label"
      className="flex flex-col w-full bg-white dark:bg-slate-900 border border-[#dcd8ce] dark:border-slate-800 rounded-xl p-4"
    >
      <span
        id="source-filter-label"
        className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2.5"
      >
        Sumber Portal
      </span>
      <div className="flex items-center gap-2 flex-wrap">
        {SOURCES.map((source) => {
          const isSelected = selectedSource === source.value;
          return (
            <button
              key={source.value}
              id={`source-filter-${source.value}`}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSourceChange(source.value)}
              className={cn(
                "min-h-11 px-3.5 rounded-lg text-xs font-semibold border transition-colors",
                isSelected
                  ? "bg-[#1a3a5c] border-[#1a3a5c] text-white dark:bg-blue-950/80 dark:border-blue-600 dark:text-blue-200"
                  : "bg-[#faf9f5] dark:bg-slate-950 border-[#dcd8ce] dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-500 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              {source.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
