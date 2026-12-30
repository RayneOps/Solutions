---
name: "RayneOps Editorial & Precision System"
description: "An editorial, architectural design system for RayneOps combining warm ivory surfaces, deep midnight navy authority, muted champagne gold accents, and restrained emerald status cues."
---

## Overview

RayneOps is a founder-led technology and research initiative engaging the UAE real estate industry. The interface balances the editorial poise of Apple and modern architecture publications with the structural clarity of Linear and Stripe. Generous warm ivory whitespace, crisp hairline dividers, and deep midnight navy anchors communicate trustworthiness, international polish, and human warmth without gimmicks, neon gradients, or excessive glassmorphism.

## Colors

The palette preserves RayneOps' exact brand colors—Deep Midnight Navy (`#101A2C`), Warm Ivory (`#F7F5F0`), Muted Champagne Gold (`#B99A63`), Slate Grey (`#697586`), White (`#FFFFFF`), and Restrained Emerald (`#287A62`)—paired with accessible tonal companions for text, containers, and subtle architectural borders.

- **Deep Midnight Navy (`#101A2C`):** Primary authority color used for primary actions, editorial headlines, and high-contrast structural sections.
- **Warm Ivory (`#F7F5F0`):** Primary canvas background, providing a calm, tactile editorial paper feel.
- **White (`#FFFFFF`):** Elevated cards, form surfaces, and dashboard panels.
- **Muted Champagne Gold (`#B99A63`):** Restrained editorial accent for timeline markers, selective badges, and subtle highlights.
- **Restrained Emerald (`#287A62`):** Functional accent for beta acceptance, completion states, and positive research indicators.
- **Slate Grey (`#697586`):** Secondary metadata, muted labels, and structural hairlines.

```yaml
colors:
  deep-midnight-navy: "#101A2C"
  warm-ivory: "#F7F5F0"
  muted-champagne-gold: "#B99A63"
  slate-grey: "#697586"
  restrained-emerald: "#287A62"
  pure-white: "#FFFFFF"
  light:
    primary: "#101A2C"
    on-primary: "#FFFFFF"
    primary-container: "#D9E2FC"
    on-primary-container: "#101A2C"
    secondary: "#745A2A"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFEED7"
    on-secondary-container: "#271900"
    tertiary: "#287A62"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#D8EFE7"
    on-tertiary-container: "#002117"
    surface: "#F7F5F0"
    on-surface: "#101A2C"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F2F1EC"
    surface-container: "#EAE8E1"
    surface-container-high: "#E4E2DD"
    on-surface-variant: "#535F70"
    outline: "#697586"
    outline-variant: "#D7DCE3"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#410002"
```

## Typography

A modern architectural sans-serif pairing: **Wix Madefor Display** brings crisp geometric authority to editorial headlines, **Instrument Sans** delivers effortless legibility for long-form stories and structured forms, and **Spline Sans Mono** anchors tabular metrics, dates, and timeline markers.

```yaml
typography:
  display-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 62px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.6px
  display-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 46px
    letterSpacing: -0.8px
  display-md-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 30px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.2px
  headline-sm:
    fontFamily: "Wix Madefor Display"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 27px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 23px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 19px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.5px
```

## Layout & Spacing

Desktop layouts (`1440px`) use a centered `1280px` max-width container with a 12-column grid, `24px` column gutters, and generous `80px` vertical section rhythm. Mobile layouts (`390px`) collapse to a single-column fluid grid with `20px` page margins and `48px` section spacing. The Admin Analytics Dashboard uses a persistent `240px` left sidebar on desktop and a compact top bar with a slide-over drawer on mobile.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 80px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on tonal layering (`surface` `#F7F5F0` stepping to `surface-container-lowest` `#FFFFFF`) and crisp `1px` architectural hairlines (`outline-variant` `#D7DCE3`) rather than heavy drop shadows. Interactive cards and floating panels (such as the AI Guide launcher or sticky bars) use subtle, low-opacity midnight-tinted shadows. Glassmorphism and backdrop blurs are avoided.

## Shapes

Clean architectural corners with restrained radii: `8px` for buttons and form inputs, `12px` for cards and dashboard panels, `16px` for feature containers and editorial media frames, and `9999px` for status pills and avatar frames.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are crisp, quiet, and deliberate. Interactive controls respond in `120ms`, while drawers, tabs, and conversational messages settle in `220ms` with an ease-out curve. No decorative loops or bouncing animations are used.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Honest, thoughtful, and collaborative. Speaks as a founder genuinely listening to industry practitioners—never overclaiming commercial scale or inventing metrics.
- **Capitalisation:** Sentence case for headings, form labels, and navigation items; Title Case only for proper nouns ("RayneOps", "UAE", "AI Receptionist").
- **Terminology:** Always distinguish "planned platform capabilities" from shipped products, and clearly mark dashboard metrics as "Demo Data".
- **Action labels:** Clear, verb-led phrases ("Share Your Experience", "Contribute to the Research", "Submit Beta Application").

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
