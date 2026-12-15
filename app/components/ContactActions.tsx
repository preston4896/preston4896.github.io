import { RESUME_FILE_NAME } from "~/components/sections/ContactSection";
import { site } from "~/content/site";
import { contactLogos, contactNames } from "~/icons/brand";
import { MailLogo } from "~/icons/brand/mail";
import { ArrowDownIcon } from "~/icons/ui";
import { cx } from "~/lib/cx";

const email = site.contact.links.find((link) => link.kind === "email");

const BUTTON =
  "inline-flex min-h-11 items-center gap-2 rounded-full px-[1.125rem] text-callout font-semibold transition-[background-color,transform] duration-200 active:scale-[0.97] active:duration-100";

/** Resume (downloads the PDF) and Email: the two things a recruiter came for. */
export function ContactButtons({ className }: { className?: string }) {
  return (
    <div className={cx("flex flex-wrap gap-2", className)}>
      <a
        href={site.resume.href}
        download={RESUME_FILE_NAME}
        className={cx(BUTTON, "bg-accent text-on-accent hover:brightness-110")}
      >
        <ArrowDownIcon size={16} />
        {site.resume.heading}
        <span className="sr-only"> (PDF download)</span>
      </a>
      {email && (
        <a
          href={email.href}
          className={cx(
            BUTTON,
            "bg-surface text-ink ring-1 ring-material-edge hover:bg-surface-raised",
          )}
        >
          <MailLogo size={16} />
          Email
          <span className="sr-only"> {email.label}</span>
        </a>
      )}
    </div>
  );
}

/** The non-email contact links as 44px icon buttons. */
export function SocialIcons({ className }: { className?: string }) {
  return (
    <ul className={cx("-ml-3 flex gap-1", className)}>
      {site.contact.links
        .filter((link) => link.kind !== "email")
        .map((link) => {
          const Logo = contactLogos[link.kind];
          return (
            <li key={link.kind}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="grid size-11 place-items-center rounded-full text-ink-secondary transition-[background-color,color,transform] duration-200 hover:bg-fill hover:text-ink active:scale-[0.97] active:duration-100"
              >
                <Logo size={20} />
                <span className="sr-only">
                  {contactNames[link.kind]} {link.label} (opens in new tab)
                </span>
              </a>
            </li>
          );
        })}
    </ul>
  );
}
