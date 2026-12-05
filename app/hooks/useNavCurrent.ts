import { useLocation } from "react-router";
import { site } from "~/content/site";

type NavItem = (typeof site.nav)[number];
type AriaCurrent = "page" | "true" | undefined;

function withoutTrailingSlash(path: string): string {
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

/**
 * Which nav link marks the current location. A link is the current page on its own path,
 * and the current section on any of its `subpages` (Portfolio on /projects and /blog).
 *
 * Returns:
 *   A function giving a nav item's `aria-current` value: "page", "true" or undefined.
 */
export function useNavCurrent(): (item: NavItem) => AriaCurrent {
  const pathname = withoutTrailingSlash(useLocation().pathname);
  return (item) => {
    if (item.href === pathname) {
      return "page";
    }
    if ("subpages" in item && item.subpages.some((path) => path === pathname)) {
      return "true";
    }
    return undefined;
  };
}
