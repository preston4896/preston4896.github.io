---
version: 1
slug: "app-routes-home-tsx"
primary_target: "app/routes/home.tsx"
related_targets: ["app/routes/tech.tsx","app/routes/archives.tsx","app/routes/contact.tsx"]
---

# Surface brief: prestonong.com (all routes; Home leads)

Mode: Persuade (Home), Read (Archives), Operate-light (Contact, Tech). Audience, purpose and constraints live in PRODUCT.md; tokens and component specs live in DESIGN.md; page content lives in `app/content/site.ts`.

## Direction contract

THESIS: A calm, Apple-precise dark introduction: one wireframe globe on deep navy turning only when you scroll, with "Preston is…" typing over it. Refuses the Web3 portfolio defaults of neon glow, gradient text and card grids of buzzwords.

OWN-WORLD: Dark only. `bg #070c17` → `surface #0f1726` → `surface-raised #172133`, lighter is higher. One interactive colour, `accent #86b0f5`; `highlight #c9dafb` only in the typewriter. Navy `#1c3768` only for large calm fields (monogram tile, globe field). 1px hairlines in `rgba(160,180,215,.22)`. Translucent blurred material only on floating chrome. System sans, uppercase mono labels.

STORY: A recruiter meets "Preston" and his Web3 stance in the first viewport (full name in the desktop wordmark and every page title); role and city arrive through the typewriter's next phrases and the About section, since the brief pins the phrase order. They scroll once to a face and two paragraphs, then find stack, writing and the resume within a click each; email is one tap from Contact. A friend remembers the marathons and "Gmgm".

FIRST VIEWPORT: Translucent 56–64px nav (PO navy tile + "Preston Ong" left, four mono nav links right). Hero fills `min(100svh − nav, 900px)`: centred "Gmgm friends!" label, then the two-line `title-1` typewriter "Preston is bullish on **Web3**", pause button beneath, wireframe globe `min(92vw,760px)` behind, "About me ↓" cue at the bottom edge. Primary action is the nav's Contact plus the cue.

FORM: seed: none (pinned) — the original build brief: "Visual reference: a cinematic, centred composition — one luminous sphere on a deep dark field, the text centred over it, lots of empty space. Translate that into my system (navy hairlines, no warm glow, no 3D engine)." User chose this card over the rolled directions on 2026-12-01. Signature interaction: scroll-linked globe rotation via `@property --spin` and a `view()` timeline; motion grammar: 200ms cross-fade view transitions, 300ms `cubic-bezier(0.32,0.72,0,1)` sheet, 0.97 press.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Open decisions

- Headshot photo (placeholder), OG image art, About copy (draft), X handle, direct Medium post URL.
- Resolved 2026-12-02: the owner removed the `label` eyebrows and `01 —` section numbers above headings as redundant, overriding the original build brief.
