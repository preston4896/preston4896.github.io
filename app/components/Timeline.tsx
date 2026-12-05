import { useId, useState } from "react";
import { ExternalLink } from "~/components/ExternalLink";
import { TimelineMedia } from "~/components/TimelineMedia";
import { ChevronDownIcon } from "~/icons/ui";
import { cx } from "~/lib/cx";
import type { TimelineItem } from "~/lib/timeline";

/**
 * Centred vertical timeline. A 1px spine runs down the middle with one month, year and
 * title per item sitting on it; selecting an item opens a card below it with the
 * description, link and media. From the md breakpoint, a card with media puts it on the
 * left and the left-aligned text, vertically centred, on the right; below md they stack.
 * At most one item is open at a time, and selecting the open item closes it. Items with
 * nothing to open are shown as plain headings.
 */
export function Timeline({ items }: { items: readonly TimelineItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <ol className="relative flex flex-col items-center gap-6 py-10 md:gap-8">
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

const HEADING_CLASS =
  "flex w-full max-w-[34rem] flex-col items-center gap-1 rounded-md bg-bg px-5 py-3 text-center";

function TimelineRow({ item, id, open, onToggle }: TimelineRowProps) {
  const expandable = item.html !== "" || item.url !== "" || item.media.length > 0;
  const date = `${item.month} ${item.year}`;

  if (!expandable) {
    return (
      <li className="relative flex w-full flex-col items-center">
        <h3 className={HEADING_CLASS}>
          <span className="type-label font-bold text-ink-secondary">{date}</span>
          <span className="text-headline">{item.title}</span>
        </h3>
      </li>
    );
  }

  const triggerId = `${id}-trigger`;
  const panelId = `${id}-panel`;

  return (
    <li className="relative flex w-full flex-col items-center">
      <h3 className="flex w-full justify-center">
        <button
          type="button"
          id={triggerId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className={cx(
            HEADING_CLASS,
            "min-h-11 transition-[background-color,transform] duration-200 hover:bg-surface active:scale-[0.97]",
          )}
        >
          <span
            className={cx(
              "type-label flex items-center gap-1.5 font-bold transition-colors duration-200",
              open ? "text-accent" : "text-ink-secondary",
            )}
          >
            {date}
            <ChevronDownIcon
              size={16}
              className={cx(
                "text-accent transition-transform duration-300 ease-sheet",
                open && "rotate-180",
              )}
            />
          </span>
          <span className="text-headline">{item.title}</span>
        </button>
      </h3>

      <TimelinePanel item={item} id={panelId} labelledBy={triggerId} open={open} />
    </li>
  );
}

type TimelinePanelProps = {
  item: TimelineItem;
  id: string;
  labelledBy: string;
  open: boolean;
};

function TimelinePanel({ item, id, labelledBy, open }: TimelinePanelProps) {
  // Media mounts on first open so closed cards do not download photos or thumbnails, and
  // stays mounted so the close animation keeps its height.
  const [hasOpened, setHasOpened] = useState(open);
  if (open && !hasOpened) {
    setHasOpened(true);
  }
  const hasMedia = item.media.length > 0;

  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      inert={!open}
      className={cx(
        "grid w-full transition-[grid-template-rows,opacity] duration-300 ease-sheet",
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
      )}
    >
      <div className="overflow-hidden">
        <div
          className={cx(
            "mx-auto mt-3 grid gap-5 rounded-md bg-surface p-5 ring-1 ring-material-edge md:p-6",
            hasMedia
              ? "max-w-[56rem] md:grid-cols-[minmax(0,11fr)_minmax(0,9fr)] md:items-center md:gap-8"
              : "max-w-[36rem]",
          )}
        >
          {hasMedia && (
            <div className="min-w-0">
              {hasOpened && <TimelineMedia media={item.media} label={item.title} active={open} />}
            </div>
          )}
          <div className="min-w-0 space-y-4">
            {item.html && (
              <div
                className="markdown text-ink-secondary"
                dangerouslySetInnerHTML={{ __html: item.html }}
              />
            )}
            {item.url && (
              <p>
                <ExternalLink href={item.url}>Learn more</ExternalLink>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
