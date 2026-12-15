import { pageMeta } from "~/lib/meta";
import type { Route } from "./+types/portfolio";

/** Meta for /portfolio. The one-page layout (routes/one-page.tsx) renders the page and its section. */
export const meta: Route.MetaFunction = () => pageMeta("portfolio");

export default function Portfolio() {
  return null;
}
