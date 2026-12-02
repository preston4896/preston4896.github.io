import { useEffect, useState } from "react";

/**
 * Whether the window has scrolled past `threshold` pixels.
 *
 * Starts `false` on the server and on first client render (no hydration
 * mismatch), then tracks the real scroll position after mount.
 */
export function useScrolled(threshold = 8): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > threshold);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [threshold]);

  return scrolled;
}
