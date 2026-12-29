# prestonong.com

Preston Ong's personal site. React + TypeScript + Vite + Tailwind CSS v4, routed by React Router v7 in framework mode with `ssr: false`. Every page is prerendered to static HTML at build time, then hydrates and navigates client-side.

## Commands

Requires Node 22.12+.

```bash
npm install          # exact-pinned deps; .npmrc sets save-exact and ignore-scripts
npm run dev          # dev server at http://localhost:5173
npm run build        # prerender into build/client (+ 404.html)
npm run preview      # serve build/client like Vercel / GitHub Pages, http://localhost:4173
npm run check        # typecheck (react-router typegen + tsc) + oxlint + oxfmt --check
npm run format       # oxfmt --write
```

## Deploying

The deployable site is the folder `build/client`: plain static files.

| File | Purpose |
|---|---|
| `index.html`, `tech/index.html`, `portfolio/index.html`, `projects/index.html`, `blog/index.html`, `contact/index.html` | Prerendered pages with content, titles and Open Graph tags in the HTML |
| `_root.data`, `tech.data`, `portfolio.data`, `contact.data`, `projects.data`, `blog.data` | Each route's loader data (the one-page site's About, timeline and first five projects and posts; every item on Projects and Blog), fetched on client-side navigation |
| `404.html` | Copy of React Router's SPA fallback; its HTML already says "Page not found" |
| `CNAME` | `prestonong.com`, for GitHub Pages |

### Vercel

`vercel.json` sets `framework: null`, `buildCommand: npm run build` and `outputDirectory: build/client`, so Vercel deploys the folder as a static site. Vercel serves `404.html` with status 404 for any path without a matching file.

### GitHub Pages

Vercel is staging; GitHub Pages is production. `.github/workflows/deploy.yml` runs on every push to `v2` and on manual dispatch (Actions → Deploy to GitHub Pages → Run workflow):

1. `check` job: `npm ci`, then `npm run check` (typecheck, `oxlint`, `oxfmt --check`).
2. `deploy` job, only if `check` passes: `npm run build`, then force-pushes `build/client` as a single commit to the `build` branch. The commit message names the source commit.

The push adds two files to the `build` branch:

- `.nojekyll`, so GitHub Pages serves files that start with `_` (such as `__spa-fallback.html`).
- `vercel.json` with `git.deploymentEnabled: false`, so Vercel does not deploy the `build` branch.

One-time setup: in the repository's Settings → Pages, set Source to "Deploy from a branch", branch `build`, folder `/ (root)`, and the custom domain `prestonong.com`. `public/CNAME` is copied into the output as well. GitHub Pages serves `404.html` with status 404 for unknown paths.

### How unknown URLs reach the Not found page

1. The host returns `404.html` (status 404). Its prerendered HTML is the root layout plus the not-found message, so it reads correctly without JavaScript.
2. The client router hydrates, matches the catch-all `*` route (`app/routes/not-found.tsx`) and renders the same page with its `noindex` meta.

## Editing content

Copy lives in `app/content/`. `site.ts` holds page titles and descriptions, hero phrases, stack, skills, posts, resume date and contact links. Longer text is markdown: `about-me.md` is the About text, and `timeline/<month>-<year>.md` is one timeline item each (e.g. `september-2026.md`), with `title` and an optional `url` in the front matter and the entry's description as the body. `projects/*.md` is one Portfolio project each (`title`, a one-line `summary` for its card, `order`, `url` in the front matter, the description as the body), listed by `order`. The Portfolio section shows the first five projects and posts, each list ending in a "Show all" link that opens /projects or /blog in a new tab. The one-page layout's and the projects route's `loader`s render the markdown at build time, so no markdown code ships to the browser. Components hard-code only UI labels ("Open menu", "Pause animation").

- Hero phrases: segments with `hl: true` render in the highlight colour.
- Stack: `icon` is a Simple Icons slug (`app/icons/stack/<slug>.tsx`); `null` shows a two-letter monogram tile.
- Resume: edit `resume/resume.md`, then run `npm run resume`. It renders the PDF with `resume/template.html` and the fonts in `resume/fonts/` through headless Chromium (Playwright), writes `public/Preston-Ong-Resume.pdf` and `public/resume-preview.webp` (794×1123), and sets `resume.updated` to the current month. It fails without writing anything if the resume no longer fits on one A4 page. In Claude Code, the `generate-resume-pdf` skill runs this and checks the result.

## Adding a route

1. Create `app/routes/<name>.tsx` with a default component and `export const meta = () => pageMeta("<name>")`.
2. Register it in `app/routes.ts` (before the `*` catch-all).
3. Add its path to `prerender` in `react-router.config.ts`.
4. Add a `site.pages.<name>` entry (path, title, description) and a `site.nav` item in `app/content/site.ts`.

## Switching the posts source

`app/lib/posts.ts` ends with the single switch point:

```ts
export const postSource: PostSource = staticPostSource;
```

`routes/one-page.tsx` and `routes/blog.tsx` call `postSource.getPosts()` in their `loader`s. Because their pages are prerendered, that runs during `npm run build` and the posts land in the HTML. The comment at the top of `posts.ts` describes the two planned sources:

- **Build time:** a source that fetches and parses `https://prestonong.medium.com/feed` inside the loader; rebuild on a deploy hook to pick up new posts.
- **Runtime:** a `clientLoader` in `one-page.tsx` and `blog.tsx` that calls `httpPostSource("/api/posts").getPosts()` (already implemented, with timeout and response-shape validation).

## Assets

| File | Status |
|---|---|
| `public/headshot.webp`, `public/headshot.avif` | Real portrait: 560×560 head-and-shoulders crop of `assets/images/headshot.png` from the master branch, transparent background. |
| `public/og.png` | 1200×630 card: name, role and the master-branch headshot in a navy disc. |
| `public/favicon.png` | Real favicon: `assets/images/favicon.png` from the master branch (398×398). |
| `public/apple-touch-icon.png` | `favicon.png` resized to 180×180. |
| `public/resume-preview.webp` | Generated by `npm run resume` from `resume/resume.md`. |
| `public/Preston-Ong-Resume.pdf` | Real resume, generated by `npm run resume` from `resume/resume.md`. |

## How it works

### Prerendering plus client-side navigation

`react-router.config.ts` sets `ssr: false` and lists the six routes in `prerender`. At build time React Router renders each route on Node and writes a full HTML file, so link previews (Telegram, X, LinkedIn) and visitors without JavaScript get real content and per-page meta. In the browser the same app hydrates, and from then on `<Link>`/`<NavLink>` navigate without reloads, fetching only route code and the route's `.data` file. A plain SPA would ship an empty shell to crawlers and previews; separate hand-written HTML files would duplicate the layout and lose instant navigation. Route code is split per route.

Focus moves to `<main>` after each client-side navigation (`useFocusMainOnNavigate` in `root.tsx`). The 404 page's home link uses `viewTransition`, so the page cross-fades for 200 ms. Browsers without the View Transitions API navigate normally.

### Theme tokens

`app/app.css` resets Tailwind's colours, radii, shadows, blurs, type scale and font families, then defines only the system's values in `@theme`: layered surfaces (`bg` → `surface` → `surface-raised`), ink tiers, one interactive `accent`, the typewriter-only `highlight`, `navy` for large fields, translucent materials, and a type scale from `title-1` to `code` where each size carries its own line height, tracking and weight. `type-meta` and `type-code` are the two mono utilities. Media variants cover `prefers-reduced-motion`, `prefers-reduced-transparency` (custom variant: materials become solid) and `prefers-contrast: more` (tiles and controls gain a border).

### Typewriter (`app/hooks/useTypewriter.ts`, `app/components/Typewriter.tsx`)

- Each phrase is a list of segments. The hook tracks `{ index, typed, phase }` and the component slices segments to `typed` characters, so colour applies as characters appear.
- Phases: typing (45 ms/char), holding (2.2 s), deleting (25 ms/char), gap (300 ms), next phrase. One `setTimeout` per step, cleared on every change and on unmount.
- It runs only when motion is allowed, the rail is on screen (`IntersectionObserver`), the tab is visible (`visibilitychange`) and the visitor hasn't pressed pause.
- Hydration: the first render (prerendered HTML and hydration) shows the first phrase ("Preston #BUIDLs on Web3") in full with no timers. After mount the cycle starts from that phrase's hold, so the first visible change is it being deleted, with no flash of empty text.
- Layout: every phrase is also rendered invisibly in the same grid cell, so the line always reserves the height of the longest phrase at the current width.
- Reduced motion: not checked; the animation runs for everyone and the pause button (WCAG 2.2.2) is the opt-out. Screen readers hear only `hero.srText` (the animated line is `aria-hidden`).

### Scroll-driven globe (`app/components/Globe.tsx`, `app/app.css`)

- A canvas draws a geodesic sphere (an icosahedron subdivided twice: 162 vertices, 480 edges) over a navy radial field, between the back and front halves of two tilted hairline rings. Each ring carries ink particles that travel along it as the globe turns.
- Everything is depth-graded: the back is faint `globe-hairline`, the front fades towards ink, capped at 0.32 alpha on the sphere. No accent or typewriter highlight colour.
- From 1024px with no reduced-motion preference, page scroll sets a target angle (2.4π from top to bottom of the page). A `requestAnimationFrame` loop eases 11% of the gap per frame and stops once it arrives, so nothing redraws while the page is still; the turn settles faster on high-refresh screens.
- Below 1024px, or under reduced motion, it is drawn once at rest and ignores scroll. A `ResizeObserver` redraws it at the canvas's size, with the device pixel ratio capped at 2.
- It has its own space in the rail, with no text over it. From 1024px it sits right of the section links and `.rail-globe` sizes it from the window's height (220px to 23rem, rings included); below, it is centred between the typewriter and the buttons, up to 18rem wide.
- The canvas is empty in the prerendered HTML and is drawn after hydration.

### Rail and one page (`app/components/Rail.tsx`, `app/routes/one-page.tsx`)

- `/`, `/tech`, `/portfolio` and `/contact` are child routes of one layout route that renders every section (About, Tech, Timeline, Portfolio, Contact, in `site.nav` order). The child routes only export their `meta`, so each URL keeps its own title and Open Graph tags.
- Loading one of those URLs jumps to its section (`/` stays at the top; `/#timeline` uses the fragment). Choosing a rail or menu link moves focus to the section and scrolls there smoothly (instantly under reduced motion).
- From 1024px the rail is a sticky full-height column beside the page; its section links mark the section crossing the middle of the viewport (`app/hooks/currentSection.ts`). Below 1024px the rail is the page's opening block and the menu button carries the links.
- Resume buttons and the resume preview at the end of Contact download the PDF (`download` attribute).

### Mobile menu (`app/components/MobileMenu.tsx`)

Below 1024px a round button pinned to the top-right corner opens a sheet that drops from the top with the section links. The toggle carries `aria-expanded`, `aria-controls` and an "Open menu"/"Close menu" label. When the sheet opens, the first link takes focus, Tab and Shift+Tab cycle between the toggle and the links, and page scroll locks. ✕, scrim, Escape close it and return focus to the toggle; choosing a link, any other navigation, or growing to 1024px closes it without moving focus back, because the section (or `<main>`) takes focus. The closed sheet is `inert`; its visibility switches on instantly when opening (so focus can land) and only after the 300 ms slide when closing.

### Posts loader

See "Switching the posts source". When the source fails, the one-page loader logs the error and the Portfolio section replaces the blog list (the blog route's `ErrorBoundary` does the same for its page) with "The post list couldn't load." and a link to Medium; an empty list shows "No posts yet."
