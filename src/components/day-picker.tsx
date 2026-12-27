"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarDays } from "lucide-react";
import type { Locale } from "@/content/site";
import { ui } from "@/content/ui";
import { DateCalendar, formatDay } from "@/components/date-calendar";

/** 0 = today, 1 = tomorrow, or a YYYY-MM-DD date from the calendar */
export type Day = number | string;

const DAYS = [
  { offset: 0, en: "Today", hi: "आज" },
  { offset: 1, en: "Tomorrow", hi: "कल" },
] as const;

/** How many days ahead the calendar can go. */
const MAX_DAYS = 90;

/** YYYY-MM-DD in India, `offset` days from today. */
function istDate(offset: number) {
  return new Date(Date.now() + offset * 86_400_000).toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
}

/** The chosen day as YYYY-MM-DD. */
export const dayToDate = (day: Day) => (typeof day === "string" ? day : istDate(day));

/** Today / Tomorrow / Date buttons; Date opens a calendar. `dark` is for the navy home card. */
export function DayPicker({ lang, day, onChange, dark = false }: {
  lang: Locale;
  day: Day;
  onChange: (day: Day) => void;
  dark?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLFieldSetElement>(null);
  const calendarButton = useRef<HTMLButtonElement>(null);
  const picked = typeof day === "string";

  // The calendar closes on a tap outside it or on Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      calendarButton.current?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function pickDate(date: string) {
    onChange(date === istDate(0) ? 0 : date === istDate(1) ? 1 : date);
    setOpen(false);
    calendarButton.current?.focus();
  }

  const off = dark
    ? "bg-white/10 text-white/85 ring-1 ring-white/20 hover:bg-white/20"
    : "bg-white text-ink ring-1 ring-ink/10 hover:bg-brand-50";
  const button = (on: boolean) =>
    `rounded-xl text-sm font-semibold transition ${dark ? "py-2.5" : "py-3.5"} ${on ? "bg-accent-500 text-white" : off}`;

  return (
    <fieldset ref={root} className="relative min-w-0">
      <legend className={dark ? "sr-only" : "mb-1.5 block text-sm font-medium text-ink-soft"}>{ui.form.date[lang]}</legend>
      <div className="grid grid-cols-3 gap-2">
        {DAYS.map((d) => (
          <button
            key={d.offset}
            type="button"
            aria-pressed={day === d.offset}
            onClick={() => { onChange(d.offset); setOpen(false); }}
            className={button(day === d.offset)}
          >
            {d[lang]}
          </button>
        ))}
        <button
          ref={calendarButton}
          type="button"
          aria-haspopup="dialog"
          aria-label={picked ? formatDay(day, lang, { day: "numeric", month: "long", year: "numeric" }) : ui.form.date[lang]}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap ${button(picked)}`}
        >
          <CalendarDays className="size-4 shrink-0" />
          {picked ? formatDay(day, lang) : lang === "hi" ? "तारीख" : "Date"}
        </button>
      </div>
      {open && (
        <div role="dialog" aria-label={ui.form.date[lang]} className="absolute inset-x-0 top-full z-20 mt-2 rounded-2xl bg-white p-3 shadow-2xl ring-1 ring-ink/10">
          <DateCalendar lang={lang} value={dayToDate(day)} min={istDate(0)} max={istDate(MAX_DAYS)} onPick={pickDate} />
        </div>
      )}
    </fieldset>
  );
}
