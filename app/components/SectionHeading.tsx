import { cx } from "~/lib/cx";

type SectionHeadingProps = {
  title: string;
  /** `h1` for a page title (title-1), `h2` for a section (title-2). */
  as?: "h1" | "h2";
  id?: string;
  className?: string;
};

export function SectionHeading({ title, as: Tag = "h2", id, className }: SectionHeadingProps) {
  return (
    <Tag id={id} className={cx(Tag === "h1" ? "text-title-1" : "text-title-2", className)}>
      {title}
    </Tag>
  );
}
