"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Locale } from "@/content/site";

const WEEKDAYS = {
  en: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
  hi: ["रवि", "सोम", "मंगल", "बुध", "गुरु", "शुक्र", "शनि"],
} as const;

/** "2027-01-05" shown as "5 Jan" / "5 जन॰" (or with `options`, any other form). */
export function formatDay(date: string, lang: Locale, options: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" }) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", { ...options, timeZone: "UTC" });
}

/** Month calendar. All dates are YYYY-MM-DD strings; days outside `min`..`max` can't be chosen. */
export function DateCalendar({ lang, value, min, max, onPick }: {
  lang: Locale;
  value: string;
  min: string;
  max: string;
  onPick: (date: string) => void;
}) {
  const hi = lang === "hi";
  const [month, setMonth] = useState(value.slice(0, 7));
  const [y, m] = month.split("-").map(Number);
  const blanks = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  const count = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const shift = (by: number) => setMonth(new Date(Date.UTC(y, m - 1 + by, 1)).toISOString().slice(0, 7));

  const arrow = "flex size-9 items-center justify-center rounded-full text-brand-800 transition hover:bg-brand-50 disabled:opacity-25 disabled:hover:bg-transparent";

  return (
    <div>
      <div className="flex items-center justify-between">
        <button type="button" onClick={() => shift(-1)} disabled={month <= min.slice(0, 7)} aria-label={hi ? "पिछला महीना" : "Previous month"} className={arrow}>
          <ChevronLeft className="size-5" />
        </button>
        <p aria-live="polite" className="text-[15px] font-semibold text-ink">
          {formatDay(`${month}-01`, lang, { month: "long", year: "numeric" })}
        </p>
        <button type="button" onClick={() => shift(1)} disabled={month >= max.slice(0, 7)} aria-label={hi ? "अगला महीना" : "Next month"} className={arrow}>
          <ChevronRight className="size-5" />
        </button>
      </div>
      <div className="mt-1 grid grid-cols-7 text-center">
        {WEEKDAYS[lang].map((w) => (
          <span key={w} aria-hidden className="py-1 text-[11px] font-semibold text-ink-soft">{w}</span>
        ))}
        {Array.from({ length: count }, (_, i) => {
          const date = `${month}-${String(i + 1).padStart(2, "0")}`;
          const chosen = date === value;
          return (
            <button
              key={date}
              type="button"
              disabled={date < min || date > max}
              aria-pressed={chosen}
              aria-label={formatDay(date, lang, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
              onClick={() => onPick(date)}
              style={i === 0 ? { gridColumnStart: blanks + 1 } : undefined}
              className={`mx-auto flex size-9 items-center justify-center rounded-full text-sm font-medium transition disabled:text-ink-soft/35 ${
                chosen
                  ? "bg-accent-500 text-white"
                  : `text-ink enabled:hover:bg-brand-50 ${date === min ? "ring-1 ring-inset ring-accent-500" : ""}`
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}
