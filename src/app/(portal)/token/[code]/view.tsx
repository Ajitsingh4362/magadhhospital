"use client";

import { useState } from "react";
import { CalendarDays, Info, Phone, RefreshCw } from "lucide-react";
import { hospital, telHref } from "@/content/site";
import { useQueue } from "../../queue-data";
import "../../queue.css";

type Lang = "hi" | "en";
type View =
  | { ok: false }
  | { ok: true; number: number; status: string; day: string; today: string; now: number | null; started: boolean; before: number[] };

const T = {
  your: { hi: "आपका टोकन नंबर", en: "Your token number" },
  running: { hi: "अभी चल रहा है", en: "Now running" },
  notStarted: { hi: "ओपीडी अभी शुरू नहीं हुई है", en: "The OPD has not started yet" },
  pause: { hi: "अगला नंबर थोड़ी देर में", en: "Next number in a moment" },
  now: { hi: "अभी", en: "Now" },
  you: { hi: "आप", en: "You" },
  next: { hi: "अगला नंबर आपका है", en: "You are next" },
  auto: { hi: "नंबर अपने आप बदलता रहेगा", en: "The number changes by itself" },
  missed: { hi: "नंबर निकल जाए तो रिसेप्शन पर बताएं, आपको दोबारा बुलाया जाएगा।", en: "If your number has passed, tell the reception. You will be called again." },
  call: { hi: "हॉस्पिटल को कॉल करें", en: "Call the hospital" },
  late: { hi: "इंटरनेट नहीं चल रहा, इसलिए नंबर पुराना हो सकता है।", en: "No internet, so the number may be old." },
  wrong: { hi: "यह टोकन नहीं मिला। कृपया व्हाट्सऐप पर आया लिंक दोबारा खोलें।", en: "This token was not found. Please open the link from WhatsApp again." },
  loading: { hi: "लोड हो रहा है…", en: "Loading…" },
  turn: { hi: "आपका नंबर आ गया है। कृपया डॉक्टर के कमरे में जाएं।", en: "It is your turn. Please go to the doctor's room." },
  skipped: { hi: "आपका नंबर निकल गया है। कृपया रिसेप्शन पर बताएं।", en: "Your number has passed. Please tell the reception." },
  seen: { hi: "आपकी जाँच हो चुकी है। धन्यवाद।", en: "Your visit is done. Thank you." },
  cancelled: { hi: "यह टोकन रद्द हो गया है। कृपया हॉस्पिटल को कॉल करें।", en: "This token was cancelled. Please call the hospital." },
  past: { hi: "यह टोकन पुराना है, आज के लिए नहीं है।", en: "This token is old, it is not for today." },
} as const;

const before = (n: number, lang: Lang) =>
  lang === "hi" ? <>आपसे पहले <b>{n} मरीज़</b> हैं</> : <><b>{n} {n === 1 ? "patient" : "patients"}</b> before you</>;

export function TokenView() {
  const [lang, setLang] = useState<Lang>("hi");
  const code = decodeURIComponent(window.location.pathname.split("/")[2] ?? "");
  const { data, late } = useQueue<View>("opd_token_view", "p_code", code, 10000);
  const t = (key: keyof typeof T) => T[key][lang];

  return (
    <main className="q-token" lang={lang}>
      <header>
        {/* eslint-disable-next-line @next/next/no-img-element -- a small svg */}
        <img src="/images/logo.svg" alt="" />
        <b>{hospital.name[lang]}</b>
        <button type="button" lang={lang === "hi" ? "en" : "hi"} onClick={() => setLang(lang === "hi" ? "en" : "hi")}>{lang === "hi" ? "English" : "हिंदी"}</button>
      </header>
      {!data ? <p className="q-plain">{late ? t("late") : t("loading")}</p> : !data.ok ? <p className="q-plain">{t("wrong")}</p> : <Token data={data} late={late} lang={lang} t={t} />}
      <a className="q-call" href={telHref(hospital.phones[0])}><Phone size={20} />{t("call")}</a>
    </main>
  );
}

function Token({ data, late, lang, t }: { data: Extract<View, { ok: true }>; late: boolean; lang: Lang; t: (key: keyof typeof T) => string }) {
  const isToday = data.day === data.today;
  const waiting = data.status === "waiting" && isToday;
  const status = data.status;
  const message =
    status === "seen" || status === "cancelled" ? t(status)
    : data.day < data.today ? t("past")
    : status === "now" ? t("turn")
    : status === "skipped" ? t("skipped")
    : "";
  // Long line: only the numbers right before the patient's own
  const line = data.before.slice(-4);
  const date = new Date(`${data.day}T00:00`).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", { weekday: "long", day: "numeric", month: "long" });

  return (
    <>
      <section className={`q-hero${status === "now" && isToday ? " turn" : ""}`} aria-live="polite">
        <small>{t("your")}</small>
        <strong>{data.number}</strong>
        {message ? <p className="q-message">{message}</p> : waiting && (
          <div className="q-live">{data.now ? <><i />{t("running")} <b>{data.now}</b></> : data.started ? t("pause") : t("notStarted")}</div>
        )}
      </section>
      {late && <p className="q-late" role="status">{t("late")}</p>}
      {waiting && (
        <section className="q-card">
          <h1>{data.before.length ? before(data.before.length, lang) : <b>{t("next")}</b>}</h1>
          <div className="q-steps">
            {data.now && <span className="now">{data.now}<small>{t("now")}</small></span>}
            {data.before.length > line.length && <span className="more" aria-hidden="true">…</span>}
            {line.map((n) => <span key={n}>{n}</span>)}
            <span className="me">{data.number}<small>{t("you")}</small></span>
          </div>
          <p><RefreshCw size={16} />{t("auto")}</p>
        </section>
      )}
      <section className="q-card q-info">
        <p><CalendarDays size={19} />{date}</p>
        {status === "waiting" && data.day >= data.today && <p><Info size={19} />{t("missed")}</p>}
      </section>
    </>
  );
}
