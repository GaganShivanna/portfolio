---
# Copied by `npm run new:project`. Files starting with "_" are never published.
title: Project name
# One sentence, under 160 characters. Shown in lists and as the page description.
summary: What it does, for whom, in one line.
start: 2027-01          # YYYY-MM, positions the span in the trace view
end: now                # YYYY-MM or now
approx: false           # true while dates are a guess
# year: 2027            # leave out if unsure
status: in progress     # shipped | in progress | archived
featured: false         # true puts it on the home page (keep it to three or four)
order: 50               # lower comes first
areas: [ai-infra]       # any of: ai-infra, inference, agents, distributed, backend, ml, web3
stack: [Python]
figure: stack           # a Hairline figure: see README for the list of 33
measures: []            # only real results, e.g.
# measures:
#   - { value: "38", unit: "ms", label: "p95 time to first token at batch 8" }
links: {}
purpose: "Why it exists: the problem, in a sentence or two."
architecture:            # how it works, as ordered steps
  - "First step"
  - "Second step"
impact: []               # real outcomes, e.g. - "p95 latency down from 120 ms to 38 ms"
stackGroups:             # optional; groups `stack` by layer
  "Serving": ["FastAPI", "Redis"]
# links:
#   github: https://github.com/GaganShivanna/...
#   demo: https://...
---

<!-- Anything below the frontmatter is extra notes, shown under the structured sections. HTML comments like this one are never published. -->
