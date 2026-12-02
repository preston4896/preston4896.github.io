import { useRef } from "react";
import { Globe } from "~/components/Globe";
import { SectionHeading } from "~/components/SectionHeading";
import { Typewriter } from "~/components/Typewriter";
import { site } from "~/content/site";
import { ChevronDownIcon } from "~/icons/ui";
import { pageMeta, personJsonLd } from "~/lib/meta";
import type { Route } from "./+types/home";

export const meta: Route.MetaFunction = () => pageMeta("home");

function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { greeting, scrollCue } = site.hero;
  return (
    <section
      ref={heroRef}
      aria-label="Introduction"
      className="hero-timeline relative flex h-[min(calc(100svh-3.5rem),900px)] min-h-[560px] flex-col items-center justify-center overflow-clip px-4 text-center md:h-[min(calc(100svh-4rem),900px)]"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJsonLd }} />
      <Globe />
      <div className="relative flex flex-col items-center gap-4">
        <p className="type-label text-ink-secondary">{greeting}</p>
        <Typewriter target={heroRef} />
      </div>
      <a
        href="#about"
        className="type-label absolute bottom-6 flex min-h-11 items-center gap-2 rounded-sm px-3 text-ink-secondary transition-colors hover:text-ink md:bottom-8"
      >
        {scrollCue}
        <ChevronDownIcon size={16} />
      </a>
    </section>
  );
}

function About() {
  const { heading, paragraphs, photo } = site.about;
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto grid max-w-[1080px] scroll-mt-14 gap-8 px-4 py-16 md:scroll-mt-16 md:grid-cols-[280px_minmax(0,680px)] md:gap-12 md:px-6 md:py-24"
    >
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
        <div className="max-w-[54ch] space-y-4">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <About />
    </>
  );
}
