"use client";

import { useEffect, useState } from "react";
import { DayPicker } from "react-day-picker";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { Calendar, X } from "lucide-react";
import { cn } from "@/lib/utils";
import "react-day-picker/style.css";

interface DatePickerProps {
  selectedDate: Date | undefined;
  onDateChange: (date: Date | undefined) => void;
}

export function DatePicker({ selectedDate, onDateChange }: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [isOpen]);

  const handleSelect = (date: Date | undefined) => {
    onDateChange(date);
    setIsOpen(false);
  };

  return (
    <div className="flex flex-col justify-between h-full w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
      <div>
        <label
          htmlFor="date-picker-trigger"
          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2.5"
        >
          Tanggal Terbit
        </label>
        <div className="relative w-full flex items-center gap-2">
          <button
            id="date-picker-trigger"
            type="button"
            aria-expanded={isOpen}
            aria-haspopup="dialog"
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              "flex items-center justify-between flex-1 min-h-11 px-3.5 rounded-lg border text-sm font-medium text-left transition-colors",
              "bg-slate-50 dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200",
              "hover:border-slate-400 dark:hover:border-slate-500"
            )}
          >
            <span className="truncate">
              {selectedDate
                ? format(selectedDate, "d MMMM yyyy", { locale: localeId })
                : "Semua tanggal (pilih untuk scrape)"}
            </span>
            <Calendar
              className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0 ml-2"
              aria-hidden="true"
            />
          </button>

          {selectedDate && (
            <button
              type="button"
              onClick={() => onDateChange(undefined)}
              aria-label="Reset filter tanggal"
              className="w-11 h-11 shrink-0 inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}

          {isOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setIsOpen(false)}
                aria-hidden="true"
              />
              <div
                role="dialog"
                aria-label="Kalender pemilih tanggal"
                className="absolute left-0 top-full mt-2 z-20 max-w-[calc(100vw-2.5rem)] overflow-x-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl p-2"
              >
                <DayPicker
                  mode="single"
                  selected={selectedDate}
                  onSelect={handleSelect}
                  locale={localeId}
                  disabled={{ after: new Date() }}
                  className="text-slate-900 dark:text-slate-200 text-sm"
                />
              </div>
            </>
          )}
        </div>
      </div>

      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
        Pilih tanggal terbit sebelum memulai pengambilan berita baru.
      </p>
    </div>
  );
}
