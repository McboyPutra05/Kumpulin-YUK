"use client";

import { useState } from "react";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { SlidersHorizontal, Download, ChevronDown, ChevronUp } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { DatePicker } from "@/components/DatePicker";
import { SourceFilter } from "@/components/SourceFilter";
import { CategoryFilter } from "@/components/CategoryFilter";
import { ArticleList } from "@/components/ArticleList";
import { ScrapePanel } from "@/components/ScrapePanel";
import {
  ArticleFilters,
  ArticleSource,
  ArticleCategory,
} from "@/types/article";
import { getSourceLabel, cn } from "@/lib/utils";

export default function DashboardPage() {
  const [filters, setFilters] = useState<ArticleFilters>({
    date: undefined,
    source: "all",
    category: "all",
    page: 1,
  });
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);

  const handleDateChange = (date: Date | undefined) => {
    setFilters((prev) => ({ ...prev, date, page: 1 }));
  };

  const handleSourceChange = (source: ArticleSource | "all") => {
    setFilters((prev) => ({ ...prev, source, page: 1 }));
  };

  const handleCategoryChange = (categories: ArticleCategory[] | "all") => {
    setFilters((prev) => ({ ...prev, category: categories, page: 1 }));
  };

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({ ...prev, page }));
  };

  const activeDateText = filters.date
    ? format(filters.date, "d MMM yyyy", { locale: localeId })
    : "Semua Tanggal";
  const activeSourceText =
    filters.source === "all" ? "5 Portal" : getSourceLabel(filters.source);
  const activeRubricCount =
    filters.category === "all" ? 0 : filters.category.length;

  return (
    <div className="min-h-dvh bg-[#faf9f5] dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-24 md:py-8">
        <div className="mb-5 pb-3.5 border-b-2 border-slate-900 dark:border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#1a56db] dark:text-blue-400 mb-1">
              Meja Redaksi Nasional
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              Pantauan & Arsip Berita
            </h1>
          </div>
          <p className="text-xs font-mono text-slate-600 dark:text-slate-400">
            {activeDateText} · {activeSourceText}
            {activeRubricCount > 0 ? ` · ${activeRubricCount} Rubrik` : " · Semua Rubrik"}
          </p>
        </div>

        <div className="lg:hidden space-y-3 mb-6">
          <SourceFilter
            selectedSource={filters.source}
            onSourceChange={handleSourceChange}
            variant="rail"
          />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileToolsOpen((prev) => !prev)}
              aria-expanded={mobileToolsOpen}
              aria-controls="mobile-editorial-tools"
              className={cn(
                "flex-1 min-h-11 px-3.5 rounded-lg border text-xs font-semibold inline-flex items-center justify-between gap-2 transition-colors",
                mobileToolsOpen || filters.date || activeRubricCount > 0
                  ? "bg-[#1a3a5c] border-[#1a3a5c] text-white dark:bg-blue-950/80 dark:border-blue-600 dark:text-blue-100"
                  : "bg-white dark:bg-slate-900 border-[#dcd8ce] dark:border-slate-800 text-slate-800 dark:text-slate-200"
              )}
            >
              <span className="inline-flex items-center gap-2 truncate">
                <SlidersHorizontal className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">
                  Tanggal, Rubrik & Scrape
                  {filters.date ? ` (${activeDateText})` : ""}
                </span>
              </span>
              {mobileToolsOpen ? (
                <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
            </button>

            {!mobileToolsOpen && (
              <button
                type="button"
                onClick={() => setMobileToolsOpen(true)}
                className="min-h-11 px-3.5 rounded-lg bg-[#1a56db] hover:bg-[#1648b8] text-white text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 transition-colors"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Scrape</span>
              </button>
            )}
          </div>

          {mobileToolsOpen && (
            <section
              id="mobile-editorial-tools"
              aria-label="Filter tanggal, rubrik, dan pengambilan berita"
              className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-[#dcd8ce] dark:border-slate-800 space-y-4 shadow-sm"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <DatePicker
                  selectedDate={filters.date}
                  onDateChange={handleDateChange}
                />
                <ScrapePanel
                  defaultDate={filters.date}
                  selectedSource={filters.source}
                  selectedCategories={filters.category}
                  onScrapeDone={() =>
                    setFilters((prev) => ({ ...prev, page: 1 }))
                  }
                />
              </div>
              <CategoryFilter
                selectedCategories={filters.category}
                onCategoryChange={handleCategoryChange}
              />
            </section>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside
            aria-label="Panel kontrol redaksi desktop"
            className="hidden lg:block lg:col-span-4 lg:sticky lg:top-20 space-y-4"
          >
            <ScrapePanel
              defaultDate={filters.date}
              selectedSource={filters.source}
              selectedCategories={filters.category}
              onScrapeDone={() => setFilters((prev) => ({ ...prev, page: 1 }))}
            />
            <DatePicker
              selectedDate={filters.date}
              onDateChange={handleDateChange}
            />
            <SourceFilter
              selectedSource={filters.source}
              onSourceChange={handleSourceChange}
            />
            <CategoryFilter
              selectedCategories={filters.category}
              onCategoryChange={handleCategoryChange}
            />
          </aside>

          <div className="lg:col-span-8 min-w-0">
            <ArticleList filters={filters} onPageChange={handlePageChange} />
          </div>
        </div>
      </main>
    </div>
  );
}
