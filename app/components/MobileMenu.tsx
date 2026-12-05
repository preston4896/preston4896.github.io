import { useEffect, useRef, type RefObject } from "react";
import { Link, useLocation } from "react-router";
import { site } from "~/content/site";
import { useNavCurrent } from "~/hooks/useNavCurrent";
import { cx } from "~/lib/cx";

/** "dismiss": ✕, scrim, Escape (focus returns to the toggle). "navigate": route or layout change. */
export type CloseReason = "dismiss" | "navigate";

type MobileMenuProps = {
  open: boolean;
  onClose: (reason: CloseReason) => void;
  toggleRef: RefObject<HTMLButtonElement | null>;
};

const SHEET_TOP = "top-[calc(3.5rem+env(safe-area-inset-top,0px))]";

function focusables(sheet: HTMLElement, toggle: HTMLElement | null): HTMLElement[] {
  const links = Array.from(sheet.querySelectorAll<HTMLElement>("a[href]"));
  return toggle ? [toggle, ...links] : links;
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

/** Locks page scroll while open, and closes the menu if the viewport grows to desktop. */
function useMenuLifecycle(open: boolean, onClose: (reason: CloseReason) => void) {
  useEffect(() => {
    if (!open) {
      return;
    }
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 768px)");
    const onResize = () => {
      if (desktop.matches) {
        onClose("navigate");
      }
    };
    desktop.addEventListener("change", onResize);
    return () => {
      root.style.overflow = previous;
      desktop.removeEventListener("change", onResize);
    };
  }, [open, onClose]);
}

export function MobileMenu({ open, onClose, toggleRef }: MobileMenuProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const lastPathname = useRef(pathname);
  const navCurrent = useNavCurrent();

  useEffect(() => {
    if (lastPathname.current === pathname) {
      return;
    }
    lastPathname.current = pathname;
    onClose("navigate");
  }, [pathname, onClose]);

  useMenuKeyboard(open, sheetRef, toggleRef, onClose);
  useMenuLifecycle(open, onClose);

  return (
    <div className="md:hidden">
      <div
        aria-hidden="true"
        onClick={() => onClose("dismiss")}
        className={cx(
          "fixed inset-x-0 bottom-0 z-30 bg-scrim transition-opacity duration-300 ease-sheet",
          SHEET_TOP,
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <div
        id="mobile-menu"
        ref={sheetRef}
        inert={!open}
        data-open={open}
        className={cx(
          "fixed inset-x-0 z-30 rounded-b-lg border-t border-material-edge px-4 pb-4 shadow-lg",
          "bg-material-thick backdrop-blur-thick reduced-transparency:bg-surface reduced-transparency:backdrop-filter-none",
          "sheet",
          SHEET_TOP,
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-full opacity-0",
        )}
      >
        <nav aria-label="Main">
          <ul className="divide-y divide-separator">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  viewTransition
                  aria-current={navCurrent(item)}
                  className={cx(
                    "flex min-h-12 items-center py-3 text-headline font-bold",
                    navCurrent(item) ? "text-accent" : "text-ink",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
