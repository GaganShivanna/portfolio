import type { Metadata } from "next";
import Link from "next/link";
import { Nav, Footer } from "@/components/Chrome";
import ProjectIndex from "@/components/ProjectIndex";
import { getArchive, getCurrent } from "@/lib/projects";
import { AREAS, type Area } from "@/lib/schema";

export const metadata: Metadata = { title: "All projects", description: "Every project, by area, with the archive." };

export default function Projects() {
  const current = getCurrent();
  const archive = getArchive();
  const used = new Set(current.flatMap((p) => p.areas));
  const areas = (Object.entries(AREAS) as [Area, string][]).filter(([k]) => used.has(k));
  return (
    <>
      <Nav current="projects" />
      <main id="main">
        <section className="section section--tight">
          <div className="container">
            <div className="head">
              <h1>All projects</h1>
              <p>Filter by the kind of system. Each page has how it works and what it measured.</p>
            </div>
            <ProjectIndex
              areas={areas}
              items={current.map(({ slug, title, summary, figure, areas }) => ({ slug, title, summary, figure, areas }))}
            />
          </div>
        </section>
        {archive.length > 0 && (
          <section className="section" aria-labelledby="archive-title">
            <div className="container">
              <div className="head">
                <h2 id="archive-title">Earlier work</h2>
                <p>Hackathon and coursework builds from before the systems focus.</p>
              </div>
              <table className="ledger archive">
                <thead><tr><th scope="col">Project</th><th scope="col">What it was</th><th scope="col">Stack</th></tr></thead>
                <tbody>
                  {archive.map((p) => (
                    <tr key={p.slug}>
                      <td><Link className="link" href={`/projects/${p.slug}`}>{p.title}</Link></td>
                      <td>{p.summary}</td>
                      <td>{p.stack.join(", ")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
