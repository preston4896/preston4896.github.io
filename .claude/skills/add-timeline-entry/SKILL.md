---
name: add-timeline-entry
description: Add an entry to the home page timeline by asking for its date, title, description, link and media, then writing app/content/timeline/<month>-<year>.md and filling public/timeline/<yyyy-mm>/. Use when the user runs /add-timeline-entry or asks to add a milestone, talk, hackathon or other event to the timeline.
---

# Add timeline entry

One timeline entry is one file, `app/content/timeline/<month>-<year>.md`. `app/lib/timeline.ts`
reads it at build time and throws on anything malformed, so follow the format below exactly.

## Ask

Ask one question per message, in this order, and wait for each answer. If the user already gave
an answer (in the arguments or earlier in the chat), skip that question.

1. **Date.** "What month and year is this entry for?" Accept any form ("Sep 2026", "2026-09").
   Turn it into the file name `<month>-<year>.md` (full lowercase month name, e.g.
   `september-2026.md`) and the media folder `public/timeline/<yyyy-mm>/` (e.g.
   `public/timeline/2026-09/`).
   - If `app/content/timeline/<month>-<year>.md` already exists, show its title and stop: only
     one entry fits per month. Ask whether to edit that entry or use another month.
2. **Title.** "What is the title?" One line, shown on the collapsed card.
3. **Description.** "Can you describe what it is?" Markdown body of the card. Keep the user's
   wording; fix only typos. Empty is allowed.
4. **URL.** "Is there a URL?" A link to the event, post or showcase. "No" is fine. It must be an
   absolute `https://` URL.
5. **Media.** "Is there media? Send me file paths or YouTube links, or tell me you've put files
   in `public/timeline/<yyyy-mm>/`." "No" is fine. See "Media" below.

## Media

Media are photos (avif, gif, jpg, jpeg, png, webp), videos (mp4, webm) or YouTube URLs. Every
item needs an `alt`.

**Folder the user created.** Check that `public/timeline/<yyyy-mm>/` exists, with a zero-padded
month (`2026-09`, not `2026-9`).
- Missing: list `public/timeline/` and look for a folder meant for this month under another name
  (`2026-9`, `september-2026`, `sep-2026`, `09-2026`). If you find one, say which and offer to
  rename it to `<yyyy-mm>`. If you find none, tell the user and ask again.
- Present: list the files. Flag any with an unsupported extension or a `/` in the name.

**Files given in chat.** Use the file paths the user gives (dragging a file into the chat pastes
its path). An image pasted without a path has no file on disk: ask for its path. Create
`public/timeline/<yyyy-mm>/` and copy, not move, each file into it.

**File names.** New files are named `01.<ext>`, `02.<ext>`, … in the order the user gave them,
which is the carousel order. Keep the original extension in lowercase. Ask before renaming files
the user put in the folder themselves; their names work as they are.

**HEIC/HEIF** (iPhone photos) is not supported. Convert with
`sips -s format jpeg <in>.heic --out public/timeline/<yyyy-mm>/<nn>.jpeg` and tell the user.
`.mov` is not supported either: ask the user for an mp4 instead.

**YouTube.** A `youtube.com/watch?v=`, `youtu.be/`, `/shorts/`, `/embed/` or `/live/` URL goes
straight into `src`. Any other link belongs in `url`, not media.

**Alt text.** Look at each image with Read and write one sentence describing what it shows,
naming visible slide titles or text, in the style of the existing entries. For a video or
YouTube link, use its title or ask the user what it shows. Show all alt texts to the user with
the draft below.

## Write

Draft the file and show it to the user before writing:

```markdown
---
title: Speaker at ETH Taipei 2025
url: https://x.com/EthTaipei/status/1901588671008235936/photo/1
media:
  - src: 01.jpeg
    alt: Preston speaking beside a projected title slide reading "Using zkDCAP for TEE attestation"
  - src: https://www.youtube.com/watch?v=EsQ3m6map_M
    alt: Preston's ETHKL 2024 talk, Using zkDCAP for TEE attestation with SGX and TDX
---

Led a workshop on how to perform Intel DCAP quote verification.
```

- Leave out `url` and `media` when there are none. Leave the body empty when there is no
  description.
- `src` is a bare file name inside the month's folder, or a YouTube URL. Never a path.
- Quote the title or an alt in single quotes when it contains `: `, starts with `@`, `'`, `"`,
  `[`, `{`, `*`, `&`, `!`, `|`, `>`, `%` or `#`, or would otherwise not parse as YAML. Double any
  `'` inside single quotes.

Write the file once the user approves the draft.

## Check

1. Run `npm run build`. The timeline loader runs during the build, so a bad file name, front
   matter or media file fails it with a message naming the file. Fix and rerun.
2. Show the user the new file path and `git status --short`. Do not commit unless the user asks.
