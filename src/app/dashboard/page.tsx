"use client";

import { useState } from "react";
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

export default function DashboardPage() {
  const [filters, setFilters] = useState<ArticleFilters>({
    date: undefined,
    source: "all",
    category: "all",
    page: 1,
  });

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

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="mb-6 sm:mb-8 pb-4 border-b border-slate-200 dark:border-slate-800">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-1.5">
            Meja Redaksi Berita
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Pilih tanggal terbit, sumber portal, dan rubrik untuk mengambil atau menyaring berita nasional.
          </p>
        </div>

        <section
          aria-label="Filter artikel berita"
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-6"
        >
          <div className="lg:col-span-4">
            <DatePicker
              selectedDate={filters.date}
              onDateChange={handleDateChange}
            />
          </div>
          <div className="lg:col-span-4">
            <SourceFilter
              selectedSource={filters.source}
              onSourceChange={handleSourceChange}
            />
          </div>
          <div className="lg:col-span-4">
            <CategoryFilter
              selectedCategories={filters.category}
              onCategoryChange={handleCategoryChange}
            />
          </div>
        </section>

        <ScrapePanel
          defaultDate={filters.date}
          selectedSource={filters.source}
          selectedCategories={filters.category}
          onScrapeDone={() => setFilters((prev) => ({ ...prev, page: 1 }))}
        />

        <ArticleList filters={filters} onPageChange={handlePageChange} />
      </main>
    </div>
  );
}
