import { useCallback, useRef, useState } from "react";
import { Link, NavLink } from "react-router";
import { MobileMenu, type CloseReason } from "~/components/MobileMenu";
import { site } from "~/content/site";
import { useScrolled } from "~/hooks/useScrolled";
import { CloseIcon, MenuIcon } from "~/icons/ui";
import { cx } from "~/lib/cx";

export function NavBar() {
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback((reason: CloseReason) => {
    setMenuOpen(false);
    if (reason === "dismiss") {
      toggleRef.current?.focus();
    }
  }, []);

  return (
    <>
      <header
        className={cx(
          "sticky top-0 z-40 pt-[env(safe-area-inset-top,0px)] [view-transition-name:site-nav]",
          "bg-material-thin backdrop-blur-thin backdrop-saturate-180 transition-shadow duration-200",
          "reduced-transparency:bg-bg reduced-transparency:backdrop-filter-none",
          scrolled && "shadow-md",
        )}
      >
        <div className="mx-auto flex h-14 max-w-[1080px] items-center justify-between px-4 md:h-16 md:px-6">
          <Link
            to="/"
            viewTransition
            aria-label={`${site.person.name}, home`}
            className="-ml-1 flex min-h-11 items-center gap-3 rounded-sm px-1"
          >
            <span className="grid size-8 place-items-center rounded-sm bg-navy text-footnote font-semibold text-on-navy">
              PO
            </span>
            <span className="hidden text-headline md:inline">{site.person.name}</span>
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-2">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <NavLink
                    to={item.href}
                    end
                    viewTransition
                    className={cx(
                      "type-label flex min-h-11 items-center rounded-sm px-3 font-semibold!",
                      "text-ink-secondary transition-colors hover:text-ink aria-[current=page]:text-accent",
                    )}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => (menuOpen ? closeMenu("dismiss") : setMenuOpen(true))}
            className="-mr-2 grid size-11 place-items-center rounded-sm text-ink md:hidden"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={closeMenu} toggleRef={toggleRef} />
    </>
  );
}
