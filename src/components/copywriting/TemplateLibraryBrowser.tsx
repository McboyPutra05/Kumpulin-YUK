"use client";

import { useState, useMemo } from "react";
import {
  Search,
  Layers,
  Wand2,
  Eye,
  Copy,
  CheckCheck,
  X,
  BookOpen,
  Zap,
  Share2,
  Sparkles,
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
  onInsertHookPrompt?: (hookText: string) => void;
}

type BrowserTab = "templates" | "hooks" | "guides";

const CATEGORY_COLORS: Record<string, string> = {
  PRD: "bg-blue-500/15 text-blue-300 border-blue-500/30",
  EDU: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  REC: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  EVT: "bg-pink-500/15 text-pink-300 border-pink-500/30",
  BRD: "bg-violet-500/15 text-violet-300 border-violet-500/30",
  INF: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
  ENG: "bg-orange-500/15 text-orange-300 border-orange-500/30",
  EDC: "bg-teal-500/15 text-teal-300 border-teal-500/30",
  CSR: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  COR: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
};

export function TemplateLibraryBrowser({
  library,
  selectedTemplateId,
  onSelectTemplate,
}: TemplateLibraryBrowserProps) {
  const [activeTab, setActiveTab] = useState<BrowserTab>("templates");
  const [activeCategoryId, setActiveCategoryId] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [previewTemplate, setPreviewTemplate] =
    useState<CopywritingTemplate | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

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
    <section className="rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl overflow-hidden">
      {/* Frame Header */}
      <div className="p-5 border-b border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              Kategori & Template Library
              <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/30">
                {library.total_templates} Template
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Pilih kategori dan template siap pakai dari Master Copywriting Library untuk langsung diproses oleh Chatbot AI.
            </p>
          </div>
        </div>

        {/* Sub-tab switcher */}
        <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab("templates")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer",
              activeTab === "templates"
                ? "bg-blue-600 text-white"
                : "text-slate-400 hover:text-white"
            )}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Kategori & Template
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("hooks")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer",
              activeTab === "hooks"
                ? "bg-violet-600 text-white"
                : "text-slate-400 hover:text-white"
            )}
          >
            <Zap className="w-3.5 h-3.5" />
            Hook Library
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("guides")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer",
              activeTab === "guides"
                ? "bg-emerald-600 text-white"
                : "text-slate-400 hover:text-white"
            )}
          >
            <Share2 className="w-3.5 h-3.5" />
            Formula & Platform
          </button>
        </div>
      </div>

      {/* TAB 1: KATEGORI & TEMPLATE */}
      {activeTab === "templates" && (
        <div className="p-5 space-y-5">
          {/* Search Bar Filter Template + Category Frame */}
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari template (mis: Flash Sale, AIDA, Lowongan, Wisuda)..."
                className="w-full pl-10 pr-9 py-2 text-sm bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <p className="text-xs text-slate-400">
              Menampilkan <strong className="text-white">{filteredTemplates.length}</strong> template
            </p>
          </div>

          {/* Frame Kategori Copywriting */}
          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/90">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
              Kategori Copywriting ({library.categories.length} Kategori)
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveCategoryId("all")}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer",
                  activeCategoryId === "all"
                    ? "bg-blue-600 text-white border-blue-500 shadow-sm"
                    : "bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white"
                )}
              >
                Semua Kategori ({library.total_templates})
              </button>

              {library.categories.map((cat) => {
                const isActive = activeCategoryId === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategoryId(cat.id)}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-xs font-medium border transition-all flex items-center gap-1.5 cursor-pointer",
                      isActive
                        ? "bg-blue-600 text-white border-blue-500 shadow-sm"
                        : "bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white"
                    )}
                  >
                    <span className="font-mono text-[10px] opacity-80">
                      {cat.code}
                    </span>
                    <span>{cat.name}</span>
                    <span
                      className={cn(
                        "text-[10px] px-1.5 py-0.2 rounded-full",
                        isActive ? "bg-white/20 text-white" : "bg-slate-800 text-slate-400"
                      )}
                    >
                      {cat.templates.length}
                    </span>
                  </button>
                );
              })}
            </div>

            {activeCategory && (
              <p className="mt-3 pt-3 border-t border-slate-800/80 text-xs text-slate-400">
                <strong className="text-slate-200">{activeCategory.name}:</strong>{" "}
                {activeCategory.description}
              </p>
            )}
          </div>

          {/* Grid Templates */}
          {filteredTemplates.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-slate-800 rounded-xl">
              <p className="text-sm text-slate-400">
                Tidak ada template yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredTemplates.map((tpl) => {
                const codePrefix = tpl.code.split("-")[0];
                const badgeClass =
                  CATEGORY_COLORS[codePrefix] ||
                  "bg-slate-800 text-slate-300 border-slate-700";
                const isSelected = selectedTemplateId === tpl.id;

                return (
                  <div
                    key={tpl.id}
                    className={cn(
                      "flex flex-col justify-between rounded-xl p-4 border transition-all bg-slate-950/60",
                      isSelected
                        ? "border-violet-500 ring-2 ring-violet-500/20"
                        : "border-slate-800 hover:border-slate-700"
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span
                          className={cn(
                            "text-[11px] font-semibold px-2 py-0.5 rounded-md border",
                            badgeClass
                          )}
                        >
                          {tpl.code}
                        </span>
                        {tpl.formula && (
                          <span className="text-[11px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700 truncate max-w-[160px]">
                            {tpl.formula}
                          </span>
                        )}
                      </div>

                      <h3 className="text-sm font-bold text-white mb-1">
                        {tpl.title}
                      </h3>
                      <p className="text-[11px] text-slate-400 mb-2">
                        {tpl.category_name}
                      </p>

                      {tpl.goal && (
                        <p className="text-xs text-slate-300 mb-3 line-clamp-2">
                          <span className="text-slate-500">Tujuan:</span> {tpl.goal}
                        </p>
                      )}

                      <div className="bg-slate-900/90 border border-slate-800/80 rounded-lg p-3 mb-4">
                        <pre className="text-[11px] text-slate-400 whitespace-pre-wrap font-sans line-clamp-4 leading-relaxed">
                          {tpl.template_text}
                        </pre>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-slate-800/80">
                      <button
                        type="button"
                        onClick={() => setPreviewTemplate(tpl)}
                        className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Lihat Detail
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectTemplate(tpl)}
                        className={cn(
                          "flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer",
                          isSelected
                            ? "bg-violet-600 text-white"
                            : "bg-violet-600/20 hover:bg-violet-600 text-violet-300 hover:text-white border border-violet-500/30"
                        )}
                      >
                        <Wand2 className="w-3.5 h-3.5" />
                        {isSelected ? "Terpilih" : "Pakai di Chat"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: HOOK LIBRARY */}
      {activeTab === "hooks" && (
        <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          {library.hook_groups.map((group) => (
            <div
              key={group.name}
              className="rounded-xl p-4 bg-slate-950/70 border border-slate-800 space-y-3"
            >
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                {group.name}
              </h3>
              <ul className="space-y-2">
                {group.hooks.map((hook, idx) => {
                  const itemKey = `${group.name}-${idx}`;
                  return (
                    <li
                      key={itemKey}
                      className="flex items-start justify-between gap-2 p-2.5 rounded-lg bg-slate-900 border border-slate-800/80 text-xs text-slate-300"
                    >
                      <span>&ldquo;{hook}&rdquo;</span>
                      <button
                        type="button"
                        onClick={() => handleCopyText(hook, itemKey)}
                        className="shrink-0 text-slate-400 hover:text-white p-1 cursor-pointer"
                        title="Salin hook"
                      >
                        {copiedId === itemKey ? (
                          <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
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

      {/* TAB 3: FORMULA, CTA & PANDUAN PLATFORM */}
      {activeTab === "guides" && (
        <div className="p-5 space-y-6">
          <div>
            <h3 className="text-sm font-bold text-white mb-3">
              Formula Copywriting Profesional
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {library.formulas.map((f) => (
                <div
                  key={f.name}
                  className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800"
                >
                  <span className="inline-block text-xs font-bold px-2 py-0.5 rounded bg-blue-500/15 text-blue-300 border border-blue-500/30 mb-2">
                    {f.name}
                  </span>
                  <p className="text-xs font-medium text-slate-200 mb-1">
                    {f.structure}
                  </p>
                  <p className="text-[11px] text-slate-400">{f.best_for}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white mb-3">
              Panduan Penyesuaian Platform
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {library.platforms.map((p) => (
                <div
                  key={p.platform}
                  className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800"
                >
                  <p className="text-sm font-bold text-white mb-1">{p.platform}</p>
                  <p className="text-xs text-slate-300 mb-1">
                    <span className="text-slate-500">Karakter:</span> {p.character}
                  </p>
                  <p className="text-xs text-emerald-400">Fokus: {p.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODAL PREVIEW TEMPLATE */}
      {previewTemplate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setPreviewTemplate(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] flex flex-col rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between p-5 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-violet-500/15 text-violet-300 border border-violet-500/30">
                    {previewTemplate.code}
                  </span>
                  <span className="text-xs text-slate-400">
                    {previewTemplate.category_name}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">
                  {previewTemplate.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewTemplate(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4">
              {previewTemplate.goal && (
                <div className="text-xs text-slate-300 bg-slate-950 border border-slate-800 rounded-lg p-3">
                  <strong className="text-white">Tujuan:</strong>{" "}
                  {previewTemplate.goal}
                  {previewTemplate.formula && (
                    <span className="block mt-1">
                      <strong className="text-white">Formula:</strong>{" "}
                      {previewTemplate.formula}
                    </span>
                  )}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Struktur Template
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyText(previewTemplate.template_text, "modal-tpl")
                    }
                    className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                  >
                    {copiedId === "modal-tpl" ? (
                      <>
                        <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin Template</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 whitespace-pre-wrap font-sans leading-relaxed">
                  {previewTemplate.template_text}
                </pre>
              </div>

              {previewTemplate.example_text && (
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-2">
                    Contoh Implementasi
                  </span>
                  <pre className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-800/40 text-xs text-slate-200 whitespace-pre-wrap font-sans leading-relaxed">
                    {previewTemplate.example_text}
                  </pre>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-slate-800 bg-slate-900 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPreviewTemplate(null)}
                className="px-4 py-2 rounded-lg text-xs font-medium text-slate-300 hover:bg-slate-800 cursor-pointer"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectTemplate(previewTemplate);
                  setPreviewTemplate(null);
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Gunakan Template Ini di Chatbot
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
