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
  "12": "48px"
  "16": "64px"
  "24": "96px"
components:
  contact-link:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.full}"
    size: "48px"
  contact-link-hover:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink}"
  stack-tile:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.callout}"
    rounded: "{rounded.md}"
    padding: "16px"
  stack-tile-hover:
    backgroundColor: "{colors.surface-raised}"
  nav-bar:
    backgroundColor: "{colors.material-thin}"
    height: "64px"
  nav-link:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "44px"
  nav-link-hover:
    textColor: "{colors.ink}"
  nav-link-active:
    textColor: "{colors.accent}"
  mobile-sheet:
    backgroundColor: "{colors.material-thick}"
    rounded: "{rounded.lg}"
    padding: "0 16px 16px"
  text-link:
    textColor: "{colors.accent}"
    typography: "{typography.headline}"
---

# Design System: Preston Ong

## Overview

**Creative North Star: "The Calm Orbit"**

One quiet sphere on a deep night field, and a sentence typing over it. The system is Apple-precise and dark only: clarity, deference, depth. Chrome steps back so the content leads; space and hierarchy do the work that decoration would do elsewhere. The one moment of spectacle, the wireframe globe, moves only when the visitor scrolls, and stands still for anyone who asks for less motion.

Density is low and the measure is short. Pages are a single column of sections separated by space rather than rules, with content grouped onto slightly lighter surfaces. Depth is tonal first: a higher layer is a lighter layer, and shadow arrives only when something lifts or floats. Translucent, blurred material is reserved for the floating chrome (nav bar, mobile sheet) and never used on content.

The world deliberately refuses the Web3 portfolio defaults: no neon, no purple or blue gradients, no gradient text, no glassmorphism cards, no blobs, starfields, particles or 3D coins, no decorative emoji (the only emoji live in the copy itself: the contact intro and the footer credit).

**Key Characteristics:**
- Dark only; `color-scheme: dark`, no theme toggle.
- Three tonal layers (bg, surface, surface-raised); lighter is higher.
- One interactive colour (accent); one non-interactive emphasis colour (highlight), hero only.
- System sans for everything people read; uppercase mono for small labels and nav; mono for code.
- Hairline globe drawn in SVG, rotated by a CSS scroll timeline, no JavaScript and no 3D engine.
- Motion is short and physical: 100ms press to 0.97, 200ms cross-fade page transitions, 300ms sheet on a decelerating curve.

## Colors

A cool, near-black navy palette with a single periwinkle accent, read entirely as light-on-dark.

### Primary
- **Periwinkle Signal** (accent): the only interactive colour. Links, the skip link, focus rings, the current nav item, caret and accent-colour for native controls, text selection (at 35% mix). Never paragraph text.
- **Night Ink on Signal** (on-accent): label colour on accent fills; same value as the page background.

### Secondary
- **Pale Starlight** (highlight): the typewriter's emphasised words and its caret. Non-interactive and used nowhere else.
- **Deep Field Navy** (navy): large calm fields only: the globe's radial field (45% at centre fading to 0).

### Neutral
- **Night Field** (bg): the page. Also the `theme-color` meta.
- **Raised Night** (surface): grouped content: contact link buttons, stack tiles, the resume frame, image placeholders.
- **Lifted Night** (surface-raised): hovered or focused tiles.
- **Primary Ink** (ink): headings and body text (14:1+ on bg).
- **Secondary Ink** (ink-secondary): intros, metadata, inactive nav links, icons at rest (6.2:1+).
- **Tertiary Ink** (ink-tertiary): list bullets, high-contrast-mode borders, scrollbar thumb. 3.2:1, so never body copy.
- **Quiet Fill** (fill): round icon-button hover.
- **Hairline** (separator): 1px dividers between list rows (mobile menu) and the resume frame border.
- **Globe Hairline** (globe-hairline): the globe's parallels and meridians. The one colour declared outside the `@theme` block, in the `.globe-line` rule; the globe's outline ring uses accent at 30%.
- **Materials** (material-thin, material-thick, material-edge): the nav bar (thin) and mobile sheet (thick) backgrounds, and the sheet's top edge and the headshot's 1px ring (edge).
- **Scrim** (scrim): dims the page under the open mobile sheet.

### Named Rules
**The One Signal Rule.** If it is periwinkle, it is interactive. If it is interactive, it is periwinkle or sits on a fill that becomes lighter on hover.

**The Lighter Is Higher Rule.** Elevation is expressed by moving one step up the bg, surface, surface-raised ladder before any shadow is added.

**The Calm Field Rule.** Navy is a field, never a line or a letter: no navy text and no thin navy strokes on the dark page.

## Typography

**Display Font:** System sans (`-apple-system`, SF Pro Text, with system-ui, Segoe UI, Roboto fallbacks)
**Body Font:** The same system sans
**Label/Mono Font:** System mono (`ui-monospace`, SF Mono, with Menlo, Consolas fallbacks)

**Character:** One native family carries the whole voice, tuned with optical sizing and tight negative tracking at title sizes; a small uppercase mono adds an engineer's precision at the margins without competing with the reading text.

### Hierarchy
- **Title 1** (700, 2.5rem, 1.1): page titles (`h1`) and the hero typewriter on md and up (the typewriter sets its line at 600, its highlighted words at 700). The typewriter steps down to title-2 below 768px and caps at 20ch.
- **Title 2** (600, 1.75rem, 1.18): section headings (`h2`).
- **Title 3** (600, 1.3125rem, 1.3): group headings (`h3`, skill groups). Also the size of the two-letter mono monograms in stack tiles that have no logo.
- **Headline** (600, 1.0625rem, 1.4): emphasis at body size: text links, the desktop wordmark, mobile menu links (at 700 on material).
- **Body** (400, 1.0625rem, 1.55): reading text. Measure capped at 54ch for About paragraphs and section intros, which sets about 68 characters per line in the system sans (inside the brief's 60–72).
- **Callout** (400, 0.9375rem, 1.5): the skip link (at 600) and stack tile labels.
- **Footnote** (400, 0.8125rem, 1.4): metadata lines under list items, resume details, footer and monogram letters.
- **Label** (500, 0.75rem, 0.06em, uppercase mono): nav links (raised to 600 on the nav material), the hero greeting, the section scroll cues and timeline dates.
- **Code** (400, 0.875rem, 1.55, mono): error detail.

A `display` step (3.5rem, 700) exists in the theme but is unused.

### Named Rules
**The Material Weight Rule.** Text sitting on translucent material is raised one weight step (nav labels 500 to 600, sheet links to 700).

**The Balanced Heading Rule.** Headings use `text-wrap: balance`; paragraphs and list items use `text-wrap: pretty`.

**The Real Casing Rule.** Sentence case for headings and buttons; uppercase appears only in the label style; technology names keep their own casing.

## Layout

A single centred column per page. Every page uses one 1080px frame, the same as the nav and footer, so page titles line up with the wordmark (`PageContainer`; Home's About uses the same width). Reading-heavy sections cap themselves inside it and stay left-aligned: the Portfolio project and blog lists at 680px, the resume block at 860px, intros and body copy at 54ch. Side gutters are 16px, 24px from 768px up; the footer honours the bottom safe-area inset and the nav the top inset.

Spacing runs on a 4px base. Page tops pad 48px (64px at md), page bottoms 64px (96px at md); sections stack 64px apart (96px at md). A heading block sits 32px above its content. Grids use 8px to 16px gutters; list items step by 8px.

Breakpoints: 640px (stack goes four-up), 768px (desktop nav replaces the sheet; About becomes a 280px photo column beside a 680px text column; resume shows an inline PDF frame instead of a preview image), 1024px (stack six-up). Stack tiles are square; three-up on phones.

The hero fills `min(100svh − nav, 900px)` with a 560px floor, content centred, the globe sized `min(92vw, 760px)` behind it and the scroll cue pinned 24px (32px at md) from the bottom. The typewriter reserves the height of its longest phrase with invisible ghost lines stacked in the same grid cell, so nothing below it moves while it types. No horizontal scroll at 320px.

## Elevation & Depth

Tonal layering first, shadow second. Surfaces are flat at rest; a contact link button gains one tonal step and a medium shadow on hover, and the tonal step alone on keyboard focus. The nav gains its shadow only after the page scrolls 8px. Floating chrome is translucent material with a backdrop blur (thin 20px with 180% saturation for the nav, thick 40px for the sheet); under `prefers-reduced-transparency` both fall back to opaque bg or surface with no blur.

### Shadow Vocabulary
- **Hairline lift** (`box-shadow: 0 1px 2px rgba(0, 0, 0, 0.4)`): defined in the theme; reserved for small lifts.
- **Float** (`box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35)`): hovered contact link buttons; the nav once scrolled.
- **Sheet** (`box-shadow: 0 24px 64px rgba(0, 0, 0, 0.5)`): the mobile menu sheet.

### Named Rules
**The Chrome-Only Material Rule.** Translucent blurred material belongs to the nav bar and the mobile sheet. Never on content, and never one material stacked on another.

## Shapes

Softly rounded rectangles on a four-step scale: 10px for nav hit areas; 16px for stack tiles, the resume frame and preview; 24px for the headshot and the sheet's bottom corners; fully round for the pause button and the contact link buttons. Borders are rare: a 1px separator around the resume frame, a 1px material-edge ring on the headshot and the sheet's top edge. Under `prefers-contrast: more`, buttons and tiles gain a 1px ink-tertiary border. Icons are 1.5px outline strokes on a 24-unit grid with round caps and joins, drawn at 16px or 20px in `currentColor`. The globe is the one recurring geometry: five tilted parallels, eight meridians, an accent outline ring.

## Components

### Buttons
The site has no call-to-action buttons: destinations are links and icon buttons, and the resume relies on the browser's own PDF viewer for download and full screen.
- **Press:** controls scale to 0.97 within 100ms.
- **Contact link (icon-only round):** 48px circle on surface with a 20px filled brand mark in ink-secondary (email uses a filled envelope drawn to the same weight). Hover lifts to surface-raised, ink and the float shadow; keyboard focus lifts to surface-raised with the accent ring. The name appears below in the label style on hover or keyboard focus and is the link's accessible name (plus "opens in new tab" for external links). External links open in a new tab; email is a `mailto:` link in the same tab. A single wrapping row with 16px gaps.
- **Icon-only round (pause / play):** 44px circle, ink-secondary icon, fill and ink on hover; hidden under reduced motion.
- **Back arrow (icon-only round):** the same 44px circle with a chevron-up, centred at the top of About and Timeline; links to the previous home section, with "Back to …" as its accessible name.

### Cards / Containers
- **Stack tile (Tech):** square, surface fill, 16px radius, logo (32px) over a callout label; logo goes from ink-secondary to ink on hover. Tools without a logo show a bare two-letter mono monogram at title-3.
- **Shadow Strategy:** see Elevation & Depth.

### Navigation
- **Bar:** sticky, 56px tall (64px at md), thin material with blur; the full name as a headline wordmark on the left links home; four label-style links on the right with 44px hit areas. Inactive links are ink-secondary, hover ink, current page accent (Portfolio also stays accent on /projects and /blog, marked `aria-current="true"`).
- **Mobile sheet:** below 768px a 44px menu toggle opens a full-width thick-material sheet that slides down from under the bar, over a scrim. Rows are headline links at 700, 48px tall, separated by hairlines. Focus is trapped between toggle and sheet; Escape and the scrim close it. The `.sheet` class owns the visibility timing: visible at once when opening so the first link can take focus, hidden only after the 300ms slide when closing.
- **Page transitions:** 200ms ease-out cross-fade; the nav is excluded so it stays still.

### Links
- **Text link:** accent, headline weight, underline (1px, 0.2em offset) on hover and keyboard focus. External links add a 16px outbound arrow, open in a new tab and announce it to screen readers.
- **Bulleted list:** disc markers in ink-tertiary, 8px between items, footnote metadata 4px under each title.

### Hero Typewriter (signature)
The `h1`: an ink-secondary subject ("Preston") followed by a phrase in ink with highlight-coloured bold emphasis, and a 2px highlight caret that blinks while holding or paused. Types at 45ms per character, holds 2.2s, deletes at 25ms, waits 300ms; stops when the hero is off-screen. Screen readers get one static sentence; under reduced motion a single static phrase replaces the animation.

### Scroll Globe (signature)
An SVG wireframe globe at 50% opacity over a navy radial field. A registered `--spin` angle, driven by the hero's `view()` timeline, squashes each meridian by the cosine of its angle, so the sphere turns, rises 12%, grows to 108% and fades to 15% only as the hero scrolls away. No JavaScript. Without timeline support, or under reduced motion or reduced transparency, it stays still.

### Section Scroll (Home)
Hero, About and Timeline are linked in order. A label-style scroll cue with a 16px chevron ends each section: Hero → About me, About → Timeline, Timeline → Top (back to Hero). A back arrow opens About and Timeline. Cues are plain fragment links, so they work without JavaScript and update the URL hash. The three sections carry `data-snap`: while one is on the page, the root scroller gets `scroll-snap-type: y proximity` (the footer snaps to the end so it stays reachable) and smooth scrolling. Sections taller than the screen scroll freely; under reduced motion cue jumps are instant. Other routes keep instant scrolling.

### Timeline (Home)
A centred title-2 heading over a 1px separator spine running down the middle of the section, fading in and out over 40px at its ends; the same layout at every width. Items, newest first, are 40px apart. Each item is a month and year sitting on the spine (label style raised to 700, month and year taken from the markdown file name, plus a 16px chevron) with no border or fill of its own: a 44px-tall button with a bg background, so the spine breaks around the date. Rest is ink-secondary; hover is ink; open is accent with the chevron turned up; press scales to 0.97. At load every item is closed; selecting one opens it and closes any other, selecting the open one closes it. Below the open date a card sits on the spine: surface fill, 16px radius, material-edge ring, up to 30rem wide, centred text with a headline title, an ink-secondary description and an external "Learn more" text link; an empty description or URL hides that part. The card opens by animating grid rows from 0fr to 1fr over 300ms on the sheet curve (instant under reduced motion) and is `inert` while closed.

### Project Accordion (Portfolio)
Projects, in their markdown `order`, as rows divided by 1px separator hairlines, with a hairline above the first and below the last. Each row shows only the title, an external text link to the repo (headline, accent, outbound arrow), with a 16px chevron at the right edge. Everywhere else on the row is the toggle: a full-row button under the title link, 44px tall at least, 16px radius, surface fill on hover, press 0.97; its accessible name is "<title> details". The chevron is ink-secondary at rest, ink on hover, accent and turned up when open. At most one project is open; selecting the open one closes it. The markdown description opens below the title in ink-secondary capped at 54ch, animating grid rows from 0fr to 1fr over 300ms on the sheet curve, and is `inert` while closed.

### Portfolio Previews
Portfolio's Projects and Blog sections show at most five items each. A list with more ends in a "Show all" internal text link (headline, accent, 16px chevron-right, 44px tall, 16px below the list) to `/projects` or `/blog`; its accessible name adds the list ("Show all projects", "Show all posts"). Those pages repeat the same list in full at the same 680px width, with the section's name as the page `h1` and 32px (48px at md) beneath it.

### Section Heading
A bare title: title-1 for a page `h1`, title-2 for a section `h2`. No eyebrow label or section number above it; the owner removed them as redundant on 2026-12-02, so do not add them to new surfaces.

## Do's and Don'ts

### Do:
- **Do** keep accent for things that can be clicked or focused, plus the focus ring (2px solid, 2px offset).
- **Do** express elevation by tone first: bg, then surface, then surface-raised on hover.
- **Do** give every interactive target at least 44 by 44px.
- **Do** press interactive surfaces to 0.97 within 100ms.
- **Do** divide menu rows with a 1px separator and separate sections with space (64px, 96px at md), never rules.
- **Do** provide a still, opaque and higher-contrast fallback for every motion, material and quiet border (`prefers-reduced-motion`, `prefers-reduced-transparency`, `prefers-contrast: more`).
- **Do** reserve space for anything that animates in place, as the typewriter does with its ghost lines.

### Don't:
- **Don't** use accent for paragraph text, or highlight anywhere outside the hero typewriter.
- **Don't** use navy for text or thin lines.
- **Don't** put translucent material on content or stack one material on another.
- **Don't** use ink-tertiary for body copy.
- **Don't** add a light theme.
- **Don't** use neon, purple or blue gradients, gradient text, glassmorphism cards, blobs, starfields, particles or 3D coins, or emoji outside the contact intro and footer credit.
