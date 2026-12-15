import { useEffect, useRef } from "react";
import { cx } from "~/lib/cx";

type Vec3 = readonly [number, number, number];
type Rgb = readonly [number, number, number];
type Face = readonly [number, number, number];
type Point = { x: number; y: number; z: number };

type Ring = {
  radius: number;
  tiltX: number;
  tiltZ: number;
  particles: readonly number[];
  particleSpeed: number;
  particleRadius: number;
};

type View = {
  project: (v: Vec3) => Point;
  projectRing: (ring: Ring, theta: number) => Point;
  cx: number;
  cy: number;
  radius: number;
  angle: number;
};

const HAIRLINE: Rgb = [160, 180, 215];
const INK: Rgb = [242, 245, 250];
const NAVY: Rgb = [28, 55, 104];

const SPHERE_SHARE = 0.33;
const PERSPECTIVE = 3.6;
const PITCH = 0.24;
const TURN_PER_PAGE = Math.PI * 2.4;
const EASE = 0.11;
const SETTLE = 0.00015;
const FIELD_ALPHA = 0.4;
const EDGE_ALPHA = { back: 0.08, front: 0.32 };
const VERTEX_ALPHA = 0.35;
const RING_ALPHA = { back: 0.12, front: 0.5 };
const RING_SEGMENTS = 88;
const MOTION_QUERY = "(width >= 64rem) and (prefers-reduced-motion: no-preference)";

const RINGS: readonly Ring[] = [
  {
    radius: 1.36,
    tiltX: 0.44 + PITCH * 0.28,
    tiltZ: 0.28,
    particles: [0.65, 3.79],
    particleSpeed: 0.72,
    particleRadius: 2.8,
  },
  {
    radius: 1.22,
    tiltX: -0.52 + PITCH * 0.28,
    tiltZ: -0.38,
    particles: [2.1],
    particleSpeed: -0.55,
    particleRadius: 2.3,
  },
];

const ICOSAHEDRON_FACES: readonly Face[] = [
  [0, 11, 5],
  [0, 5, 1],
  [0, 1, 7],
  [0, 7, 10],
  [0, 10, 11],
  [1, 5, 9],
  [5, 11, 4],
  [11, 10, 2],
  [10, 7, 6],
  [7, 1, 8],
  [3, 9, 4],
  [3, 4, 2],
  [3, 2, 6],
  [3, 6, 8],
  [3, 8, 9],
  [4, 9, 5],
  [2, 4, 11],
  [6, 2, 10],
  [8, 6, 7],
  [9, 8, 1],
];

function normalize([x, y, z]: Vec3): Vec3 {
  const length = Math.hypot(x, y, z);
  return [x / length, y / length, z / length];
}

function vertexAt(vertices: readonly Vec3[], index: number): Vec3 {
  const vertex = vertices[index];
  if (!vertex) throw new Error(`Geodesic sphere has no vertex ${index}`);
  return vertex;
}

/** A unit geodesic sphere: an icosahedron split `subdivisions` times, as vertices and edges. */
function buildGeodesicSphere(subdivisions: number) {
  const phi = (1 + Math.sqrt(5)) / 2;
  const vertices: Vec3[] = (
    [
      [-1, phi, 0],
      [1, phi, 0],
      [-1, -phi, 0],
      [1, -phi, 0],
      [0, -1, phi],
      [0, 1, phi],
      [0, -1, -phi],
      [0, 1, -phi],
      [phi, 0, -1],
      [phi, 0, 1],
      [-phi, 0, -1],
      [-phi, 0, 1],
    ] as const
  ).map(normalize);
  let faces: readonly Face[] = ICOSAHEDRON_FACES;

  for (let level = 0; level < subdivisions; level++) {
    const midpoints = new Map<string, number>();
    const midpoint = (a: number, b: number) => {
      const key = a < b ? `${a}_${b}` : `${b}_${a}`;
      const known = midpoints.get(key);
      if (known !== undefined) return known;
      const [ax, ay, az] = vertexAt(vertices, a);
      const [bx, by, bz] = vertexAt(vertices, b);
      vertices.push(normalize([ax + bx, ay + by, az + bz]));
      midpoints.set(key, vertices.length - 1);
      return vertices.length - 1;
    };
    const next: Face[] = [];
    for (const [a, b, c] of faces) {
      const ab = midpoint(a, b);
      const bc = midpoint(b, c);
      const ca = midpoint(c, a);
      next.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
    }
    faces = next;
  }

  const seen = new Set<string>();
  const edges: [number, number][] = [];
  for (const [a, b, c] of faces) {
    for (const [u, v] of [
      [a, b],
      [b, c],
      [c, a],
    ] as const) {
      const key = u < v ? `${u}_${v}` : `${v}_${u}`;
      if (seen.has(key)) continue;
      seen.add(key);
      edges.push([u, v]);
    }
  }
  return { vertices, edges };
}

const SPHERE = buildGeodesicSphere(2);

function rgba(from: Rgb, to: Rgb, t: number, alpha: number): string {
  const mix = (i: 0 | 1 | 2) => Math.round(from[i] + (to[i] - from[i]) * t);
  return `rgba(${mix(0)}, ${mix(1)}, ${mix(2)}, ${alpha.toFixed(3)})`;
}

function makeView(size: number, angle: number): View {
  const center = size / 2;
  const radius = size * SPHERE_SHARE;
  const fov = radius * PERSPECTIVE;
  const [cosY, sinY] = [Math.cos(angle), Math.sin(angle)];
  const [cosX, sinX] = [Math.cos(PITCH), Math.sin(PITCH)];
  const toScreen = (x: number, y: number, z: number): Point => {
    const scale = fov / (fov - z * radius);
    return { x: center + x * radius * scale, y: center + y * radius * scale, z };
  };

  return {
    cx: center,
    cy: center,
    radius,
    angle,
    project: ([x, y, z]) => {
      const turnedX = x * cosY - z * sinY;
      const turnedZ = x * sinY + z * cosY;
      return toScreen(turnedX, y * cosX - turnedZ * sinX, y * sinX + turnedZ * cosX);
    },
    projectRing: (ring, theta) => {
      const flatX = Math.cos(theta) * ring.radius;
      const flatZ = Math.sin(theta) * ring.radius;
      const tiltedY = -flatZ * Math.sin(ring.tiltX);
      const tiltedZ = flatZ * Math.cos(ring.tiltX);
      const [cosZ, sinZ] = [Math.cos(ring.tiltZ), Math.sin(ring.tiltZ)];
      return toScreen(flatX * cosZ - tiltedY * sinZ, flatX * sinZ + tiltedY * cosZ, tiltedZ);
    },
  };
}

function drawField(ctx: CanvasRenderingContext2D, view: View) {
  const { cx: x, cy: y, radius } = view;
  const field = ctx.createRadialGradient(
    x - radius * 0.22,
    y - radius * 0.22,
    radius * 0.08,
    x,
    y,
    radius * 1.02,
  );
  field.addColorStop(0, rgba(NAVY, NAVY, 0, FIELD_ALPHA));
  field.addColorStop(0.68, rgba(NAVY, NAVY, 0, FIELD_ALPHA * 0.42));
  field.addColorStop(1, rgba(NAVY, NAVY, 0, 0));
  ctx.fillStyle = field;
  ctx.beginPath();
  ctx.arc(x, y, radius * 1.02, 0, Math.PI * 2);
  ctx.fill();
}

function drawSphere(ctx: CanvasRenderingContext2D, view: View) {
  const points = SPHERE.vertices.map(view.project);
  const edges = SPHERE.edges
    .map(([a, b]) => ({ a: points[a], b: points[b] }))
    .filter((edge): edge is { a: Point; b: Point } => edge.a !== undefined && edge.b !== undefined)
    .toSorted((one, two) => one.a.z + one.b.z - (two.a.z + two.b.z));

  for (const { a, b } of edges) {
    const depth = ((a.z + b.z) / 2 + 1) / 2;
    const alpha = EDGE_ALPHA.back + (EDGE_ALPHA.front - EDGE_ALPHA.back) * depth * depth;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.strokeStyle = rgba(HAIRLINE, INK, depth * depth, alpha);
    ctx.lineWidth = 0.6 + 0.6 * depth;
    ctx.stroke();
  }

  for (const point of points) {
    if (point.z <= 0.28) continue;
    const t = (point.z - 0.28) / 0.72;
    ctx.beginPath();
    ctx.arc(point.x, point.y, 1.1 + 0.5 * t, 0, Math.PI * 2);
    ctx.fillStyle = rgba(HAIRLINE, INK, t, t * VERTEX_ALPHA);
    ctx.fill();
  }
}

function drawParticles(ctx: CanvasRenderingContext2D, view: View, ring: Ring, front: boolean) {
  for (const start of ring.particles) {
    const point = view.projectRing(ring, start + view.angle * ring.particleSpeed);
    if (point.z >= 0 !== front) continue;
    ctx.beginPath();
    ctx.arc(point.x, point.y, ring.particleRadius, 0, Math.PI * 2);
    ctx.fillStyle = front ? rgba(INK, INK, 0, 0.92) : rgba(HAIRLINE, HAIRLINE, 0, 0.28);
    ctx.fill();
    if (!front) continue;
    ctx.beginPath();
    ctx.arc(point.x, point.y, ring.particleRadius + 2.4, 0, Math.PI * 2);
    ctx.strokeStyle = rgba(INK, INK, 0, 0.3);
    ctx.lineWidth = 0.9;
    ctx.stroke();
  }
}

/** Draws the half of each ring, and its particles, that lies in front of or behind the sphere. */
function drawRings(ctx: CanvasRenderingContext2D, view: View, front: boolean) {
  for (const ring of RINGS) {
    for (let i = 0; i < RING_SEGMENTS; i++) {
      const p1 = view.projectRing(ring, (i / RING_SEGMENTS) * Math.PI * 2);
      const p2 = view.projectRing(ring, ((i + 1) / RING_SEGMENTS) * Math.PI * 2);
      const z = (p1.z + p2.z) / 2;
      if (z >= 0 !== front) continue;
      const t = front ? (z + ring.radius) / (2 * ring.radius) : 0;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle = rgba(
        HAIRLINE,
        INK,
        t,
        RING_ALPHA.back + (RING_ALPHA.front - RING_ALPHA.back) * t,
      );
      ctx.lineWidth = front ? 0.8 + 0.4 * t : 0.75;
      ctx.stroke();
    }
    drawParticles(ctx, view, ring, front);
  }
}

function drawGlobe(ctx: CanvasRenderingContext2D, size: number, angle: number) {
  ctx.clearRect(0, 0, size, size);
  if (size === 0) return;
  const view = makeView(size, angle);
  drawRings(ctx, view, false);
  drawField(ctx, view);
  drawSphere(ctx, view);
  drawRings(ctx, view, true);
}

function scrollAngle(motion: MediaQueryList): number {
  if (!motion.matches) return 0;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  return scrollable > 0 ? (window.scrollY / scrollable) * TURN_PER_PAGE : 0;
}

/** Draws the globe, then redraws only while it eases towards the page's scroll position. */
function runGlobe(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D): () => void {
  const motion = window.matchMedia(MOTION_QUERY);
  let size = 0;
  let angle = scrollAngle(motion);
  let frame = 0;

  const tick = () => {
    const goal = scrollAngle(motion);
    const gap = goal - angle;
    angle = Math.abs(gap) < SETTLE ? goal : angle + gap * EASE;
    drawGlobe(ctx, size, angle);
    frame = angle === goal ? 0 : requestAnimationFrame(tick);
  };
  const onScroll = () => {
    if (motion.matches && frame === 0) frame = requestAnimationFrame(tick);
  };
  const onMotionChange = () => {
    angle = scrollAngle(motion);
    drawGlobe(ctx, size, angle);
  };
  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    size = canvas.clientWidth;
    canvas.width = Math.round(size * ratio);
    canvas.height = Math.round(size * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    drawGlobe(ctx, size, angle);
  };

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  window.addEventListener("scroll", onScroll, { passive: true });
  motion.addEventListener("change", onMotionChange);
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener("scroll", onScroll);
    motion.removeEventListener("change", onMotionChange);
  };
}

/**
 * Geodesic wireframe globe on a navy field, circled by two hairline rings that carry
 * particles, placed by `className`. From the lg breakpoint, without a reduced-motion
 * preference, it turns with the page's scroll and rests when the scroll does; otherwise it
 * is drawn once and holds still.
 */
export function Globe({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    return runGlobe(canvas, ctx);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cx("pointer-events-none aspect-square", className)}
    />
  );
}
