# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Pinned by the original build brief: React + TypeScript + Vite + Tailwind CSS v4 (`@tailwindcss/vite`, CSS-first `@theme`), React Router v7 framework mode with `ssr: false` and prerendered routes `/`, `/tech`, `/portfolio`, `/projects`, `/blog`, `/contact`. Runtime dependencies limited to `react`, `react-dom` and the React Router framework packages. System font stacks only. CSS-only animation plus one typewriter hook. Package manager: npm with exact-pinned versions; dev checks: oxlint, oxfmt, `tsc --noEmit`. Deploy: Vercel, must also work as static files on GitHub Pages (custom domain `prestonong.com` via `CNAME`).

## Users

- **Primary:** recruiters and hiring managers filling global remote roles in smart contract development, smart contract auditing / security, and developer relations. They arrive from a resume, LinkedIn or a link preview, want to know within a minute who Preston is, what he works with, and how to reach him, and usually leave with the resume or an email.
- **Secondary:** people who want to get to know Preston as a person: peers in Web3, conference contacts, friends. The site should carry his personality (the "Gmgm friends!" greeting, running and lifting, UC Davis, the user-friendliness advocacy), not only a CV.

## Product Purpose

prestonong.com is Preston Ong's personal site: a fast, static introduction that gets a recruiter from "who is this" to "I'll email him" in under a minute, while leaving room for a visitor to know him beyond the resume. Success: the visitor understands his role, stack and location, finds the resume and the email without hunting, and remembers something personal about him.

## Positioning

Five years (2021–2026) as the primary contributor to Automata Network's onchain TEE attestation stack: Solidity verifiers that let contracts check Intel SGX and TDX, TPM and confidential-VM attestations, with zkVM proof paths (RISC Zero, SP1, Pico). Few Solidity developers have shipped production attestation verification; that depth in security and cryptography is the thing a neighbouring portfolio cannot truthfully claim.

## Operating Context

- Visitors open the site from link previews in Telegram, X and LinkedIn, so every route must ship fully rendered HTML with its own title, description and Open Graph image.
- Recruiters often skim on a phone between calls; hiring managers often read on a laptop alongside the PDF resume.
- Preston is based in Kuala Lumpur (UTC+8) and looking for remote roles worldwide.

## Capabilities and Constraints

- One page beside a fixed identity rail (name, typewriter, section links, Resume, Email): About, Tech (stack, skills), Timeline, Portfolio (first five projects and posts) and Contact (links, then the resume preview). `/`, `/tech`, `/portfolio` and `/contact` each open it at their section with their own meta; full Projects and Blog lists open in a new tab; plus a Not found page.
- All user-facing copy lives in `app/content/`: the typed data file `site.ts` plus markdown files for the About text, timeline items and projects. Its content is final and must not be embellished.
- Blog posts come from a swappable `PostSource` (static now, Medium RSS later) behind a one-line switch.
- No contact form, analytics, cookie banner, theme toggle, UI kit, icon library or animation library.

## Brand Commitments

- Name: Preston Ong.
- Voice: first person in About, third person in the hero typewriter ("Preston #BUIDLs on Web3"). Sentence case for headings and buttons. Tech names keep their real casing (Solidity, Foundry, RISC Zero, TypeScript).
- Hero greeting "Gmgm friends!" and the closing typewriter phrase "and so much more... :)" are deliberate, as are the emoji in the contact intro (😎) and the footer credit (❤️). No other emoji.
- Avoid Web3 visual clichés: no neon, no purple/blue gradients, no gradient text, no glassmorphism cards, no blobs, no starfields or particles, no 3D coins.

## Evidence on Hand

- Resume: `public/Preston-Ong-Resume.pdf` (real), generated from its source `resume/resume.md`.
- Talk: "Using zkDCAP for TEE attestation with SGX and TDX", ETHKL 2024 (YouTube).
- Writing: "Blockchain 101" series on Medium (2021).
- Open-source work at Automata Network listed in the resume (DCAP Attestation, On Chain PCCS, SLSA Sigstore Verifier, TPM Attestation, Proof of Machinehood).
- Absent: an OG image, testimonials. Do not invent metrics, employers, clients or claims beyond the resume and `app/content/site.ts`.

## Product Principles

1. A recruiter gets role, stack, location and a way to reach him within one minute on a phone.
2. Show the person, not only the profile: personality belongs on the page alongside the credentials.
3. Every claim is true and traceable to the resume; depth in attestation and security speaks louder than adjectives.
4. Works without JavaScript for content and link previews; motion is optional and always has a still fallback.

## Accessibility & Inclusion

WCAG 2.2 AA: AA contrast, keyboard-operable everything (including the mobile menu and the typewriter pause control per 2.2.2), visible focus, 44×44 touch targets, respects `prefers-reduced-motion`, `prefers-reduced-transparency` and `prefers-contrast: more`, no horizontal scroll at 320px.
