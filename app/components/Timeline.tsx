import { useId, useState } from "react";
import { ExternalLink } from "~/components/ExternalLink";
import { ChevronDownIcon } from "~/icons/ui";
import { cx } from "~/lib/cx";
import type { TimelineItem } from "~/lib/timeline";

/**
 * Centred vertical timeline. A 1px spine runs down the middle with one month-and-year
 * pill per item sitting on it; selecting a pill opens a card on the spine below it
 * with the title, description and link. At most one item is open at a time, and
 * selecting the open pill closes it.
 */
export function Timeline({ items }: { items: readonly TimelineItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <ol className="relative flex flex-col items-center gap-10 py-10">
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-separator [mask-image:linear-gradient(transparent,black_2.5rem,black_calc(100%-2.5rem),transparent)]"
      />
      {items.map((item, index) => (
        <TimelineRow
          key={`${item.year} ${item.month} ${item.title}`}
          item={item}
          id={`${baseId}-${index}`}
          open={openIndex === index}
          onToggle={() => setOpenIndex((current) => (current === index ? null : index))}
        />
      ))}
    </ol>
  );
}

type TimelineRowProps = {
  item: TimelineItem;
  id: string;
  open: boolean;
  onToggle: () => void;
};

function TimelineRow({ item, id, open, onToggle }: TimelineRowProps) {
  const triggerId = `${id}-trigger`;
  const panelId = `${id}-panel`;

  return (
    <li className="relative flex w-full flex-col items-center">
      <button
        type="button"
        id={triggerId}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className={cx(
          "type-label flex min-h-11 items-center justify-center gap-2 rounded-sm bg-bg px-4 font-bold transition-[color,transform] duration-200 active:scale-[0.97]",
          open ? "text-accent" : "text-ink-secondary hover:text-ink",
        )}
      >
        {item.month} {item.year}
        <ChevronDownIcon
          size={16}
          className={cx("transition-transform duration-300 ease-sheet", open && "rotate-180")}
        />
      </button>

      <section
        id={panelId}
        aria-labelledby={triggerId}
        inert={!open}
        className={cx(
          "grid w-full transition-[grid-template-rows,opacity] duration-300 ease-sheet",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <div className="mx-auto mt-4 max-w-[30rem] space-y-2 rounded-md bg-surface px-6 py-5 text-center ring-1 ring-material-edge">
            <h3 className="text-headline">{item.title}</h3>
            {item.html && (
              <div
                className="markdown text-ink-secondary"
                dangerouslySetInnerHTML={{ __html: item.html }}
              />
            )}
            {item.url && (
              <p className="pt-1">
                <ExternalLink href={item.url}>Learn more</ExternalLink>
              </p>
            )}
          </div>
        </div>
      </section>
    </li>
  );
}
