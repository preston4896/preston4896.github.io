import { Fragment, useEffect, useRef, type ReactNode } from "react";
import { useLocation } from "react-router";
import { Timeline } from "~/components/Timeline";
import { AboutSection } from "~/components/sections/AboutSection";
import { ContactSection } from "~/components/sections/ContactSection";
import { PortfolioSection } from "~/components/sections/PortfolioSection";
import { Section } from "~/components/sections/Section";
import { TechSection } from "~/components/sections/TechSection";
import { site } from "~/content/site";
import { useSectionSpy } from "~/hooks/currentSection";
import { renderMarkdown } from "~/lib/markdown";
import { pageMeta, personJsonLd } from "~/lib/meta";
import { postSource, type Post } from "~/lib/posts";
import { getProjects } from "~/lib/projects";
import { getTimeline } from "~/lib/timeline";
import aboutMarkdown from "~/content/about-me.md?raw";
import type { Route } from "./+types/home";

/** Projects and posts the Portfolio section previews; the rest are on /projects and /blog. */
const PREVIEW_LIMIT = 5;

/**
 * Runs at build time: / is prerendered, so every section lands in its HTML. A failing post source shows the blog error instead of the list.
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

export const meta: Route.MetaFunction = () => pageMeta("home");

/**
 * Scrolls to the section the URL's fragment names, About without one. On page load it jumps
 * there (a plain load of / stays at the top); after a nav link it moves focus to the
 * section and scrolls as the CSS `scroll-behavior` says (app.css: smooth unless motion is
 * reduced). Runs on every new location, so pressing the current link scrolls again.
 */
function useScrollToSection() {
  const location = useLocation();
  const landingKey = useRef(location.key);

  useEffect(() => {
    const { hash } = location;
    const firstLoad = location.key === landingKey.current;
    if (firstLoad && !hash) {
      return;
    }
    const section = document.getElementById(hash ? decodeURIComponent(hash.slice(1)) : "about");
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
      section.scrollIntoView({ block: "start" });
    });
    return () => clearTimeout(timer);
  }, [location]);
}

export default function Home({ loaderData }: Route.ComponentProps) {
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
    <div className="flex flex-col gap-24 lg:gap-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJsonLd }} />
      {site.nav.map((link) => (
        <Fragment key={link.section}>{sections[link.section]}</Fragment>
      ))}
    </div>
  );
}
