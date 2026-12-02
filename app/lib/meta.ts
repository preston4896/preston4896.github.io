import type { MetaDescriptor } from "react-router";
import { site, type PageKey } from "~/content/site";

const ogImageUrl = new URL(site.ogImage.src, site.url).href;

/**
 * Builds the title, description, canonical, Open Graph and Twitter tags for a page.
 *
 * Args:
 *   page: Key into `site.pages`; its path, title and description feed every tag.
 *
 * Returns:
 *   Meta descriptors for a route's `meta` export.
 */
export function pageMeta(page: PageKey): MetaDescriptor[] {
  const { path, title, description } = site.pages[page];
  const url = new URL(path, site.url).href;
  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: site.person.name },
    { property: "og:url", content: url },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: ogImageUrl },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: site.ogImage.alt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: ogImageUrl },
    { name: "twitter:image:alt", content: site.ogImage.alt },
  ];
}

/**
 * JSON-LD `Person` for the home page, serialized for a `<script type="application/ld+json">`.
 *
 * Rendered in the page body rather than through a route `meta` export: React inserts and
 * removes a `<script>` in `<head>` by position, which throws `removeChild` when anything
 * else (browser extensions, interrupted view transitions) has changed the head in between.
 */
export const personJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.person.name,
  url: site.url,
  jobTitle: site.person.jobTitle,
  sameAs: [...site.person.sameAs],
});
