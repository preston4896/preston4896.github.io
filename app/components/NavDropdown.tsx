import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { Link } from "react-router";
import { useNavCurrent } from "~/hooks/useNavCurrent";
import { cx } from "~/lib/cx";

type NavDropdownProps = {
  item: {
    label: string;
    href: string;
    children: readonly { label: string; href: string }[];
  };
};

export const NAV_LINK_CLASS = "type-label flex min-h-11 items-center rounded-sm font-semibold!";

/** Closes the open menu on Escape (focus back to the parent link) or a press outside it. */
function useDismiss(
  open: boolean,
  rootRef: RefObject<HTMLElement | null>,
  linkRef: RefObject<HTMLAnchorElement | null>,
  close: () => void,
) {
  useEffect(() => {
    if (!open) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") {
        return;
      }
      if (rootRef.current?.contains(document.activeElement)) {
        linkRef.current?.focus();
      }
      close();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        close();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, rootRef, linkRef, close]);
}

/**
 * Desktop nav link with a submenu, revealed while the pointer is over it or keyboard focus
 * is inside it. The parent label stays a link to its own page.
 */
export function NavDropdown({ item }: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLLIElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const navCurrent = useNavCurrent();
  const close = useCallback(() => setOpen(false), []);
  useDismiss(open, rootRef, linkRef, close);

  return (
    // The submenu is a progressive reveal: its links follow the parent in tab order.
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <li
      ref={rootRef}
      onPointerEnter={() => setOpen(true)}
      onPointerLeave={close}
      onFocus={(event) => {
        if (event.target.matches(":focus-visible")) {
          setOpen(true);
        }
      }}
      onBlur={(event) => {
        if (!rootRef.current?.contains(event.relatedTarget)) {
          close();
        }
      }}
      className="relative flex items-center"
    >
      <Link
        ref={linkRef}
        to={item.href}
        viewTransition
        aria-current={navCurrent(item)}
        onClick={close}
        className={cx(
          NAV_LINK_CLASS,
          "px-3 transition-colors",
          navCurrent(item)
            ? "text-accent"
            : open
              ? "text-ink"
              : "text-ink-secondary hover:text-ink",
        )}
      >
        {item.label}
      </Link>
      <div
        className={cx(
          "absolute top-full left-0 pt-2 duration-200 ease-out",
          // visibility flips at once on open, so Tab reaches the links; it waits out the fade on close
          open
            ? "visible translate-y-0 opacity-100 transition-[opacity,translate]"
            : "invisible -translate-y-1 opacity-0 transition-[opacity,translate,visibility]",
        )}
      >
        <ul className="min-w-44 rounded-md bg-surface-raised p-1.5 shadow-md ring-1 ring-material-edge">
          {item.children.map((child) => (
            <li key={child.href}>
              <Link
                to={child.href}
                viewTransition
                aria-current={navCurrent(child)}
                onClick={close}
                className={cx(
                  "flex min-h-11 items-center rounded-sm px-3 text-callout font-medium transition-colors",
                  navCurrent(child)
                    ? "text-accent"
                    : "text-ink-secondary hover:bg-fill hover:text-ink",
                )}
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
