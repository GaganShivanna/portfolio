import type { Metadata, Viewport } from "next";
import "@fontsource-variable/geologica/full.css";
import "@fontsource-variable/familjen-grotesk";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/martian-mono/wdth.css";
import "@fontsource-variable/hanken-grotesk";
import "@/styles/site.css";
import "@/styles/cobalt.css";
import "@/styles/trace.css";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, AI infrastructure and backend engineer`, template: `%s, ${site.name}` },
  description: site.description,
  openGraph: { title: site.name, description: site.description, url: site.url, type: "website" },
  twitter: { card: "summary" },
};

export const viewport: Viewport = { themeColor: "#0b1116", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className={`theme t-${site.template}`} data-theme={site.template === "vantage" ? "dark" : site.template}>{children}</div>
      </body>
    </html>
  );
}
