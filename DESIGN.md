---
name: "JerryDEALS — Apple Storefront Design System"
description: "Minimalist, Apple-inspired e-commerce design system anchored by JerryDEALS sea blue, crisp white surfaces, and frictionless WhatsApp checkout."
---

## Overview

JerryDEALS is a Kumasi (KNUST)-based Apple gadget storefront offering nationwide delivery across Ghana. Customers can buy iPhones, MacBooks, iPads, Apple Watches, and accessories outright, or initiate an iPhone trade-in ("Swap") inquiry, with cart checkout converting directly into a pre-filled WhatsApp order message. The seller's WhatsApp number is managed in `data/config.js`.

The visual direction blends Apple's clean white-canvas product presentation and restrained typography with JerryDEALS's sea-blue brand identity. Pages stay predominantly white and light neutral (`#FFFFFF` and `#F2F3FA`) with generous breathing room, reserving sea blue for primary actions, active states, and selective brand accents.

## Colors

Sea blue (`#004E8B` for high-contrast interactive elements and `#0A66B2` for brand containers) anchors the identity, supported by soft sky-blue tints (`#DDF1FC` / `#EAF1FF`) and bright cyan-blue (`#3BA8E8`) from the JerryDEALS flyer used selectively for subtle highlights. Surfaces remain clean white and cool light neutral, with deep charcoal (`#191C21`) for crisp Apple-style legibility.

```yaml
colors:
  sea-blue: "#0A66B2"
  sky-tint: "#DDF1FC"
  cyan-accent: "#3BA8E8"
  whatsapp: "#1E8E3E"
  on-whatsapp: "#101010"
  light:
    primary: "#004E8B"
    on-primary: "#FFFFFF"
    primary-container: "#0A66B2"
    on-primary-container: "#D2E3FF"
    secondary: "#49607E"
    on-secondary: "#FFFFFF"
    secondary-container: "#C1D9FD"
    on-secondary-container: "#1A314E"
    tertiary: "#7B3B00"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFDBC6"
    on-tertiary-container: "#502400"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFFFFF"
    on-background: "#191C21"
    surface: "#FFFFFF"
    surface-dim: "#D8DAE1"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F5F7FA"
    surface-container: "#ECEDF5"
    surface-container-high: "#E6E8EF"
    surface-container-highest: "#E1E2E9"
    on-surface: "#191C21"
    surface-variant: "#DDE3EF"
    on-surface-variant: "#414751"
    outline: "#717782"
    outline-variant: "#DDE3EF"
    inverse-surface: "#191C21"
    inverse-on-surface: "#EFF0F7"
    inverse-primary: "#A2C9FF"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#A2C9FF"
    on-primary: "#00315C"
    primary-container: "#0A66B2"
    on-primary-container: "#D2E3FF"
    secondary: "#B1C8EB"
    on-secondary: "#1A314E"
    secondary-container: "#344A68"
    on-secondary-container: "#D3E4FF"
    tertiary: "#FFB786"
    on-tertiary: "#502400"
    tertiary-container: "#9F4E00"
    on-tertiary-container: "#FFDBC6"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#101418"
    on-background: "#E1E2E9"
    surface: "#101418"
    surface-dim: "#101418"
    surface-bright: "#36393F"
    surface-container-lowest: "#0B0E13"
    surface-container-low: "#191C21"
    surface-container: "#1D2025"
    surface-container-high: "#272A2F"
    surface-container-highest: "#32353A"
    on-surface: "#E1E2E9"
    surface-variant: "#414751"
    on-surface-variant: "#C1C7D3"
    outline: "#8B919C"
    outline-variant: "#414751"
    inverse-surface: "#E1E2E9"
    inverse-on-surface: "#2E3036"
    inverse-primary: "#0060AA"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

**Mulish** provides clean, geometric display presence for hero headlines and product titles, paired with **Instrument Sans** for crisp, neo-grotesque body copy, navigation, and specs. **Spline Sans Mono** handles SKU codes, battery health percentages, and tabular pricing.

```yaml
typography:
  display-lg:
    fontFamily: "Mulish"
    fontSize: 48px
    fontWeight: 800
    lineHeight: 54px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Mulish"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Mulish"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Mulish"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop layouts use a **Fixed-Max-Width Grid** (`max-w-7xl`, 1280px) with 12 columns, generous section breathing room (`48px`), and a strict `4px`/`8px` spacing scale. Mobile layouts collapse cleanly to single-column or 2-column product grids with `16px` page gutters.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** (`#FFFFFF` cards on `#F5F7FA` product stages, or `#F5F7FA` cards on `#FFFFFF` sections) paired with subtle hairline borders (`outline-variant`) and soft ambient lift shadows on card hover (`0 12px 32px rgba(0, 78, 139, 0.08)`). Avoid heavy drop shadows or multi-level nested borders.

## Shapes

Generous, Apple-inspired rounded corners soften product cards (`16px`–`24px`) while pill-shaped buttons (`9999px`) echo both the Apple Store and the reference hero/navigation bars.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Cards lift subtly on hover (`translateY(-4px)`) with smooth `200ms` deceleration curves, mirroring the Apple Store's tactile feel. Drawers and modals enter in `250ms` and exit in `150ms`. Only animate `transform`, `opacity`, and color.

```yaml
motion:
  card-lift:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Warm, clear, and trustworthy—helpful gadget specialists in Kumasi who ship nationwide. No hype or buzzwords.
- **Capitalisation:** Sentence case for body copy and form labels; Title Case for product names and primary navigation links.
- **Actions:** Verb-driven labels: `Buy Now`, `Swap iPhone`, `Add to Bag`, `Checkout on WhatsApp`, `Send Swap Inquiry`.
- **Pricing & Specs:** Use `GH₵` (with `tabular-nums`) for Ghanaian cedi pricing, and concise spec pills (`256GB`, `6.3" ProMotion`, `A18 Pro`, `92% Battery`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Drawer** → `@components/drawer.html` — `drawer-left`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
