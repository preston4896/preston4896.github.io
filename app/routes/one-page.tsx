import { Fragment, useEffect, useRef, type ReactNode } from "react";
import { Outlet, useLocation } from "react-router";
import { Timeline } from "~/components/Timeline";
import { AboutSection } from "~/components/sections/AboutSection";
import { ContactSection } from "~/components/sections/ContactSection";
import { PortfolioSection } from "~/components/sections/PortfolioSection";
import { Section } from "~/components/sections/Section";
import { TechSection } from "~/components/sections/TechSection";
import { site } from "~/content/site";
import { useSectionSpy } from "~/hooks/currentSection";
import { renderMarkdown } from "~/lib/markdown";
import { sectionForPath } from "~/lib/sections";
import { personJsonLd } from "~/lib/meta";
import { postSource, type Post } from "~/lib/posts";
import { getProjects } from "~/lib/projects";
import { getTimeline } from "~/lib/timeline";
import aboutMarkdown from "~/content/about-me.md?raw";
import type { Route } from "./+types/one-page";

/** Projects and posts the Portfolio section previews; the rest are on /projects and /blog. */
const PREVIEW_LIMIT = 5;

/**
 * Runs at build time: /, /tech, /portfolio and /contact are prerendered, so every section
 * lands in their HTML. A failing post source shows the blog error instead of the list.
 */
export async function loader() {
  let posts: Post[] | null;
  try {
    posts = (await postSource.getPosts()).slice(0, PREVIEW_LIMIT);
  } catch (error) {
    console.error("Loading posts for the Portfolio section failed:", error);
    posts = null;
  }
  return {
    aboutHtml: renderMarkdown(aboutMarkdown),
    timeline: getTimeline(),
    projects: getProjects().slice(0, PREVIEW_LIMIT),
    posts,
  };
}

/**
 * Scrolls to the section the URL names (its fragment, else its path). On page load it jumps
 * there (a plain load of / stays at the top); after a nav link it moves focus to the
 * section and scrolls smoothly unless motion is reduced. Runs on every new location, so
 * pressing the link of the path already open scrolls again.
 */
function useScrollToSection() {
  const location = useLocation();
  const landingKey = useRef(location.key);

  useEffect(() => {
    const { pathname, hash } = location;
    const firstLoad = location.key === landingKey.current;
    if (firstLoad && pathname === "/" && !hash) {
      return;
    }
    const id = hash ? decodeURIComponent(hash.slice(1)) : sectionForPath(pathname);
    const section = id ? document.getElementById(id) : null;
    if (!section) {
      return;
    }
    if (firstLoad) {
      section.scrollIntoView({ behavior: "instant", block: "start" });
      return;
    }
    // Next task: after root's focus-on-navigate, which runs later in this commit and
    // would cancel a smooth scroll already under way.
    const timer = setTimeout(() => {
      section.focus({ preventScroll: true });
      const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
      section.scrollIntoView({ behavior: smooth ? "smooth" : "instant", block: "start" });
    });
    return () => clearTimeout(timer);
  }, [location]);
}

export default function OnePage({ loaderData }: Route.ComponentProps) {
  const { aboutHtml, timeline, projects, posts } = loaderData;
  useScrollToSection();
  useSectionSpy();

  const sections: Record<string, ReactNode> = {
    about: <AboutSection html={aboutHtml} />,
    tech: <TechSection />,
    timeline: (
      <Section id="timeline" title={site.timeline.heading}>
        <Timeline items={timeline} />
      </Section>
    ),
    portfolio: <PortfolioSection projects={projects} posts={posts} />,
    contact: <ContactSection />,
  };

  return (
    <div className="flex flex-col gap-28 lg:gap-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJsonLd }} />
      {site.nav.map((link) => (
        <Fragment key={link.section}>{sections[link.section]}</Fragment>
      ))}
      <Outlet />
    </div>
  );
}
