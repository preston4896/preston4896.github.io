import { parseMarkdownDocument } from "~/lib/markdown";

/** A project from `app/content/projects/*.md`, as shown on the Portfolio page. */
export type Project = {
  title: string;
  /** One line shown on the project's card. */
  summary: string;
  order: number;
  url: string;
  html: string;
};

const files = import.meta.glob<string>("/app/content/projects/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

function parseUrl(value: unknown, path: string): string {
  if (typeof value !== "string" || !URL.canParse(value)) {
    throw new TypeError(`${path}: front matter needs an absolute "url", e.g. https://github.com/…`);
  }
  return new URL(value).href;
}

function parseProject(path: string, source: string): Project {
  const { attributes, html } = parseMarkdownDocument(source, path);
  const { title, summary, order } = attributes;
  if (typeof title !== "string" || title === "") {
    throw new TypeError(`${path}: front matter needs a non-empty string "title"`);
  }
  if (typeof summary !== "string" || summary.trim() === "") {
    throw new TypeError(
      `${path}: front matter needs a non-empty one-line "summary", shown on the project card`,
    );
  }
  if (typeof order !== "number" || !Number.isInteger(order)) {
    throw new TypeError(`${path}: front matter needs an integer "order", e.g. order: 1`);
  }
  const url = parseUrl(attributes["url"], path);
  return { title, summary, order, url, html };
}

/**
 * Reads `app/content/projects/*.md` files, sorted by their `order`. Each file has `title`,
 * `summary`, `order` and `url` in the front matter and the description as its markdown
 * body. Only call this from a route `loader`.
 *
 * Returns:
 *   The projects, lowest `order` first.
 *
 * Throws:
 *   When a file's front matter is invalid, or two files share an `order`.
 */
export function getProjects(): Project[] {
  const projects = Object.entries(files).map(([path, source]) => parseProject(path, source));
  const seen = new Map<number, string>();
  for (const project of projects) {
    const other = seen.get(project.order);
    if (other !== undefined) {
      throw new Error(
        `Projects "${other}" and "${project.title}" both have order ${project.order}; ` +
          "give each project a unique order",
      );
    }
    seen.set(project.order, project.title);
  }
  return projects.toSorted((a, b) => a.order - b.order);
}
