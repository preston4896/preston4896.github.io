import { useId, useState } from "react";
import { ArrowUpRightIcon, ChevronDownIcon } from "~/icons/ui";
import { cx } from "~/lib/cx";
import type { Project } from "~/lib/projects";

type HeadingLevel = "h2" | "h3";

/** "github.com/owner" from a repository URL: says whose repository it is. */
function repoOwner(url: string): string {
  const { host, pathname } = new URL(url);
  const owner = pathname.split("/")[1];
  return owner ? `${host}/${owner}` : host;
}

/**
 * Projects as hairline-ruled rows, the same grammar as the Portfolio section. Each row shows
 * the title (a link to the repository), the one-line summary and whose repository it is.
 * When the project has a description, "Read more" at the end of the row opens it below.
 */
export function ProjectList({
  projects,
  headingLevel,
}: {
  projects: readonly Project[];
  /** `h2` when the list sits directly under the page `h1`, `h3` under a section `h2`. */
  headingLevel: HeadingLevel;
}) {
  return (
    <ul className="border-t border-separator">
      {projects.map((project) => (
        <ProjectRow key={project.url} project={project} headingLevel={headingLevel} />
      ))}
    </ul>
  );
}

type ProjectRowProps = { project: Project; headingLevel: HeadingLevel };

function ProjectRow({ project, headingLevel: Heading }: ProjectRowProps) {
  const hasDescription = project.html.trim() !== "";

  return (
    <li className="flex flex-col border-b border-separator py-6">
      <Heading className="text-title-3">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group transition-colors hover:text-accent"
        >
          {project.title}
          <ArrowUpRightIcon
            size={16}
            className="ml-2 inline-block align-[-0.1em] text-ink-tertiary transition-colors group-hover:text-accent"
          />
          <span className="sr-only"> (opens in new tab)</span>
        </a>
      </Heading>
      <p className="mt-2 text-callout text-ink-secondary">{project.summary}</p>

      <p className="mt-2 type-meta text-ink-secondary">{repoOwner(project.url)}</p>
      {hasDescription && <ReadMore title={project.title} html={project.html} />}
    </li>
  );
}

/** The "Read more" toggle and the description panel it opens, which fades in as it rises. */
function ReadMore({ title, html }: { title: string; html: string }) {
  const [open, setOpen] = useState(false);
  const panelId = `${useId()}-panel`;

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
        className="mt-2 -ml-3 flex min-h-11 items-center gap-2 self-start rounded-sm px-3 text-callout font-medium text-accent transition-[background-color,transform] hover:bg-fill active:scale-[0.97] active:duration-100"
      >
        {open ? "Show less" : "Read more"}
        <span className="sr-only"> about {title}</span>
        <ChevronDownIcon size={16} className={cx("transition-transform", open && "rotate-180")} />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="markdown mt-3 border-t border-separator pt-5 text-ink-secondary transition-[opacity,translate] duration-300 starting:-translate-y-2 starting:opacity-0"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </>
  );
}
