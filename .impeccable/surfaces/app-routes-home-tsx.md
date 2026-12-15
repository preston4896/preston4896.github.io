---
version: 1
slug: "app-routes-home-tsx"
primary_target: "app/routes/home.tsx"
related_targets: ["app/routes/tech.tsx","app/routes/portfolio.tsx","app/routes/contact.tsx"]
---

# Surface brief: prestonong.com (all routes; Home leads)

Mode: Persuade (one-page site; every main route opens it at its section), Read (/projects, /blog full lists). Audience, purpose and constraints live in PRODUCT.md; tokens and component specs live in DESIGN.md; page content lives in `app/content/site.ts`.

## Direction contract

THESIS: An identity rail. Who Preston is and how to reach him never leave the screen: a fixed left column carries the name, the "Preston …" typewriter, section links, Resume and Email; everything else scrolls past it on the right as one page. Refuses the centred cinematic hero that hides the resume and email behind a click.

OWN-WORLD: Unchanged tokens. Dark only: bg #070c17 → surface #0f1726 → surface-raised #172133. Accent #86b0f5 only on interactive things; highlight #c9dafb only in the typewriter; navy only as the globe field behind the rail. Hairline-ruled rows (1px separator) instead of cards for timeline years, stack, skills, projects, posts and contact links. System sans, uppercase mono labels for rail links and months.

STORY: A recruiter lands on any route and sees name, typewriter, Resume and Email at once; /tech, /portfolio and /contact open the same page scrolled to their section. They scan About, a year-ruled timeline, a ruled stack grid, five projects and the posts; the full project and post lists open in a new tab. Contact ends on the social links and a full-width resume preview that downloads the PDF.

FIRST VIEWPORT: Desktop (≥1024px): rail min(36vw)/≥360px, full height, right hairline; wordmark top; greeting label, title-1 typewriter (left aligned), pause; five mono rail links with a leading tick that lengthens and turns accent on the current section; Resume (filled) + Email (quiet) + three social icons at the bottom; wireframe globe bleeding off the rail’s left edge, turning with page scroll. Right column starts with About (headshot + title-1). Phone: the rail becomes the top block (no nav list), with a floating hamburger pinned top-right opening the menu sheet.

FORM: seed: none (pinned) — the owner pinned the world: "retain current color scheme (or keep it similar at dark blu-ish) and keep current content"; and chose prototype "A · Identity rail" on 2026-12-15: "i like the identity rail layout (option A)… each routes /tech /portfolio /contact should just scroll users to their respective sections… for mobile view… hamburger menu pinned on the top right corner, rather than a navbar". Signature interaction: scroll-linked globe rotation on the root scroll timeline plus scroll-spy rail links; motion grammar: 300ms ease-out tick growth, 300ms sheet, 0.97 press, smooth section scroll (instant under reduced motion).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Open decisions

- Headshot photo (placeholder), OG image art, About copy (draft), X handle, direct Medium post URL.
- Resolved 2026-12-02: the owner removed the `label` eyebrows and `01 —` section numbers above headings as redundant, overriding the original build brief.
