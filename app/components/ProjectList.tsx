import { useId, useState } from "react";
import { ExternalLink } from "~/components/ExternalLink";
import { ChevronDownIcon } from "~/icons/ui";
import { cx } from "~/lib/cx";
import type { Project } from "~/lib/projects";

/**
 * Accordion of projects divided by hairlines. Each row shows the project title as a link
 * to its repo; the rest of the row is a toggle that opens the description below it. At
 * most one project is open at a time, and selecting the open one closes it.
 */
export function ProjectList({ projects }: { projects: readonly Project[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <ul className="divide-y divide-separator border-y border-separator">
      {projects.map((project, index) => (
        <ProjectRow
          key={project.url}
          project={project}
          id={`${baseId}-${index}`}
          open={openIndex === index}
          onToggle={() => setOpenIndex((current) => (current === index ? null : index))}
        />
      ))}
    </ul>
  );
}

type ProjectRowProps = {
  project: Project;
  id: string;
  open: boolean;
  onToggle: () => void;
};

function ProjectRow({ project, id, open, onToggle }: ProjectRowProps) {
  const panelId = `${id}-panel`;
  const titleId = `${id}-title`;

  return (
    <li className="py-2">
      {/* The toggle stretches under the whole row; z-10 lifts the title link above it. The
          link comes first so keyboard focus reaches it before the toggle. */}
      <div className="relative flex min-h-11 items-center py-2 pr-8">
        <h3 id={titleId} className="relative z-10">
          <ExternalLink href={project.url}>{project.title}</ExternalLink>
        </h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`${project.title} details`}
          onClick={onToggle}
          className="group absolute inset-y-0 -right-3 -left-3 flex items-center justify-end rounded-md pr-3 transition-[background-color,transform] duration-200 hover:bg-surface active:scale-[0.97]"
        >
          <ChevronDownIcon
            size={16}
            className={cx(
              "text-ink-secondary transition-[color,transform] duration-300 ease-sheet group-hover:text-ink",
              open && "rotate-180 text-accent group-hover:text-accent",
            )}
          />
        </button>
      </div>

      <section
        id={panelId}
        aria-labelledby={titleId}
        inert={!open}
        className={cx(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-sheet",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <div
            className="markdown max-w-[54ch] pt-1 pb-4 text-ink-secondary"
            dangerouslySetInnerHTML={{ __html: project.html }}
          />
        </div>
      </section>
    </li>
  );
}
