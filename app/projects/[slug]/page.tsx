import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav, Footer } from "@/components/Chrome";
import Figure from "@/components/Figure";
import { Measure } from "@/components/ProjectRow";
import { Steps, Impact, StackGroups } from "@/components/ProjectDetails";
import { getCurrent, getProject, getAllProjects } from "@/lib/projects";
import { AREAS } from "@/lib/schema";
import { site } from "@/content/site";

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const ym = (v?: string) => (v && v !== "now" ? `${MON[Number(v.slice(5, 7)) - 1]} ${v.slice(0, 4)}` : "now");

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  const current = getCurrent();
  const i = current.findIndex((x) => x.slug === p.slug);
  const next = i >= 0 ? current[(i + 1) % current.length] : current[0];

  return (
    <>
      <Nav current="projects" />
      <main id="main" className="container">
        <header className="p-hero">
          <div className="p-hero__text">
            <Link className="back" href="/projects">All projects</Link>
            <h1>{p.title}</h1>
            <p className="lead">{p.summary}</p>
            <dl className="facts">
              <dt>Status</dt><dd>{p.status[0].toUpperCase() + p.status.slice(1)}{p.year ? `, ${p.year}` : ""}</dd>
              <dt>Areas</dt><dd>{p.areas.map((a) => AREAS[a]).join(", ")}</dd>
            </dl>
            {(p.links.github || p.links.demo || p.links.writeup) && (
              <div className="actions">
                {p.links.github && <a className="btn" href={p.links.github}>Source on GitHub</a>}
                {p.links.demo && <a className="btn btn--line" href={p.links.demo}>Live demo</a>}
                {p.links.writeup && <a className="btn btn--line" href={p.links.writeup}>Write-up</a>}
              </div>
            )}
          </div>
          {site.template === "trace" && p.start ? (
            <div className="p-span" style={{ ["--c" as string]: `var(--area-${p.areas[0]})` }}>
              <div className="p-span__frame">
                <p className="p-span__parent">gagan.shivanna / {p.areas[0]}</p>
                <div className={`p-span__bar${p.end === "now" ? " p-span__bar--open" : ""}`}>{p.slug}</div>
                <dl className="p-span__meta">
                  <dt>start</dt><dd>{p.approx ? "about " : ""}{ym(p.start)}</dd>
                  <dt>end</dt><dd>{ym(p.end)}</dd>
                  <dt>status</dt><dd>{p.status}</dd>
                  {p.measures[0] && (<><dt>{p.measures[0].label}</dt><dd>{p.measures[0].value}{p.measures[0].unit ? ` ${p.measures[0].unit}` : ""}</dd></>)}
                </dl>
              </div>
            </div>
          ) : p.status !== "archived" && (
            <div className="p-hero__fig ticks">
              <Figure name={p.figure} label={`Line figure for ${p.title}`} intensity={0.7} play />
            </div>
          )}
        </header>

        {p.measures.length > 0 && (
          <section className="p-measures" aria-label="Measured results">
            {p.measures.map((m) => (
              <div className="ticks" key={m.label}>
                <Measure value={m.value} unit={m.unit} />
                <p>{m.label}</p>
              </div>
            ))}
          </section>
        )}

        {(p.purpose || p.architecture.length > 0 || p.impact.length > 0) && (
          <div className="pd">
            <div className="pd__main">
              {p.purpose && (
                <section className="pd__sec" aria-labelledby="pd-why">
                  <h2 id="pd-why">Why it exists</h2>
                  <p className="pd__purpose">{p.purpose}</p>
                </section>
              )}
              {p.architecture.length > 0 && (
                <section className="pd__sec" aria-labelledby="pd-how">
                  <h2 id="pd-how">How it works</h2>
                  <Steps steps={p.architecture} />
                </section>
              )}
              {p.impact.length > 0 && (
                <section className="pd__sec" aria-labelledby="pd-impact">
                  <h2 id="pd-impact">Impact</h2>
                  <Impact items={p.impact} />
                </section>
              )}
              {p.html && (
                <section className="pd__sec" aria-labelledby="pd-notes">
                  <h2 id="pd-notes">Notes</h2>
                  <article className="prose" dangerouslySetInnerHTML={{ __html: p.html }} />
                </section>
              )}
            </div>
            <aside className="pd__side" aria-labelledby="pd-stack">
              <h2 id="pd-stack" className="side-title">Tech stack</h2>
              <StackGroups p={p} />
            </aside>
          </div>
        )}
        {!(p.purpose || p.architecture.length > 0 || p.impact.length > 0) && p.html && <article className="prose" dangerouslySetInnerHTML={{ __html: p.html }} />}

        {next && next.slug !== p.slug && (
          <nav className="next" aria-label="Next project">
            <Link className="back" href="/projects">All projects</Link>
            <Link href={`/projects/${next.slug}`} aria-label={`Next project: ${next.title}`}>Next project</Link>
          </nav>
        )}
      </main>
      <Footer />
    </>
  );
}
