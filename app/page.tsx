import HomeVantage from "@/components/templates/HomeVantage";
import HomeCobalt from "@/components/templates/HomeCobalt";
import HomeTrace from "@/components/templates/trace/HomeTrace";
import { site } from "@/content/site";

// Switch designs in content/site.ts (`template`).
export default function Home() {
  if (site.template === "trace") return <HomeTrace />;
  if (site.template === "cobalt") return <HomeCobalt />;
  return <HomeVantage />;
}
