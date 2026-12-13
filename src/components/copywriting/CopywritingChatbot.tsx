"use client";

import { useState, useRef, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import {
  Sparkles,
  Send,
  Copy,
  CheckCheck,
  Trash2,
  X,
  Loader2,
  Bot,
  User as UserIcon,
  Wand2,
  AlertCircle,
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
  "Buatkan caption Instagram Flash Sale produk skincare diskon 40% akhir pekan ini",
  "Buat pengumuman lowongan kerja UI/UX Designer untuk LinkedIn perusahaan teknologi",
  "Tulis copywriting open registration seminar nasional AI untuk mahasiswa di kampus",
  "Buat pesan WhatsApp follow-up promo bundling paket kopi untuk pelanggan setia",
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
      chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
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
      setErrorMsg(err.message || "Gagal menghasilkan copywriting. Pastikan backend berjalan.");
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
      className="rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl overflow-hidden mb-8"
    >
      {/* Top Bar Info */}
      <div className="px-5 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-violet-950/40 via-slate-900 to-blue-950/40">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center shadow-lg shadow-violet-900/30">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-white flex items-center gap-2">
              Chatbot AI Copywriter
              <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-300 border border-violet-500/30">
                Gemini AI
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Tuliskan brief produk, event, atau konten Anda — AI akan meracik copy sesuai Master Template Library.
            </p>
          </div>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-red-400 px-3 py-1.5 rounded-lg bg-slate-800/70 hover:bg-slate-800 border border-slate-700/70 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Reset Chat
          </button>
        )}
      </div>

      {/* Parameter Selectors + Selected Template */}
      <div className="px-5 py-3 bg-slate-900/60 border-b border-slate-800/80 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <label className="text-xs font-medium text-slate-400">Platform:</label>
          <select
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            className="text-xs bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-violet-500"
          >
            {PLATFORMS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs font-medium text-slate-400">Formula:</label>
          <select
            value={formula}
            onChange={(e) => setFormula(e.target.value)}
            className="text-xs bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-violet-500"
          >
            {FORMULAS.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs font-medium text-slate-400">Tone:</label>
          <select
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="text-xs bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-violet-500"
          >
            {TONES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {selectedTemplate && (
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-500/40 text-violet-200 text-xs">
            <Wand2 className="w-3.5 h-3.5 text-violet-400" />
            <span>
              Template: <strong>{selectedTemplate.code}</strong> ({selectedTemplate.title})
            </span>
            <button
              type="button"
              onClick={onClearTemplate}
              className="hover:text-white ml-1 cursor-pointer"
              title="Hapus pilihan template"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Chat Messages Area (muncul jika sudah ada percakapan atau sedang loading) */}
      {(messages.length > 0 || mutation.isPending) && (
        <div className="max-h-[460px] overflow-y-auto px-5 py-4 space-y-4 bg-slate-950/50 border-b border-slate-800">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={cn(
                "flex gap-3",
                msg.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              {msg.role === "assistant" && (
                <div className="w-8 h-8 rounded-lg bg-violet-600/20 border border-violet-500/30 flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-4 h-4 text-violet-400" />
                </div>
              )}

              <div
                className={cn(
                  "rounded-xl px-4 py-3 text-sm max-w-[85%]",
                  msg.role === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-slate-900 border border-slate-800 text-slate-200 w-full"
                )}
              >
                {msg.role === "assistant" && msg.meta && (
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-800">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {msg.meta.used_template_title && (
                        <span className="text-[11px] px-2 py-0.5 rounded bg-violet-500/15 text-violet-300 border border-violet-500/30">
                          {msg.meta.used_template_title}
                        </span>
                      )}
                      {msg.meta.formula && (
                        <span className="text-[11px] px-2 py-0.5 rounded bg-blue-500/15 text-blue-300 border border-blue-500/30">
                          Formula: {msg.meta.formula}
                        </span>
                      )}
                      {msg.meta.platform && (
                        <span className="text-[11px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                          {msg.meta.platform}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(msg.content, idx)}
                      className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
                    >
                      {copiedIndex === idx ? (
                        <>
                          <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                <div className="whitespace-pre-wrap leading-relaxed font-sans">
                  {msg.content}
                </div>
              </div>

              {msg.role === "user" && (
                <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center shrink-0 mt-0.5">
                  <UserIcon className="w-4 h-4 text-blue-400" />
                </div>
              )}
            </div>
          ))}

          {mutation.isPending && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 rounded-lg bg-violet-600/20 border border-violet-500/30 flex items-center justify-center shrink-0">
                <Loader2 className="w-4 h-4 text-violet-400 animate-spin" />
              </div>
              <div className="rounded-xl px-4 py-3 text-sm bg-slate-900 border border-slate-800 text-slate-400">
                Gemini AI sedang mempelajari template & menyusun copywriting terbaik untuk Anda...
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>
      )}

      {/* Search Bar / Chatbot Input */}
      <div className="p-5">
        {errorMsg && (
          <div className="mb-3 flex items-center gap-2 text-xs text-red-300 bg-red-950/50 border border-red-800/60 px-3.5 py-2.5 rounded-lg">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="relative flex flex-col sm:flex-row gap-3 items-stretch sm:items-end bg-slate-950 border border-slate-700/80 focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-500/20 rounded-xl p-3 transition-all">
          <textarea
            ref={inputRef}
            rows={2}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              selectedTemplate
                ? `Ketik detail produk/topik untuk template "${selectedTemplate.title}" (mis: nama brand, promo, tanggal, CTA)...`
                : "Cari atau jelaskan copywriting yang Anda butuhkan... (contoh: Buatkan caption promo launching produk kopi susu untuk Instagram)"
            }
            className="w-full bg-transparent text-sm text-white placeholder-slate-500 resize-none focus:outline-none leading-relaxed"
          />

          <button
            type="button"
            onClick={() => handleSubmit()}
            disabled={!prompt.trim() || mutation.isPending}
            className={cn(
              "shrink-0 flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer",
              prompt.trim() && !mutation.isPending
                ? "bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white shadow-lg shadow-violet-900/30"
                : "bg-slate-800 text-slate-500 cursor-not-allowed"
            )}
          >
            {mutation.isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Generate Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Quick Prompts */}
        {messages.length === 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-medium text-slate-500">Coba prompt cepat:</span>
            {QUICK_SUGGESTIONS.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSubmit(item)}
                disabled={mutation.isPending}
                className="text-xs text-slate-300 hover:text-white bg-slate-800/70 hover:bg-slate-800 border border-slate-700/70 px-3 py-1 rounded-full transition-colors text-left cursor-pointer"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
