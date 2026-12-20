import Link from "next/link";
import { Nav, Footer } from "@/components/Chrome";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main" className="container section">
        <h1>Nothing at this address.</h1>
        <p className="lead" style={{ marginBlock: "var(--space-lg)" }}>The page may have moved when the site was rebuilt.</p>
        <Link className="btn" href="/projects">See all projects</Link>
      </main>
      <Footer />
    </>
  );
}
