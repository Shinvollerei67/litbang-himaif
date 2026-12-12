# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js App Router, TypeScript strict mode, Tailwind CSS, Motion for React, Recharts, Lucide Icons, next-themes. Target host: Vercel.

## Users

Primary: HIMAIF Litbang (research & development) members, university administration, and seminar organizers evaluating the Seminar Flutter Experience 2026.
Secondary: Prospective participants and stakeholders reviewing 2026 findings and 2027 planning.

## Product Purpose

A research intelligence dashboard presenting evidence-based evaluation of the Seminar Flutter Experience 2026, covering registration, attendance, audience segmentation, feedback intelligence, strategic planning, data integrity audit, and an interactive presentation mode. Success means HIMAIF can compare 2027 activities consistently against 2026 baselines using verified, privacy-safe aggregate data.

## Positioning

Privacy-safe research intelligence: raw participant identifiers (name, NIM, email, WA) are not stored; only aggregates are shown. Every finding carries supporting evidence, interpretation, limitations, and actionable recommendations. No fabricated metrics.

## Operating Context

Web application accessed on desktop and mobile browsers. Used during research review meetings, strategic planning sessions, and public presentation of findings (13 December 2026 meeting). Print/PDF export supported for physical distribution.

## Capabilities and Constraints

Capabilities:
- Executive Overview, Audience Intelligence, Attendance Analysis, Feedback Intelligence, Research Findings, Statistical Analysis, Strategic Planning, KPI Simulator, Data Integrity Audit, Research Methodology, Interactive Presentation Mode
- Aggregate CSV export
- Print and PDF support
- Light and dark themes
- Responsive breakpoints: 320, 375, 390, 768, 1024, 1440, 1920px

Constraints:
- Static privacy-safe research datasets only; no database, backend service, or paid API
- No fabricated metrics or private participant information
- All data sourced from the supplied HTML research dashboard (LITBANG_Intelligence_2027.html)
- Vercel deployment compatibility required

## Brand Commitments

Name: Litbang. Secondary name: LITBANG Intelligence. Description: HIMAIF Research & Development 2027.

## Evidence on Hand

Source: `design_reference/html_reference/LITBANG_Intelligence_2027.html` — three tabs (registration 93 rows, attendance 93 rows, feedback 64 rows) from LitbangGen7 Seminar Flutter Experience spreadsheet, read 12 December 2026. Counts and ratings cross-checked against the spreadsheet on 13 December 2026. Source data was not modified.

## Product Principles

1. Privacy-first: only aggregate data is shown; no raw participant identifiers stored.
2. Evidence-backed: every finding includes supporting evidence, interpretation, limitations, and recommendations.
3. Minimalist monochrome: typography, spacing, composition, and actual research visualizations are the primary visual elements.
4. Accessible: WCAG AA contrast, keyboard navigation, reduced-motion support, theme-aware charts.

## Accessibility & Inclusion

WCAG AA target: 4.5:1 contrast for normal text, visible focus states, keyboard navigation, reduced-motion preference respected, screen-reader friendly charts and tables.
