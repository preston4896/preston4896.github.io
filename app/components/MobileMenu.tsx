import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { Link, useLocation } from "react-router";
import { site } from "~/content/site";
import { useCurrentSection } from "~/hooks/currentSection";
import { isOnePagePath } from "~/lib/sections";
import { CloseIcon, MenuIcon } from "~/icons/ui";
import { cx } from "~/lib/cx";

/** "dismiss": ✕, scrim, Escape (focus returns to the toggle). "navigate": a link or a resize. */
type CloseReason = "dismiss" | "navigate";

function focusables(sheet: HTMLElement, toggle: HTMLElement | null): HTMLElement[] {
  const controls = Array.from(sheet.querySelectorAll<HTMLElement>("a[href], button"));
  return toggle ? [toggle, ...controls] : controls;
}

/** Keeps Tab inside the toggle + sheet and closes on Escape while the menu is open. */
function useMenuKeyboard(
  open: boolean,
  sheetRef: RefObject<HTMLElement | null>,
  toggleRef: RefObject<HTMLElement | null>,
  onClose: (reason: CloseReason) => void,
) {
  useEffect(() => {
    const sheet = sheetRef.current;
    if (!open || !sheet) {
      return;
    }
    sheet.querySelector<HTMLElement>("a[href]")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose("dismiss");
        return;
      }
      if (event.key !== "Tab") {
        return;
      }
      const items = focusables(sheet, toggleRef.current);
      const first = items[0];
      const last = items.at(-1);
      const active = document.activeElement;
      if (!first || !last) {
        return;
      }
      if (!(active instanceof HTMLElement) || !items.includes(active)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, sheetRef, toggleRef, onClose]);
}

/** Locks page scroll while open, and closes the menu once the rail's links are on screen. */
function useMenuLifecycle(open: boolean, onClose: (reason: CloseReason) => void) {
  useEffect(() => {
    if (!open) {
      return;
    }
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    const wide = window.matchMedia("(min-width: 64rem)");
    const onResize = () => {
      if (wide.matches) {
        onClose("navigate");
      }
    };
    wide.addEventListener("change", onResize);
    return () => {
      root.style.overflow = previous;
      wide.removeEventListener("change", onResize);
    };
  }, [open, onClose]);
}

/**
 * Below the lg breakpoint: a round menu button pinned to the top-right corner, opening a
 * sheet that drops from the top with the section links.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const current = useCurrentSection();
  const { pathname } = useLocation();
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    // A navigation the menu did not start (Back, a link on the page) also closes it.
    setMenuPath(pathname);
    setOpen(false);
  }

  const close = useCallback((reason: CloseReason) => {
    setOpen(false);
    if (reason === "dismiss") {
      toggleRef.current?.focus();
    }
  }, []);

  useMenuKeyboard(open, sheetRef, toggleRef, close);
  useMenuLifecycle(open, close);

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => (open ? close("dismiss") : setOpen(true))}
        className={cx(
          "fixed top-[max(0.75rem,env(safe-area-inset-top))] right-3 z-50 grid size-11 place-items-center rounded-full text-ink",
          "transition-transform duration-100 active:scale-[0.97]",
          !open && "bg-material-thin shadow-md ring-1 ring-material-edge backdrop-blur-thin",
          !open && "backdrop-saturate-180 reduced-transparency:bg-surface-raised",
          !open && "reduced-transparency:backdrop-filter-none",
        )}
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>
      <div
        aria-hidden="true"
        onClick={() => close("dismiss")}
        className={cx(
          "fixed inset-0 z-30 bg-scrim transition-opacity duration-300 ease-sheet",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <div
        id="mobile-menu"
        ref={sheetRef}
        inert={!open}
        data-open={open}
        className={cx(
          "sheet fixed inset-x-0 top-0 z-40 rounded-b-lg border-b border-material-edge px-5 pt-[calc(max(0.75rem,env(safe-area-inset-top))+3.5rem)] pb-6 shadow-lg",
          "bg-material-thick backdrop-blur-thick reduced-transparency:bg-surface reduced-transparency:backdrop-filter-none",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-full opacity-0",
        )}
      >
        <nav aria-label="Sections">
          <ul className="divide-y divide-separator">
            {site.nav.map((link) => (
              <li key={link.section}>
                <Link
                  to={link.href}
                  preventScrollReset={isOnePagePath(pathname)}
                  aria-current={current === link.section ? "true" : undefined}
                  onClick={() => close("navigate")}
                  className="flex min-h-12 items-center py-3 text-headline font-bold text-ink aria-[current]:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
