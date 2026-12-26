"use client";

import dynamic from "next/dynamic";

const Board = dynamic(() => import("./view").then((m) => m.Board), { ssr: false, loading: () => null });

export function BoardClient() {
  return <Board />;
}
