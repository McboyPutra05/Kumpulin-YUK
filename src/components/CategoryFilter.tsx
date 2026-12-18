"use client";

import { ArticleCategory } from "@/types/article";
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
      className="flex flex-col w-full bg-white dark:bg-slate-900 border border-[#dcd8ce] dark:border-slate-800 rounded-xl p-4"
    >
      <span
        id="category-filter-label"
        className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2.5"
      >
        Rubrik Berita {selectedCount > 0 ? `(${selectedCount})` : ""}
      </span>

      <div className="flex items-center gap-2 overflow-x-auto lg:overflow-visible lg:flex-wrap no-scrollbar py-0.5">
        {entries.map(([key, label]) => {
          const isSelected =
            selectedCategories === "all"
              ? key === "all"
              : key !== "all" && selectedCategories.includes(key);

          return (
            <button
              key={key}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleToggle(key)}
              className={cn(
                "shrink-0 min-h-11 px-3.5 rounded-lg text-xs font-semibold border transition-colors inline-flex items-center",
                isSelected
                  ? "bg-[#1a3a5c] border-[#1a3a5c] text-white dark:bg-blue-950/80 dark:border-blue-600 dark:text-blue-200"
                  : "bg-[#faf9f5] dark:bg-slate-950 border-[#dcd8ce] dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-500 hover:text-slate-900 dark:hover:text-white"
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
