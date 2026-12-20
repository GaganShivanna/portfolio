import Link from "next/link";
import { site } from "@/content/site";

export function Nav({ current }: { current?: "projects" }) {
  return (
    <header className="nav">
      <a className="skip" href="#main">Skip to content</a>
      <div className="container nav__in">
        <Link className="wordmark" href="/">{site.name}</Link>
        <nav aria-label="Primary">
          <ul className="nav__links">
            <li><Link href="/#work">Work</Link></li>
            <li><Link href="/projects" aria-current={current === "projects" ? "page" : undefined}>All projects</Link></li>
            <li><Link href="/#experience">Experience</Link></li>
            <li><Link href="/#contact">Contact</Link></li>
          </ul>
        </nav>
        <a className="btn btn--sm" href={site.resume}>Résumé</a>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="container foot__in">
        <p>{site.name}, {site.location}</p>
        <ul>
          <li><a href={`mailto:${site.email}`}>Email</a></li>
          <li><a href={site.links.github}>GitHub</a></li>
          <li><a href={site.links.linkedin}>LinkedIn</a></li>
          <li><a href={site.resume}>Résumé</a></li>
        </ul>
        {site.template !== "trace" && <p>Figures by <a href="https://github.com/lucasmarkes/hairline">Hairline</a>, MIT</p>}
      </div>
    </footer>
  );
}
