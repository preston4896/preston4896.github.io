// Builds the resume PDF, its preview image and the "updated" date from resume/resume.md.
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { marked } from "marked";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const resumeDir = path.join(root, "resume");
const paths = {
  markdown: path.join(resumeDir, "resume.md"),
  template: path.join(resumeDir, "template.html"),
  pdf: path.join(root, "public", "Preston-Ong-Resume.pdf"),
  preview: path.join(root, "public", "resume-preview.webp"),
  site: path.join(root, "app", "content", "site.ts"),
};
const A4 = { width: 794, height: 1123 };
const ROLE_SEPARATOR = " — ";

function fail(message) {
  throw new Error(`resume build: ${message}`);
}

async function inlineIcons(html) {
  const pattern = /<img src="svg\/([\w-]+)\.svg"[^>]*>/g;
  const names = new Set([...html.matchAll(pattern)].map((match) => match[1]));
  const icons = new Map();
  for (const name of names) {
    const svg = await readFile(path.join(resumeDir, "svg", `${name}.svg`), "utf8");
    const recoloured = svg
      .replace(/(fill|stroke)="#[0-9a-fA-F]{3,6}"/g, '$1="currentColor"')
      .replace(/<svg[^>]*>/, (tag) => {
        const viewBox = tag.match(/viewBox="[^"]*"/)?.[0];
        if (!viewBox) fail(`resume/svg/${name}.svg needs a viewBox`);
        return `<svg xmlns="http://www.w3.org/2000/svg" ${viewBox} class="icon" aria-hidden="true">`;
      });
    icons.set(name, recoloured.trim());
  }
  return html.replace(pattern, (_, name) => icons.get(name));
}

function renderContact(text) {
  const rows = marked.parseInline(text).split(/<br\s*\/?>/);
  return rows
    .map((row) => {
      const items = row
        .trim()
        .split(" · ")
        .map((item) => `<span class="contact-item">${item.trim()}</span>`);
      return `<div class="contact-row">${items.join("")}</div>`;
    })
    .join("");
}

function renderHeader(tokens) {
  let name = "";
  const parts = [];
  for (const token of tokens) {
    if (token.type === "heading" && token.depth === 1) {
      name = token.text;
      parts.push(`<h1>${marked.parseInline(token.text)}</h1>`);
    } else if (token.type === "paragraph" && token.text.includes("<img")) {
      parts.push(`<div class="contact">${renderContact(token.text)}</div>`);
    } else if (token.type === "paragraph") {
      parts.push(`<p class="summary">${marked.parseInline(token.text)}</p>`);
    } else if (token.type !== "space") {
      fail(`unexpected ${token.type} before the first "---" in resume.md`);
    }
  }
  if (!name) fail('resume.md must start with a "# Name" heading');
  return { name, html: `<header>${parts.join("")}</header>` };
}

function renderList(token) {
  const items = token.items.map((item) => `<li>${marked.parseInline(item.text)}</li>`);
  return `<ul>${items.join("")}</ul>`;
}

function renderEntry(heading, meta) {
  const separator = heading.text.indexOf(ROLE_SEPARATOR);
  const org = heading.text.slice(0, separator);
  const role = heading.text.slice(separator + ROLE_SEPARATOR.length);
  if (separator === -1)
    fail(`"### ${heading.text}" needs the form "### Organisation${ROLE_SEPARATOR}Role"`);
  if (meta?.type !== "paragraph") {
    fail(`"### ${heading.text}" must be followed by a "Location · Dates" line`);
  }
  return (
    `<div class="entry-head"><span class="org">${marked.parseInline(org)}</span>` +
    `<span class="meta">${marked.parseInline(meta.text)}</span></div>` +
    `<div class="role">${marked.parseInline(role)}</div>`
  );
}

function renderBody(allTokens) {
  const tokens = allTokens.filter((token) => token.type !== "space" && token.type !== "hr");
  const sections = [];
  let current = null;
  for (let i = 0; i < tokens.length; i += 1) {
    const token = tokens[i];
    if (token.type === "heading" && token.depth === 2) {
      current = [`<h2>${marked.parseInline(token.text)}</h2>`];
      sections.push(current);
    } else if (!current) {
      fail(`"${token.raw.trim()}" must sit under a "## Section" heading`);
    } else if (token.type === "heading" && token.depth === 3) {
      current.push(`<div class="entry">${renderEntry(token, tokens[i + 1])}`);
      i += 1;
      if (tokens[i + 1]?.type === "list") {
        i += 1;
        current.push(renderList(tokens[i]));
      }
      current.push("</div>");
    } else if (token.type === "list") {
      current.push(renderList(token));
    } else {
      fail(`unsupported ${token.type} in resume.md: "${token.raw.trim()}"`);
    }
  }
  return sections.map((parts) => `<section>${parts.join("")}</section>`).join("");
}

async function buildHtml() {
  const markdown = await readFile(paths.markdown, "utf8");
  const tokens = marked.lexer(markdown);
  const firstRule = tokens.findIndex((token) => token.type === "hr");
  if (firstRule === -1) fail('resume.md needs a "---" line after the contact details');
  const header = renderHeader(tokens.slice(0, firstRule));
  const content = header.html + renderBody(tokens.slice(firstRule + 1));
  const template = await readFile(paths.template, "utf8");
  const base = `<base href="${pathToFileURL(resumeDir).href}/">`;
  const body = await inlineIcons(content);
  return template
    .replace("<head>", () => `<head>\n    ${base}`)
    .replace("{{title}}", () => `${header.name} — Resume`)
    .replace("{{content}}", () => body);
}

function countPages(pdf) {
  return pdf.toString("latin1").match(/\/Type\s*\/Page(?![s\w])/g)?.length ?? 0;
}

async function render(html) {
  const workDir = await mkdtemp(path.join(tmpdir(), "resume-"));
  const htmlPath = path.join(workDir, "resume.html");
  await writeFile(htmlPath, html);
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: A4 });
    await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.emulateMedia({ media: "print" });
    const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true });
    const cdp = await page.context().newCDPSession(page);
    const shot = await cdp.send("Page.captureScreenshot", {
      format: "webp",
      quality: 90,
      clip: { x: 0, y: 0, ...A4, scale: 1 },
    });
    return { pdf, preview: Buffer.from(shot.data, "base64") };
  } finally {
    await browser.close();
    await rm(workDir, { recursive: true, force: true });
  }
}

async function updatedSiteSource() {
  const source = await readFile(paths.site, "utf8");
  const pattern = /updated: "[^"]*"/g;
  const matches = source.match(pattern) ?? [];
  if (matches.length !== 1) {
    fail(`expected one 'updated: "..."' in app/content/site.ts, found ${matches.length}`);
  }
  const month = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" });
  return source.replace(pattern, () => `updated: "${month.format(new Date())}"`);
}

async function main() {
  const html = await buildHtml();
  const { pdf, preview } = await render(html);
  const pages = countPages(pdf);
  if (pages !== 1) {
    fail(`resume renders to ${pages} pages; trim resume/resume.md until it fits on one A4 page`);
  }
  const site = await updatedSiteSource();
  await writeFile(paths.pdf, pdf);
  await writeFile(paths.preview, preview);
  await writeFile(paths.site, site);
  for (const file of [paths.pdf, paths.preview, paths.site]) {
    console.log(`wrote ${path.relative(root, file)}`);
  }
}

try {
  await main();
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
