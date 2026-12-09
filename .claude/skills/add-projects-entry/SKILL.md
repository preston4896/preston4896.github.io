---
name: add-projects-entry
description: Add a project to the Portfolio and Projects pages by asking for its title, summary, description and link, then writing app/content/projects/<slug>.md. Use when the user runs /add-projects-entry or asks to add a project, repository or piece of work to the portfolio.
---

# Add projects entry

One project is one file, `app/content/projects/<slug>.md`. `app/lib/projects.ts` reads it at
build time and throws on anything malformed, so follow the format below exactly.

## Ask

Ask one question per message, in this order, and wait for each answer. If the user already gave
an answer (in the arguments or earlier in the chat), skip that question.

1. **Title.** "What is the title?"
   - The file name is the title in kebab case: lowercase, runs of anything other than `a-z` and
     `0-9` become one `-`, no leading or trailing `-` (e.g. "Automata On Chain PCCS" becomes
     `automata-on-chain-pccs.md`).
   - If that file already exists, or another file has the same `title`, show it and ask whether
     to edit that project or pick another title.
2. **Summary.** "In one line, what is it?" Shown on the project's card on Portfolio and
   Projects. Plain text, at most about 90 characters, no claims beyond what the user says. If
   the user prefers, draft it from their description (question 3) and ask them to confirm.
3. **Description.** "Can you describe what it is?" Optional markdown body, revealed by the
   card's "Read more"; with no body the card shows no "Read more". Keep the user's wording; fix
   only typos.
4. **URL.** "What is the URL?" Usually the GitHub repository. The loader requires an absolute
   URL for every project, so if the user has none, explain that and ask again; do not write the
   file without one.

## Order

`order` sets the position on both pages, lowest first; every project needs a unique integer.
Default to one more than the highest `order` in `app/content/projects/`, which puts the project
last. Portfolio shows only the first four projects, so when the new one falls past fourth, say so
in the draft and ask whether it should go higher. To move it higher, give it that `order` and add
1 to every project at or below it, and show those changes too.

## Write

Draft the file and show it to the user before writing:

```markdown
---
title: Automata TPM Attestation
summary: "Solidity verifier for TPM quote signatures (RSA and ECDSA) and PCR measurements."
order: 4
url: https://github.com/automata-network/automata-tpm-attestation
---

Solidity verifiers for TPM quotes.
```

- Quote the title in single quotes when it contains `: `, starts with `@`, `'`, `"`, `[`, `{`,
  `*`, `&`, `!`, `|`, `>`, `%` or `#`, or would otherwise not parse as YAML. Double any `'` inside
  single quotes.
- Always wrap the summary in double quotes; escape any `"` inside it as `\"`.

Write the file once the user approves the draft.

## Check

1. Run `npm run build`. The projects loader runs during the build, so bad front matter or a
   duplicate `order` fails it with a message naming the file. Fix and rerun.
2. Show the user the new file path and `git status --short`. Do not commit unless the user asks.
