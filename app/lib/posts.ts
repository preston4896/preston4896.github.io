/**
 * Blog posts data layer.
 *
 * Components never import post data directly: `routes/portfolio.tsx` and
 * `routes/blog.tsx` call `postSource.getPosts()` in their loaders. Swapping the source
 * is a one-line change to `postSource` at the bottom of this file.
 *
 * Future options (neither is built yet):
 *
 * (a) Build time. Write a `mediumFeedSource` whose `getPosts()` fetches
 *     https://prestonong.medium.com/feed, parses the RSS <item>s (title, link,
 *     pubDate) into `Post`s and returns them. Because /portfolio and /blog are
 *     prerendered, their loaders run during `npm run build`, so the posts are baked
 *     into the HTML. A Vercel deploy hook (or a scheduled GitHub Action) rebuilds
 *     the site to pick up new posts.
 *
 * (b) Runtime. Expose an API (for example a Vercel function at /api/posts) that
 *     returns `Post[]` as JSON, then in portfolio.tsx and blog.tsx add a `clientLoader` that
 *     calls `httpPostSource("/api/posts").getPosts()`. The prerendered HTML keeps
 *     the build-time list; the browser refreshes it after load.
 */
import { site } from "~/content/site";

export type Post = {
  title: string;
  url: string;
  year: string; // ISO date later
  readingMinutes?: number;
  source: "medium";
};

export interface PostSource {
  getPosts(): Promise<Post[]>;
}

export const staticPostSource: PostSource = {
  getPosts: () => Promise.resolve(site.posts.map((post): Post => ({ ...post }))),
};

const REQUEST_TIMEOUT_MS = 8000;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parsePost(value: unknown, index: number): Post {
  if (!isRecord(value)) {
    throw new TypeError(`Post ${index} is not an object`);
  }
  const { title, url, year, readingMinutes, source } = value;
  if (typeof title !== "string" || typeof url !== "string" || typeof year !== "string") {
    throw new TypeError(`Post ${index} needs string "title", "url" and "year" fields`);
  }
  if (source !== "medium") {
    throw new TypeError(`Post ${index} has unsupported source ${JSON.stringify(source)}`);
  }
  if (readingMinutes !== undefined && typeof readingMinutes !== "number") {
    throw new TypeError(`Post ${index} has a non-numeric "readingMinutes"`);
  }
  const post: Post = { title, url, year, source };
  if (readingMinutes !== undefined) {
    post.readingMinutes = readingMinutes;
  }
  return post;
}

/**
 * Reads posts from a JSON endpoint that returns `Post[]`. Unused for now.
 *
 * Args:
 *   endpoint: URL of the JSON endpoint, e.g. "/api/posts".
 *
 * Returns:
 *   A PostSource whose `getPosts()` rejects with a descriptive error on timeout,
 *   a non-2xx response, or a response that doesn't match the `Post` shape.
 */
export function httpPostSource(endpoint: string): PostSource {
  return {
    async getPosts() {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
      try {
        const response = await fetch(endpoint, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });
        if (!response.ok) {
          throw new Error(`GET ${endpoint} failed with HTTP ${response.status}`);
        }
        const body: unknown = await response.json();
        if (!Array.isArray(body)) {
          throw new TypeError(
            `GET ${endpoint} returned ${typeof body}, expected an array of posts`,
          );
        }
        return body.map(parsePost);
      } catch (error) {
        if (controller.signal.aborted) {
          throw new Error(`GET ${endpoint} timed out after ${REQUEST_TIMEOUT_MS} ms`, {
            cause: error,
          });
        }
        throw error;
      } finally {
        clearTimeout(timer);
      }
    },
  };
}

// The single switch point:
export const postSource: PostSource = staticPostSource;
