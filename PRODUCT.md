# PRODUCT.md

> Written by Claude from Bashar's own instructions in the build conversation and from the repo.
> Every line is **inferred, not interviewed**: correct anything that is wrong.

## Platform
web

## Stack
React 19 + Vite 8, plain CSS (`src/styles/tokens.css`, `src/App.css`), three.js for the hero,
a 2D canvas for the page background. Deployed on Vercel (`bashar-my-portfolio.vercel.app`).
Playwright visual test in `tests/visual.spec.js`.

## Users
Hiring managers, technical recruiters and engineering leads screening an early-career
ML / AI engineer. They skim on a laptop between other candidates, sometimes on a phone from a
LinkedIn or résumé link, and give the page well under two minutes.

## Product Purpose
Get Bashar Ibrahem hired into a full-time ML / AI Engineer role (remote or on-site) by showing
shipped, verifiable work: winner or finalist in four AI hackathons (three builds shown), production ML projects, certificates, the Mercor AI-training contract and
industry experience.

## Positioning
An engineer who builds AI agents and ML systems that hold up in production, proven by hackathon
results at Google, Experian and Microsoft events rather than by claims.

## Operating Context
Mode: **Experience** for the hero (the 3D portrait leads), **Read** for the rest (projects,
experience and certificates must scan fast). One main action: email Bashar. Secondary: open the
résumé PDF, open a live demo or the code.

## Capabilities and Constraints
- Content is factual and comes from the résumé PDF in `public/`; never invent figures or claims.
- Certificate data and images stay exactly as they are.
- Commit, push and deploy only when Bashar says so.

## Brand Commitments (pinned by Bashar)
- Palette "Ink + Signal Amber": warm near-black, warm white, one amber signal colour.
- The hero is the 3D particle portrait rendered from Bashar's photo, unchanged.
- An orbiting 3D ember disc (matching the hero halo) is the background of every section after
  the hero, and never covers the hero.
- Hackathon builds come first, with their event photos; older projects sit in a compact list.

## Evidence on Hand
Hackathon event photos, the résumé PDF, 7 certificate images (including 2 KodeKloud), GitHub
repos for most projects, live demos for the hackathon builds.

## Product Principles
1. Proof over adjectives: every claim is a demo, a repo, a figure from the résumé or a certificate.
2. The work leads, the interface recedes.
3. Nothing appears twice.

## Accessibility & Inclusion
WCAG AA contrast, keyboard-reachable controls, visible focus, alt text on every photo,
`prefers-reduced-motion` stops the hero and background animation (one still frame).
