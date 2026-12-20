import Link from "next/link";
import Figure from "./Figure";
import type { Project } from "@/lib/schema";
import { Steps, Impact, StackGroups } from "./ProjectDetails";

const STATE: Record<Project["status"], string> = { shipped: "Shipped", "in progress": "In progress", archived: "Archived" };

export function Measure({ value, unit }: { value: string; unit?: string }) {
  return (
    <span className="num">
      {value}
      {unit ? <span className="u">{unit}</span> : null}
    </span>
  );
}

export default function ProjectRow({ p }: { p: Project }) {
  return (
    <article className="proj" aria-labelledby={`t-${p.slug}`}>
      <div className="proj__fig ticks">
        <Figure name={p.figure} label={`Line figure for ${p.title}`} intensity={0.75} play />
      </div>
      <div className="proj__body">
        <p className="proj__state">{STATE[p.status]}{p.year ? `, ${p.year}` : ""}</p>
        <h3 className="proj__title" id={`t-${p.slug}`}>
          <Link href={`/projects/${p.slug}`}>{p.title}</Link>
        </h3>
        <p>{p.summary}</p>
        {p.measures.length > 0 && (
          <dl className="proj__measures">
            {p.measures.slice(0, 2).map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd><Measure value={m.value} unit={m.unit} /></dd>
              </div>
            ))}
          </dl>
        )}
        <p className="proj__stack">{p.stack.join(", ")}</p>
        {(p.purpose || p.architecture.length > 0) && (
          <details className="quick">
            <summary>Quick look: purpose, how it works, impact, stack</summary>
            <div className="quick__body">
              {p.purpose && <><h4>Why it exists</h4><p>{p.purpose}</p></>}
              {p.architecture.length > 0 && <><h4>How it works</h4><Steps steps={p.architecture} /></>}
              {p.impact.length > 0 && <><h4>Impact</h4><Impact items={p.impact} /></>}
              <h4>Tech stack</h4>
              <StackGroups p={p} />
            </div>
          </details>
        )}
        <div className="proj__links">
          <Link className="link" href={`/projects/${p.slug}`}>Read how it works</Link>
          {p.links.github && <a className="link" href={p.links.github}>Source on GitHub</a>}
          {p.links.demo && <a className="link" href={p.links.demo}>Live demo</a>}
        </div>
      </div>
    </article>
  );
}
