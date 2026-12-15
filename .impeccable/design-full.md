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

## Overview

**Creative North Star: "The Calm Orbit"**

One quiet sphere on a deep night field, and a sentence typing over it. The system is Apple-precise and dark only: clarity, deference, depth. Chrome steps back so the content leads; space and hierarchy do the work that decoration would do elsewhere. The one moment of spectacle, the wireframe globe, moves only when the visitor scrolls, and stands still for anyone who asks for less motion and on every screen under 1024px.

The site is an identity rail beside one scrolling page. From 1024px a sticky, full-height left column holds who he is and how to reach him (wordmark, greeting, typewriter, section links, Resume and Email, socials) over the globe, while the sections scroll in a capped column to its right; below 1024px the rail becomes the page's opening block. Density is low and the measure is short. Sections are separated by space; inside them, lists are hairline-ruled rows rather than cards. Depth is tonal first: a higher layer is a lighter layer, and shadow arrives only when something lifts or floats. Translucent, blurred material is reserved for the floating chrome (the mobile menu button and its sheet) and never used on content.

The world deliberately refuses the Web3 portfolio defaults: no neon, no purple or blue gradients, no gradient text, no glassmorphism cards, no blobs, starfields, particles or 3D coins, no decorative emoji (the only emoji live in the copy itself: the contact intro and the footer credit).

**Key Characteristics:**
- Dark only; `color-scheme: dark`, no theme toggle.
- Three tonal layers (bg, surface, surface-raised); lighter is higher.
- One interactive colour (accent); one non-interactive emphasis colour (highlight), rail typewriter only.
- An identity rail beside one page of sections; lists are hairline-ruled rows, not cards.
- System sans for everything people read; uppercase mono for small labels and the rail's section links; mono for code.
- Hairline geodesic globe with two particle-carrying rings, drawn on a canvas; it turns with page scroll from 1024px and holds still on phones and under reduced motion.
- Motion is short and physical: press to 0.97, a 300ms tick on the current section link, a 300ms sheet on a decelerating curve.
- Below 1024px the only motion is the smooth scroll to a section and the typewriter (typing and caret blink); every other transition, animation and page transition is off, and media slides jump rather than glide.

## Colors

A cool, near-black navy palette with a single periwinkle accent, read entirely as light-on-dark.

### Primary
- **Periwinkle Signal** (accent): the only interactive colour. Text links, the Resume button fill, the current section link and its tick, outbound arrows at the end of ruled rows, row titles on hover, the skip link, focus rings, caret and accent-colour for native controls, text selection (at 35% mix), the globe's outline ring (at 30%). Never paragraph text.
- **Night Ink on Signal** (on-accent): label colour on accent fills (the Resume button, the skip link, the video play badge); same value as the page background.

### Secondary
- **Pale Starlight** (highlight): the rail typewriter's emphasised words and its caret. Non-interactive and used nowhere else.
- **Deep Field Navy** (navy): large calm fields only: the globe's radial field (40% near the centre fading to 0).

### Neutral
- **Night Field** (bg): the page. Also the `theme-color` meta, and the backing of timeline media slides.
- **Raised Night** (surface): the Email button, the timeline media frame, the headshot and resume-preview backings; the opaque sheet under reduced transparency.
- **Lifted Night** (surface-raised): the hovered Email button; the opaque menu button under reduced transparency; the photo viewer's close button.
- **Primary Ink** (ink): headings, row titles, stack names and the typewriter phrase (14:1+ on bg).
- **Secondary Ink** (ink-secondary): reading text (About, section intros, timeline descriptions, skill items, summaries), the greeting, sub-headings, timeline years and months, inactive section links, icons at rest (6.2:1+).
- **Tertiary Ink** (ink-tertiary): the rail link tick at rest, the scrollbar thumb, disabled carousel arrows, the pause button's high-contrast border. 3.2:1, so never body copy.
- **Quiet Fill** (fill): hover behind icon buttons and "Read more"; carousel arrow backing.
- **Hairline** (separator): the structure of the page. The rail's right edge (its bottom edge below 1024px), the rules above, between and below list rows (stack grid, skills, projects, posts, contact links, menu rows), the rule opening each timeline year, the rule above an opened project description and above the footer.
- **Globe Hairline** (globe-hairline): the globe's back edges and its rings, fading towards ink at the front. Declared outside the `@theme` block, with the globe's other colours, in `Globe.tsx`.
- **Materials** (material-thin, material-thick, material-edge): the menu button (thin) and the mobile sheet (thick); edge is the 1px ring on the menu button, the sheet's bottom edge, and the quiet ring on the Email button, headshot, timeline media frame and resume preview.
- **Scrim** (scrim): dims the page under the open mobile sheet.

### Named Rules
**The One Signal Rule.** If it is periwinkle, it is interactive. If it is interactive, it is periwinkle, carries a periwinkle mark (an outbound arrow, the current tick) and turns periwinkle on hover, or sits on a fill that becomes lighter on hover.

**The Lighter Is Higher Rule.** Elevation is expressed by moving one step up the bg, surface, surface-raised ladder before any shadow is added.

**The Calm Field Rule.** Navy is a field, never a line or a letter: no navy text and no thin navy strokes on the dark page.

## Typography

**Display Font:** System sans (`-apple-system`, SF Pro Text, with system-ui, Segoe UI, Roboto fallbacks)
**Body Font:** The same system sans
**Label/Mono Font:** System mono (`ui-monospace`, SF Mono, with Menlo, Consolas fallbacks)

**Character:** One native family carries the whole voice, tuned with optical sizing and tight negative tracking at title sizes; a small uppercase mono adds an engineer's precision at the margins without competing with the reading text.

### Hierarchy
- **Title 1** (700, 2.5rem, 1.1): page titles (`h1` on /projects, /blog and errors) and every one-page section heading (`h2`). The rail typewriter uses it from 640px to 1024px and from 1280px (at 600, its highlighted words at 700).
- **Title 2** (600, 1.75rem, 1.18): the rail typewriter on phones, from 1024px to 1280px, and on short wide screens (height under 780px). Capped at 16ch.
- **Title 3** (600, 1.3125rem, 1.3): project titles on /projects; timeline year numbers (ink-secondary, tabular figures).
- **Headline** (600, 1.0625rem, 1.4): emphasis at body size: the wordmark, text links, ruled-row titles (projects, contact handles), sub-headings (ink-secondary), skill group titles, timeline entry titles, mobile sheet links (at 700 on material), "Download PDF".
- **Body** (400, 1.0625rem, 1.55): reading text. About copy caps at 62ch; section intros and the 404 message at 54ch.
- **Callout** (400, 0.9375rem, 1.5): the greeting, Resume and Email buttons and "Read more" (at 600), stack names, skill items, project summaries, contact network names, timeline descriptions (62ch), the skip link (600).
- **Footnote** (400, 0.8125rem, 1.4): the footer and the resume's "Updated" date; set in mono for the repository owner on /projects (a URL, so never uppercased) and, at 600, for two-letter monograms of tools without a logo.
- **Label** (500, 0.75rem, 0.06em, uppercase mono): the rail's section links (at 600), timeline months, blog metadata, the media carousel counter.
- **Code** (400, 0.875rem, 1.55, mono): error detail.

A `display` step (3.5rem, 700) exists in the theme but is unused.

### Named Rules
**The Material Weight Rule.** Text sitting on translucent material is raised one weight step: the sheet's headline links go from 600 to 700.

**The Balanced Heading Rule.** Headings use `text-wrap: balance`; paragraphs and list items use `text-wrap: pretty`.

**The Real Casing Rule.** Sentence case for headings and buttons; uppercase appears only in the label style; technology names keep their own casing.

## Layout

An identity rail beside one column of content. From 1024px the page is a two-column grid: the rail at `minmax(22.5rem, 36vw)`, then the content column. The rail is sticky at the top, one screen tall (`100svh`), padded 32px top and bottom and `clamp(2rem, 3.5vw, 3.5rem)` at the sides, with its blocks spread top to bottom (wordmark; greeting and typewriter; section links; buttons and socials) at least 32px apart, and a hairline on its right edge. The content column pads `clamp(2.5rem, 6vw, 7rem)` at the sides and 96px at the top; `main` and the footer both cap at 45rem (720px) and stay left-aligned.

Below 1024px everything is one column. On the one-page routes the rail is the opening block: at least `min(88svh, 720px)` tall, 20px side gutters, the safe-area inset (at least 20px) on top and 32px below, a hairline under it, and no section links (the menu button carries them). /projects and /blog leave it out so their list fills the screen. Content gutters are 20px (40px from 768px) and the content starts 64px down.

Spacing runs on a 4px base. One-page sections stack 112px apart (144px at 1024px); a section heading sits 32px above its content; a sub-heading sits 40px below what precedes it and 16px above its list. The footer sits 112px (144px) below `main`, under a hairline, with 24px above its text and the bottom safe-area inset (at least 40px) below. Section jumps land 80px below the top (48px from 1024px).

Reading text caps itself: About and timeline descriptions at 62ch, section intros, blog titles and the 404 message at 54ch.

Breakpoints: 640px (the stack grid goes from two to four columns; skills go two-up; timeline years move into a 4.5rem left column; contact rows show the network name), 768px (wider content gutters; the headshot grows from 104px to 132px; blog metadata moves beside the title), 1024px (the rail column and its section links replace the menu button), 1280px (the typewriter steps up to title-1). Screens under 780px tall tighten the rail's gaps to 20px and keep the typewriter at title-2; a window still too short for the rail lets it scroll on its own, the globe clipped behind it.

The typewriter reserves the height of its longest phrase with invisible ghost lines stacked in the same grid cell, so nothing below it moves while it types. The globe sits whole inside the rail, so nothing scrolls sideways.

## Elevation & Depth

Tonal layering first, shadow second. Content is flat: sections, rows and frames sit on the page with hairlines or a quiet material-edge ring, and the Email button gains one tonal step on hover. Two content objects carry shadow: the resume preview, a page of paper resting at the float shadow and rising to the sheet shadow on hover, and the badges over timeline media. Floating chrome is translucent material with a backdrop blur: the menu button on thin material (20px blur, 180% saturation) with the float shadow while the menu is closed (open, it drops its material and sits as a bare close mark on the sheet), the sheet on thick material (40px blur) with the sheet shadow. Under `prefers-reduced-transparency` the button falls back to opaque surface-raised and the sheet to surface, with no blur.

### Shadow Vocabulary
- **Hairline lift** (`box-shadow: 0 1px 2px rgba(0, 0, 0, 0.4)`): the expand badge over timeline photos.
- **Float** (`box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35)`): the menu button; the resume preview at rest; the video play badge.
- **Sheet** (`box-shadow: 0 24px 64px rgba(0, 0, 0, 0.5)`): the mobile menu sheet; the resume preview on hover.

### Named Rules
**The Chrome-Only Material Rule.** Translucent blurred material belongs to the mobile menu button and its sheet. Never on content, and never one material stacked on another.

## Shapes

Softly rounded rectangles and pills on a four-step scale: 10px for the wordmark's hit area, the "Read more" button, the skip link and timeline media slides; 16px for the headshot, the timeline media frame and the resume preview; 24px for the sheet's bottom corners; fully round for the Resume and Email pills, the menu button, social icons, the pause button and media controls. The hairline is the main structural line: 1px separator rules on the rail's edge, around and between list rows, opening each timeline year and above the footer. A 1px material-edge ring quietly outlines the menu button, the Email button, the headshot, the timeline media frame and the resume preview; the sheet carries it on its bottom edge. Under `prefers-contrast: more` the pause button gains a 1px ink-tertiary border. Icons are 1.5px outline strokes on a 24-unit grid with round caps and joins, kept at 1.5px at every size, drawn at 16px or 20px in `currentColor`; brand marks are filled. The rail's section links carry the one drawn mark: a 1px tick, 20px long at rest and 48px when current. The globe is the one recurring geometry: five tilted parallels, eight meridians, an accent outline ring.

## Components

### Buttons
Two pills in the rail, and round icon buttons. Download and contact are the only calls to action.
- **Shape:** fully round pills, 44px tall, 18px side padding, callout at 600 with a 16px leading icon, 8px apart.
- **Resume (primary):** accent fill, on-accent label, arrow-down icon; downloads the PDF (announced as a PDF download). Hover brightens the fill to 110%.
- **Email (quiet):** surface fill with a material-edge ring, ink label, filled envelope; a `mailto:` link in the same tab. Hover lifts to surface-raised.
- **Press:** controls scale to 0.97; the menu button within 100ms.
- **Icon-only round (socials, pause / play):** 44px circle, no fill at rest, ink-secondary icon (20px brand marks for GitHub, LinkedIn and X); hover adds the quiet fill and ink. Social links open in a new tab and name the network and handle for screen readers. The row and the pause button sit 12px left so their icons align with the text above.
- **Read more (/projects):** callout at 600, accent, 16px chevron that turns up when open, 44px tall, 10px radius, quiet fill on hover, press 0.97. Opens the project's markdown description below it in ink-secondary under a hairline, animating grid rows from 0fr to 1fr over 300ms on the sheet curve; the label becomes "Show less" and the panel is `inert` while closed.

### Ruled Rows
Lists are rows between hairlines, with a rule above the first and below each row. No surface fill, no radius.
- **Project row (Portfolio):** the whole row links to the repository in a new tab: headline title in ink over a callout summary in ink-secondary, 16px vertical padding, an accent outbound arrow at the right. Hover turns the title accent and nudges the arrow 2px up and right.
- **Project row (/projects):** 24px vertical padding; title-3 accent text link with a 20px outbound arrow, callout summary 8px below, the repository owner as a GitHub path in mono footnote 16px below, then "Read more" when the project has a description.
- **Blog row:** 20px vertical padding; the title is an external text link capped at 54ch; the year and reading time (`2021 · 19 min read`) sit in the label style, ink-secondary, right-aligned on its baseline from 768px and 4px under the title below.
- **Contact row:** at least 52px tall on a three-column grid (7rem, the rest, 44px): the brand mark at 18px and network name in callout ink-secondary (name hidden below 640px), the handle in headline ink turning accent on hover, an accent outbound arrow. Email stays in the same tab.
- **Stack grid (Tech):** a ruled grid of cells, two columns (four from 640px), each at least 64px tall: a 22px logo in ink-secondary and the name in callout ink. Tools without a logo show a two-letter mono monogram.
- **Skills (Tech):** two ruled lists side by side from 640px: a headline group title over a hairline, then callout items in ink-secondary, 10px top and bottom.
- **Show all:** each Portfolio list ends in a "Show all projects" or "Show all posts" link 8px below it: headline, accent, 16px outbound arrow, 44px tall, underlined on hover and focus; it opens /projects or /blog in a new tab.

### Navigation
- **Rail section links (from 1024px):** five links (About me, Tech, Timeline, Portfolio, Contact) in the label style at 600, ink-secondary, each at least 44px tall, led by a 1px ink-tertiary tick 20px long with 14px after it. Hover turns the text ink. The current section (`aria-current`) turns the text accent and the tick grows to 48px in accent over 300ms ease-out. A scroll-spy marks the section crossing the middle of the screen; a link scrolls to its section (smoothly unless motion is reduced) and moves focus to it.
- **Wordmark:** the full name in headline at the top of the rail, a 44px-tall link home.
- **Menu button (below 1024px):** a 44px round toggle fixed to the top-right corner (12px in, below the safe-area inset), ink icon on thin material with a material-edge ring and the float shadow; it swaps between menu and close icons and presses to 0.97 in 100ms.
- **Mobile sheet:** a full-width thick-material sheet that drops from the top of the screen over a scrim, with 24px bottom corners, a material-edge bottom edge and the sheet shadow; its top padding clears the menu button. It holds only the section links: headline at 700 in ink, 48px rows divided by hairlines, the current section in accent. Focus is trapped between the toggle and the sheet; Escape and the scrim close it and return focus to the toggle; a link, a navigation or widening past 1024px also closes it. Page scroll is locked while it is open. The `.sheet` class owns the visibility timing: visible at once when opening so the first link can take focus, hidden only after the 300ms slide when closing.

### Links
- **Text link:** accent, headline weight, underline (1px, 0.2em offset) on hover and keyboard focus. External links add a 16px outbound arrow, open in a new tab and announce it to screen readers.

### Identity Rail (signature)
A sticky, full-height left column from 1024px, a hairline on its right; below 1024px the opening block of the one-page routes. Top to bottom: the wordmark; the greeting in callout ink-secondary above the typewriter (16px apart); the section links; the Resume and Email buttons above the social icons (16px apart). The globe sits behind it all on its own layer.

### Rail Typewriter (signature)
The page title (`h1` on the one-page routes, a paragraph on /projects and /blog): an ink-secondary subject ("Preston") followed by a phrase in ink with highlight-coloured bold emphasis (such as "Web3"), and a 2px highlight caret that blinks while holding or paused. Types at 45ms per character, holds 2.2s, deletes at 25ms, waits 300ms; stops when the rail is off-screen. Screen readers get one static sentence. A 44px pause button sits 12px below it and is the opt-out; the animation does not read `prefers-reduced-motion`.

### Scroll Globe (signature)
A geodesic wireframe sphere (an icosahedron subdivided twice) over a navy radial field, between the back and front halves of two tilted hairline rings, drawn on a canvas behind the rail at 80% opacity. Each ring carries ink particles (one or two, with a faint halo in front) that travel along it as the globe turns. Depth sets tone: the back is faint globe-hairline, the front fades towards ink, capped at 0.32 alpha on the sphere so the rail's links stay legible; no accent and no highlight. It sits centred in the rail at every width, as wide as the rail up to 35rem, rings included. From 1024px, without a reduced-motion preference, page scroll sets a target angle (2.4π across the whole page) and the globe eases towards it, then stops drawing; below 1024px or under reduced motion it is drawn once at rest. The canvas is empty in the prerendered HTML until hydration.

### Section
Each one-page section is a bare `h2` at title-1 with its content 32px below; About sets the 104px (132px at 768px) headshot beside the heading, bottom-aligned, 24px apart. No eyebrow label or section number above it; the owner removed them as redundant on 2026-12-02, so do not add them to new surfaces. Sub-headings ("Skills", "Projects", "Social links") are `h3` in headline ink-secondary.

### Timeline
Every entry is shown in full; nothing opens or closes. Items, newest first, are grouped by year: each year opens with a hairline and 24px of space, its number in title-3 ink-secondary. From 640px the year sits in a 4.5rem left column and stays in view (sticky, 32px from the top) while its entries scroll past; on phones it heads its entries. Each entry has the month in the label style (ink-secondary, a `<time>` with the year and month), the title (headline), the description in callout ink-secondary at 62ch, an external "Learn more" text link (its accessible name adds the entry title), and the media carousel in a surface frame (8px padding, 16px radius, material-edge ring, at most 28rem wide). An empty description, URL or media list hides that part. Entries are 32px apart; year groups 40px apart. Nothing on the timeline moves with scroll.

### Resume Preview (Contact)
The resume's first page at full width, 16px radius, on surface with a material-edge ring and the float shadow (the sheet shadow on hover); the whole block downloads the PDF and presses to 0.99 in 100ms. Below it, 16px down, the "Updated" date in footnote ink-secondary on the left and "Download PDF" (headline, accent, arrow-down, underlined on hover) on the right.

## Do's and Don'ts

### Do:
- **Do** keep accent for things that can be clicked or focused, plus the focus ring (2px solid, 2px offset).
- **Do** express elevation by tone first: bg, then surface, then surface-raised on hover.
- **Do** give every interactive target at least 44 by 44px.
- **Do** press interactive surfaces to 0.97 within 100ms.
- **Do** divide list rows with a 1px separator and separate sections with space (112px, 144px from 1024px).
- **Do** provide a still, opaque and higher-contrast fallback for every motion, material and quiet border (`prefers-reduced-motion`, `prefers-reduced-transparency`, `prefers-contrast: more`).
- **Do** reserve space for anything that animates in place, as the typewriter does with its ghost lines.

### Don't:
- **Don't** use accent for paragraph text, or highlight anywhere outside the rail typewriter.
- **Don't** use navy for text or thin lines.
- **Don't** put translucent material on content or stack one material on another.
- **Don't** use ink-tertiary for body copy.
- **Don't** add a light theme.
- **Don't** use neon, purple or blue gradients, gradient text, glassmorphism cards, blobs, starfields, particles (beyond the rail globe's ring particles, the owner's choice on 2026-12-15) or 3D coins, or emoji outside the contact intro and footer credit.
