"use client";

import dynamic from "next/dynamic";

// Only in the browser: it reads the address and asks the database there
const TokenView = dynamic(() => import("./view").then((m) => m.TokenView), {
  ssr: false,
  loading: () => <div style={{ padding: 48, textAlign: "center", color: "#4b5563" }}>लोड हो रहा है…</div>,
});

export function TokenClient() {
  return <TokenView />;
}
