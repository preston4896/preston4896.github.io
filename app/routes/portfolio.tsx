import type { ReactNode } from "react";
import { Link, useLoaderData } from "react-router";
import { BlogError, BlogList } from "~/components/BlogList";
import { PageContainer } from "~/components/PageContainer";
import { ProjectGrid } from "~/components/ProjectGrid";
import { SectionHeading } from "~/components/SectionHeading";
import { site } from "~/content/site";
import { ChevronRightIcon } from "~/icons/ui";
import { pageMeta } from "~/lib/meta";
import { postSource } from "~/lib/posts";
import { getProjects } from "~/lib/projects";
import type { Route } from "./+types/portfolio";

export const meta: Route.MetaFunction = () => pageMeta("portfolio");

/** Items each section previews (two rows of project cards); longer lists link to a full page. */
const PREVIEW_LIMIT = 4;

/**
 * Runs at build time: /portfolio is prerendered, so the previews land in its HTML. Only the
 * previewed items are sent, plus whether each list has more.
 */
export async function loader() {
  const projects = getProjects();
  const posts = await postSource.getPosts();
  return {
    projects: projects.slice(0, PREVIEW_LIMIT),
    moreProjects: projects.length > PREVIEW_LIMIT,
    posts: posts.slice(0, PREVIEW_LIMIT),
    morePosts: posts.length > PREVIEW_LIMIT,
  };
}

const { portfolioPage, pages } = site;

/** Internal text link to a section's full list; the context names the list for screen readers. */
function ShowAllLink({ to, context }: { to: string; context: string }) {
  return (
    <Link
      to={to}
      viewTransition
      className="mt-4 inline-flex min-h-11 items-center gap-1 text-headline text-accent hover:underline focus-visible:underline"
    >
      {portfolioPage.showAll}
      <span className="sr-only"> {context}</span>
      <ChevronRightIcon size={16} />
    </Link>
  );
}

type SectionProps = { id: string; title: string; children: ReactNode };

function Section({ id, title, children }: SectionProps) {
  return (
    <section aria-labelledby={id}>
      <SectionHeading id={id} title={title} className="mb-8" />
      {children}
    </section>
  );
}

function PortfolioPage({ projects, blog }: { projects?: ReactNode; blog: ReactNode }) {
  return (
    <PageContainer className="space-y-16 md:space-y-24">
      <SectionHeading as="h1" title={portfolioPage.heading} />
      {projects && (
        <Section id="projects-heading" title={portfolioPage.projects.heading}>
          {projects}
        </Section>
      )}
      <Section id="blog-heading" title={portfolioPage.blog.heading}>
        {blog}
      </Section>
    </PageContainer>
  );
}

export default function Portfolio() {
  const { projects, moreProjects, posts, morePosts } = useLoaderData<typeof loader>();
  return (
    <PortfolioPage
      projects={
        <>
          <ProjectGrid projects={projects} headingLevel="h3" />
          {moreProjects && (
            <ShowAllLink to={pages.projects.path} context={portfolioPage.projects.showAllContext} />
          )}
        </>
      }
      blog={
        <>
          <BlogList posts={posts} />
          {morePosts && (
            <ShowAllLink to={pages.blog.path} context={portfolioPage.blog.showAllContext} />
          )}
        </>
      }
    />
  );
}

export function ErrorBoundary() {
  return <PortfolioPage blog={<BlogError />} />;
}
