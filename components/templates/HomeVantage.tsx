import Link from "next/link";
import { Nav, Footer } from "@/components/Chrome";
import ClusterScan from "@/components/ClusterScan";
import ProjectRow, { Measure } from "@/components/ProjectRow";
import { getAllProjects, getFeatured } from "@/lib/projects";
import { site, focus, experience, education, wins } from "@/content/site";

export default function HomeVantage() {
  const featured = getFeatured();
  const [lead, ...rest] = wins;
  const all = getAllProjects();
  const byslug = Object.fromEntries(all.map((p) => [p.slug, p]));
  // every measured result across current work, in project order
  const ledger = all
    .filter((p) => p.status !== "archived")
    .flatMap((p) => p.measures.map((m) => ({ ...m, project: p })));

  return (
    <>
      <Nav />
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero__grid">
            <div className="hero__text">
              <h1 id="hero-title">{site.hero.headline}</h1>
              <p className="lead">{site.hero.lede}</p>
              <div className="actions">
                <a className="btn" href={site.resume}>Download résumé</a>
                <a className="btn btn--line" href={`mailto:${site.email}`}>Email me</a>
              </div>
            </div>
            <div className="hero__scan">
              <ClusterScan label="Diagram of Aegis at work: a health sweep passes over four racks of training workers, finds one that stopped responding, and on the next pass shows it back from its last checkpoint." />
            </div>
          </div>
        </section>

        <section className="wins-band" id="wins" aria-labelledby="wins-title">
          <div className="container wins-band__grid">
            <div className="wins-lead">
              <p className="wins-lead__fig num">{lead.figure}<span className="u">{lead.unit}</span></p>
              <h2 id="wins-title">Beat {lead.figure} teams to win the Smart India Hackathon.</h2>
              <p className="muted">Grand Finale winner. {lead.detail}{lead.year ? `, ${lead.year}` : ""}.</p>
            </div>
            <ul className="wins-rest">
              {rest.map((w) => (
                <li className="win ticks" key={w.title}>
                  <p className="win__fig num">{w.figure}<span className="u">{w.unit}</span></p>
                  <h3>{w.title}</h3>
                  <p className="small muted">{w.detail}{w.year ? `, ${w.year}` : ""}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section section--tight" id="focus" aria-labelledby="focus-title">
          <div className="container">
            <div className="head">
              <h2 id="focus-title">Four problems I keep choosing</h2>
              <p>Under the model, and around it.</p>
            </div>
            <ul className="rows">
              {focus.map((f) => (
                <li className="row" key={f.title}>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                  <div className="tags">
                    <span>{f.stack.join(", ")}</span>
                    <span>
                      {f.projects.filter((s) => byslug[s]).map((s, i) => (
                        <span key={s}>
                          {i > 0 ? ", " : ""}
                          <Link className="link" href={`/projects/${s}`}>{byslug[s].title}</Link>
                        </span>
                      ))}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section" id="work" aria-labelledby="work-title">
          <div className="container">
            <div className="head">
              <h2 id="work-title">Selected systems</h2>
              <p>Every number on this site came from a real run. Where there is no number yet, there is none.</p>
            </div>
            <div className="work">
              {featured.map((p) => <ProjectRow key={p.slug} p={p} />)}
            </div>
            <p className="section--tight">
              <Link className="link" href="/projects">See all {all.length} projects, including the archive</Link>
            </p>
          </div>
        </section>



        {ledger.length > 0 && (
          <section className="section--band" id="numbers" aria-labelledby="numbers-title">
            <div className="container">
              <div className="head">
                <h2 id="numbers-title">The numbers, with their sources</h2>
                <p>Each result links back to the project that produced it.</p>
              </div>
              <table className="ledger">
                <thead>
                  <tr><th scope="col">Result</th><th scope="col">What was measured</th><th scope="col">Project</th></tr>
                </thead>
                <tbody>
                  {ledger.map((m) => (
                    <tr key={m.project.slug + m.label}>
                      <td className="num"><Measure value={m.value} unit={m.unit} /></td>
                      <td>{m.label}</td>
                      <td><Link href={`/projects/${m.project.slug}`}>{m.project.title}</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <section className="section" id="experience" aria-labelledby="exp-title">
          <div className="container">
            <div className="head">
              <h2 id="exp-title">Where I have shipped</h2>
            </div>
            <div className="cv">
              <div className="cv__main">
                <ol className="entries">
                  {experience.map((e) => (
                    <li className="entry" key={e.org + e.role}>
                      <div className="entry__top">
                        <span className="entry__role">{e.role}, {e.org}</span>
                        <time dateTime={e.start}>{e.when}</time>
                      </div>
                      {e.line && <p>{e.line}</p>}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="cv__side">
                <div>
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
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="container contact__grid">
            <h2 id="contact-title">Hiring for infrastructure, inference or backend?</h2>
            <div className="contact__side">
              <p>{site.availability}</p>
              <a className="contact__mail link" href={`mailto:${site.email}`}>{site.email}</a>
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
