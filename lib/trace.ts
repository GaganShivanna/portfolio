import { getAllProjects } from "./projects";
import { AREAS, type Area } from "./schema";
import { site, experience, education, wins } from "@/content/site";
import type { Stop } from "./trace-scale";

/**
 * Turns everything in /content into one trace: groups of lanes holding spans (things with a
 * duration) and instants (wins). Positions are months since the trace's first month.
 */

export type Kind = "project" | "archive" | "work" | "school" | "win" | "next";
export type Arg = { k: string; v: string; u?: string; href?: string };
export type Span = {
  id: string;
  kind: Kind;
  label: string;
  sub?: string;
  area?: Area;
  start: number; // month index
  end: number; // month index (exclusive); equal to start for an instant
  open: boolean; // still running
  future: boolean; // starts after now
  approx: boolean;
  when: string;
  title: string;
  summary?: string;
  args: Arg[];
  href?: string; // full page
  links: { label: string; href: string }[];
};
export type Group = { id: string; name: string; lanes: Span[][] };
export type TraceData = { t0: number; t1: number; now: number; stops: Stop[]; years: { y: number; at: number }[]; groups: Group[]; areas: [Area, string][] };

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const toM = (ym: string) => { const [y, m] = ym.split("-").map(Number); return y * 12 + (m - 1); };
const fmt = (m: number) => `${MONTHS[m % 12]} ${Math.floor(m / 12)}`;

/** Greedy packing: put each span in the first lane where it doesn't overlap. */
function pack(spans: Span[], minDur = 1): Span[][] {
  const lanes: Span[][] = [];
  const endOf = (x: Span) => Math.max(x.end, x.start + minDur);
  for (const s of [...spans].sort((a, b) => a.start - b.start)) {
    const lane = lanes.find((l) => endOf(l[l.length - 1]) <= s.start);
    if (lane) lane.push(s); else lanes.push([s]);
  }
  return lanes;
}

export function buildTrace(): TraceData {
  const d = new Date();
  const now = d.getFullYear() * 12 + d.getMonth() + 0.6;
  const all = getAllProjects();
  const approxList: string[] = [];

  const projectSpan = (p: (typeof all)[number]): Span | null => {
    if (!p.start) return null;
    const s = toM(p.start);
    const open = p.end === "now" || !p.end;
    const e = open ? now : toM(p.end!) + 1;
    if (p.approx) approxList.push(`content/projects/${p.slug}.md`);
    return {
      id: p.slug,
      kind: p.status === "archived" ? "archive" : "project",
      label: p.title,
      sub: p.measures[0] ? `${p.measures[0].value}${p.measures[0].unit ? " " + p.measures[0].unit : ""}` : p.status === "in progress" ? "in progress" : undefined,
      area: p.areas[0],
      start: s, end: e, open, future: false, approx: p.approx,
      when: `${fmt(s)} to ${open ? "now" : fmt(toM(p.end!))}`,
      title: p.title,
      summary: p.summary,
      args: [
        ...p.measures.map((m) => ({ k: m.label, v: m.value, u: m.unit })),
        { k: "status", v: p.status },
        { k: "areas", v: p.areas.map((a) => AREAS[a]).join(", ") },
        ...(p.stack.length ? [{ k: "stack", v: p.stack.join(", ") }] : []),
      ],
      href: `/projects/${p.slug}`,
      links: [
        { label: "Read how it works", href: `/projects/${p.slug}` },
        ...(p.links.github ? [{ label: "Source on GitHub", href: p.links.github }] : []),
        ...(p.links.demo ? [{ label: "Live demo", href: p.links.demo }] : []),
      ],
    };
  };

  const current = all.filter((p) => p.status !== "archived").map(projectSpan).filter(Boolean) as Span[];
  const archive = all.filter((p) => p.status === "archived").map(projectSpan).filter(Boolean) as Span[];

  const work: Span[] = experience.map((e, i) => {
    const s = toM(e.start);
    const open = e.end === "now" || !e.end;
    const en = open ? now : toM(e.end) + 1;
    return {
      id: `work-${i}`, kind: "work", label: e.short ?? e.org, sub: e.role, start: s, end: en, open, future: false, approx: false,
      when: e.when, title: `${e.role}, ${e.org}`, summary: e.line || undefined, args: [], links: [],
    };
  });

  const schools: Span[] = education.map((ed) => {
    const s0 = toM(ed.start), e0 = toM(ed.end) + 1;
    return {
      id: ed.id, kind: "school", label: ed.short, sub: ed.degree, start: s0, end: e0, open: e0 > now, future: false, approx: false,
      when: ed.when, title: `${ed.degree}, ${ed.school}`, args: [], links: [],
    };
  });

  const winSpans: Span[] = wins.map((w, i) => {
    if (w.approx) approxList.push(`content/site.ts: wins[${i}] date`);
    const at = toM(w.date) + 0.5;
    return {
      id: `win-${i}`, kind: "win", label: w.title.split(",")[0], sub: `${w.figure} ${w.unit}`, start: at, end: at, open: false, future: false, approx: w.approx,
      when: w.year || "Date to confirm", title: w.title, summary: w.detail, args: [{ k: "result", v: w.figure, u: w.unit }], links: [],
    };
  });

  const gradM = toM(education[0].end);
  const next: Span = {
    id: "next", kind: "next", label: "Your team", sub: "new-grad role", start: gradM, end: gradM + 8, open: true, future: true, approx: false,
    when: `From ${fmt(gradM)}`, title: "The next span: your team", summary: site.availability, args: [],
    links: [{ label: "Email me", href: `mailto:${site.email}` }, { label: "Download résumé", href: site.resume }, { label: "LinkedIn", href: site.links.linkedin }],
  };

  if (approxList.length && process.env.NODE_ENV === "production") {
    console.warn(`\n[trace] ${approxList.length} approximate dates, fix before deploying:\n  ${approxList.join("\n  ")}\n`);
  }

  const groups: Group[] = [
    { id: "next", name: "next", lanes: [[next]] },
    { id: "systems", name: "systems", lanes: pack(current) },
    { id: "wins", name: "wins", lanes: winSpans.sort((a, b) => a.start - b.start).map((w) => [w]) },
    { id: "work", name: "work", lanes: pack(work) },
    { id: "school", name: "school", lanes: pack(schools) },
    { id: "earlier", name: "earlier", lanes: pack(archive, 9) },
  ].filter((g) => g.lanes.some((l) => l.length));

  const starts = groups.flatMap((g) => g.lanes.flat().map((s) => s.start));
  const t0 = Math.min(...starts) - 1;
  const t1 = next.end;
  const years: { y: number; at: number }[] = [];
  for (let y = Math.ceil(t0 / 12); y * 12 < t1 - 2; y++) years.push({ y, at: y * 12 });
  // width per year grows with how much happened in it
  const spans = groups.flatMap((g) => g.lanes.flat());
  const edges = [...new Set([t0, ...years.map((y) => y.at).filter((m) => m > t0), Math.floor(now), t1])].sort((a, b) => a - b);
  const weights = edges.slice(1).map((b, i) => {
    const a = edges[i];
    const live = (s: Span) => s.start < b && Math.max(s.end, s.start + 1) > a;
    const busy = spans.filter((s) => live(s) && (s.kind === "project" || s.kind === "work" || s.kind === "win")).length + 0.5 * spans.filter((s) => live(s) && s.kind === "archive").length;
    if (a >= Math.floor(now)) return ((b - a) / 12) * 2.2; // the future holds the open span: give it room
    return ((b - a) / 12) * (0.35 + Math.min(busy, 8) * 0.45);
  });
  const total = weights.reduce((x, y) => x + y, 0);
  let acc = 0;
  const stops: Stop[] = [{ m: t0, x: 0 }];
  weights.forEach((w, i) => { acc += w; stops.push({ m: edges[i + 1], x: (acc / total) * 100 }); });
  const used = new Set(current.concat(archive).map((s) => s.area!).filter(Boolean));
  const areas = (Object.entries(AREAS) as [Area, string][]).filter(([k]) => used.has(k));
  return { t0, t1, now, stops, years, groups, areas };
}
