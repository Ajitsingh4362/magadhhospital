"use client";

import { useEffect, useRef, useState } from "react";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

async function ask<T>(fn: string, body: object): Promise<T> {
  const res = await fetch(`${url}/rest/v1/rpc/${fn}`, {
    method: "POST",
    headers: { apikey: anon ?? "", "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

/**
 * Asks the database for the OPD line again and again while the page is on
 * screen. `late` is true when the answers have stopped coming (no internet),
 * so an old number is never shown as if it were running now.
 */
export function useQueue<T>(fn: string, param: string, value: string, everyMs: number) {
  const [data, setData] = useState<T | null>(null);
  const [late, setLate] = useState(false);
  const good = useRef(0);

  useEffect(() => {
    let open = true;
    let timer: ReturnType<typeof setTimeout>;
    good.current = Date.now();
    const loop = async () => {
      clearTimeout(timer);
      if (document.visibilityState === "visible") {
        try {
          const answer = await ask<T>(fn, { [param]: value });
          if (!open) return;
          good.current = Date.now();
          setData(answer);
          setLate(false);
        } catch {
          if (open && Date.now() - good.current > 20000) setLate(true);
        }
      }
      if (open) timer = setTimeout(loop, everyMs);
    };
    const wake = () => {
      if (document.visibilityState === "visible") loop();
    };
    loop();
    document.addEventListener("visibilitychange", wake);
    window.addEventListener("online", wake);
    return () => {
      open = false;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", wake);
      window.removeEventListener("online", wake);
    };
  }, [fn, param, value, everyMs]);

  return { data, late };
}
