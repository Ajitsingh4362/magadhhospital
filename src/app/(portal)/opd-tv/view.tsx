"use client";

import { useEffect, useRef, useState } from "react";
import { hospital } from "@/content/site";
import { useQueue } from "../queue-data";
import "../queue.css";

type Data = { now: number | null; called_at: string | null; next: number[]; missed: number[] };

/** Two notes, "ding-dong". */
function ring(audio: AudioContext) {
  for (const [at, hz] of [[0, 784], [0.45, 587]]) {
    const start = audio.currentTime + at;
    const tone = audio.createOscillator();
    const gain = audio.createGain();
    tone.type = "triangle";
    tone.frequency.value = hz;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.9, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.3);
    tone.connect(gain).connect(audio.destination);
    tone.start(start);
    tone.stop(start + 1.4);
  }
}

export function Board() {
  const { data, late } = useQueue<Data>("opd_board", "p_tenant_slug", process.env.NEXT_PUBLIC_TENANT_SLUG ?? "", 4000);
  const [time, setTime] = useState(() => new Date());
  const [sound, setSound] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const last = useRef<string | null | undefined>(undefined);
  const call = data?.now ? `${data.now} ${data.called_at}` : null;

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 5000);
    return () => clearInterval(timer);
  }, []);

  // Rings on every call, not when the page has just opened
  useEffect(() => {
    if (!data) return;
    if (last.current !== undefined && call && call !== last.current && audio.current) ring(audio.current);
    last.current = call;
  }, [data, call]);

  // The TV must not go dark; the lock is lost whenever the page is hidden
  useEffect(() => {
    if (!sound) return;
    const lock = () => {
      if (document.visibilityState === "visible") navigator.wakeLock?.request("screen").catch(() => {});
    };
    lock();
    document.addEventListener("visibilitychange", lock);
    return () => document.removeEventListener("visibilitychange", lock);
  }, [sound]);

  // Browsers allow sound and full screen only after a tap
  function start() {
    audio.current = new AudioContext();
    ring(audio.current);
    document.documentElement.requestFullscreen?.().catch(() => {});
    setSound(true);
  }

  return (
    <main className="q-tv" lang="hi">
      <header>
        {/* eslint-disable-next-line @next/next/no-img-element -- a small svg */}
        <img src="/images/logo.svg" alt="" />
        <div><b>{hospital.name.hi}</b><span lang="en">{hospital.name.en}, Jehanabad</span></div>
        <time>{time.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true }).toUpperCase()}</time>
      </header>
      <div className="q-tv-body">
        <section aria-live="polite">
          <small>अभी चल रहा है · Now</small>
          <strong key={call ?? "none"} className={String(data?.now ?? "").length > 2 ? "long" : ""}>{data?.now ?? "–"}</strong>
        </section>
        <aside>
          <small>अगले नंबर · Next</small>
          <div>{data?.next.length ? data.next.map((n) => <b key={n}>{n}</b>) : <b>–</b>}</div>
          {data && data.missed.length > 0 && <p>छूटे हुए नंबर · Missed: <b>{data.missed.slice(-6).join(", ")}</b></p>}
        </aside>
      </div>
      <footer>{late ? "इंटरनेट नहीं चल रहा, नंबर पुराना हो सकता है। · No internet" : "अपना नंबर आने पर डॉक्टर के कमरे में जाएं। नंबर निकल गया हो तो रिसेप्शन पर बताएं।"}</footer>
      {!sound && <button type="button" className="q-tv-start" onClick={start}>Tap to turn on the bell and full screen</button>}
    </main>
  );
}
