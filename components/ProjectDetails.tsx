import type { Project } from "@/lib/schema";

/** The structured part of a project: why, how, impact, stack. Used on project pages and in the home page's quick look. */
export function stackGroupsOf(p: Project): [string, string[]][] {
  return p.stackGroups && Object.keys(p.stackGroups).length ? Object.entries(p.stackGroups) : p.stack.length ? [["Stack", p.stack]] : [];
}

export function Steps({ steps }: { steps: string[] }) {
  return (
    <ol className="steps">
      {steps.map((s, i) => (
        <li key={i}><span className="steps__n num" aria-hidden="true">{i + 1}</span><span>{s}</span></li>
      ))}
    </ol>
  );
}

export function Impact({ items }: { items: string[] }) {
  return <ul className="impact">{items.map((s) => <li key={s}>{s}</li>)}</ul>;
}

export function StackGroups({ p }: { p: Project }) {
  const groups = stackGroupsOf(p);
  if (!groups.length) return null;
  return (
    <dl className="stackg">
      {groups.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v.map((t) => <span className="tag" key={t}>{t}</span>)}</dd>
        </div>
      ))}
    </dl>
  );
}
