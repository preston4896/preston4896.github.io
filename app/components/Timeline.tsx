import { ExternalLink } from "~/components/ExternalLink";
import { TimelineMedia } from "~/components/TimelineMedia";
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

type YearGroup = { year: string; items: TimelineItem[] };

/** Groups items (already newest first) by year. */
function groupByYear(items: readonly TimelineItem[]): YearGroup[] {
  const groups: YearGroup[] = [];
  for (const item of items) {
    const last = groups.at(-1);
    if (last?.year === item.year) {
      last.items.push(item);
    } else {
      groups.push({ year: item.year, items: [item] });
    }
  }
  return groups;
}

/**
 * Entries grouped by year, each year opening with a hairline. From the sm breakpoint the year
 * sits in a left column and stays in view while its entries scroll past; on phones it heads
 * its entries.
 */
export function Timeline({ items }: { items: readonly TimelineItem[] }) {
  return (
    <ol className="flex flex-col gap-10">
      {groupByYear(items).map((group) => (
        <li
          key={group.year}
          className="grid gap-3 border-t border-separator pt-6 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:gap-6"
        >
          <h3 className="text-title-3 text-ink-secondary tabular-nums sm:sticky sm:top-8 sm:self-start">
            {group.year}
          </h3>
          <ol className="flex flex-col gap-8">
            {group.items.map((item) => (
              <TimelineEntry key={`${item.month} ${item.title}`} item={item} />
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}

function TimelineEntry({ item }: { item: TimelineItem }) {
  return (
    <li>
      <time
        dateTime={`${item.year}-${MONTH_NUMBERS[item.month] ?? "01"}`}
        className="type-label text-ink-secondary"
      >
        {item.month}
      </time>
      <h4 className="mt-1.5 text-headline">{item.title}</h4>
      {item.html && (
        <div
          className="markdown mt-1.5 max-w-[62ch] text-callout text-ink-secondary"
          dangerouslySetInnerHTML={{ __html: item.html }}
        />
      )}
      {item.url && (
        <p className="mt-2">
          <ExternalLink href={item.url}>
            Learn more<span className="sr-only"> about {item.title}</span>
          </ExternalLink>
        </p>
      )}
      {item.media.length > 0 && (
        <div className="mt-4 max-w-md rounded-md bg-surface p-2 ring-1 ring-material-edge">
          <TimelineMedia media={item.media} label={item.title} />
        </div>
      )}
    </li>
  );
}
