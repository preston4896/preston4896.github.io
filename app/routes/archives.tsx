import type { ReactNode } from "react";
import { useLoaderData } from "react-router";
import { ExternalLink } from "~/components/ExternalLink";
import { PageContainer } from "~/components/PageContainer";
import { SectionHeading } from "~/components/SectionHeading";
import { site } from "~/content/site";
import { pageMeta } from "~/lib/meta";
import { postSource, type Post } from "~/lib/posts";
import type { Route } from "./+types/archives";

export const meta: Route.MetaFunction = () => pageMeta("archives");

/** Runs at build time: /archives is prerendered, so the posts land in its HTML. */
export async function loader() {
  return { posts: await postSource.getPosts() };
}

const { archivesPage } = site;

function postMeta(post: Post): string {
  return post.readingMinutes ? `${post.year} · ${post.readingMinutes} min read` : post.year;
}

function ArchivesPage({ blog }: { blog: ReactNode }) {
  return (
    <PageContainer className="space-y-16 md:space-y-24">
      <SectionHeading as="h1" title={archivesPage.heading} />
      <section aria-labelledby="blog-heading" className="max-w-[680px]">
        <SectionHeading id="blog-heading" title={archivesPage.blog.heading} className="mb-8" />
        {blog}
      </section>
      <section aria-labelledby="misc-heading" className="max-w-[680px]">
        <SectionHeading id="misc-heading" title={archivesPage.misc.heading} className="mb-8" />
        <ul className="list-disc space-y-2 pl-5 marker:text-ink-tertiary">
          {site.misc.map((item) => (
            <li key={item.url}>
              <ExternalLink href={item.url}>{item.title}</ExternalLink>
              <p className="mt-1 text-footnote text-ink-secondary">{item.meta}</p>
            </li>
          ))}
        </ul>
      </section>
    </PageContainer>
  );
}

export default function Archives() {
  const { posts } = useLoaderData<typeof loader>();
  const blog =
    posts.length === 0 ? (
      <p className="text-ink-secondary">{archivesPage.blog.empty}</p>
    ) : (
      <ul className="list-disc space-y-2 pl-5 marker:text-ink-tertiary">
        {posts.map((post) => (
          <li key={post.url + post.title}>
            <ExternalLink href={post.url}>{post.title}</ExternalLink>
            <p className="mt-1 text-footnote text-ink-secondary">{postMeta(post)}</p>
          </li>
        ))}
      </ul>
    );
  return <ArchivesPage blog={blog} />;
}

export function ErrorBoundary() {
  return (
    <ArchivesPage
      blog={
        <p>
          <span className="text-ink-secondary">{archivesPage.blog.error} </span>
          <ExternalLink href={archivesPage.blog.profileUrl}>
            {archivesPage.blog.errorLink}
          </ExternalLink>
        </p>
      }
    />
  );
}
