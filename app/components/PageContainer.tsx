import type { ReactNode } from "react";
import { cx } from "~/lib/cx";

/** The shared page frame: same 1080px width and gutters as the nav and footer. */
export function PageContainer({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cx("mx-auto max-w-[1080px] px-4 pt-12 pb-16 md:px-6 md:pt-16 md:pb-24", className)}
    >
      {children}
    </div>
  );
}
