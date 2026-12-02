import type { ReactNode } from "react";

export type LogoProps = { size?: number; className?: string };

/** Monochrome 24×24 brand logo frame, filled with `currentColor` and hidden from assistive tech. */
export function LogoSvg({
  size = 24,
  className,
  children,
  viewBox = "0 0 24 24",
}: LogoProps & { children: ReactNode; viewBox?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={viewBox}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {children}
    </svg>
  );
}
