import { ExternalLink } from "~/components/ExternalLink";
import { TimelineMedia } from "~/components/TimelineMedia";
import { cx } from "~/lib/cx";
import type { TimelineItem } from "~/lib/timeline";

const MONTH_NUMBERS: Record<string, string> = {
  January: "01",
  February: "02",
  March: "03",
  April: "04",
  May: "05",
  June: "06",
  July: "07",
  August: "08",
  September: "09",
  October: "10",
  November: "11",
  December: "12",
};

type Entry = { item: TimelineItem; index: number };
type YearGroup = { year: string; entries: Entry[] };

/** Groups items (already newest first) by year, keeping each item's position in the list. */
function groupByYear(items: readonly TimelineItem[]): YearGroup[] {
  const groups: YearGroup[] = [];
  items.forEach((item, index) => {
    const last = groups.at(-1);
    if (last?.year === item.year) {
      last.entries.push({ item, index });
    } else {
      groups.push({ year: item.year, entries: [{ item, index }] });
    }
  });
  return groups;
}

/**
 * Every entry shown in full, grouped under a year marker on a 1px spine. Below the lg
 * breakpoint the spine runs down the left edge with entries to its right; from lg it runs
 * down the middle and entries alternate sides, each entry's media on the opposite side of
 * its text. Where scroll timelines are supported and motion is welcome, a brighter line
 * draws down the spine to the middle of the screen and each node fills as it is reached.
 */
export function Timeline({ items }: { items: readonly TimelineItem[] }) {
  return (
    <div className="timeline relative py-4">
      <span aria-hidden="true" className="timeline-spine bg-separator" />
      <span aria-hidden="true" className="timeline-spine timeline-progress bg-ink-tertiary" />
      <ol className="relative flex flex-col gap-14 lg:gap-20">
        {groupByYear(items).map((group) => (
          <li key={group.year} className="flex flex-col gap-8 lg:gap-14">
            <h3 className="w-fit rounded-full bg-surface px-3 py-1 ring-1 ring-material-edge type-label font-bold text-ink lg:mx-auto">
              {group.year}
            </h3>
            <ol className="flex flex-col gap-10 lg:gap-16">
              {group.entries.map(({ item, index }) => (
                <TimelineEntry key={`${item.month} ${item.title}`} item={item} index={index} />
              ))}
            </ol>
          </li>
        ))}
      </ol>
    </div>
  );
}

function TimelineEntry({ item, index }: Entry) {
  const textLeft = index % 2 === 0;
  const hasMedia = item.media.length > 0;

  return (
    <li className="relative pl-9 lg:grid lg:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)] lg:items-start lg:pl-0">
      <span
        aria-hidden="true"
        className="timeline-node absolute top-[0.1875rem] left-[3px] size-2.5 rounded-full border-[1.5px] border-ink-tertiary bg-bg lg:left-1/2 lg:-translate-x-1/2"
      />
      <div
        className={cx(
          "lg:row-start-1",
          textLeft ? "lg:col-start-1 lg:text-right" : "lg:col-start-3",
        )}
      >
        <time
          dateTime={`${item.year}-${MONTH_NUMBERS[item.month] ?? "01"}`}
          className="type-label text-ink-secondary"
        >
          {item.month}
        </time>
        <h4 className="mt-2 text-headline lg:text-title-3">{item.title}</h4>
        {item.html && (
          <div
            className={cx(
              "markdown mt-3 max-w-[54ch] text-ink-secondary",
              textLeft && "lg:ml-auto lg:text-left",
            )}
            dangerouslySetInnerHTML={{ __html: item.html }}
          />
        )}
        {item.url && (
          <p className="mt-3">
            <ExternalLink href={item.url}>
              Learn more<span className="sr-only"> about {item.title}</span>
            </ExternalLink>
          </p>
        )}
      </div>
      {hasMedia && (
        <div
          className={cx(
            "mt-5 rounded-md bg-surface p-3 ring-1 ring-material-edge lg:row-start-1 lg:mt-0",
            textLeft ? "lg:col-start-3" : "lg:col-start-1",
          )}
        >
          <TimelineMedia media={item.media} label={item.title} />
        </div>
      )}
    </li>
  );
}
