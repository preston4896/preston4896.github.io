import { site } from "~/content/site";

// Evaluated at module load (build time when prerendering, page load in the browser).
const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="mt-28 max-w-[45rem] border-t border-separator pt-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] lg:mt-36">
      <p className="text-footnote text-ink-secondary">
        © <span suppressHydrationWarning>{year}</span> · {site.footer.credit}
      </p>
    </footer>
  );
}
