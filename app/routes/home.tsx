import { pageMeta } from "~/lib/meta";
import type { Route } from "./+types/home";

/** Meta for /. The one-page layout (routes/one-page.tsx) renders the page and its section. */
export const meta: Route.MetaFunction = () => pageMeta("home");

export default function Home() {
  return null;
}
