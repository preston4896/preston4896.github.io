import { useRef } from "react";
import { Link, useLocation } from "react-router";
import { ContactButtons, SocialIcons } from "~/components/ContactActions";
import { Globe } from "~/components/Globe";
import { Typewriter } from "~/components/Typewriter";
import { site } from "~/content/site";
import { useCurrentSection } from "~/hooks/currentSection";
import { cx } from "~/lib/cx";
import { isOnePagePath } from "~/lib/sections";

/**
 * Section links. The current one turns accent and is marked in the margin by a dot with a
 * halo: the same particle that travels along the globe's rings.
 */
function RailNav({ onePage }: { onePage: boolean }) {
  const current = useCurrentSection();
  return (
    <nav aria-label="Sections" className="hidden shrink-0 lg:block">
      <ul>
        {site.nav.map((link) => (
          <li key={link.section}>
            <Link
              to={link.href}
              preventScrollReset={onePage}
              aria-current={current === link.section ? "true" : undefined}
              className="group relative flex min-h-11 items-center text-callout text-ink-secondary transition-colors hover:text-ink aria-[current]:text-accent"
            >
              <span
                aria-hidden="true"
                className="absolute -left-5 size-1.5 rounded-full bg-accent opacity-0 outline outline-offset-2 outline-accent/30 transition-opacity group-aria-[current]:opacity-100"
              />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * The identity rail. From the lg breakpoint a full-height column fixed beside the page:
 * wordmark, greeting and typewriter, section links beside a globe that turns with the page's
 * scroll, then Resume, Email and socials. Below lg it is the page's opening block with a
 * still globe, without the section links (the menu button carries them), and /projects and
 * /blog leave it out so their list fills the screen. On a window too short for it all, the
 * rail scrolls on its own.
 */
export function Rail() {
  const railRef = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  const onePage = isOnePagePath(pathname);

  return (
    <header
      ref={railRef}
      className={cx(
        "relative flex min-h-[min(88svh,720px)] flex-col justify-between gap-6 overflow-y-auto",
        !onePage && "max-lg:hidden",
        "border-b border-separator px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-8 lg:sticky lg:top-0 lg:h-svh lg:min-h-0 lg:gap-8 lg:[@media(max-height:780px)]:gap-5 lg:border-r lg:border-b-0 lg:px-[clamp(2rem,3.5vw,3.5rem)] lg:py-8",
      )}
    >
      <Link
        to="/"
        preventScrollReset={onePage}
        aria-label={`${site.person.name}, home`}
        className="-ml-1 flex min-h-11 w-fit items-center rounded-sm px-1 text-headline"
      >
        {site.person.name}
      </Link>
      <Typewriter target={railRef} as={onePage ? "h1" : "p"} />
      <div className="flex items-center justify-center gap-4 lg:-mr-6 lg:justify-between">
        <RailNav onePage={onePage} />
        <div className="flex min-w-0 flex-1 justify-center lg:justify-end">
          <Globe className="rail-globe" />
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <ContactButtons />
        <SocialIcons />
      </div>
    </header>
  );
}
