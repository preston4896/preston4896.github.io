import { Section, SubHeading } from "~/components/sections/Section";
import { site, type StackItem } from "~/content/site";
import { stackLogos } from "~/icons/stack";

const { techPage } = site;

function StackLogo({ item }: { item: StackItem }) {
  const Logo = item.icon ? stackLogos[item.icon] : undefined;
  if (Logo) {
    return <Logo size={22} />;
  }
  return (
    <span
      aria-hidden="true"
      className="grid size-[22px] place-items-center font-mono text-footnote leading-none font-semibold"
    >
      {item.label.slice(0, 2)}
    </span>
  );
}

/** The stack as a hairline-ruled grid of logo + name, then the two skill groups as ruled lists. */
export function TechSection() {
  return (
    <Section id="tech" title={techPage.heading}>
      <SubHeading>{techPage.stack.heading}</SubHeading>
      <ul className="grid grid-cols-2 border-t border-separator sm:grid-cols-4">
        {site.stack.map((item) => (
          <li
            key={item.label}
            className="flex min-h-16 items-center gap-3 border-b border-separator pr-2 text-callout"
          >
            <span className="shrink-0 text-ink-secondary">
              <StackLogo item={item} />
            </span>
            {item.label}
          </li>
        ))}
      </ul>

      <SubHeading>{techPage.skills.heading}</SubHeading>
      <div className="grid gap-8 sm:grid-cols-2">
        {site.skills.map((group) => (
          <div key={group.group}>
            <h4 className="border-b border-separator pb-3 text-headline">{group.group}</h4>
            <ul>
              {group.items.map((item) => (
                <li
                  key={item}
                  className="border-b border-separator py-2.5 text-callout text-ink-secondary"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
