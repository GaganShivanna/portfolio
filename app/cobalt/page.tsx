import type { Metadata } from "next";
import HomeCobalt from "@/components/templates/HomeCobalt";

export const metadata: Metadata = { title: "Design preview: Cobalt", robots: { index: false } };

export default function Page() {
  return <div className="theme t-cobalt" data-theme="cobalt"><HomeCobalt /></div>;
}
