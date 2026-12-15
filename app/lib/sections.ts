import { site } from "~/content/site";

/** Section a path opens at: `/tech` → "tech", `/` → "about". */
const SECTION_BY_PATH = new Map<string, string>(
  site.nav.filter((link) => !link.href.includes("#")).map((link) => [link.href, link.section]),
);

function withoutTrailingSlash(path: string): string {
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

/**
 * The one-page section a path opens at.
 *
 * Args:
 *   pathname: A location's path, e.g. "/tech" or "/tech/".
 *
 * Returns:
 *   The section's id, or undefined when the path is not a one-page route.
 */
export function sectionForPath(pathname: string): string | undefined {
  return SECTION_BY_PATH.get(withoutTrailingSlash(pathname));
}

/** Whether a path renders the one-page site (/, /tech, /portfolio, /contact). */
export function isOnePagePath(pathname: string): boolean {
  return sectionForPath(pathname) !== undefined;
}
