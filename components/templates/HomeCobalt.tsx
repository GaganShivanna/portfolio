import Link from "next/link";
import { Nav, Footer } from "@/components/Chrome";
import AsciiField from "./AsciiField";
import ChaosRuler from "./ChaosRuler";
import CopyEmail from "./CopyEmail";
import { getCurrent, getProject } from "@/lib/projects";
import { AREAS } from "@/lib/schema";
import { site, experience, education, wins } from "@/content/site";

/**
 * Design B, "Cobalt": the portfolio read like an engineering doc.
 * Credibility first (a measured recovery, then the wins), then one table of every system.
 */
export default function HomeCobalt() {
  const projects = getCurrent();
  const p2p = getProject("p2p-storage");
  const recovery = p2p?.measures.find((m) => m.unit === "s");

  return (
    <>
      <Nav />
      <main id="main">
        <section className="c-hero" aria-labelledby="c-hero-title">
          <AsciiField />
          <div className="container c-hero__grid">
            <div className="c-hero__text">
              <h1 id="c-hero-title">Infrastructure that recovers on its own.</h1>
              <p className="lead">{site.hero.lede}</p>
              <div className="actions">
                <a className="btn" href={site.resume}>Download résumé</a>
                <a className="btn btn--line" href="#systems">See the systems</a>
              </div>
            </div>
            {p2p && recovery && (
              <figure className="c-hero__panel graphite" style={{ margin: 0 }}>
                <div className="graphite__bar">
                  <span>Chaos test</span>
                  <Link href={`/projects/${p2p.slug}`}>{p2p.title}</Link>
                </div>
                <div className="graphite__body">
                  <p className="ruler__fig">{recovery.value}<span className="u">{recovery.unit}</span></p>
                  <figcaption className="ruler__cap">{recovery.label}, after a peer is killed on purpose.</figcaption>
                  <ChaosRuler seconds={Number(recovery.value) || 19} />
                </div>
              </figure>
            )}
          </div>
        </section>

        <section className="section section--tight" id="wins" aria-labelledby="c-wins-title">
          <div className="container">
            <div className="head">
              <h2 id="c-wins-title">Won against the field</h2>
              <p>Hackathons, where the deadline is the spec and judges run the demo.</p>
            </div>
            <ul className="c-wins">
              {wins.map((w) => (
                <li className="c-win cut" key={w.title}>
                  <p className="c-win__fig">{w.figure}<span className="u">{w.unit}</span></p>
                  <h3>{w.title}</h3>
                  <p className="small muted">{w.detail}{w.year ? `, ${w.year}` : ""}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section" id="systems" aria-labelledby="c-sys-title">
          <div className="container">
            <div className="head">
              <h2 id="c-sys-title">Every system, one table</h2>
              <p>Each row carries its measured result. The highlighted row is in progress now.</p>
            </div>
            <table className="c-table">
              <thead>
                <tr><th scope="col">System</th><th scope="col">Result</th><th scope="col">Area</th><th scope="col"><span className="visually-hidden">Links</span></th></tr>
              </thead>
              <tbody>
                {projects.map((p) => {
                  const m = p.measures[0];
                  return (
                    <tr key={p.slug} className={p.status === "in progress" ? "is-live" : undefined}>
                      <td>
                        <Link className="t-title" href={`/projects/${p.slug}`}>{p.title}</Link>
                        <p className="t-sum">{p.summary}</p>
                      </td>
                      <td className="t-result">
                        {m ? (<>{m.value}{m.unit ? ` ${m.unit}` : ""}<span>{m.label}</span></>) : (<span>{p.status === "in progress" ? "In progress" : "Not measured yet"}</span>)}
                      </td>
                      <td className="t-meta">{p.areas.map((a) => AREAS[a]).join(", ")}<br />{p.stack.slice(0, 3).join(", ")}</td>
                      <td className="t-links">
                        <Link href={`/projects/${p.slug}`}>Details</Link>
                        {p.links.github && <> <span aria-hidden="true">&nbsp;&nbsp;</span><a href={p.links.github}>GitHub</a></>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="section--tight"><Link className="link" href="/projects">Filter by area, and see earlier work</Link></p>
          </div>
        </section>

        <section className="section" id="experience" aria-labelledby="c-exp-title">
          <div className="container">
            <div className="head"><h2 id="c-exp-title">Where I have shipped</h2></div>
            <div className="c-cv">
              <ol className="entries c-cv__main">
                {experience.map((e) => (
                  <li className="entry" key={e.org + e.role}>
                    <div className="entry__top">
                      <span className="entry__role">{e.role}, {e.org}</span>
                      <time className="when" dateTime={e.start}>{e.when}</time>
                    </div>
                    {e.line && <p>{e.line}</p>}
                  </li>
                ))}
              </ol>
              <div className="c-cv__side">
                <h3 className="side-title">Education</h3>
                <ul className="entries">
                  {education.map((ed) => (
                    <li className="entry" key={ed.id}>
                      <span className="entry__role">{ed.degree}</span>
                      <span>{ed.school}</span>
                      <time className="small muted" dateTime={ed.start}>{ed.when}</time>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="c-contact" id="contact" aria-labelledby="c-contact-title">
          <div className="container c-contact__grid">
            <h2 id="c-contact-title">Hiring for infrastructure, inference or backend?</h2>
            <div className="c-contact__side">
              <p>{site.availability}</p>
              <CopyEmail email={site.email} />
              <div className="actions">
                <a className="btn" href={site.resume}>Download résumé</a>
                <a className="btn btn--line" href={site.links.linkedin}>LinkedIn</a>
                <a className="btn btn--line" href={site.links.github}>GitHub</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
