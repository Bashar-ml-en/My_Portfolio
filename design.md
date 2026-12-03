# DESIGN.md — Ink + Signal Amber

The portfolio's visual system as built. Tokens live in `src/styles/tokens.css`; the latest
layers of `src/App.css` (v3 "Ink + Signal Amber", v4 rhythm, v5 spacing roles, v6 audit pass)
override the older blocks above them.

## World
A warm, dark workroom lit by one signal colour. Ink-black surfaces, paper-warm text, amber only
where something matters: the primary action, the focus ring, the active nav link, key figures.
The 3D portrait leads the first screen; an orbiting ember disc, the hero halo scaled to the
page, sits behind every section after it.

## Colour
| Role | Token | Value |
|---|---|---|
| Page | `--surface-base` | `#0B0B0C` |
| Raised | `--surface-dim` / `--surface-container` | `#121214` / `#18181B` |
| Text | `--text-primary` | `#F3EFE7` |
| Supporting text | `--text-secondary` / `--text-muted` | `#B4AFA6` / `#8E8A82` |
| Signal | `--primary-accent` | `#FF8A3D` |
| Signal wash | `--accent-soft` | `rgba(255,138,61,0.12)` |
| Verified / available only | `--accent-green` | `#4ADE80` |
| Hairlines | borders | `rgba(243,239,231,0.08)`, `0.16` on hover |

One accent. No gradient text, no glass, no glow halos, no cyan (the Playwright test fails on it).
Selection, caret and scrollbar are themed from this palette.

## Type
- **Schibsted Grotesk** (400–800): headings and body. Chosen over Geist after Impeccable flagged
  Geist as an overused default.
- **Instrument Serif**, roman only: the accent words in the hero and contact headlines, in amber.
  Never italic (Impeccable: italic-serif display is the AI-landing-page cliché).
- **Geist Mono**: data, figures, pipeline steps and dates only, never as "technical" costume.
- Body 16 → 17px (`--text-body`), line-height 1.6–1.7, measure ≤ 65ch.
- Floor: 12px for any label, 11px only for uppercase mono meta. Headings `text-wrap: balance`,
  paragraphs `text-wrap: pretty`.

## Spacing
Role tokens on an 8pt base: `--stack-tight`, `--card-pad` (16→24), `--grid-gap` (16→32),
`--heading-gap`, `--section-space` (56→96). More space above a heading than below it.
Short rows centre (certificates: 4 + 3 on desktop) instead of leaving an orphan card.

## Components
- Cards: one level only, hairline border, no nested boxes; groups inside a card use dividers.
- No eyebrow or kicker labels above headings; the heading names the thing.
- Buttons: one solid amber primary per screen, outline secondary.
- Hackathon stories: photo + interactive pipeline on one side, story on the other, alternating.
- More projects: a compact list (name, one line, stack, arrow), not cards.

## Motion
- Hero: particle portrait assembles once, then follows the cursor.
- Background: orbiting disc after the hero; scroll spins it, cursor leans it; fades in only once
  the hero has left most of the viewport.
- Hover: small lifts and colour steps. Everything stops under `prefers-reduced-motion`.

## Skills and checks
| Skill | How it is used |
|---|---|
| Impeccable | `detect` on the built page; craft floor for every edit; PRODUCT.md holds product truth |
| Taste (design-taste-frontend) | `copy-lint` on the rendered copy, `consistency.mjs` for layout; effects waived per the brief |
| awesome-design-md | Benchmark only (Raycast, Warp, Mistral): body size and caption floor; nothing copied |
| img2threejs | Reviewed, not applied: it rebuilds objects as procedural models, while the hero must stay the photo-based portrait |
| Playwright | `npx playwright test`: hero, hackathons, 7 whole certificates, no cyan, no overflow, no errors |
