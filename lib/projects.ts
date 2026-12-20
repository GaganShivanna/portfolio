import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { projectSchema, type Project } from "./schema";

const DIR = path.join(process.cwd(), "content", "projects");

let cache: Project[] | null = null;

/** Every project file, validated, newest work first by `order`. Files starting with "_" are drafts and are skipped. */
export function getAllProjects(): Project[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".md") && !f.startsWith("_"));
  const projects = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(DIR, file), "utf8");
    const { data, content } = matter(raw);
    const parsed = projectSchema.safeParse(data);
    if (!parsed.success) {
      const issues = parsed.error.issues.map((i) => `  ${i.path.join(".") || "(root)"}: ${i.message}`).join("\n");
      throw new Error(`content/projects/${file} has invalid frontmatter:\n${issues}`);
    }
    // HTML comments are notes to yourself: never published
    const body = content.replace(/<!--[\s\S]*?-->/g, "").trim();
    const html = body ? (marked.parse(body, { async: false }) as string) : "";
    return { ...parsed.data, slug, html };
  });
  projects.sort((a, b) => a.order - b.order || (b.year ?? "").localeCompare(a.year ?? "") || a.title.localeCompare(b.title));
  cache = projects;
  return projects;
}

export const getFeatured = () => getAllProjects().filter((p) => p.featured && p.status !== "archived");
export const getCurrent = () => getAllProjects().filter((p) => p.status !== "archived");
export const getArchive = () => getAllProjects().filter((p) => p.status === "archived");
export const getProject = (slug: string) => getAllProjects().find((p) => p.slug === slug);
