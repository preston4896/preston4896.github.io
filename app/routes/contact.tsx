import { pageMeta } from "~/lib/meta";
import type { Route } from "./+types/contact";

/** Meta for /contact. The one-page layout (routes/one-page.tsx) renders the page and its section. */
export const meta: Route.MetaFunction = () => pageMeta("contact");

export default function Contact() {
  return null;
}
