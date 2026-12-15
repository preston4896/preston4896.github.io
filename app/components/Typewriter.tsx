import type { RefObject } from "react";
import { site } from "~/content/site";
import { phraseLength, useTypewriter, type Segment } from "~/hooks/useTypewriter";
import { PauseIcon, PlayIcon } from "~/icons/ui";

const { subject, phrases, srText } = site.hero;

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

type TypewriterProps = {
  /** Element whose visibility gates the animation. */
  target: RefObject<Element | null>;
  /** `h1` on the one-page routes, where it is the page title; `p` on other pages. */
  as: "h1" | "p";
};

/**
 * The rail's title (`<h1>` on the one-page routes): a static sentence for assistive
 * tech plus the animated "Preston …" line (aria-hidden). Every phrase is also rendered
 * invisibly in the same grid cell, so the line reserves the height of the longest
 * phrase at any width and nothing below it moves while it types.
 */
export function Typewriter({ target, as: Tag }: TypewriterProps) {
  const { index, typed, phase, running, userPaused, togglePause } = useTypewriter(phrases, target);
  const phrase = phrases[index] ?? phrases[0];

  return (
    <div className="flex flex-col items-start gap-3">
      <Tag className="max-w-[16ch] text-title-2 font-semibold sm:text-title-1 lg:text-title-2 xl:text-title-1 xl:[@media(max-height:780px)]:text-title-2">
        <span className="sr-only">{srText}</span>
        <span aria-hidden="true" className="grid">
          {phrases.map((p, i) => (
            <Line key={i} phrase={p} typed={phraseLength(p)} className={`${LINE} invisible`} />
          ))}
          <span className={LINE}>
            <Line phrase={phrase} typed={typed} className="" />
            <span className="caret" data-blink={phase === "holding" || !running} />
          </span>
        </span>
      </Tag>
      <button
        type="button"
        onClick={togglePause}
        className="-ml-3 grid size-11 place-items-center rounded-full text-ink-secondary transition-colors hover:bg-fill hover:text-ink contrast-more:border contrast-more:border-ink-tertiary"
      >
        {userPaused ? <PlayIcon /> : <PauseIcon />}
        <span className="sr-only">{userPaused ? "Play animation" : "Pause animation"}</span>
      </button>
    </div>
  );
}
