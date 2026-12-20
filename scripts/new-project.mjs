#!/usr/bin/env node
// Usage: npm run new:project -- <slug> "Project title"
import fs from "node:fs";
import path from "node:path";

const [slug, ...titleParts] = process.argv.slice(2);
if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.error('Usage: npm run new:project -- <kebab-case-slug> "Project title"');
  process.exit(1);
}
const dir = path.join(process.cwd(), "content", "projects");
const out = path.join(dir, `${slug}.md`);
if (fs.existsSync(out)) {
  console.error(`content/projects/${slug}.md already exists`);
  process.exit(1);
}
let text = fs.readFileSync(path.join(dir, "_template.md"), "utf8");
text = text.replace(/^# Copied by.*\n/m, "");
if (titleParts.length) text = text.replace(/^title: .*$/m, `title: ${titleParts.join(" ")}`);
fs.writeFileSync(out, text);
console.log(`Created content/projects/${slug}.md. Fill it in, then run npm run dev and open /projects/${slug}`);
