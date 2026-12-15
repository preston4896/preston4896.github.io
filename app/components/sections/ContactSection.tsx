import { Section, SubHeading } from "~/components/sections/Section";
import { site } from "~/content/site";
import { contactLogos, contactNames } from "~/icons/brand";
import { ArrowDownIcon, ArrowUpRightIcon } from "~/icons/ui";

const { contact, resume } = site;

/** File name the browser saves the resume under. */
export const RESUME_FILE_NAME = resume.href.split("/").at(-1) ?? "resume.pdf";

/** Each contact link as a ruled row: logo and network name, then the handle. */
function LinkRows() {
  return (
    <ul className="border-t border-separator">
      {contact.links.map((link) => {
        const Logo = contactLogos[link.kind];
        const external = link.kind !== "email";
        return (
          <li key={link.kind}>
            <a
              href={link.href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group grid min-h-13 grid-cols-[7rem_minmax(0,1fr)_2.75rem] items-center border-b border-separator max-sm:grid-cols-[2.25rem_minmax(0,1fr)_2.75rem]"
            >
              <span className="flex items-center gap-3 text-callout text-ink-secondary">
                <Logo size={18} />
                <span className="max-sm:sr-only">{contactNames[link.kind]}</span>
              </span>
              <span className="text-headline [overflow-wrap:anywhere] transition-colors group-hover:text-accent">
                {link.label}
              </span>
              <span className="justify-self-end text-accent">
                <ArrowUpRightIcon />
              </span>
              {external && <span className="sr-only"> (opens in new tab)</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/** The first page of the resume at full width; pressing it downloads the PDF. */
function ResumePreview() {
  return (
    <a
      href={resume.href}
      download={RESUME_FILE_NAME}
      className="group block rounded-md transition-transform duration-100 active:scale-[0.99]"
    >
      <img
        src={resume.preview.src}
        alt={resume.preview.alt}
        width={resume.preview.width}
        height={resume.preview.height}
        loading="lazy"
        decoding="async"
        className="h-auto w-full rounded-md bg-surface shadow-md ring-1 ring-material-edge transition-[box-shadow] duration-200 group-hover:shadow-lg"
      />
      <span className="mt-4 flex items-center justify-between gap-4">
        <span className="text-footnote text-ink-secondary">Updated {resume.updated}</span>
        <span className="inline-flex min-h-11 items-center gap-2 text-headline text-accent group-hover:underline">
          <ArrowDownIcon size={16} />
          Download PDF
        </span>
      </span>
    </a>
  );
}

/** The intro, the social links as ruled rows, then the resume preview. */
export function ContactSection() {
  return (
    <Section id="contact" title={contact.pageHeading}>
      <p className="mb-8 max-w-[54ch] text-ink-secondary">{contact.intro}</p>
      <SubHeading>{contact.heading}</SubHeading>
      <LinkRows />
      <SubHeading>{resume.heading}</SubHeading>
      <ResumePreview />
    </Section>
  );
}
