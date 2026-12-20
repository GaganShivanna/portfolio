# gagan-portfolio

Next.js 15 (App Router) + TypeScript. Every page is static. Projects are Markdown files.

```sh
npm install
npm run dev            # http://localhost:3000
npm run build          # fails loudly if any project file is malformed
```

**Before deploying:** copy your résumé to `public/Gagan_Shivanna_Resume.pdf` (the nav, hero and contact buttons link there).

Deploy: push to GitHub and import into Vercel (zero config). For any other static host, `STATIC_EXPORT=1 npm run build` writes `out/`.

## Designs

The default is **Trace**: your career as one distributed trace. Groups are processes (systems, wins, work, school, earlier, next), every role, project and win is a span, and clicking a span opens its details below. The last span, "Your team", starts at graduation and holds the contact actions. Search filters spans (press `/`), the legend shows one area at a time, and `#span=<id>` in the URL opens a span directly. Years with more going on get more width automatically, so recent work stays readable as you add projects.

Two earlier designs stay in the codebase: **Vantage** (dark, point cloud) and **Cobalt** (light, engineering doc). Preview them at `/trace`, `/vantage` and `/cobalt` (not indexed). Switch the whole site with `template` in `content/site.ts`.

**Dates.** The trace needs `start`/`end` on every project and a `date` on every win. Where I guessed, the file says `approx: true` and the span gets a dashed edge. `npm run build` prints the list of guessed dates; replace them with real months and set `approx: false`.

## Adding a project

```sh
npm run new:project -- kv-cache-serving "KV-cache aware serving"
```

That copies `content/projects/_template.md` to `content/projects/kv-cache-serving.md`. Fill in the frontmatter and write the body in Markdown. It appears on `/projects` and gets its own page at `/projects/kv-cache-serving`.

| Field | What it does |
| --- | --- |
| `title`, `summary` | Name and one sentence (≤160 chars, used as the meta description) |
| `status` | `shipped`, `in progress` or `archived` (archived goes to the "Earlier work" table) |
| `featured` | `true` puts it in "Selected systems" on the home page. Keep 3 or 4 |
| `order` | Lower comes first |
| `areas` | `ai-infra`, `inference`, `distributed`, `backend`, `ml`, `web3`. Drives the filter chips on `/projects`. Add new ones in `lib/schema.ts` |
| `figure` | Which Hairline figure represents it (list below) |
| `measures` | Real results only. Each one also appears in the home page's "numbers" ledger, linked back to the project |
| `links` | `github`, `demo`, `writeup` (all optional) |
| `year` | Optional. Leave it out rather than guess |

Hairline figures: basket, branches, cabinet, dish, drawer, elevator, exploded, format, hub, keyboard, laptop, lockers, loupe, padlock, patch, phone, phosphor, plot, plug, query, rail, rebuild, relay, riffle, router, settle, sieve, slow, stack, terminal, terrain, turntable, vault. Preview them at https://hairline.lucasmarkes.com.

Files starting with `_` are never published, so `_my-draft.md` is a safe place to work.

## Everything else

- `content/site.ts`: hero copy, availability, the three focus areas, experience, education, recognition, links.
- `styles/tokens.css`: every colour, font, size and space. Change the look here, not in `site.css`.
- `styles/site.css`: layout and components. Its first lines are the Hallmark stamp and waivers.
- `components/ClusterScan.tsx`: the hero's point-cloud scan of four racks (a diagram of what Aegis does).
- `DESIGN.md`: the design rules, for you and for coding agents. `AGENTS.md`: how an agent should add or edit content.

## Design sources

- **Hallmark** (nutlope/hallmark): theme *Vantage* was dealt by its theme script and the CSS follows its Floor rules (tokens only, no eyebrows, no invented metrics, focus states, reduced motion). Re-check with `node <hallmark>/scripts/sloplint.mjs styles/site.css --url http://localhost:3000/`.
- **Hairline** (`@lucasmarkes/hairline`): one line figure per project, themed from the tokens.
- **21st.dev**: components can be pulled in with `npm i -g @21st-dev/cli && 21st login && 21st add <component>`. Restyle anything you add with the tokens in `styles/tokens.css` so it matches.
- **Astryx** (Meta): its idea that a design system should be readable by agents is why this repo ships `DESIGN.md` and `AGENTS.md`.
