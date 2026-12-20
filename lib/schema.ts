import { z } from "zod";

/**
 * The shape of one project file in /content/projects/<slug>.md.
 * Every field is checked at build time: a typo fails `npm run build`
 * with the file name and the field, instead of shipping a broken page.
 */

export const AREAS = {
  "ai-infra": "AI infrastructure",
  inference: "Inference and serving",
  distributed: "Distributed systems",
  backend: "Backend",
  agents: "Agent systems",
  ml: "Applied ML",
  web3: "Web3",
} as const;
export type Area = keyof typeof AREAS;

/** The 33 Hairline figures. Pick the one whose motion says what the project does. */
export const FIGURES = [
  "basket", "branches", "cabinet", "dish", "drawer", "elevator", "exploded", "format",
  "hub", "keyboard", "laptop", "lockers", "loupe", "padlock", "patch", "phone",
  "phosphor", "plot", "plug", "query", "rail", "rebuild", "relay", "riffle",
  "router", "settle", "sieve", "slow", "stack", "terminal", "terrain", "turntable", "vault",
] as const;
export type FigureName = (typeof FIGURES)[number];

const measure = z.object({
  /** The number as it should read: "19", "<50", "734 → 0.03". Only real, defensible results. */
  value: z.string().min(1),
  /** Unit shown a step smaller after the number: "s", "ms", "MiB". Optional. */
  unit: z.string().optional(),
  /** What the number measures, in a short sentence-case phrase. */
  label: z.string().min(1),
});
export type Measure = z.infer<typeof measure>;

export const projectSchema = z.object({
  title: z.string().min(1),
  /** One sentence, shown in lists and as the meta description. */
  summary: z.string().min(1).max(160),
  /** Leave out if unsure. Never guess a date. */
  year: z.union([z.number(), z.string()]).transform(String).optional(),
  /** When work started and ended, as YYYY-MM. `end: now` for ongoing work. Positions the span in the trace view. */
  start: z.string().regex(/^\d{4}-\d{2}$/).optional(),
  end: z.union([z.literal("now"), z.string().regex(/^\d{4}-\d{2}$/)]).optional(),
  /** true while start/end are a guess. The build lists every approximate date; fix them before deploying. */
  approx: z.boolean().default(false),
  status: z.enum(["shipped", "in progress", "archived"]).default("shipped"),
  /** Shown on the home page when true. Keep it to three or four. */
  featured: z.boolean().default(false),
  /** Lower comes first. Featured projects sort by this on the home page. */
  order: z.number().default(100),
  areas: z.array(z.enum(Object.keys(AREAS) as [Area, ...Area[]])).min(1),
  stack: z.array(z.string()).default([]),
  figure: z.enum(FIGURES).default("stack"),
  measures: z.array(measure).default([]),
  /** Why the project exists: the problem, in two sentences or so. */
  purpose: z.string().optional(),
  /** How it works, as ordered steps. */
  architecture: z.array(z.string()).default([]),
  /** What it achieved. Real outcomes only. */
  impact: z.array(z.string()).default([]),
  /** The stack grouped by layer, e.g. { Serving: [FastAPI, Redis] }. Falls back to `stack`. */
  stackGroups: z.record(z.string(), z.array(z.string())).optional(),
  links: z
    .object({
      github: z.string().url().optional(),
      demo: z.string().url().optional(),
      writeup: z.string().url().optional(),
    })
    .default({}),
});

export type ProjectMeta = z.infer<typeof projectSchema>;
export type Project = ProjectMeta & { slug: string; html: string };
