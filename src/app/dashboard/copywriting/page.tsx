"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/layout/Navbar";
import { CopywritingChatbot } from "@/components/copywriting/CopywritingChatbot";
import { TemplateLibraryBrowser } from "@/components/copywriting/TemplateLibraryBrowser";
import { fetchCopywritingLibrary } from "@/lib/api";
import { CopywritingTemplate } from "@/types/copywriting";
import { Loader2, AlertTriangle, RefreshCw } from "lucide-react";

export default function CopywritingDashboardPage() {
  const [selectedTemplate, setSelectedTemplate] =
    useState<CopywritingTemplate | null>(null);
  const [focusTrigger, setFocusTrigger] = useState(0);

  const {
    data: library,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["copywriting-library"],
    queryFn: fetchCopywritingLibrary,
    staleTime: 1000 * 60 * 15,
  });

  const handleSelectTemplate = (template: CopywritingTemplate) => {
    setSelectedTemplate(template);
    setFocusTrigger((prev) => prev + 1);
    const el = document.getElementById("copywriting-chatbot");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-dvh bg-[#faf9f5] dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-24 md:py-8">
        <div className="mb-5 pb-3.5 border-b-2 border-slate-900 dark:border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#1a56db] dark:text-blue-400 mb-1">
              Meja Naskah Publikasi
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              Studio Copywriting & Pustaka
            </h1>
          </div>
          <p className="text-xs font-mono text-slate-600 dark:text-slate-400">
            {selectedTemplate
              ? `Kerangka aktif: ${selectedTemplate.code}`
              : library
                ? `${library.total_templates} Kerangka · ${library.categories.length} Kategori`
                : "8 Formula Terstruktur"}
          </p>
        </div>

        <CopywritingChatbot
          selectedTemplate={selectedTemplate}
          onClearTemplate={() => setSelectedTemplate(null)}
          focusTrigger={focusTrigger}
        />

        {isLoading && (
          <div
            aria-live="polite"
            aria-busy="true"
            className="rounded-xl bg-white dark:bg-slate-900 border border-[#dcd8ce] dark:border-slate-800 p-10 flex flex-col items-center justify-center text-slate-600 dark:text-slate-400 text-center"
          >
            <Loader2
              className="w-7 h-7 text-[#1a56db] dark:text-blue-400 animate-spin mb-3"
              aria-hidden="true"
            />
            <p className="font-editorial text-base font-bold text-slate-900 dark:text-white mb-1">
              Menyiapkan Katalog Template
            </p>
            <p className="text-xs">
              Memuat 10 kategori industri, daftar hook, dan panduan karakter platform.
            </p>
          </div>
        )}

        {isError && (
          <div
            role="alert"
            className="rounded-xl bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900/60 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle
                className="w-6 h-6 text-red-600 dark:text-red-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h2 className="font-editorial text-base font-bold text-slate-900 dark:text-white">
                  Katalog template gagal dimuat
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  {error instanceof Error
                    ? error.message
                    : "Pastikan server backend berjalan dan sesi login Anda masih aktif."}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => refetch()}
              className="inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-lg text-xs font-semibold bg-[#1a3a5c] hover:bg-[#132c47] text-white w-full sm:w-auto shrink-0 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Muat Ulang Katalog</span>
            </button>
          </div>
        )}

        {library && (
          <TemplateLibraryBrowser
            library={library}
            selectedTemplateId={selectedTemplate?.id}
            onSelectTemplate={handleSelectTemplate}
          />
        )}
      </main>
    </div>
  );
}
