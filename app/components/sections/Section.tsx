import type { ReactNode } from "react";

type SectionProps = {
  /** The section's id: the URL fragment and the nav link's `section`. */
  id: string;
  title: string;
  /** Shown beside the heading, before it (About's headshot). */
  lead?: ReactNode;
  children: ReactNode;
};

/**
 * One section of the one-page site: a title-1 heading, then its content. Focusable from
 * script so a nav jump can move focus to it, and marked for the rail's scroll-spy.
 */
export function Section({ id, title, lead, children }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      data-section
      tabIndex={-1}
      aria-labelledby={headingId}
      className="scroll-mt-20 outline-none lg:scroll-mt-12"
    >
      <div className="mb-8 flex items-end gap-6">
        {lead}
        <h2 id={headingId} className="text-title-1">
          {title}
        </h2>
      </div>
      <div>{children}</div>
    </section>
  );
}

/** A sub-heading inside a section ("Skills", "Projects", "Social links"). */
export function SubHeading({ children }: { children: ReactNode }) {
  return <h3 className="mt-10 mb-4 text-headline text-ink-secondary first:mt-0">{children}</h3>;
}
