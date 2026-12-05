import { existsSync } from "node:fs";
import { parseMarkdownDocument } from "~/lib/markdown";

/** A photo or video served from `public/timeline/<yyyy-mm>/`, or a YouTube video. */
export type TimelineMedia =
  | { kind: "image"; src: string; alt: string }
  | { kind: "video"; src: string; alt: string }
  | { kind: "youtube"; videoId: string; alt: string };

/** A timeline entry. An empty `html`, `url` or `media` hides that part of the card. */
export type TimelineItem = {
  year: string;
  month: string;
  title: string;
  url: string;
  html: string;
  media: TimelineMedia[];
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

type Month = (typeof MONTHS)[number];

const FILE_NAME = /\/([a-z]+)-(\d{4})\.md$/;
const IMAGE_FILE = /\.(avif|gif|jpe?g|png|webp)$/i;
const VIDEO_FILE = /\.(mp4|webm)$/i;
const YOUTUBE_ID = /^[\w-]{11}$/;
const YOUTUBE_HOSTS = new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be"]);

const files = import.meta.glob<string>("/app/content/timeline/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

function parseDate(path: string): { year: string; month: Month } {
  const match = FILE_NAME.exec(path);
  const year = match?.[2];
  const month = MONTHS.find((name) => name.toLowerCase() === match?.[1]);
  if (!year || !month) {
    throw new Error(`${path}: file name must be <month>-<year>.md, e.g. september-2026.md`);
  }
  return { year, month };
}

function mediaFolder(year: string, month: Month): string {
  return `/timeline/${year}-${String(MONTHS.indexOf(month) + 1).padStart(2, "0")}`;
}

function youtubeVideoId(url: URL): string | undefined {
  if (url.hostname === "youtu.be") {
    return url.pathname.slice(1);
  }
  if (url.pathname === "/watch") {
    return url.searchParams.get("v") ?? undefined;
  }
  return /^\/(?:embed|shorts|live)\/([^/]+)/.exec(url.pathname)?.[1];
}

function parseYoutube(src: string, alt: string, where: string): TimelineMedia {
  const url = new URL(src);
  const videoId = YOUTUBE_HOSTS.has(url.hostname) ? youtubeVideoId(url) : undefined;
  if (!videoId || !YOUTUBE_ID.test(videoId)) {
    throw new TypeError(
      `${where}: "${src}" is not a YouTube video URL. Links to other sites belong in "url"; ` +
        "media takes YouTube URLs or file names from the month's public/timeline folder",
    );
  }
  return { kind: "youtube", videoId, alt };
}

function parseLocalFile(src: string, alt: string, folder: string, where: string): TimelineMedia {
  if (src.includes("/")) {
    throw new TypeError(`${where}: "${src}" must be a bare file name inside public${folder}/`);
  }
  if (!existsSync(`public${folder}/${src}`)) {
    throw new Error(`${where}: public${folder}/${src} does not exist`);
  }
  const kind = IMAGE_FILE.test(src) ? "image" : VIDEO_FILE.test(src) ? "video" : undefined;
  if (!kind) {
    throw new TypeError(
      `${where}: "${src}" must be an image (avif, gif, jpg, png, webp) or video (mp4, webm)`,
    );
  }
  return { kind, src: `${folder}/${encodeURIComponent(src)}`, alt };
}

function parseMedia(value: unknown, folder: string, path: string): TimelineMedia[] {
  if (value === undefined) {
    return [];
  }
  if (!Array.isArray(value)) {
    throw new TypeError(`${path}: front matter "media" must be a list`);
  }
  return value.map((entry: unknown, index) => {
    const where = `${path}: media[${index}]`;
    const { src, alt } = (entry ?? {}) as Record<string, unknown>;
    if (typeof src !== "string" || src === "" || typeof alt !== "string" || alt.trim() === "") {
      throw new TypeError(`${where} needs a non-empty "src" and "alt"`);
    }
    return /^https?:\/\//.test(src)
      ? parseYoutube(src, alt, where)
      : parseLocalFile(src, alt, folder, where);
  });
}

function parseItem(path: string, source: string): TimelineItem {
  const { year, month } = parseDate(path);
  const { attributes, html } = parseMarkdownDocument(source, path);
  const { title, url, media } = attributes;
  if (typeof title !== "string" || title === "") {
    throw new TypeError(`${path}: front matter needs a non-empty string "title"`);
  }
  if (url !== undefined && typeof url !== "string") {
    throw new TypeError(`${path}: front matter "url" must be a string`);
  }
  return {
    year,
    month,
    title,
    url: url ?? "",
    html,
    media: parseMedia(media, mediaFolder(year, month), path),
  };
}

function monthsSinceYearZero({ year, month }: TimelineItem): number {
  return Number(year) * MONTHS.length + MONTHS.indexOf(month as Month);
}

/**
 * Reads `app/content/timeline/<month>-<year>.md` files, newest first. The month and year
 * come from the file name; `title`, optional `url` and optional `media` from the front
 * matter; the description is the rendered markdown body. Each `media` entry has an `alt`
 * and a `src` that is either a YouTube URL or a file name in `public/timeline/<yyyy-mm>/`.
 * Only call this from a route `loader`.
 *
 * Returns:
 *   The timeline items, newest first.
 *
 * Throws:
 *   When a file name is not `<month>-<year>.md`, its front matter is invalid, or a media
 *   file is missing or of an unsupported type.
 */
export function getTimeline(): TimelineItem[] {
  const items = Object.entries(files).map(([path, source]) => parseItem(path, source));
  return items.toSorted((a, b) => monthsSinceYearZero(b) - monthsSinceYearZero(a));
}
