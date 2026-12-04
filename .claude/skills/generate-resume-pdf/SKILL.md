---
name: generate-resume-pdf
description: Regenerate the resume PDF, its preview image and the "updated" date after resume/resume.md changes. Use when the user says they edited resume.md, asks to regenerate, rebuild or update the resume PDF, or asks to refresh the resume on the site.
---

# Generate resume PDF

`resume/resume.md` is the source. `npm run resume` (`scripts/build-resume.mjs`) renders it with
`resume/template.html` and the vendored fonts in `resume/fonts/` through headless Chromium, then
writes three files:

- `public/Preston-Ong-Resume.pdf`: A4, one page.
- `public/resume-preview.webp`: 794×1123 image of the page, shown on `/contact` on small screens.
- `app/content/site.ts`: `resume.updated` set to the current month, e.g. `"Dec 2026"`. Nothing
  else in the file changes.

If the resume would run to two pages, or `resume.md` breaks the expected structure, the script
exits non-zero with a message and writes nothing.

## Steps

1. Run `npm run resume`. Chromium cannot start inside Claude Code's sandbox, so run it outside
   the sandbox. If Playwright reports a missing browser, run
   `npx playwright install chromium-headless-shell` first.
2. If it fails on page count, tell the user how far over it is and suggest specific cuts in
   `resume.md`. Do not shrink fonts or margins in the template to make it fit.
3. Read `public/resume-preview.webp` and check it against the design below: nothing clipped or
   overlapping, every section present, links blue, icons gray. Report anything off.
4. Run `npm run check`. Show `git diff --stat` and the `updated` line from `site.ts`.
5. Do not commit unless the user asks.

## Structure `resume.md` must keep

- `# Name`, then a summary paragraph, then the contact paragraph: items split by ` · `, rows
  split by `<br>`, icons as `<img src="svg/<name>.svg">` from `resume/svg/`.
- A `---` line ends the header. Later `---` lines are ignored.
- `## Section` headings. Inside a section, either a bullet list or entries.
- Entry: `### Organisation — Role` (spaced em dash), next line `Location · Dates`, then bullets.

## Design (keep consistent)

The template reproduces the original PDF. Change `resume/template.html` only when the user asks
for a design change, and then compare the new render with the old one.

- A4, 15 mm side margins, Roboto 13.33px / 20px body text in ink `#0d1526`.
- Name: Roboto Bold 32px. Summary: 14px.
- Contact: 12px in `#4b576b` with 12px icons; a 3px `#1c3768` rule under the header.
- Section labels: Roboto Mono Medium 12px, uppercase, `#4b576b`.
- Entries: organisation SemiBold 14.66px with location and dates right-aligned at 12.66px in
  `#4b576b`; role Medium on the next line.
- Bullets: 4px `#7a8496` dots; links `#1f4fa3`, not underlined; bold lead-ins SemiBold.
