---
name: Litbang Intelligence
description: Minimalist monochrome research intelligence dashboard for HIMAIF Litbang 2027
colors:
  background-light: "#FFFFFF"
  background-secondary-light: "#FAFAFA"
  surface-light: "#F5F5F5"
  border-light: "#E5E5E5"
  text-primary-light: "#171717"
  text-secondary-light: "#737373"
  action-primary-light: "#171717"
  action-text-light: "#FFFFFF"
  background-dark: "#090909"
  background-secondary-dark: "#111111"
  surface-dark: "#171717"
  border-dark: "#292929"
  text-primary-dark: "#FAFAFA"
  text-secondary-dark: "#A3A3A3"
  action-primary-dark: "#FAFAFA"
  action-text-dark: "#090909"
typography:
  display:
    fontFamily: "Geist Sans, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Geist Sans, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Geist Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "Geist Sans, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.01em"
  mono:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
    fontFeature: "tnum"
rounded:
  sm: "4px"
  md: "8px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
motion:
  micro: "120ms"
  button: "180ms"
  layout: "280ms"
  page: "320ms"
  chart: "550ms"
  stagger: "45ms"
components:
  button-primary:
    backgroundColor: "{colors.action-primary-light}"
    textColor: "{colors.action-text-light}"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
  button-primary-dark:
    backgroundColor: "{colors.action-primary-dark}"
    textColor: "{colors.action-text-dark}"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
---

# Design System: Litbang Intelligence

## Overview

**Creative North Star: "The Editorial Notebook"**

A premium, monochromatic research intelligence application inspired by Swiss graphic design, Vercel, and Linear. Typography, spacing, composition, and actual research visualizations are the primary visual elements. No anime illustrations, decorative hero images, music players, stock photos, excessive rounded cards, gradient text, glassmorphism, glowing borders, or meaningless decorative badges.

**Key Characteristics:**
- Monochromatic palette (light and dark modes)
- Swiss typography with Geist Sans and Geist Mono
- Precise alignment and strong visual hierarchy
- High information density with excellent whitespace
- Editorial composition
- Functional, restrained animation
- Accessible data visualization

## Colors

Monochromatic light and dark themes with accessible semantic accent colors used sparingly for warnings, errors, success states, and distinct data series.

### Neutral
- **Background** (#FFFFFF light / #090909 dark): Page base
- **Secondary Background** (#FAFAFA light / #111111 dark): Subtle section separation
- **Surface** (#F5F5F5 light / #171717 dark): Cards and elevated containers
- **Border** (#E5E5E5 light / #292929 dark): Dividers and input borders
- **Primary Text** (#171717 light / #FAFAFA dark): Headings and primary content
- **Secondary Text** (#737373 light / #A3A3A3 dark): Captions, labels, metadata
- **Primary Action** (#171717 light / #FAFAFA dark): Button fills
- **Primary Action Text** (#FFFFFF light / #090909 dark): Button labels

## Typography

Geist Sans for all UI and display text; Geist Mono for tabular numerical data and code-like labels.

- Strong but restrained headlines (max 2.5rem display)
- Tabular numerical typography for data columns and metrics
- Clear chart labels
- Consistent font weights (400 body, 500 labels, 600 headlines)
- Responsive font scaling
- Comfortable line heights (1.6 body, 1.2 display)

## Layout

Desktop: collapsible sidebar, compact top navigation, responsive analytical workspace, asymmetric grid where meaningful, flexible chart sections, thin borders, well-structured research tables.
Mobile: compact top navigation, accessible navigation drawer, responsive metric layout, touch-friendly controls, horizontally scrollable tables, no page-level horizontal overflow.

Breakpoints: 320, 375, 390, 768, 1024, 1440, 1920px.

## Elevation & Depth

Flat with tonal layering. No drop shadows, no glow effects, no glassmorphism. Separation achieved through borders and subtle surface value differences only.

## Shapes

Conservative radii: 4px (sm) and 8px (md) only. No pill-shaped elements as primary components. No excessive rounding.

## Components

No generic SaaS card grids. Components derive from research content structure: tables, charts, filters, navigation, presentation slides. Each component has light and dark variants defined by CSS variables.

## Do's and Don'ts

Do:
- Use typography, spacing, and composition as primary visual elements
- Center all tokens in CSS variables
- Respect prefers-reduced-motion
- Show actual data from the supplied research dashboard
- Preserve participant privacy (aggregates only)

Don't:
- Use anime illustrations, decorative hero images, or stock photos
- Use gradient text, glassmorphism, or glowing borders
- Use excessive rounded cards or meaningless decorative badges
- Fabricate metrics or expose private participant information
- Animate inaccurate data values or change visualization meaning
