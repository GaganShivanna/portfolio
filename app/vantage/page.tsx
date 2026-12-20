import type { Metadata } from "next";
import HomeVantage from "@/components/templates/HomeVantage";

export const metadata: Metadata = { title: "Design preview: Vantage", robots: { index: false } };

export default function Page() {
  return <div className="theme t-vantage" data-theme="dark"><HomeVantage /></div>;
}
