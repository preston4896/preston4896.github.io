import { useEffect, useId, useRef, useState, type RefObject } from "react";
import { Link, useLocation } from "react-router";
import { site } from "~/content/site";
import { useNavCurrent } from "~/hooks/useNavCurrent";
import { ChevronDownIcon } from "~/icons/ui";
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
  const controls = Array.from(sheet.querySelectorAll<HTMLElement>("a[href], button")).filter(
    (control) => !control.closest("[inert]"),
  );
  return toggle ? [toggle, ...controls] : controls;
}

type NavGroupProps = {
  item: { label: string; href: string; children: readonly { label: string; href: string }[] };
  onNavigate: () => void;
};

/** Nav link whose sub-links stay collapsed until its chevron is tapped. */
function NavGroup({ item, onNavigate }: NavGroupProps) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const navCurrent = useNavCurrent();
  return (
    <>
      <div className="flex items-center justify-between">
        <Link
          to={item.href}
          viewTransition
          aria-current={navCurrent(item)}
          onClick={onNavigate}
          className={cx(
            "flex min-h-12 grow items-center py-3 text-headline font-bold",
            navCurrent(item) ? "text-accent" : "text-ink",
          )}
        >
          {item.label}
        </Link>
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={listId}
          aria-label={`${item.label} pages`}
          onClick={() => setExpanded((value) => !value)}
          className="-mr-2 grid size-11 place-items-center rounded-sm text-ink-secondary"
        >
          <ChevronDownIcon
            className={cx("transition-transform duration-300 ease-sheet", expanded && "rotate-180")}
          />
        </button>
      </div>
      <div
        className={cx(
          "grid transition-[grid-template-rows] duration-300 ease-sheet",
          expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <ul
          id={listId}
          inert={!expanded}
          className="min-h-0 overflow-hidden border-l border-separator pl-4"
        >
          {item.children.map((child, index) => (
            <li key={child.href} className={cx(index === item.children.length - 1 && "mb-2")}>
              <Link
                to={child.href}
                viewTransition
                aria-current={navCurrent(child)}
                onClick={onNavigate}
                className={cx(
                  "flex min-h-11 items-center text-callout font-semibold",
                  navCurrent(child) ? "text-accent" : "text-ink-secondary",
                )}
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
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
                {"children" in item ? (
                  <NavGroup item={item} onNavigate={() => onClose("navigate")} />
                ) : (
                  <Link
                    to={item.href}
                    viewTransition
                    aria-current={navCurrent(item)}
                    onClick={() => onClose("navigate")}
                    className={cx(
                      "flex min-h-12 items-center py-3 text-headline font-bold",
                      navCurrent(item) ? "text-accent" : "text-ink",
                    )}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
