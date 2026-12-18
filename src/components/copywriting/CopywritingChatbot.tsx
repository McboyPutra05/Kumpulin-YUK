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
  SlidersHorizontal,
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
  {
    tag: "Promo IG",
    prompt:
      "Caption Instagram promo akhir pekan produk perawatan kulit diskon 40%",
  },
  {
    tag: "Karier LinkedIn",
    prompt:
      "Pengumuman lowongan UI/UX Designer di LinkedIn untuk perusahaan teknologi",
  },
  {
    tag: "Acara Kampus",
    prompt:
      "Pendaftaran seminar nasional jurnalistik bagi mahasiswa kampus",
  },
  {
    tag: "Pesan WhatsApp",
    prompt:
      "Pesan WhatsApp penawaran paket langganan kopi untuk pelanggan tetap",
  },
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
  const [showMobileParams, setShowMobileParams] = useState(false);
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

  const hasCustomParams =
    platform !== "Otomatis" || formula !== "Otomatis" || tone !== "Otomatis";

  return (
    <section
      id="copywriting-chatbot"
      aria-label="Meja penyusun naskah copywriting"
      className="rounded-xl bg-white dark:bg-slate-900 border border-[#dcd8ce] dark:border-slate-800 overflow-hidden mb-6 sm:mb-8"
    >
      <div className="px-4 sm:px-5 py-3.5 border-b border-[#ece8df] dark:border-slate-800 flex items-center justify-between gap-3 bg-[#f5f3ed] dark:bg-slate-900">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-[#1a3a5c] flex items-center justify-center shrink-0">
            <PenTool className="w-4 h-4 text-white" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2 className="font-editorial text-base font-bold text-slate-900 dark:text-white truncate">
              Komposer Brief Naskah
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowMobileParams((prev) => !prev)}
            aria-expanded={showMobileParams}
            aria-controls="copy-parameter-bar"
            className={cn(
              "sm:hidden inline-flex items-center gap-1.5 min-h-11 px-3 rounded-lg text-xs font-semibold border transition-colors",
              showMobileParams || hasCustomParams
                ? "bg-[#1a3a5c] border-[#1a3a5c] text-white"
                : "bg-white dark:bg-slate-800 border-[#dcd8ce] dark:border-slate-700 text-slate-800 dark:text-slate-200"
            )}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Parameter</span>
          </button>

          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleReset}
              aria-label="Bersihkan percakapan"
              className="inline-flex items-center gap-1.5 min-h-11 px-3 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 bg-white dark:bg-slate-800 border border-[#dcd8ce] dark:border-slate-700 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Bersihkan</span>
            </button>
          )}
        </div>
      </div>

      <div
        id="copy-parameter-bar"
        className={cn(
          "px-4 sm:px-5 py-3.5 bg-white dark:bg-slate-900/60 border-b border-[#ece8df] dark:border-slate-800",
          showMobileParams ? "block" : "hidden sm:block"
        )}
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label
              htmlFor="copy-platform-select"
              className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1"
            >
              Platform
            </label>
            <select
              id="copy-platform-select"
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="w-full min-h-11 text-xs font-medium bg-[#faf9f5] dark:bg-slate-950 border border-[#dcd8ce] dark:border-slate-700 text-slate-900 dark:text-slate-200 rounded-lg px-3"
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
              className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1"
            >
              Formula
            </label>
            <select
              id="copy-formula-select"
              value={formula}
              onChange={(e) => setFormula(e.target.value)}
              className="w-full min-h-11 text-xs font-medium bg-[#faf9f5] dark:bg-slate-950 border border-[#dcd8ce] dark:border-slate-700 text-slate-900 dark:text-slate-200 rounded-lg px-3"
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
              className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1"
            >
              Gaya Bahasa
            </label>
            <select
              id="copy-tone-select"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full min-h-11 text-xs font-medium bg-[#faf9f5] dark:bg-slate-950 border border-[#dcd8ce] dark:border-slate-700 text-slate-900 dark:text-slate-200 rounded-lg px-3"
            >
              {TONES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {!showMobileParams && hasCustomParams && (
        <div className="sm:hidden px-4 py-2 bg-[#faf9f5] dark:bg-slate-950 border-b border-[#ece8df] dark:border-slate-800 text-[11px] font-mono text-slate-600 dark:text-slate-400 truncate">
          {platform} · {formula} · {tone}
        </div>
      )}

      {(messages.length > 0 || mutation.isPending) && (
        <div className="max-h-[460px] overflow-y-auto px-4 sm:px-5 py-4 space-y-4 bg-[#faf9f5] dark:bg-slate-950/70 border-b border-[#ece8df] dark:border-slate-800">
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
                  "rounded-xl px-4 py-3.5 text-sm",
                  msg.role === "user"
                    ? "bg-[#1a3a5c] text-white max-w-[90%] sm:max-w-[80%]"
                    : "bg-white dark:bg-slate-900 border border-[#dcd8ce] dark:border-slate-800 text-slate-800 dark:text-slate-200 w-full"
                )}
              >
                {msg.role === "assistant" && msg.meta && (
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#ece8df] dark:border-slate-800">
                    <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                      {msg.meta.used_template_title && (
                        <span className="px-2 py-0.5 rounded bg-[#f1efe9] dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                          {msg.meta.used_template_title}
                        </span>
                      )}
                      {msg.meta.formula && (
                        <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-[#1a56db] dark:text-blue-300">
                          {msg.meta.formula}
                        </span>
                      )}
                      {msg.meta.platform && (
                        <span className="px-2 py-0.5 rounded bg-[#f1efe9] dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          {msg.meta.platform}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(msg.content, idx)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold min-h-11 px-3 rounded-lg bg-[#f5f3ed] hover:bg-[#e8e4da] dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-colors"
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

                <div className="whitespace-pre-wrap leading-[1.7] break-words">
                  {msg.content}
                </div>
              </div>

              {msg.role === "user" && (
                <div className="hidden sm:flex w-8 h-8 rounded-lg bg-[#ece8df] dark:bg-slate-800 text-slate-700 dark:text-slate-300 items-center justify-center shrink-0 mt-0.5">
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
              <div className="rounded-xl px-4 py-3 text-sm bg-white dark:bg-slate-900 border border-[#dcd8ce] dark:border-slate-800 text-slate-600 dark:text-slate-400">
                Merangkai draf naskah sesuai struktur template...
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>
      )}

      <div className="p-4 sm:p-5">
        {selectedTemplate && (
          <div className="mb-3 flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-[#1a3a5c] dark:text-blue-200 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">
                Kerangka: <strong>{selectedTemplate.code}</strong> ({selectedTemplate.title})
              </span>
            </div>
            <button
              type="button"
              onClick={onClearTemplate}
              aria-label="Lepas pilihan template"
              className="w-11 h-11 -my-2 -mr-2 inline-flex items-center justify-center rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/60 shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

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
          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
        >
          Brief produk, acara, atau pengumuman
        </label>
        <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-end bg-[#faf9f5] dark:bg-slate-950 border border-[#dcd8ce] dark:border-slate-700 rounded-xl p-3">
          <textarea
            id="copywriting-brief-input"
            ref={inputRef}
            rows={2}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              selectedTemplate
                ? `Isi detail untuk "${selectedTemplate.title}" (nama brand, manfaat utama, jadwal, tautan)...`
                : "Tulis topik atau produk yang ingin dibuatkan copywriting..."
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
                : "bg-[#e5e1d8] dark:bg-slate-800 text-slate-500 dark:text-slate-400"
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
                <span>Susun Naskah</span>
              </>
            )}
          </button>
        </div>

        {messages.length === 0 && (
          <div className="mt-3">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 -mx-4 px-4 sm:mx-0 sm:px-0">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 shrink-0">
                Contoh:
              </span>
              {QUICK_SUGGESTIONS.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSubmit(item.prompt)}
                  disabled={mutation.isPending}
                  title={item.prompt}
                  className="shrink-0 min-h-11 px-3.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 bg-[#f5f3ed] hover:bg-[#eae6dc] dark:bg-slate-800/80 dark:hover:bg-slate-800 border border-[#dcd8ce] dark:border-slate-700 transition-colors"
                >
                  <strong className="text-[#1a3a5c] dark:text-blue-300 mr-1.5">
                    {item.tag}:
                  </strong>
                  <span>{item.prompt.slice(0, 42)}...</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
