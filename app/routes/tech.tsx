import { PageContainer } from "~/components/PageContainer";
import { SectionHeading } from "~/components/SectionHeading";
import { site, type StackItem } from "~/content/site";
import { stackLogos } from "~/icons/stack";
import { pageMeta } from "~/lib/meta";
import type { Route } from "./+types/tech";

export const meta: Route.MetaFunction = () => pageMeta("tech");

function StackLogo({ item }: { item: StackItem }) {
  const Logo = item.icon ? stackLogos[item.icon] : undefined;
  if (Logo) {
    return <Logo size={32} />;
  }
  return (
    <span
      aria-hidden="true"
      className="grid size-8 place-items-center font-mono text-title-3 leading-none font-semibold tracking-[-0.04em]"
    >
      {item.label.slice(0, 2)}
    </span>
  );
}

function Stack() {
  const { heading } = site.techPage.stack;
  return (
    <section aria-labelledby="stack-heading">
      <SectionHeading id="stack-heading" title={heading} className="mb-8" />
      <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 lg:grid-cols-6">
        {site.stack.map((item) => (
          <li
            key={item.label}
            className="group flex aspect-square flex-col items-center justify-center gap-3 rounded-md bg-surface p-2 text-center transition-colors hover:bg-surface-raised sm:p-4 contrast-more:border contrast-more:border-ink-tertiary"
          >
            <span className="text-ink-secondary transition-colors group-hover:text-ink">
              <StackLogo item={item} />
            </span>
            <span className="max-w-full text-callout hyphens-auto [overflow-wrap:anywhere]">
              {item.label}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Skills() {
  const { heading } = site.techPage.skills;
  return (
    <section aria-labelledby="skills-heading">
      <SectionHeading id="skills-heading" title={heading} className="mb-8" />
      <div className="grid gap-12 md:grid-cols-2">
        {site.skills.map((group) => (
          <div key={group.group}>
            <h3 className="mb-4 text-title-3">{group.group}</h3>
            <ul className="list-disc space-y-2 pl-5 marker:text-ink-tertiary">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Tech() {
  const { heading } = site.techPage;
  return (
    <PageContainer className="space-y-16 md:space-y-24">
      <SectionHeading as="h1" title={heading} />
      <Stack />
      <Skills />
    </PageContainer>
  );
}
