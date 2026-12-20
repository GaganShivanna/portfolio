import Link from "next/link";
import { Nav, Footer } from "@/components/Chrome";
import Trace from "./Trace";
import { buildTrace } from "@/lib/trace";
import { getCurrent } from "@/lib/projects";
import { site } from "@/content/site";

/**
 * Design C, "Trace": the career is one distributed trace. Groups are processes, rows are
 * lanes, everything done is a span. Click a span to open its details; the last span is open.
 */
export default function HomeTrace() {
  const data = buildTrace();
  const initial = getCurrent().find((p) => p.status === "in progress")?.slug ?? "next";
  const measured = getCurrent().flatMap((p) => p.measures.map((m) => ({ ...m, p })));

  return (
    <>
      <Nav />
      <main id="main">
        <section className="th" aria-labelledby="th-title">
          <div className="container">
            <div className="th__head">
              <h1 id="th-title">{site.hero.headline}</h1>
              <div className="th__side">
                <p className="lead">{site.hero.lede}</p>
                <div className="actions">
                  <a className="btn" href={site.resume}>Download résumé</a>
                  <a className="btn btn--line" href={`mailto:${site.email}`}>Email me</a>
                </div>
              </div>
            </div>
            <Trace data={data} initial={initial} />
          </div>
        </section>

        {measured.length > 0 && (
          <section className="section" id="work" aria-labelledby="ms-title">
            <div className="container">
              <div className="ms__head">
                <h2 id="ms-title">Spans with results</h2>
                <p>Every number came from a run of the system it belongs to.</p>
              </div>
              <table className="ms">
                <thead><tr><th scope="col">Result</th><th scope="col">Measured</th><th scope="col">Span</th></tr></thead>
                <tbody>
                  {measured.map((m) => (
                    <tr key={m.p.slug + m.label} style={{ ["--c" as string]: `var(--area-${m.p.areas[0]})` }}>
                      <td className="ms__v">{m.value}{m.unit && <span className="u"> {m.unit}</span>}</td>
                      <td>{m.label}</td>
                      <td><Link className="ms__span" href={`/projects/${m.p.slug}`}>{m.p.title}</Link></td>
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
