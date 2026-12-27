"use client";

import { useState } from "react";
import { CheckCircle2, Phone, Plus, RotateCcw, Send } from "lucide-react";
import { hospital, telHref, visibleServices, type Locale } from "@/content/site";
import { ui } from "@/content/ui";
import { DayPicker, dayToDate, type Day } from "@/components/day-picker";

export function AppointmentForm({ lang, defaultService }: { lang: Locale; defaultService?: string }) {
  const f = ui.form;
  const hi = lang === "hi";
  const [bookedName, setBookedName] = useState("");
  const [day, setDay] = useState<Day>(0);
  const [showMessage, setShowMessage] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const phone = data.phone.replace(/\D/g, "").slice(-10);
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError(f.invalidPhone[lang]);
      return;
    }
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, phone, date: dayToDate(day), lang }),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || !out.saved) throw new Error("not saved");
      setBookedName(data.name.trim());
    } catch {
      setError(`${f.failed[lang]} ${hospital.phones[0]}`);
    } finally {
      setBusy(false);
    }
  }

  const field =
    "w-full rounded-xl border border-ink/10 bg-white px-4 py-3 text-[15px] outline-none transition placeholder:text-ink-soft/50 focus:border-brand-600 focus:ring-4 focus:ring-brand-600/10";
  const label = "mb-1.5 block text-sm font-medium text-ink-soft";

  if (bookedName) {
    return (
      <div role="status" className="flex flex-col items-center py-4 text-center">
        <CheckCircle2 className="size-14 text-emerald-600" />
        <p className="mt-4 font-display text-2xl font-semibold text-brand-950">{hi ? "बुकिंग मिल गई!" : "Booking received!"}</p>
        <p className="mt-2 max-w-sm text-ink-soft">
          {hi
            ? `${bookedName} जी, अस्पताल जल्द ही आपको कॉल करके समय की पुष्टि करेगा।`
            : `Thank you, ${bookedName}. The hospital will call you shortly to confirm the time.`}
        </p>
        <a href={telHref(hospital.phones[0])} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-800 px-5 py-3 font-semibold text-white transition hover:bg-brand-900">
          <Phone className="size-4" /> {hospital.phones[0]}
        </a>
        <button type="button" onClick={() => { setBookedName(""); setDay(0); setShowMessage(false); }} className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-ink">
          <RotateCcw className="size-3.5" /> {hi ? "एक और बुकिंग करें" : "Book another"}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className={label}>{f.name[lang]}</label>
        <input id="name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="phone" className={label}>{f.phone[lang]}</label>
        <div className="flex overflow-hidden rounded-xl border border-ink/10 bg-white transition focus-within:border-brand-600 focus-within:ring-4 focus-within:ring-brand-600/10">
          <span className="flex items-center border-r border-ink/10 px-3 text-[15px] font-medium text-ink-soft">+91</span>
          <input
            id="phone"
            name="phone"
            required
            type="tel"
            inputMode="numeric"
            maxLength={18}
            autoComplete="tel-national"
            placeholder="98XXXXXXXX"
            className="w-full min-w-0 bg-transparent px-3 py-3 text-[15px] outline-none placeholder:text-ink-soft/50"
          />
        </div>
      </div>
      <DayPicker lang={lang} day={day} onChange={setDay} />
      <div>
        <label htmlFor="service" className={label}>{f.service[lang]} {hi ? "(वैकल्पिक)" : "(optional)"}</label>
        <select id="service" name="service" defaultValue={defaultService ?? ""} className={field}>
          <option value="">{f.serviceUnsure[lang]}</option>
          {visibleServices().map((s) => (
            <option key={s.slug} value={s.slug}>{s.title[lang]}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        {showMessage ? (
          <>
            <label htmlFor="message" className={label}>{f.message[lang]}</label>
            <textarea id="message" name="message" rows={3} autoFocus className={field} />
          </>
        ) : (
          <button type="button" onClick={() => setShowMessage(true)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-900">
            <Plus className="size-4" /> {hi ? "अपनी समस्या लिखें (वैकल्पिक)" : "Describe your problem (optional)"}
          </button>
        )}
      </div>
      <div className="sm:col-span-2">
        {error && <p role="alert" className="mb-3 text-sm font-medium text-alert">{error}</p>}
        <button disabled={busy} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent-500 px-6 py-4 text-base font-semibold text-white transition hover:bg-accent-600 disabled:opacity-60">
          <Send className="size-4" /> {busy ? f.sending[lang] : f.submit[lang]}
        </button>
        <p className="mt-3 text-xs text-ink-soft">{f.note[lang]}</p>
      </div>
    </form>
  );
}
