# Litbang Intelligence — Agent Guidelines

## Project Overview

Minimalist monochrome research intelligence dashboard for HIMAIF Litbang 2027. Built with Next.js App Router, TypeScript strict mode, Tailwind CSS, Motion for React, Recharts, Lucide Icons, and next-themes. Vercel deployment status is recorded in HANDOFF.md.

## Design Direction

**Minimalist Monochrome Motion Dashboard** — Swiss graphic design inspiration (Vercel, Linear). Monochromatic palette, editorial composition, functional animation. No anime, no decorative hero images, no music players, no stock photos, no excessive rounded cards, no gradient text, no glassmorphism, no glowing borders, no meaningless badges.

## Installed Skills (Load Before Working)

- **ui-ux-pro-max** — UI/UX design intelligence, color/typography/motion guidance, accessibility rules
- **frontend-design** — Distinctive visual identity, avoiding AI slop defaults
- **impeccable** — Design direction contract, craft floor, new-work workflow, PRODUCT.md/DESIGN.md
- **playwright-cli** — Browser automation, screenshot testing at 390/768/1440/1920px
- **vercel-react-best-practices** — Next.js performance optimization
- **vercel-composition-patterns** — React composition patterns, compound components
- **web-design-guidelines** — Vercel Web Interface Guidelines compliance review

Do not use unavailable skills (design-taste-frontend is unavailable).

## Key Files

- `PRODUCT.md` — Product truth (impeccable init schema)
- `DESIGN.md` — Design system tokens and rules (design.md format spec)
- `IMPLEMENTATION_PLAN.md` — Phase-by-phase build plan
- `HANDOFF.md` — Implementation readiness documentation
- `design_reference/html_reference/LITBANG_Intelligence_2027.html` — Source research data (do not modify)

## Design Tokens (Centralized CSS Variables)

Light mode: bg #FFFFFF, surface #F5F5F5, border #E5E5E5, text #171717, muted #737373, action #171717, action text #FFFFFF
Dark mode: bg #090909, surface #171717, border #292929, text #FAFAFA, muted #A3A3A3, action #FAFAFA, action text #090909

Typography: Geist Sans (UI/display), Geist Mono (tabular data). Display 2.5rem, headline 1.5rem, body 1rem, label 0.875rem, mono 0.875rem tabular-nums.

## Anti-Slop Rules

Reject: generic SaaS card grids, excessive card nesting, repetitive cards without hierarchy, meaningless icons, excessive pills/badges, arbitrary gradients, oversized heroes, unnecessary visual effects, inconsistent spacing, poor mobile layouts, fake interactions, decorative distractions.

Required: evidence-backed findings, privacy-safe aggregates, accessible charts (WCAG AA), theme-aware styling, respects prefers-reduced-motion.

## Testing Pipeline

Use Playwright CLI to capture screenshots at 390, 768, 1440, 1920px in both light and dark modes. At least three design review and refinement passes. Never claim a test passed unless screenshots were actually captured and inspected.

## Vercel Compatibility

Next.js App Router, static export compatible, no backend dependencies, no paid APIs, no databases.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
