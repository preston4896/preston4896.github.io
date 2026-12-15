import { Section } from "~/components/sections/Section";
import { site } from "~/content/site";

const { heading, photo } = site.about;

function Headshot() {
  return (
    <picture className="block size-[104px] shrink-0 md:size-[132px]">
      <source srcSet={photo.avif} type="image/avif" />
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        decoding="async"
        className="size-full rounded-md bg-surface object-cover ring-1 ring-material-edge"
      />
    </picture>
  );
}

/** The headshot beside the heading, then the About text rendered from `about-me.md`. */
export function AboutSection({ html }: { html: string }) {
  return (
    <Section id="about" title={heading} lead={<Headshot />}>
      <div
        className="markdown max-w-[62ch] text-ink-secondary"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </Section>
  );
}
