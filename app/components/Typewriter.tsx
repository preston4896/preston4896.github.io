import type { RefObject } from "react";
import { site } from "~/content/site";
import { phraseLength, useTypewriter, type Segment } from "~/hooks/useTypewriter";
import { PauseIcon, PlayIcon } from "~/icons/ui";

const { subject, phrases, reducedMotionPhrase, srText } = site.hero;

const LINE = "col-start-1 row-start-1 font-semibold";

function SegmentSpans({ phrase, typed }: { phrase: readonly Segment[]; typed: number }) {
  let remaining = typed;
  return phrase.map((segment, i) => {
    const shown = segment.t.slice(0, Math.max(remaining, 0));
    remaining -= segment.t.length;
    if (!shown) {
      return null;
    }
    return (
      <span key={i} className={segment.hl ? "font-bold text-highlight" : "text-ink"}>
        {shown}
      </span>
    );
  });
}

function Line({
  phrase,
  typed,
  className,
}: {
  phrase: readonly Segment[];
  typed: number;
  className: string;
}) {
  return (
    <span className={className}>
      <span className="text-ink-secondary">{subject}</span>{" "}
      <SegmentSpans phrase={phrase} typed={typed} />
    </span>
  );
}

/**
 * The hero's `<h1>`: a static sentence for assistive tech plus the animated
 * "Preston …" line (aria-hidden). Every phrase is also rendered invisibly in the
 * same grid cell, so the line reserves the height of the longest phrase at any
 * width and nothing below it moves while it types.
 */
export function Typewriter({ target }: { target: RefObject<Element | null> }) {
  const { index, typed, phase, running, userPaused, togglePause } = useTypewriter(phrases, target);
  const phrase = phrases[index] ?? phrases[0];
  const staticPhrase = phrases[reducedMotionPhrase] ?? phrases[0];

  return (
    <div className="flex flex-col items-center gap-6">
      <h1 className="mx-auto max-w-[20ch] text-title-2 md:text-title-1">
        <span className="sr-only">{srText}</span>
        <span aria-hidden="true" className="grid">
          {phrases.map((p, i) => (
            <Line key={i} phrase={p} typed={phraseLength(p)} className={`${LINE} invisible`} />
          ))}
          <span className={`${LINE} motion-reduce:hidden`}>
            <Line phrase={phrase} typed={typed} className="" />
            <span className="caret" data-blink={phase === "holding" || !running} />
          </span>
          <Line
            phrase={staticPhrase}
            typed={phraseLength(staticPhrase)}
            className={`${LINE} hidden motion-reduce:inline`}
          />
        </span>
      </h1>
      <button
        type="button"
        onClick={togglePause}
        className="grid size-11 place-items-center rounded-full text-ink-secondary transition-colors hover:bg-fill hover:text-ink motion-reduce:hidden contrast-more:border contrast-more:border-ink-tertiary"
      >
        {userPaused ? <PlayIcon /> : <PauseIcon />}
        <span className="sr-only">{userPaused ? "Play animation" : "Pause animation"}</span>
      </button>
    </div>
  );
}
