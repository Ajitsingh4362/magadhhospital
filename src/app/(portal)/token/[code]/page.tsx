import type { Metadata } from "next";
import { TokenClient } from "./client";

export const metadata: Metadata = {
  title: "आपका टोकन नंबर · मगध हॉस्पिटल",
  description: "अभी ओपीडी में कौन सा नंबर चल रहा है",
};

export function generateStaticParams() {
  return [{ code: "-" }];
}

/** Every token link serves the same page; it reads the code from the address. */
export default function Page() {
  return <TokenClient />;
}
