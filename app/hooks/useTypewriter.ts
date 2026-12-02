import { useCallback, useEffect, useState, type RefObject } from "react";

export type Segment = { readonly t: string; readonly hl?: boolean };
export type Phase = "typing" | "holding" | "deleting" | "gap";

type Cursor = { index: number; typed: number; phase: Phase };

export const TYPEWRITER_TIMING = {
  typeMs: 45,
  holdMs: 2200,
  deleteMs: 25,
  gapMs: 300,
} as const;

export type Typewriter = {
  /** Index of the phrase currently on screen. */
  index: number;
  /** Number of characters of that phrase currently shown. */
  typed: number;
  phase: Phase;
  /** True while timers are running (hydrated, motion allowed, visible, not paused). */
  running: boolean;
  /** True when the visitor pressed pause. */
  userPaused: boolean;
  togglePause: () => void;
};

export function phraseLength(phrase: readonly Segment[]): number {
  let length = 0;
  for (const segment of phrase) {
    length += segment.t.length;
  }
  return length;
}

function nextCursor(cursor: Cursor, phrases: readonly (readonly Segment[])[]): Cursor {
  const current = phrases[cursor.index] ?? [];
  const length = phraseLength(current);
  switch (cursor.phase) {
    case "typing": {
      const typed = Math.min(cursor.typed + 1, length);
      return { ...cursor, typed, phase: typed === length ? "holding" : "typing" };
    }
    case "holding":
      return { ...cursor, phase: "deleting" };
    case "deleting": {
      const typed = Math.max(cursor.typed - 1, 0);
      return { ...cursor, typed, phase: typed === 0 ? "gap" : "deleting" };
    }
    case "gap":
      return { index: (cursor.index + 1) % phrases.length, typed: 0, phase: "typing" };
  }
}

function delayFor(phase: Phase): number {
  switch (phase) {
    case "typing":
      return TYPEWRITER_TIMING.typeMs;
    case "holding":
      return TYPEWRITER_TIMING.holdMs;
    case "deleting":
      return TYPEWRITER_TIMING.deleteMs;
    case "gap":
      return TYPEWRITER_TIMING.gapMs;
  }
}

/** Tracks whether `target` intersects the viewport; true until measured. */
function useInView(target: RefObject<Element | null>): boolean {
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const element = target.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry) {
        setInView(entry.isIntersecting);
      }
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [target]);
  return inView;
}

function usePageVisible(): boolean {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const update = () => setVisible(document.visibilityState === "visible");
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  return visible;
}

/** False on the server and first render; true after mount unless reduced motion is on. */
function useMotionAllowed(): boolean {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAllowed(!query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return allowed;
}

/**
 * Cycles through phrases: type, hold, delete, pause, next.
 *
 * The first render (prerendered HTML and hydration) shows phrase 0 in full and
 * runs no timers. After hydration the cycle starts from that phrase's hold, so
 * the first visible change is it being deleted. Timers stop while `target` is
 * off screen, the tab is hidden, the visitor paused, or reduced motion is on;
 * every timer is cleared on unmount.
 *
 * Args:
 *   phrases: Phrases as segment lists; at least one.
 *   target: Element whose visibility gates the animation (the hero).
 *
 * Returns:
 *   The current cursor plus pause state and a toggle.
 */
export function useTypewriter(
  phrases: readonly (readonly Segment[])[],
  target: RefObject<Element | null>,
): Typewriter {
  const [cursor, setCursor] = useState<Cursor>(() => ({
    index: 0,
    typed: phraseLength(phrases[0] ?? []),
    phase: "holding",
  }));
  const [userPaused, setUserPaused] = useState(false);
  const inView = useInView(target);
  const pageVisible = usePageVisible();
  const motionAllowed = useMotionAllowed();
  const running = motionAllowed && inView && pageVisible && !userPaused && phrases.length > 0;

  useEffect(() => {
    if (!running) {
      return;
    }
    const timer = setTimeout(
      () => setCursor((c) => nextCursor(c, phrases)),
      delayFor(cursor.phase),
    );
    return () => clearTimeout(timer);
  }, [running, cursor, phrases]);

  const togglePause = useCallback(() => setUserPaused((paused) => !paused), []);

  return { ...cursor, running, userPaused, togglePause };
}
