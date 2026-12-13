"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/content/site";

const CYCLE = 12_000; // 4s in, 2s hold, 6s out
const phaseAt = (ms: number) => {
  const t = ms % CYCLE;
  return t < 4000 ? 0 : t < 6000 ? 1 : 2;
};

/** Guided breathing circle: grows on the in-breath, rests, softens on the out-breath. */
export function Breathe({ lang }: { lang: Locale }) {
  const hi = lang === "hi";
  const labels = hi ? ["साँस लें…", "रुकें…", "धीरे छोड़ें…"] : ["Breathe in…", "Hold…", "Breathe out slowly…"];
  const [phase, setPhase] = useState(0);
  const core = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Read the circle's own animation clock, so the words stay in step even after it pauses off screen.
    const id = setInterval(() => {
      const t = core.current?.getAnimations()[0]?.currentTime;
      if (typeof t === "number") setPhase(phaseAt(t));
    }, 400);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative mx-auto flex size-72 items-center justify-center sm:size-80" aria-live="polite">
      <span className="breathe-ring absolute inset-0 rounded-full bg-brand-600/10" />
      <span className="breathe-ring absolute inset-6 rounded-full bg-brand-600/10 [animation-delay:150ms]" />
      <span ref={core} className="breathe-core absolute inset-14 rounded-full bg-gradient-to-br from-[#c9d8f2] via-[#eef3fb] to-[#fde9d3] shadow-[0_30px_80px_-20px_rgba(36,87,176,0.45)]" />
      <span className="relative font-display text-2xl text-brand-900 transition-opacity duration-700">{labels[phase]}</span>
    </div>
  );
}
