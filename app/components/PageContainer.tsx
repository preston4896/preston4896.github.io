import type { ReactNode } from "react";
import { cx } from "~/lib/cx";

/** Frame for the pages beside the rail that are not the one-page site (lists, errors). */
export function PageContainer({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cx("pb-8", className)}>{children}</div>;
}
