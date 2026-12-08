import { useLocation } from "react-router";

type NavLink = { href: string; children?: readonly { href: string }[] };
type AriaCurrent = "page" | "true" | undefined;

function withoutTrailingSlash(path: string): string {
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

/**
 * Which nav link marks the current location. A link is the current page on its own path,
 * and the current section on the path of any of its `children` (Portfolio on /projects and
 * /blog). Children that only point into a section of a page (`/#about`) never mark a page.
 *
 * Returns:
 *   A function giving a nav link's `aria-current` value: "page", "true" or undefined.
 */
export function useNavCurrent(): (link: NavLink) => AriaCurrent {
  const pathname = withoutTrailingSlash(useLocation().pathname);
  return (link) => {
    if (link.href === pathname) {
      return "page";
    }
    if (link.children?.some((child) => child.href === pathname)) {
      return "true";
    }
    return undefined;
  };
}
