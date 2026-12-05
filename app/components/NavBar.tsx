import { useCallback, useRef, useState } from "react";
import { Link } from "react-router";
import { MobileMenu, type CloseReason } from "~/components/MobileMenu";
import { NAV_LINK_CLASS, NavDropdown } from "~/components/NavDropdown";
import { site } from "~/content/site";
import { useNavCurrent } from "~/hooks/useNavCurrent";
import { useScrolled } from "~/hooks/useScrolled";
import { CloseIcon, MenuIcon } from "~/icons/ui";
import { cx } from "~/lib/cx";

export function NavBar() {
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navCurrent = useNavCurrent();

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
            className="-ml-1 flex min-h-11 items-center rounded-sm px-1 text-headline"
          >
            {site.person.name}
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-2">
              {site.nav.map((item) =>
                "children" in item ? (
                  <NavDropdown key={item.href} item={item} />
                ) : (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      viewTransition
                      aria-current={navCurrent(item)}
                      className={cx(
                        NAV_LINK_CLASS,
                        "px-3 transition-colors",
                        navCurrent(item) ? "text-accent" : "text-ink-secondary hover:text-ink",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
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
