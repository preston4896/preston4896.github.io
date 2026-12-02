import type { ReactNode } from "react";
import { ArrowUpRightIcon } from "~/icons/ui";

/** Inline link to another site: accent colour, outbound arrow, opens in a new tab. */
export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-headline text-accent hover:underline focus-visible:underline"
    >
      {children}
      <ArrowUpRightIcon size={16} className="ml-1 inline-block align-[-0.15em]" />
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  );
}
