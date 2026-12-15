import { useEffect, useSyncExternalStore } from "react";

let current: string | undefined;
const listeners = new Set<() => void>();

function setCurrent(id: string | undefined) {
  if (id === current) {
    return;
  }
  current = id;
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/**
 * Id of the one-page section crossing the middle of the viewport, for marking the matching
 * nav link. Undefined on pages without sections (/projects, /blog) and before hydration.
 *
 * Returns:
 *   The current section's id, or undefined.
 */
export function useCurrentSection(): string | undefined {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => undefined,
  );
}

/**
 * Watches the page's `[data-section]` elements while the calling component is mounted and
 * publishes the one crossing the middle of the viewport to `useCurrentSection`.
 */
export function useSectionSpy() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setCurrent(entry.target.id);
          }
        }
      },
      { rootMargin: "-45% 0px -55% 0px" },
    );
    for (const section of document.querySelectorAll<HTMLElement>("[data-section]")) {
      observer.observe(section);
    }
    return () => {
      observer.disconnect();
      setCurrent(undefined);
    };
  }, []);
}
