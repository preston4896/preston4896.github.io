import { parseMarkdownDocument } from "~/lib/markdown";

/** A timeline entry. An empty `html` or `url` hides that part of the card. */
export type TimelineItem = {
  year: string;
  month: string;
  title: string;
  url: string;
  html: string;
};

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

const FILE_NAME = /\/([a-z]+)-(\d{4})\.md$/;

const files = import.meta.glob<string>("/app/content/timeline/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

function parseDate(path: string): { year: string; month: (typeof MONTHS)[number] } {
  const match = FILE_NAME.exec(path);
  const year = match?.[2];
  const month = MONTHS.find((name) => name.toLowerCase() === match?.[1]);
  if (!year || !month) {
    throw new Error(`${path}: file name must be <month>-<year>.md, e.g. september-2026.md`);
  }
  return { year, month };
}

function parseItem(path: string, source: string): TimelineItem {
  const { year, month } = parseDate(path);
  const { attributes, html } = parseMarkdownDocument(source, path);
  const { title, url } = attributes;
  if (typeof title !== "string" || title === "") {
    throw new TypeError(`${path}: front matter needs a non-empty string "title"`);
  }
  if (url !== undefined && typeof url !== "string") {
    throw new TypeError(`${path}: front matter "url" must be a string`);
  }
  return { year, month, title, url: url ?? "", html };
}

function monthsSinceYearZero({ year, month }: TimelineItem): number {
  return Number(year) * MONTHS.length + MONTHS.indexOf(month as (typeof MONTHS)[number]);
}

/**
 * Reads `app/content/timeline/<month>-<year>.md` files, newest first. The month and year
 * come from the file name, `title` and optional `url` from the front matter, and the
 * description is the rendered markdown body. Only call this from a route `loader`.
 *
 * Returns:
 *   The timeline items, newest first.
 *
 * Throws:
 *   When a file name is not `<month>-<year>.md` or its front matter is invalid.
 */
export function getTimeline(): TimelineItem[] {
  const items = Object.entries(files).map(([path, source]) => parseItem(path, source));
  return items.toSorted((a, b) => monthsSinceYearZero(b) - monthsSinceYearZero(a));
}
