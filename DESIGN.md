---
name: Preston Ong
description: A calm, Apple-precise dark introduction to a smart contract engineer, with one wireframe globe that turns only when you scroll.
colors:
  bg: "#070c17"
  surface: "#0f1726"
  surface-raised: "#172133"
  separator: "rgba(160, 180, 215, 0.16)"
  ink: "#f2f5fa"
  ink-secondary: "#a6b2c6"
  ink-tertiary: "#77849a"
  fill: "rgba(130, 155, 200, 0.16)"
  navy: "#1c3768"
  accent: "#86b0f5"
  on-accent: "#070c17"
  highlight: "#c9dafb"
  material-thin: "rgba(7, 12, 23, 0.68)"
  material-thick: "rgba(15, 23, 38, 0.86)"
  material-edge: "rgba(255, 255, 255, 0.08)"
  scrim: "rgba(2, 5, 10, 0.55)"
  globe-hairline: "rgba(160, 180, 215, 0.22)"
typography:
  title-1:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, system-ui, Segoe UI, Roboto, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title-2:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, system-ui, Segoe UI, Roboto, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: "-0.015em"
  title-3:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, system-ui, Segoe UI, Roboto, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, system-ui, Segoe UI, Roboto, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.005em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, system-ui, Segoe UI, Roboto, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  callout:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, system-ui, Segoe UI, Roboto, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  footnote:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, system-ui, Segoe UI, Roboto, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.005em"
  label:
    fontFamily: "ui-monospace, SF Mono, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.33
    letterSpacing: "0.06em"
  code:
    fontFamily: "ui-monospace, SF Mono, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
rounded:
  xs: "6px"
  sm: "10px"
  md: "16px"
  lg: "24px"
  full: "9999px"
spacing:
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
  "12": "48px"
  "16": "64px"
  "24": "96px"
  "28": "112px"
  "36": "144px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.callout}"
    rounded: "{rounded.full}"
    padding: "0 18px"
    height: "44px"
  button-quiet:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.callout}"
    rounded: "{rounded.full}"
    padding: "0 18px"
    height: "44px"
  button-quiet-hover:
    backgroundColor: "{colors.surface-raised}"
  icon-button:
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.full}"
    size: "44px"
  icon-button-hover:
    backgroundColor: "{colors.fill}"
    textColor: "{colors.ink}"
  rail-link:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.label}"
    height: "44px"
  rail-link-hover:
    textColor: "{colors.ink}"
  rail-link-current:
    textColor: "{colors.accent}"
  menu-button:
    backgroundColor: "{colors.material-thin}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    size: "44px"
  mobile-sheet:
    backgroundColor: "{colors.material-thick}"
    rounded: "{rounded.lg}"
    padding: "68px 20px 24px"
  sheet-link:
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
    height: "48px"
  sheet-link-current:
    textColor: "{colors.accent}"
  row-link:
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
    padding: "16px 0"
  row-link-hover:
    textColor: "{colors.accent}"
  stack-cell:
    textColor: "{colors.ink}"
    typography: "{typography.callout}"
    height: "64px"
  text-link:
    textColor: "{colors.accent}"
    typography: "{typography.headline}"
---

# Design System: Preston Ong

<!-- impeccable:design-map -->
Name: Preston Ong
Colors: primary: accent #86b0f5; secondary: navy #1c3768; neutral: bg #070c17; primary: on-accent #070c17; secondary: highlight #c9dafb; neutral: surface #0f1726 (+11 more in the sidecar)
Fonts: -apple-system (title-1, title-2, title-3, headline, body, callout, footnote); ui-monospace (label, code)
Spacing: 2 8px, 3 12px, 4 16px, 6 24px, 8 32px, 10 40px, 12 48px, 16 64px, 24 96px, 28 112px, 36 144px
Radius: xs 6px, sm 10px, md 16px, lg 24px, full 9999px
North Star: "The Calm Orbit"
Rules:
- The One Signal Rule. If it is periwinkle, it is interactive.
- The Lighter Is Higher Rule. Elevation is expressed by moving one step up the bg, surface, surface-raised ladder before any shadow is added.
- The Calm Field Rule. Navy is a field, never a line or a letter: no navy text and no thin navy strokes on the dark page.
- The Material Weight Rule. Text sitting on translucent material is raised one weight step: the sheet's headline links go from 600 to 700.
- The Balanced Heading Rule. Headings use `text-wrap: balance`; paragraphs and list items use `text-wrap: pretty`.
- The Real Casing Rule. Sentence case for headings and buttons; uppercase appears only in the label style; technology names keep their own casing.
- The Chrome-Only Material Rule. Translucent blurred material belongs to the mobile menu button and its sheet.
Elevation:
- Hairline lift: 0 1px 2px rgba(0, 0, 0, 0.4)
- Float: 0 8px 24px rgba(0, 0, 0, 0.35)
- Sheet: 0 24px 64px rgba(0, 0, 0, 0.5)
Don't:
- Don't use accent for paragraph text, or highlight anywhere outside the rail typewriter.
- Don't use navy for text or thin lines.
- Don't put translucent material on content or stack one material on another.
- Don't use ink-tertiary for body copy.
- Don't add a light theme.
- Don't use neon, purple or blue gradients, gradient text, glassmorphism cards, blobs, starfields, particles (beyond the rail globe's ring particles, the owner's choice on 2026-12-15) or 3D coins, or emoji outside the contact intro and footer credit.
Do:
- Do keep accent for things that can be clicked or focused, plus the focus ring (2px solid, 2px offset).
- Do express elevation by tone first: bg, then surface, then surface-raised on hover.
- Do give every interactive target at least 44 by 44px.
- Do press interactive surfaces to 0.97 within 100ms.
- (+3 more)
Full: .impeccable/design-full.md (read a section when you need its detail)
