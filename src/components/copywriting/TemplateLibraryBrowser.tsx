"use client";

import { useState, useMemo, useEffect } from "react";
import {
  Search,
  Eye,
  Copy,
  CheckCheck,
  X,
  BookOpen,
  MessageSquareQuote,
  Share2,
  PenTool,
} from "lucide-react";
import {
  CopywritingCategory,
  CopywritingLibraryResponse,
  CopywritingTemplate,
} from "@/types/copywriting";
import { cn } from "@/lib/utils";

interface TemplateLibraryBrowserProps {
  library: CopywritingLibraryResponse;
  selectedTemplateId?: string | null;
  onSelectTemplate: (template: CopywritingTemplate) => void;
}

type BrowserTab = "templates" | "hooks" | "guides";

const PAGE_BATCH_SIZE = 9;

export function TemplateLibraryBrowser({
  library,
  selectedTemplateId,
  onSelectTemplate,
}: TemplateLibraryBrowserProps) {
  const [activeTab, setActiveTab] = useState<BrowserTab>("templates");
  const [activeCategoryId, setActiveCategoryId] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_BATCH_SIZE);
  const [previewTemplate, setPreviewTemplate] =
    useState<CopywritingTemplate | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setVisibleCount(PAGE_BATCH_SIZE);
  }, [activeCategoryId, searchQuery]);

  useEffect(() => {
    if (!previewTemplate) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewTemplate(null);
    };
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = prevOverflow;
    };
  }, [previewTemplate]);

  const activeCategory: CopywritingCategory | undefined = useMemo(
    () => library.categories.find((c) => c.id === activeCategoryId),
    [library.categories, activeCategoryId]
  );

  const filteredTemplates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const pool =
      activeCategoryId === "all"
        ? library.categories.flatMap((c) => c.templates)
        : activeCategory?.templates || [];

    if (!q) return pool;

    return pool.filter(
      (tpl) =>
        tpl.title.toLowerCase().includes(q) ||
        tpl.code.toLowerCase().includes(q) ||
        tpl.category_name.toLowerCase().includes(q) ||
        (tpl.goal && tpl.goal.toLowerCase().includes(q)) ||
        (tpl.formula && tpl.formula.toLowerCase().includes(q)) ||
        tpl.template_text.toLowerCase().includes(q)
    );
  }, [library.categories, activeCategoryId, activeCategory, searchQuery]);

  const displayedTemplates = useMemo(
    () => filteredTemplates.slice(0, visibleCount),
    [filteredTemplates, visibleCount]
  );

  const remainingCount = Math.max(
    0,
    filteredTemplates.length - displayedTemplates.length
  );

  const handleCopyText = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section
      aria-label="Katalog kategori dan template copywriting"
      className="rounded-xl bg-white dark:bg-slate-900 border border-[#dcd8ce] dark:border-slate-800 overflow-hidden"
    >
      <div className="p-4 sm:p-5 border-b border-[#ece8df] dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-[#f5f3ed] dark:bg-slate-900">
        <div>
          <h2 className="font-editorial text-lg font-bold text-slate-900 dark:text-white">
            Katalog Kerangka Naskah
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Geser rak kategori atau cari kerangka untuk dipakai langsung di komposer.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Tampilan katalog copywriting"
          className="grid grid-cols-3 sm:flex items-center gap-1 bg-white dark:bg-slate-950 p-1 rounded-xl border border-[#dcd8ce] dark:border-slate-800"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "templates"}
            onClick={() => setActiveTab("templates")}
            className={cn(
              "inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 min-h-11 rounded-lg text-xs font-semibold transition-colors",
              activeTab === "templates"
                ? "bg-[#1a3a5c] text-white"
                : "text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">Kerangka</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "hooks"}
            onClick={() => setActiveTab("hooks")}
            className={cn(
              "inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 min-h-11 rounded-lg text-xs font-semibold transition-colors",
              activeTab === "hooks"
                ? "bg-[#1a3a5c] text-white"
                : "text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            <MessageSquareQuote
              className="w-3.5 h-3.5 shrink-0"
              aria-hidden="true"
            />
            <span className="truncate">Hook</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "guides"}
            onClick={() => setActiveTab("guides")}
            className={cn(
              "inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 min-h-11 rounded-lg text-xs font-semibold transition-colors",
              activeTab === "guides"
                ? "bg-[#1a3a5c] text-white"
                : "text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            <Share2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">Panduan</span>
          </button>
        </div>
      </div>

      {activeTab === "templates" && (
        <div className="p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 sm:items-end justify-between">
            <div className="flex-1 max-w-md">
              <label
                htmlFor="template-search-input"
                className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1"
              >
                Cari Kerangka atau Formula
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="template-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Misal: Flash Sale, AIDA, Lowongan, Wisuda..."
                  className="w-full min-h-11 pl-10 pr-11 text-sm bg-[#faf9f5] dark:bg-slate-950 border border-[#dcd8ce] dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-200 placeholder-slate-500 dark:placeholder-slate-400"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Hapus kata kunci pencarian"
                    className="w-11 h-11 absolute right-0 top-1/2 -translate-y-1/2 inline-flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <p className="text-xs font-mono text-slate-600 dark:text-slate-400">
              {displayedTemplates.length} dari {filteredTemplates.length} kerangka
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter kategori copywriting"
            className="flex items-center gap-2 overflow-x-auto lg:overflow-visible lg:flex-wrap no-scrollbar py-1 -mx-4 px-4 sm:mx-0 sm:px-0 border-y border-[#ece8df] dark:border-slate-800"
          >
            <button
              type="button"
              aria-pressed={activeCategoryId === "all"}
              onClick={() => setActiveCategoryId("all")}
              className={cn(
                "shrink-0 min-h-11 px-3.5 rounded-lg text-xs font-semibold border transition-colors",
                activeCategoryId === "all"
                  ? "bg-[#1a3a5c] text-white border-[#1a3a5c] dark:bg-blue-950/80 dark:border-blue-600 dark:text-blue-100"
                  : "bg-[#faf9f5] dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-[#dcd8ce] dark:border-slate-700 hover:border-slate-400"
              )}
            >
              Semua ({library.total_templates})
            </button>

            {library.categories.map((cat) => {
              const isActive = activeCategoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategoryId(cat.id)}
                  className={cn(
                    "shrink-0 min-h-11 px-3 rounded-lg text-xs font-semibold border transition-colors inline-flex items-center gap-1.5",
                    isActive
                      ? "bg-[#1a3a5c] text-white border-[#1a3a5c] dark:bg-blue-950/80 dark:border-blue-600 dark:text-blue-100"
                      : "bg-[#faf9f5] dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-[#dcd8ce] dark:border-slate-700 hover:border-slate-400"
                  )}
                >
                  <span className="font-mono text-[11px] opacity-80">
                    {cat.code}
                  </span>
                  <span>{cat.name}</span>
                  <span
                    className={cn(
                      "font-mono text-[10px] px-1.5 py-0.5 rounded",
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-[#e8e4da] dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                    )}
                  >
                    {cat.templates.length}
                  </span>
                </button>
              );
            })}
          </div>

          {activeCategory && (
            <p className="text-xs text-slate-600 dark:text-slate-400 bg-[#faf9f5] dark:bg-slate-950 px-3.5 py-2.5 rounded-lg border border-[#ece8df] dark:border-slate-800">
              <strong className="text-slate-900 dark:text-slate-200">
                {activeCategory.name}:
              </strong>{" "}
              {activeCategory.description}
            </p>
          )}

          {displayedTemplates.length === 0 ? (
            <div className="text-center py-10 px-4 border border-dashed border-[#dcd8ce] dark:border-slate-700 rounded-xl">
              <p className="font-editorial text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                Kerangka tidak ditemukan
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
                Tidak ada kerangka yang cocok dengan kata kunci &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategoryId("all");
                }}
                className="inline-flex items-center justify-center min-h-11 px-4 rounded-lg text-xs font-semibold bg-[#f5f3ed] dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-[#e8e4da] dark:hover:bg-slate-700 transition-colors"
              >
                Reset Pencarian
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {displayedTemplates.map((tpl) => {
                  const isSelected = selectedTemplateId === tpl.id;

                  return (
                    <article
                      key={tpl.id}
                      className={cn(
                        "flex flex-col justify-between rounded-xl p-4 border transition-colors bg-[#faf9f5]/80 dark:bg-slate-950/60",
                        isSelected
                          ? "border-[#1a56db] dark:border-blue-500 ring-1 ring-[#1a56db] dark:ring-blue-500"
                          : "border-[#dcd8ce] dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-700"
                      )}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b border-[#ece8df] dark:border-slate-800">
                          <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-[#1a3a5c] text-white">
                            {tpl.code}
                          </span>
                          {tpl.formula && (
                            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-[#1a56db] dark:text-blue-300 truncate max-w-[170px]">
                              {tpl.formula}
                            </span>
                          )}
                        </div>

                        <h3 className="font-editorial text-base font-bold text-slate-900 dark:text-white mb-0.5 leading-snug">
                          {tpl.title}
                        </h3>
                        <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-2">
                          {tpl.category_name}
                        </p>

                        {tpl.goal && (
                          <p className="text-xs text-slate-700 dark:text-slate-300 mb-3 line-clamp-2 leading-relaxed">
                            {tpl.goal}
                          </p>
                        )}

                        <div className="bg-white dark:bg-slate-900 border border-[#ece8df] dark:border-slate-800 rounded-lg p-2.5 mb-3.5">
                          <pre className="text-xs text-slate-600 dark:text-slate-400 whitespace-pre-wrap font-sans line-clamp-3 leading-relaxed">
                            {tpl.template_text}
                          </pre>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-2.5 border-t border-[#ece8df] dark:border-slate-800">
                        <button
                          type="button"
                          onClick={() => setPreviewTemplate(tpl)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 min-h-11 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-[#dcd8ce] dark:border-slate-700 text-slate-800 dark:text-slate-200 transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Baca</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onSelectTemplate(tpl)}
                          className={cn(
                            "flex-1 inline-flex items-center justify-center gap-1.5 px-3 min-h-11 rounded-lg text-xs font-semibold transition-colors",
                            isSelected
                              ? "bg-[#1a56db] text-white"
                              : "bg-[#1a3a5c] hover:bg-[#132c47] text-white"
                          )}
                        >
                          <PenTool className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{isSelected ? "Aktif" : "Pakai"}</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              {remainingCount > 0 && (
                <div className="pt-2 flex justify-center">
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount((prev) => prev + PAGE_BATCH_SIZE)
                    }
                    className="w-full sm:w-auto min-h-11 px-6 rounded-lg border border-[#dcd8ce] dark:border-slate-700 bg-[#faf9f5] hover:bg-[#f0ede5] dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold transition-colors"
                  >
                    Tampilkan Lebih Banyak ({remainingCount} kerangka lagi)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {activeTab === "hooks" && (
        <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          {library.hook_groups.map((group) => (
            <div
              key={group.name}
              className="rounded-xl p-4 bg-[#faf9f5] dark:bg-slate-950 border border-[#dcd8ce] dark:border-slate-800 space-y-3"
            >
              <h3 className="font-editorial text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <MessageSquareQuote
                  className="w-4 h-4 text-[#1a56db] dark:text-blue-400"
                  aria-hidden="true"
                />
                <span>{group.name}</span>
              </h3>
              <ul className="space-y-2">
                {group.hooks.map((hook, idx) => {
                  const itemKey = `${group.name}-${idx}`;
                  return (
                    <li
                      key={itemKey}
                      className="flex items-center justify-between gap-2 pl-3 pr-1.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-[#ece8df] dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300"
                    >
                      <span className="leading-relaxed">&ldquo;{hook}&rdquo;</span>
                      <button
                        type="button"
                        onClick={() => handleCopyText(hook, itemKey)}
                        aria-label={`Salin hook ${hook}`}
                        title="Salin hook"
                        className="shrink-0 w-11 h-11 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        {copiedId === itemKey ? (
                          <CheckCheck
                            className="w-4 h-4 text-emerald-600 dark:text-emerald-400"
                            aria-hidden="true"
                          />
                        ) : (
                          <Copy className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      )}

      {activeTab === "guides" && (
        <div className="p-4 sm:p-5 space-y-6">
          <div>
            <h3 className="font-editorial text-base font-bold text-slate-900 dark:text-white mb-3">
              Formula Copywriting Profesional
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {library.formulas.map((f) => (
                <div
                  key={f.name}
                  className="p-4 rounded-xl bg-[#faf9f5] dark:bg-slate-950 border border-[#dcd8ce] dark:border-slate-800"
                >
                  <span className="inline-block font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-[#1a3a5c] text-white mb-2">
                    {f.name}
                  </span>
                  <p className="text-xs font-semibold text-slate-900 dark:text-slate-200 mb-1">
                    {f.structure}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {f.best_for}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-editorial text-base font-bold text-slate-900 dark:text-white mb-3">
              Panduan Karakteristik Platform
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {library.platforms.map((p) => (
                <div
                  key={p.platform}
                  className="p-4 rounded-xl bg-[#faf9f5] dark:bg-slate-950 border border-[#dcd8ce] dark:border-slate-800"
                >
                  <p className="font-editorial text-sm font-bold text-slate-900 dark:text-white mb-1">
                    {p.platform}
                  </p>
                  <p className="text-xs text-slate-700 dark:text-slate-300 mb-1">
                    <span className="font-semibold">Karakter:</span>{" "}
                    {p.character}
                  </p>
                  <p className="text-xs font-medium text-[#1a56db] dark:text-blue-400">
                    Fokus: {p.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {previewTemplate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="template-preview-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75"
          onClick={() => setPreviewTemplate(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] flex flex-col rounded-xl bg-white dark:bg-slate-900 border border-[#dcd8ce] dark:border-slate-700 shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 p-4 sm:p-5 border-b border-[#ece8df] dark:border-slate-800">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#1a3a5c] text-white">
                    {previewTemplate.code}
                  </span>
                  <span className="text-xs text-slate-600 dark:text-slate-400">
                    {previewTemplate.category_name}
                  </span>
                </div>
                <h3
                  id="template-preview-title"
                  className="font-editorial text-lg font-bold text-slate-900 dark:text-white"
                >
                  {previewTemplate.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewTemplate(null)}
                aria-label="Tutup detail template"
                className="w-11 h-11 -mr-1 -mt-1 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
              {(previewTemplate.goal || previewTemplate.formula) && (
                <div className="text-xs text-slate-700 dark:text-slate-300 bg-[#faf9f5] dark:bg-slate-950 border border-[#ece8df] dark:border-slate-800 rounded-lg p-3 space-y-1">
                  {previewTemplate.goal && (
                    <p>
                      <strong className="text-slate-900 dark:text-white">
                        Tujuan:
                      </strong>{" "}
                      {previewTemplate.goal}
                    </p>
                  )}
                  {previewTemplate.formula && (
                    <p>
                      <strong className="text-slate-900 dark:text-white">
                        Formula:
                      </strong>{" "}
                      {previewTemplate.formula}
                    </p>
                  )}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    Struktur Kerangka
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyText(previewTemplate.template_text, "modal-tpl")
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold min-h-11 px-3 rounded-lg bg-[#f5f3ed] hover:bg-[#e8e4da] dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-colors"
                  >
                    {copiedId === "modal-tpl" ? (
                      <>
                        <CheckCheck
                          className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400"
                          aria-hidden="true"
                        />
                        <span className="text-emerald-700 dark:text-emerald-300">
                          Tersalin
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Salin Kerangka</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-4 rounded-xl bg-[#faf9f5] dark:bg-slate-950 border border-[#ece8df] dark:border-slate-800 text-xs text-slate-800 dark:text-slate-200 whitespace-pre-wrap font-sans leading-[1.65]">
                  {previewTemplate.template_text}
                </pre>
              </div>

              {previewTemplate.example_text && (
                <div>
                  <span className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#1a56db] dark:text-blue-400 mb-2">
                    Contoh Penerapan
                  </span>
                  <pre className="p-4 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 text-xs text-slate-800 dark:text-slate-200 whitespace-pre-wrap font-sans leading-[1.65]">
                    {previewTemplate.example_text}
                  </pre>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-[#ece8df] dark:border-slate-800 bg-[#faf9f5] dark:bg-slate-950 flex flex-col-reverse sm:flex-row justify-end gap-2">
              <button
                type="button"
                onClick={() => setPreviewTemplate(null)}
                className="min-h-11 px-4 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 border border-[#dcd8ce] dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectTemplate(previewTemplate);
                  setPreviewTemplate(null);
                }}
                className="inline-flex items-center justify-center gap-1.5 min-h-11 px-4 rounded-lg text-xs font-semibold bg-[#1a56db] hover:bg-[#1648b8] text-white transition-colors"
              >
                <PenTool className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pakai di Komposer</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
