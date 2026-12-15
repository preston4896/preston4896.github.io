import { BlogError, BlogList } from "~/components/BlogList";
import { Section, SubHeading } from "~/components/sections/Section";
import { site } from "~/content/site";
import { ArrowUpRightIcon } from "~/icons/ui";
import type { Post } from "~/lib/posts";
import type { Project } from "~/lib/projects";

const { portfolioPage, pages } = site;

/** Link to a full list page, opened in a new tab; the context names the list. */
function ShowAllLink({ href, context }: { href: string; context: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="mt-2 inline-flex min-h-11 items-center gap-1 text-headline text-accent hover:underline focus-visible:underline"
    >
      {portfolioPage.showAll} {context}
      <ArrowUpRightIcon size={16} />
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  );
}

/** Projects as hairline-ruled rows: the whole row links to the repository. */
function ProjectRows({ projects }: { projects: readonly Project[] }) {
  return (
    <ul className="border-t border-separator">
      {projects.map((project) => (
        <li key={project.url}>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid grid-cols-[minmax(0,1fr)_2.75rem] items-center gap-4 border-b border-separator py-4"
          >
            <span>
              <span className="block text-headline transition-colors group-hover:text-accent">
                {project.title}
              </span>
              <span className="mt-0.5 block text-callout text-ink-secondary">
                {project.summary}
              </span>
            </span>
            <span className="justify-self-end text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRightIcon />
            </span>
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

type PortfolioSectionProps = {
  projects: readonly Project[];
  /** Null when the post source failed to load. */
  posts: readonly Post[] | null;
};

/** The first projects and posts, each list ending in a link to its full page in a new tab. */
export function PortfolioSection({ projects, posts }: PortfolioSectionProps) {
  return (
    <Section id="portfolio" title={portfolioPage.heading}>
      <SubHeading>{portfolioPage.projects.heading}</SubHeading>
      <ProjectRows projects={projects} />
      <ShowAllLink href={pages.projects.path} context={portfolioPage.projects.showAllContext} />

      <SubHeading>{portfolioPage.blog.heading}</SubHeading>
      {posts ? <BlogList posts={posts} /> : <BlogError />}
      <ShowAllLink href={pages.blog.path} context={portfolioPage.blog.showAllContext} />
    </Section>
  );
}
