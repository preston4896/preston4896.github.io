import { ExternalLink } from "~/components/ExternalLink";
import { site } from "~/content/site";
import type { Post } from "~/lib/posts";

const { blog } = site.portfolioPage;

function postMeta(post: Post): string {
  return post.readingMinutes ? `${post.year} · ${post.readingMinutes} min read` : post.year;
}

/** Bulleted list of posts with a year and reading-time line under each; says so when empty. */
export function BlogList({ posts }: { posts: readonly Post[] }) {
  if (posts.length === 0) {
    return <p className="text-ink-secondary">{blog.empty}</p>;
  }
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-ink-tertiary">
      {posts.map((post) => (
        <li key={post.url + post.title}>
          <ExternalLink href={post.url}>{post.title}</ExternalLink>
          <p className="mt-1 text-footnote text-ink-secondary">{postMeta(post)}</p>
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
