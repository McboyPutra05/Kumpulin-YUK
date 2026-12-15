"use client";

import { useState, useRef, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import {
  Send,
  Copy,
  CheckCheck,
  Trash2,
  X,
  Loader2,
  PenTool,
  User as UserIcon,
  AlertCircle,
  FileText,
} from "lucide-react";
import { generateCopywriting } from "@/lib/api";
import {
  CopywritingChatMessage,
  CopywritingTemplate,
} from "@/types/copywriting";
import { cn } from "@/lib/utils";

interface CopywritingChatbotProps {
  selectedTemplate: CopywritingTemplate | null;
  onClearTemplate: () => void;
  selectedCategoryName?: string | null;
  selectedCategoryId?: string | null;
  focusTrigger?: number;
}

const PLATFORMS = [
  "Otomatis",
  "Instagram",
  "TikTok",
  "LinkedIn",
  "WhatsApp",
  "Facebook",
  "X",
];

const FORMULAS = [
  "Otomatis",
  "AIDA",
  "PAS",
  "FAB",
  "4C",
  "BAB",
  "QUEST",
  "FOMO",
  "Storytelling",
];

const TONES = [
  "Otomatis",
  "Persuasif & Menarik",
  "Profesional & Kredibel",
  "Santai & Conversational",
  "Formal & Resmi",
  "Empatik & Hangat",
];

const QUICK_SUGGESTIONS = [
  "Caption Instagram promo akhir pekan produk perawatan kulit diskon 40%",
  "Pengumuman lowongan UI/UX Designer di LinkedIn untuk perusahaan teknologi",
  "Pendaftaran seminar nasional jurnalistik bagi mahasiswa kampus",
  "Pesan WhatsApp penawaran paket langganan kopi untuk pelanggan tetap",
];

export function CopywritingChatbot({
  selectedTemplate,
  onClearTemplate,
  selectedCategoryId,
  focusTrigger,
}: CopywritingChatbotProps) {
  const [prompt, setPrompt] = useState("");
  const [platform, setPlatform] = useState("Otomatis");
  const [formula, setFormula] = useState("Otomatis");
  const [tone, setTone] = useState("Otomatis");
  const [messages, setMessages] = useState<CopywritingChatMessage[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (focusTrigger && focusTrigger > 0) {
      inputRef.current?.focus();
    }
  }, [focusTrigger]);

  useEffect(() => {
    if (messages.length > 0) {
      chatEndRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [messages]);

  const mutation = useMutation({
    mutationFn: generateCopywriting,
    onSuccess: (data) => {
      setErrorMsg(null);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
          meta: {
            used_template_title: data.used_template_title,
            used_category_name: data.used_category_name,
            platform: data.platform,
            formula: data.formula,
          },
        },
      ]);
    },
    onError: (err: Error) => {
      setErrorMsg(
        err.message ||
          "Gagal menyusun copywriting. Pastikan server backend aktif."
      );
    },
  });

  const handleSubmit = (customPrompt?: string) => {
    const text = (customPrompt ?? prompt).trim();
    if (!text || mutation.isPending) return;

    setErrorMsg(null);
    const historyPayload = messages.map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setMessages((prev) => [...prev, { role: "user", content: text }]);
    if (!customPrompt) setPrompt("");

    mutation.mutate({
      prompt: text,
      template_id: selectedTemplate?.id ?? null,
      category_id: selectedTemplate?.category_id ?? selectedCategoryId ?? null,
      platform: platform === "Otomatis" ? null : platform,
      formula: formula === "Otomatis" ? null : formula,
      tone: tone === "Otomatis" ? null : tone,
      history: historyPayload,
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleCopy = async (text: string, idx: number) => {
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
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleReset = () => {
    setMessages([]);
    setErrorMsg(null);
  };

  return (
    <section
      id="copywriting-chatbot"
      aria-label="Asisten penyusun copywriting"
      className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden mb-8"
    >
      <div className="px-4 sm:px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#1a3a5c] flex items-center justify-center shrink-0">
            <PenTool className="w-4 h-4 text-white" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Meja Penyusun Copywriting
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Tuliskan brief produk, agenda, atau pengumuman Anda, lalu sesuaikan platform dan formulanya.
            </p>
          </div>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 min-h-11 px-3.5 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Bersihkan Percakapan</span>
          </button>
        )}
      </div>

      <div className="px-4 sm:px-5 py-4 bg-white dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label
              htmlFor="copy-platform-select"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Target Platform
            </label>
            <select
              id="copy-platform-select"
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="w-full min-h-11 text-xs font-medium bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-200 rounded-lg px-3"
            >
              {PLATFORMS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="copy-formula-select"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Formula Copywriting
            </label>
            <select
              id="copy-formula-select"
              value={formula}
              onChange={(e) => setFormula(e.target.value)}
              className="w-full min-h-11 text-xs font-medium bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-200 rounded-lg px-3"
            >
              {FORMULAS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="copy-tone-select"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Gaya Bahasa
            </label>
            <select
              id="copy-tone-select"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full min-h-11 text-xs font-medium bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-200 rounded-lg px-3"
            >
              {TONES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        {selectedTemplate && (
          <div className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-[#1a3a5c] dark:text-blue-200 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">
                Template aktif: <strong>{selectedTemplate.code}</strong> ({selectedTemplate.title})
              </span>
            </div>
            <button
              type="button"
              onClick={onClearTemplate}
              aria-label="Lepas pilihan template"
              className="w-9 h-9 -my-1 inline-flex items-center justify-center rounded-md hover:bg-blue-100 dark:hover:bg-blue-900/60 shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {(messages.length > 0 || mutation.isPending) && (
        <div className="max-h-[480px] overflow-y-auto px-4 sm:px-5 py-4 space-y-4 bg-slate-50 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={cn(
                "flex gap-2.5 sm:gap-3",
                msg.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              {msg.role === "assistant" && (
                <div className="hidden sm:flex w-8 h-8 rounded-lg bg-[#1a3a5c] text-white items-center justify-center shrink-0 mt-0.5">
                  <PenTool className="w-4 h-4" aria-hidden="true" />
                </div>
              )}

              <div
                className={cn(
                  "rounded-xl px-4 py-3 text-sm",
                  msg.role === "user"
                    ? "bg-[#1a3a5c] text-white max-w-[90%] sm:max-w-[80%]"
                    : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 w-full"
                )}
              >
                {msg.role === "assistant" && msg.meta && (
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {msg.meta.used_template_title && (
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                          {msg.meta.used_template_title}
                        </span>
                      )}
                      {msg.meta.formula && (
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-[#1a56db] dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                          Formula: {msg.meta.formula}
                        </span>
                      )}
                      {msg.meta.platform && (
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          {msg.meta.platform}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(msg.content, idx)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold min-h-11 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-colors"
                    >
                      {copiedIndex === idx ? (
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
                          <span>Salin Naskah</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                <div className="whitespace-pre-wrap leading-relaxed break-words">
                  {msg.content}
                </div>
              </div>

              {msg.role === "user" && (
                <div className="hidden sm:flex w-8 h-8 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 items-center justify-center shrink-0 mt-0.5">
                  <UserIcon className="w-4 h-4" aria-hidden="true" />
                </div>
              )}
            </div>
          ))}

          {mutation.isPending && (
            <div className="flex gap-3 justify-start" aria-live="polite">
              <div className="w-8 h-8 rounded-lg bg-[#1a3a5c] text-white flex items-center justify-center shrink-0">
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              </div>
              <div className="rounded-xl px-4 py-3 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400">
                Menyusun draf copywriting berdasarkan struktur pustaka template...
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>
      )}

      <div className="p-4 sm:p-5">
        {errorMsg && (
          <div
            role="alert"
            className="mb-3 flex items-start gap-2 text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900/60 px-3.5 py-2.5 rounded-lg"
          >
            <AlertCircle
              className="w-4 h-4 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{errorMsg}</span>
          </div>
        )}

        <label
          htmlFor="copywriting-brief-input"
          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2"
        >
          Brief Konten
        </label>
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl p-3">
          <textarea
            id="copywriting-brief-input"
            ref={inputRef}
            rows={2}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              selectedTemplate
                ? `Tulis detail produk/agenda untuk template "${selectedTemplate.title}" (nama brand, keunggulan, jadwal, kontak)...`
                : "Jelaskan kebutuhan copywriting Anda (contoh: Caption peluncuran menu kopi susu ukuran 1 liter untuk Instagram)..."
            }
            className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 resize-none focus:outline-none leading-relaxed"
          />

          <button
            type="button"
            onClick={() => handleSubmit()}
            disabled={!prompt.trim() || mutation.isPending}
            className={cn(
              "shrink-0 inline-flex items-center justify-center gap-2 px-5 min-h-11 rounded-lg text-sm font-semibold transition-colors",
              prompt.trim() && !mutation.isPending
                ? "bg-[#1a56db] hover:bg-[#1648b8] active:bg-[#133da0] text-white"
                : "bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
            )}
          >
            {mutation.isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Menyusun...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Susun Copy</span>
              </>
            )}
          </button>
        </div>

        {messages.length === 0 && (
          <div className="mt-4">
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">
              Contoh brief siap pakai:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {QUICK_SUGGESTIONS.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSubmit(item)}
                  disabled={mutation.isPending}
                  className="min-h-11 px-3.5 py-2 rounded-lg text-xs text-left font-medium text-slate-700 dark:text-slate-300 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
