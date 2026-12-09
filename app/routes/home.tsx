import { useRef } from "react";
import { Link } from "react-router";
import { Globe } from "~/components/Globe";
import { SectionHeading } from "~/components/SectionHeading";
import { Timeline } from "~/components/Timeline";
import { Typewriter } from "~/components/Typewriter";
import { site } from "~/content/site";
import { ChevronDownIcon, ChevronUpIcon } from "~/icons/ui";
import { cx } from "~/lib/cx";
import { renderMarkdown } from "~/lib/markdown";
import { pageMeta, personJsonLd } from "~/lib/meta";
import { getTimeline, type TimelineItem } from "~/lib/timeline";
import aboutMarkdown from "~/content/about-me.md?raw";
import type { Route } from "./+types/home";

export const meta: Route.MetaFunction = () => pageMeta("home");

/** Runs at build time: / is prerendered, so the rendered markdown lands in its HTML. */
export function loader() {
  return { aboutHtml: renderMarkdown(aboutMarkdown), timeline: getTimeline() };
}

const SECTION_IDS = { hero: "hero", about: "about", timeline: "timeline" } as const;

type ScrollCueProps = {
  href: string;
  label: string;
  direction: "up" | "down";
  className?: string;
};

/**
 * Labelled link that scrolls to the next (down) or an earlier (up) home section.
 * A router `Link`, not a plain `<a href="#…">`: the browser's popstate from a bare
 * fragment link makes React Router restore a stale saved scroll position, which
 * fights the jump to the section.
 */
function ScrollCue({ href, label, direction, className }: ScrollCueProps) {
  const Icon = direction === "up" ? ChevronUpIcon : ChevronDownIcon;
  return (
    <Link
      to={href}
      className={cx(
        "type-label flex min-h-11 items-center gap-2 rounded-sm px-3 text-ink-secondary transition-colors hover:text-ink",
        className,
      )}
    >
      {label}
      <Icon size={16} />
    </Link>
  );
}

/** Round icon-only link at the top of a section, back to the previous one. */
function BackArrow({ href, label }: { href: string; label: string }) {
  return (
    <Link
      to={href}
      aria-label={label}
      className="mx-auto mb-8 flex size-11 items-center justify-center rounded-full text-ink-secondary transition-colors hover:bg-fill hover:text-ink md:mb-12"
    >
      <ChevronUpIcon />
    </Link>
  );
}

function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { greeting, scrollCue } = site.hero;
  return (
    <section
      ref={heroRef}
      id={SECTION_IDS.hero}
      data-snap
      aria-label="Introduction"
      className="hero-timeline relative flex h-[min(calc(100svh-3.5rem),900px)] min-h-[560px] scroll-mt-14 flex-col items-center justify-center overflow-clip px-4 text-center md:h-[min(calc(100svh-4rem),900px)] md:scroll-mt-16"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJsonLd }} />
      <Globe />
      <div className="relative flex flex-col items-center gap-4">
        <p className="type-label text-ink-secondary">{greeting}</p>
        <Typewriter target={heroRef} />
      </div>
      <ScrollCue
        href={`#${SECTION_IDS.about}`}
        label={scrollCue}
        direction="down"
        className="absolute bottom-6 md:bottom-8"
      />
    </section>
  );
}

function About({ html }: { html: string }) {
  const { heading, photo, nextCue } = site.about;
  return (
    <section
      id={SECTION_IDS.about}
      data-snap
      aria-labelledby="about-heading"
      className="mx-auto max-w-[1080px] scroll-mt-14 px-4 py-16 md:scroll-mt-16 md:px-6 md:py-24"
    >
      <BackArrow href={`#${SECTION_IDS.hero}`} label="Back to introduction" />
      <div className="grid gap-8 md:grid-cols-[280px_minmax(0,680px)] md:gap-12">
        <picture className="block size-40 md:size-[280px]">
          <source srcSet={photo.avif} type="image/avif" />
          <img
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading="lazy"
            decoding="async"
            className="size-full rounded-lg bg-surface object-cover ring-1 ring-material-edge"
          />
        </picture>
        <div>
          <SectionHeading id="about-heading" title={heading} className="mb-8" />
          <div className="markdown max-w-[54ch]" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </div>
      <ScrollCue
        href={`#${SECTION_IDS.timeline}`}
        label={nextCue}
        direction="down"
        className="mx-auto mt-12 w-fit md:mt-16"
      />
    </section>
  );
}

function TimelineSection({ items }: { items: readonly TimelineItem[] }) {
  const { heading, topCue } = site.timeline;
  return (
    <section
      id={SECTION_IDS.timeline}
      data-snap
      aria-labelledby="timeline-heading"
      className="mx-auto max-w-[1080px] scroll-mt-14 px-4 py-16 md:scroll-mt-16 md:px-6 md:py-24"
    >
      <BackArrow href={`#${SECTION_IDS.about}`} label={`Back to ${site.about.heading}`} />
      <SectionHeading
        id="timeline-heading"
        title={heading}
        className="mb-8 md:mb-12 lg:text-center"
      />
      <Timeline items={items} />
      <ScrollCue
        href={`#${SECTION_IDS.hero}`}
        label={topCue}
        direction="up"
        className="mx-auto mt-12 w-fit md:mt-16"
      />
    </section>
  );
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <Hero />
      <About html={loaderData.aboutHtml} />
      <TimelineSection items={loaderData.timeline} />
    </>
  );
}
