import { PageContainer } from "~/components/PageContainer";
import { ProjectList } from "~/components/ProjectList";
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
      <div className="max-w-[680px]">
        <SectionHeading
          as="h1"
          title={site.portfolioPage.projects.heading}
          className="mb-8 md:mb-12"
        />
        <ProjectList projects={loaderData.projects} />
      </div>
    </PageContainer>
  );
}
