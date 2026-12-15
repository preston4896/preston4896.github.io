import { useEffect, useRef, type ReactNode } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation } from "react-router";
import { Footer } from "~/components/Footer";
import { MobileMenu } from "~/components/MobileMenu";
import { NotFoundContent } from "~/components/NotFoundContent";
import { PageContainer } from "~/components/PageContainer";
import { Rail } from "~/components/Rail";
import { site } from "~/content/site";
import appCss from "~/app.css?url";
// React Router's generated route types are only importable by relative path.
import type { Route } from "./+types/root";

export const links: Route.LinksFunction = () => [
  { rel: "stylesheet", href: appCss },
  { rel: "icon", href: "/favicon.png", type: "image/png" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="color-scheme" content="dark" />
        <meta name="theme-color" content="#070c17" />
        <Meta />
        <Links />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only rounded-sm bg-accent px-4 py-3 text-callout font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50"
        >
          Skip to content
        </a>
        <MobileMenu />
        <div className="lg:grid lg:grid-cols-[minmax(22.5rem,36vw)_minmax(0,1fr)]">
          <Rail />
          <div className="min-w-0 px-5 pt-16 md:px-10 lg:px-[clamp(2.5rem,6vw,7rem)] lg:pt-24">
            <main id="main" tabIndex={-1} className="max-w-[45rem]">
              {children}
            </main>
            <Footer />
          </div>
        </div>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

/** After each client-side navigation, move focus to the new page's content. */
function useFocusMainOnNavigate() {
  const { pathname } = useLocation();
  const previous = useRef(pathname);
  useEffect(() => {
    if (previous.current === pathname) {
      return;
    }
    previous.current = pathname;
    document.getElementById("main")?.focus({ preventScroll: true });
  }, [pathname]);
}

export default function App() {
  useFocusMainOnNavigate();
  return <Outlet />;
}

/**
 * Shown before hydration on URLs that weren't prerendered. The build copies that
 * fallback page to 404.html, so every unknown URL gets this message even without
 * JavaScript; the client router then renders the real not-found route.
 */
export function HydrateFallback() {
  return <NotFoundContent />;
}

export const meta: Route.MetaFunction = () => [
  { title: site.notFound.title },
  { name: "robots", content: "noindex" },
];

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const detail = error instanceof Error ? error.message : undefined;
  return (
    <PageContainer>
      <h1 className="text-title-1">Something went wrong</h1>
      <p className="mt-8 max-w-[54ch] text-ink-secondary">
        This page failed to load. Reload to try again, or go back to the{" "}
        <a href="/" className="text-accent hover:underline focus-visible:underline">
          home page
        </a>
        .
      </p>
      {import.meta.env.DEV && detail && (
        <pre className="mt-8 type-code text-ink-secondary">{detail}</pre>
      )}
    </PageContainer>
  );
}
