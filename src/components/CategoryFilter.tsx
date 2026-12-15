"use client";

import { useState } from "react";
import { ArticleCategory } from "@/types/article";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface CategoryFilterProps {
  selectedCategories: ArticleCategory[] | "all";
  onCategoryChange: (categories: ArticleCategory[] | "all") => void;
}

const CATEGORY_LABELS: Record<ArticleCategory | "all", string> = {
  all: "Semua Rubrik",
  nasional: "Nasional",
  teknologi: "Teknologi",
  olahraga: "Olahraga",
  otomotif: "Otomotif",
  ekonomi: "Ekonomi",
  hiburan: "Hiburan",
  edukasi: "Edukasi",
  travel: "Travel",
  trending: "Trending",
};

export function CategoryFilter({
  selectedCategories,
  onCategoryChange,
}: CategoryFilterProps) {
  const [expandedMobile, setExpandedMobile] = useState(false);

  const handleToggle = (key: ArticleCategory | "all") => {
    if (key === "all") {
      onCategoryChange("all");
      return;
    }

    let current = Array.isArray(selectedCategories)
      ? [...selectedCategories]
      : [];

    if (current.includes(key)) {
      current = current.filter((c) => c !== key);
      if (current.length === 0) {
        onCategoryChange("all");
        return;
      }
    } else {
      current.push(key);
    }

    onCategoryChange(current);
  };

  const entries = Object.entries(CATEGORY_LABELS) as [
    ArticleCategory | "all",
    string,
  ][];

  const selectedCount =
    selectedCategories === "all" ? 0 : selectedCategories.length;

  return (
    <div
      role="group"
      aria-labelledby="category-filter-label"
      className="flex flex-col h-full w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4"
    >
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span
          id="category-filter-label"
          className="text-xs font-semibold text-slate-700 dark:text-slate-300"
        >
          Rubrik Berita {selectedCount > 0 ? `(${selectedCount} dipilih)` : ""}
        </span>
        <button
          type="button"
          onClick={() => setExpandedMobile((prev) => !prev)}
          aria-expanded={expandedMobile}
          className="sm:hidden inline-flex items-center gap-1 min-h-11 px-2.5 -my-2 rounded-lg text-xs font-semibold text-[#1a56db] dark:text-blue-400"
        >
          <span>{expandedMobile ? "Ringkas" : "Semua"}</span>
          {expandedMobile ? (
            <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {entries.map(([key, label], index) => {
          const isSelected =
            selectedCategories === "all"
              ? key === "all"
              : key !== "all" && selectedCategories.includes(key);

          const hiddenOnCollapsedMobile =
            !expandedMobile && !isSelected && index > 4;

          return (
            <button
              key={key}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleToggle(key)}
              className={cn(
                "min-h-11 px-3.5 rounded-lg text-xs font-semibold border transition-colors",
                hiddenOnCollapsedMobile && "hidden sm:inline-flex items-center",
                !hiddenOnCollapsedMobile && "inline-flex items-center",
                isSelected
                  ? "bg-[#1a3a5c] border-[#1a3a5c] text-white dark:bg-blue-950/80 dark:border-blue-600 dark:text-blue-200"
                  : "bg-slate-50 dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-500 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
