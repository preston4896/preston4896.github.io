import { PageContainer } from "~/components/PageContainer";
import { ProjectGrid } from "~/components/ProjectGrid";
import { SectionHeading } from "~/components/SectionHeading";
import { site } from "~/content/site";
import { pageMeta } from "~/lib/meta";
import { getProjects } from "~/lib/projects";
import type { Route } from "./+types/projects";

export const meta: Route.MetaFunction = () => pageMeta("projects");

/** Runs at build time: /projects is prerendered, so every project lands in its HTML. */
export function loader() {
  return { projects: getProjects() };
}

export default function Projects({ loaderData }: Route.ComponentProps) {
  return (
    <PageContainer>
      <SectionHeading
        as="h1"
        title={site.portfolioPage.projects.heading}
        className="mb-8 md:mb-12"
      />
      <ProjectGrid projects={loaderData.projects} headingLevel="h2" />
    </PageContainer>
  );
}
