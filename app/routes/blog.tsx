import type { ReactNode } from "react";
import { BlogError, BlogList } from "~/components/BlogList";
import { PageContainer } from "~/components/PageContainer";
import { SectionHeading } from "~/components/SectionHeading";
import { site } from "~/content/site";
import { pageMeta } from "~/lib/meta";
import { postSource } from "~/lib/posts";
import type { Route } from "./+types/blog";

export const meta: Route.MetaFunction = () => pageMeta("blog");

/** Runs at build time: /blog is prerendered, so every post lands in its HTML. */
export async function loader() {
  return { posts: await postSource.getPosts() };
}

function BlogPage({ children }: { children: ReactNode }) {
  return (
    <PageContainer>
      <div className="max-w-[680px]">
        <SectionHeading as="h1" title={site.portfolioPage.blog.heading} className="mb-8 md:mb-12" />
        {children}
      </div>
    </PageContainer>
  );
}

export default function Blog({ loaderData }: Route.ComponentProps) {
  return (
    <BlogPage>
      <BlogList posts={loaderData.posts} />
    </BlogPage>
  );
}

export function ErrorBoundary() {
  return (
    <BlogPage>
      <BlogError />
    </BlogPage>
  );
}
