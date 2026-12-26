import type { Metadata } from "next";
import { BoardClient } from "./client";

export const metadata: Metadata = { title: "OPD · मगध हॉस्पिटल" };

/** The running number for a TV or computer in the waiting hall. Shows numbers only. */
export default function Page() {
  return <BoardClient />;
}
