import type { ComponentType } from "react";
import { PageContainer } from "~/components/PageContainer";
import { SectionHeading } from "~/components/SectionHeading";
import { site, type ContactLink } from "~/content/site";
import { GitHubLogo } from "~/icons/brand/github";
import { LinkedInLogo } from "~/icons/brand/linkedin";
import { MailLogo } from "~/icons/brand/mail";
import { MediumLogo } from "~/icons/brand/medium";
import { XLogo } from "~/icons/brand/x";
import type { LogoProps } from "~/icons/LogoSvg";
import { cx } from "~/lib/cx";
import { pageMeta } from "~/lib/meta";
import type { Route } from "./+types/contact";

export const meta: Route.MetaFunction = () => pageMeta("contact");

const { resume, contact } = site;

const linkIcons: Record<ContactLink["kind"], ComponentType<LogoProps>> = {
  email: MailLogo,
  github: GitHubLogo,
  linkedin: LinkedInLogo,
  x: XLogo,
};

function Resume() {
  return (
    <section aria-labelledby="resume-heading" className="max-w-[860px]">
      <SectionHeading id="resume-heading" title={resume.heading} />
      <p className="mt-2 text-footnote text-ink-secondary">
        One page · PDF · updated {resume.updated}
      </p>
      {/* oxlint-disable-next-line react/iframe-missing-sandbox -- same-origin PDF; sandboxing disables the browser's PDF viewer */}
      <iframe
        src={`${resume.href}#view=FitH&navpanes=0`}
        title="Preston Ong resume (PDF)"
        loading="lazy"
        className="mt-8 hidden h-[min(80vh,1100px)] w-full rounded-md border border-separator bg-surface md:block"
      />
      <a
        href={resume.href}
        className="mt-8 block max-w-[400px] rounded-md transition-transform active:scale-[0.97] md:hidden"
      >
        <img
          src={resume.preview.src}
          alt={resume.preview.alt}
          width={resume.preview.width}
          height={resume.preview.height}
          loading="lazy"
          decoding="async"
          className="h-auto w-full rounded-md border border-separator bg-surface"
        />
        <span className="sr-only"> (PDF)</span>
      </a>
    </section>
  );
}

/** Copies the email address and reports the result through the page's live region. */
function LinkButton({ link }: { link: ContactLink }) {
  const Icon = linkIcons[link.kind];
  const external = link.kind !== "email";
  return (
    <li className="group relative">
      <a
        href={link.href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={cx(
          "grid size-12 place-items-center rounded-full bg-surface text-ink-secondary",
          "transition-[background-color,color,box-shadow,transform] duration-200 ease-out",
          "hover:bg-surface-raised hover:text-ink hover:shadow-md active:scale-[0.97]",
          "focus-visible:bg-surface-raised focus-visible:text-ink",
          "contrast-more:border contrast-more:border-ink-tertiary",
        )}
      >
        <Icon size={20} />
        <span className="sr-only">
          {link.label}
          {external && " (opens in new tab)"}
        </span>
      </a>
      <span
        aria-hidden="true"
        className={cx(
          "pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 translate-y-1 whitespace-nowrap",
          "type-label text-ink-secondary opacity-0 transition-[opacity,transform] duration-200 ease-out",
          "group-hover:translate-y-0 group-hover:opacity-100",
          "group-has-[a:focus-visible]:translate-y-0 group-has-[a:focus-visible]:opacity-100",
          "motion-reduce:translate-y-0 motion-reduce:transition-none",
        )}
      >
        {link.label}
      </span>
    </li>
  );
}

function Links() {
  return (
    <section aria-labelledby="links-heading">
      <SectionHeading id="links-heading" title={contact.heading} />
      <p className="mt-2 mb-8 max-w-[54ch] text-ink-secondary">{contact.intro}</p>
      <ul className="flex flex-wrap gap-4 pb-8">
        {contact.links.map((link) => (
          <LinkButton key={link.kind} link={link} />
        ))}
      </ul>
    </section>
  );
}

export default function Contact() {
  return (
    <PageContainer className="space-y-16 md:space-y-24">
      <SectionHeading as="h1" title={contact.pageHeading} />
      <Resume />
      <Links />
    </PageContainer>
  );
}
