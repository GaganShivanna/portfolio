# Design system: Vantage, for an infrastructure portfolio

Dark blue-black paper, pale steel ink, one lime signal. Instrument-quiet: measured things, their units, hairlines that only mark their corners.

## Rules (keep these when you change anything)

1. Colours and fonts only through the tokens in `styles/tokens.css`. No hex values or `font-family` anywhere else.
2. Lime (`--color-accent`) means primary action, found or live. Never a heading, never a large fill.
3. One family: Geologica. Heads weight 300 with `"SHRP" 100` (sharpened corners), body 300. Numbers are tabular, units a step smaller in `--color-muted`.
4. No eyebrow labels above headings. No uppercase or letter-spaced labels. No `A · B · C` meta strings. No arrows glued to link text. No em dashes.
5. Every number is real. A project with no measured result shows none.
6. Frames are corner ticks (`.ticks`), never full boxes (inputs excepted). Radius 4px, pills 999px. No shadows, no glows, no gradients.
7. Hero: a head of 7 words or fewer, one sentence of 12 or fewer, two actions, all visible at 1280×800.
8. Motion: `transform` and `opacity` only, never `transition: all`. Everything has a `prefers-reduced-motion` fallback. Focus rings appear instantly.
9. Page container capped at 1440px; gutters grow at wide screens, grids do not gain columns.
