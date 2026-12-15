import type { CSSProperties } from "react";
import { cx } from "~/lib/cx";

const RADIUS = 90;
const TILT = (12 * Math.PI) / 180;
const LATITUDES = [-60, -30, 0, 30, 60];
const MERIDIANS = 8;

const parallels = LATITUDES.map((degrees) => {
  const lat = (degrees * Math.PI) / 180;
  const rx = RADIUS * Math.cos(lat);
  return { cy: -RADIUS * Math.sin(lat) * Math.cos(TILT), rx, ry: rx * Math.sin(TILT) };
});

/**
 * Wireframe globe on a navy field, placed by `className`. Each meridian is a circle
 * squashed on X by cos(--spin + i × 22.5°); app.css animates --spin with the page's
 * scroll from the lg breakpoint, so the globe turns only while the page scrolls.
 */
export function Globe({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-100 -100 200 200"
      aria-hidden="true"
      focusable="false"
      className={cx("globe pointer-events-none aspect-square", className)}
    >
      <defs>
        <radialGradient id="globe-field">
          <stop offset="0%" className="[stop-color:var(--color-navy)] [stop-opacity:0.5]" />
          <stop offset="100%" className="[stop-color:var(--color-navy)] [stop-opacity:0]" />
        </radialGradient>
      </defs>
      <circle r="100" fill="url(#globe-field)" />
      {parallels.map(({ cy, rx, ry }) => (
        <ellipse key={cy} className="globe-line" cx="0" cy={cy} rx={rx} ry={ry} />
      ))}
      {Array.from({ length: MERIDIANS }, (_, i) => (
        <ellipse
          key={i}
          className="globe-line globe-meridian"
          rx={RADIUS}
          ry={RADIUS}
          style={{ "--i": i } as CSSProperties}
        />
      ))}
      <circle
        r={RADIUS}
        className="fill-none stroke-accent/30 [vector-effect:non-scaling-stroke]"
        strokeWidth="1"
      />
    </svg>
  );
}
