import { ExternalLink } from "~/components/ExternalLink";
import { site } from "~/content/site";
import { ArrowUpRightIcon } from "~/icons/ui";
import type { Post } from "~/lib/posts";

const { blog } = site.portfolioPage;

function postMeta(post: Post): string {
  return post.readingMinutes ? `${post.year} · ${post.readingMinutes} min read` : post.year;
}

/**
 * Posts as hairline-ruled rows, the same grammar as the project rows: the whole row links
 * out, the title over its year and reading time. Says so when there are none.
 */
export function BlogList({ posts }: { posts: readonly Post[] }) {
  if (posts.length === 0) {
    return <p className="text-ink-secondary">{blog.empty}</p>;
  }
  return (
    <ul className="border-t border-separator">
      {posts.map((post) => (
        <li key={post.url + post.title}>
          <a
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid grid-cols-[minmax(0,1fr)_2.75rem] items-center gap-4 border-b border-separator py-4"
          >
            <span>
              <span className="block max-w-[54ch] text-headline transition-colors group-hover:text-accent">
                {post.title}
              </span>
              <span className="mt-1 block type-meta text-ink-secondary">{postMeta(post)}</span>
            </span>
            <span className="justify-self-end text-ink-tertiary transition-colors group-hover:text-accent">
              <ArrowUpRightIcon />
            </span>
            <span className="sr-only"> (opens in new tab)</span>
          </a>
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
