import frontMatter from "front-matter";
import { Marked } from "marked";

export type MarkdownDocument = {
  attributes: Record<string, unknown>;
  html: string;
};

const EXTERNAL_URL = /^https?:\/\//;

function escapeAttribute(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

/** Mirrors `ExternalLink`: external links open in a new tab and say so to screen readers. */
const markdown = new Marked({
  renderer: {
    link({ href, title, tokens }) {
      if (!EXTERNAL_URL.test(href)) {
        return false;
      }
      const url = escapeAttribute(encodeURI(href).replaceAll("%25", "%"));
      const titleAttribute = title ? ` title="${escapeAttribute(title)}"` : "";
      const text = this.parser.parseInline(tokens);
      return `<a href="${url}"${titleAttribute} target="_blank" rel="noopener noreferrer">${text}<span class="sr-only"> (opens in new tab)</span></a>`;
    },
  },
});

/**
 * Renders markdown to HTML. Only call this from a route `loader`: the site is prerendered,
 * so the parser runs at build time and never ships to the browser.
 *
 * The content is authored in this repo, so the HTML is not sanitized.
 *
 * Args:
 *   source: Markdown text.
 *
 * Returns:
 *   The rendered HTML.
 */
export function renderMarkdown(source: string): string {
  return markdown.parse(source, { async: false });
}

/**
 * Splits a markdown file into its YAML front matter and its rendered body.
 *
 * Args:
 *   source: File text, optionally starting with a `---` delimited YAML block.
 *   path: File path, used in the error message when the front matter is invalid YAML.
 *
 * Returns:
 *   The front matter attributes (empty when there is none) and the body as HTML.
 */
export function parseMarkdownDocument(source: string, path: string): MarkdownDocument {
  try {
    const { attributes, body } = frontMatter<Record<string, unknown>>(source);
    return { attributes, html: renderMarkdown(body) };
  } catch (error) {
    throw new Error(`Invalid front matter in ${path}`, { cause: error });
  }
}
