# For coding agents

Read `DESIGN.md` before touching styles. Content changes never need code changes.

- Add a project: `npm run new:project -- <slug> "<Title>"`, then edit `content/projects/<slug>.md`. Schema in `lib/schema.ts`.
- Never invent a metric, date, link or claim. If the owner has not given it, leave the field out or put an HTML comment `<!-- Add: ... -->` in the body.
- Non-project copy is in `content/site.ts`.
- New visual components: use the tokens in `styles/tokens.css`; add styles to `styles/site.css`. Keep the stamp lines at the top of that file.
- Verify with `npm run build` (validates every project file) and, if Hallmark is installed, its `sloplint.mjs --url`.
