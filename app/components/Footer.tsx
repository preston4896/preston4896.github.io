import { site } from "~/content/site";

// Evaluated at module load (build time when prerendering, page load in the browser).
const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="mx-auto max-w-[1080px] px-4 pt-12 pb-[max(3rem,env(safe-area-inset-bottom))] md:px-6">
      <p className="text-footnote text-ink-secondary">
        © <span suppressHydrationWarning>{year}</span> · {site.footer.credit}
      </p>
    </footer>
  );
}
