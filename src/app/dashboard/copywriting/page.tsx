"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/layout/Navbar";
import { CopywritingChatbot } from "@/components/copywriting/CopywritingChatbot";
import { TemplateLibraryBrowser } from "@/components/copywriting/TemplateLibraryBrowser";
import { fetchCopywritingLibrary } from "@/lib/api";
import { CopywritingTemplate } from "@/types/copywriting";
import { PenTool, Loader2, AlertTriangle, RefreshCw } from "lucide-react";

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
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-medium mb-3">
              <PenTool className="w-3.5 h-3.5" />
              AI Copywriting Studio
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Asisten Copywriting & Library Template
            </h1>
            <p className="text-slate-400 text-sm max-w-3xl">
              Gunakan chatbot Gemini AI yang telah mempelajari seluruh formula, hook, CTA, dan puluhan template profesional dari Master Copywriting Template Library.
            </p>
          </div>
        </div>

        {/* Bagian Atas: Search Bar Chatbot Copywriting */}
        <CopywritingChatbot
          selectedTemplate={selectedTemplate}
          onClearTemplate={() => setSelectedTemplate(null)}
          focusTrigger={focusTrigger}
        />

        {/* Bagian Bawah: Frame Kategori & Template Library */}
        {isLoading && (
          <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-12 flex flex-col items-center justify-center text-slate-400">
            <Loader2 className="w-8 h-8 text-violet-500 animate-spin mb-3" />
            <p className="text-sm">Memuat Master Copywriting Template Library...</p>
          </div>
        )}

        {isError && (
          <div className="rounded-2xl bg-red-950/30 border border-red-800/50 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-red-400 shrink-0" />
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Gagal memuat library template copywriting
                </h3>
                <p className="text-xs text-red-300 mt-0.5">
                  {error instanceof Error
                    ? error.message
                    : "Pastikan server backend berjalan dan Anda sudah login."}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => refetch()}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-white cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Coba Lagi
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
