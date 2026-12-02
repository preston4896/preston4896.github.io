import { NotFoundContent } from "~/components/NotFoundContent";
import { site } from "~/content/site";
import type { Route } from "./+types/not-found";

export const meta: Route.MetaFunction = () => [
  { title: site.notFound.title },
  { name: "description", content: site.notFound.description },
  { name: "robots", content: "noindex" },
];

export default function NotFound() {
  return <NotFoundContent />;
}
