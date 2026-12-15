import { useRef } from "react";
import { Link, useLocation } from "react-router";
import { ContactButtons, SocialIcons } from "~/components/ContactActions";
import { Globe } from "~/components/Globe";
import { Typewriter } from "~/components/Typewriter";
import { site } from "~/content/site";
import { useCurrentSection } from "~/hooks/currentSection";
import { cx } from "~/lib/cx";
import { isOnePagePath } from "~/lib/sections";

/** Section links, each with a leading tick that lengthens and turns accent while current. */
function RailNav({ onePage }: { onePage: boolean }) {
  const current = useCurrentSection();
  return (
    <nav aria-label="Sections" className="hidden lg:block">
      <ul>
        {site.nav.map((link) => (
          <li key={link.section}>
            <Link
              to={link.href}
              preventScrollReset={onePage}
              aria-current={current === link.section ? "true" : undefined}
              className="group type-label flex min-h-11 items-center gap-3.5 font-semibold! text-ink-secondary transition-colors duration-200 hover:text-ink aria-[current]:text-accent"
            >
              <span
                aria-hidden="true"
                className="h-px w-5 bg-ink-tertiary transition-[width,background-color] duration-300 ease-out group-aria-[current]:w-12 group-aria-[current]:bg-accent"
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
 * wordmark, greeting and typewriter, section links, then Resume, Email and socials, over a
 * globe that turns with the page's scroll. Below lg it is the page's opening block over a
 * still, centred globe, without the section links (the menu button carries them), and
 * /projects and /blog leave it out
 * so their list fills the screen. On a window too short for it all, the rail scrolls on its
 * own; the globe stays clipped to the rail behind it.
 */
export function Rail() {
  const railRef = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  const onePage = isOnePagePath(pathname);

  return (
    <header
      ref={railRef}
      className={cx(
        "relative isolate flex min-h-[min(88svh,720px)] flex-col justify-between gap-10 overflow-y-auto",
        !onePage && "max-lg:hidden",
        "border-b border-separator px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-8 lg:sticky lg:top-0 lg:h-svh lg:min-h-0 lg:gap-8 lg:[@media(max-height:780px)]:gap-5 lg:border-r lg:border-b-0 lg:px-[clamp(2rem,3.5vw,3.5rem)] lg:py-8",
      )}
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-clip">
        <Globe className="rail-globe absolute" />
      </div>
      <Link
        to="/"
        preventScrollReset={onePage}
        aria-label={`${site.person.name}, home`}
        className="-ml-1 flex min-h-11 w-fit items-center rounded-sm px-1 text-headline"
      >
        {site.person.name}
      </Link>
      <div className="flex flex-col gap-4">
        <p className="text-callout text-ink-secondary">{site.hero.greeting}</p>
        <Typewriter target={railRef} as={onePage ? "h1" : "p"} />
      </div>
      <RailNav onePage={onePage} />
      <div className="flex flex-col gap-4">
        <ContactButtons />
        <SocialIcons />
      </div>
    </header>
  );
}
