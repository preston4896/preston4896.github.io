import { index, layout, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  // One page for all four: each route only sets its own meta and the section it opens at.
  layout("routes/one-page.tsx", [
    index("routes/home.tsx"),
    route("tech", "routes/tech.tsx"),
    route("portfolio", "routes/portfolio.tsx"),
    route("contact", "routes/contact.tsx"),
  ]),
  route("projects", "routes/projects.tsx"),
  route("blog", "routes/blog.tsx"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
