import { pageMeta } from "~/lib/meta";
import type { Route } from "./+types/tech";

/** Meta for /tech. The one-page layout (routes/one-page.tsx) renders the page and its section. */
export const meta: Route.MetaFunction = () => pageMeta("tech");

export default function Tech() {
  return null;
}
