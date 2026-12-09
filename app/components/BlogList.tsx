import { ExternalLink } from "~/components/ExternalLink";
import { site } from "~/content/site";
import type { Post } from "~/lib/posts";

const { blog } = site.portfolioPage;

function postMeta(post: Post): string {
  return post.readingMinutes ? `${post.year} · ${post.readingMinutes} min read` : post.year;
}

/**
 * Posts as rows divided by hairlines: the title links out, with the year and reading time
 * beside it from the md breakpoint and under it on phones. Says so when there are none.
 */
export function BlogList({ posts }: { posts: readonly Post[] }) {
  if (posts.length === 0) {
    return <p className="text-ink-secondary">{blog.empty}</p>;
  }
  return (
    <ul className="divide-y divide-separator border-y border-separator">
      {posts.map((post) => (
        <li
          key={post.url + post.title}
          className="flex flex-col gap-1 py-5 md:flex-row md:items-baseline md:justify-between md:gap-8"
        >
          <p className="max-w-[54ch]">
            <ExternalLink href={post.url}>{post.title}</ExternalLink>
          </p>
          <p className="shrink-0 type-label text-ink-secondary">{postMeta(post)}</p>
        </li>
      ))}
    </ul>
  );
}

/** Shown in place of the list when the posts loader fails: the error and a link to Medium. */
export function BlogError() {
  return (
    <p>
      <span className="text-ink-secondary">{blog.error} </span>
      <ExternalLink href={blog.profileUrl}>{blog.errorLink}</ExternalLink>
    </p>
  );
}
