import type { Metadata } from "next";
import HomeTrace from "@/components/templates/trace/HomeTrace";

export const metadata: Metadata = { title: "Design preview: Trace", robots: { index: false } };

export default function Page() {
  return <div className="theme t-trace" data-theme="trace"><HomeTrace /></div>;
}
