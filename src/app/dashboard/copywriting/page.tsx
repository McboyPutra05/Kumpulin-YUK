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
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="mb-6 sm:mb-8 pb-4 border-b border-slate-200 dark:border-slate-800">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-1.5">
            Studio Copywriting & Pustaka Template
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm max-w-3xl">
            Susun naskah promosi, pengumuman kampus, lowongan kerja, atau komunikasi korporat berdasarkan formula AIDA, PAS, FAB, 4C, hingga Storytelling.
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
            className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 sm:p-12 flex flex-col items-center justify-center text-slate-600 dark:text-slate-400 text-center"
          >
            <Loader2
              className="w-8 h-8 text-[#1a56db] dark:text-blue-400 animate-spin mb-3"
              aria-hidden="true"
            />
            <p className="text-sm font-medium text-slate-900 dark:text-white mb-1">
              Memuat Pustaka Template Copywriting
            </p>
            <p className="text-xs">
              Mengambil daftar 10 kategori, template, hook, dan panduan platform dari server.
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
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                  Pustaka template gagal dimuat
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
              <span>Muat Ulang Pustaka</span>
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
