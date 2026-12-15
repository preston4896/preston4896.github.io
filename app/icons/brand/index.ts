import type { ComponentType } from "react";
import type { ContactLink } from "~/content/site";
import { GitHubLogo } from "~/icons/brand/github";
import { LinkedInLogo } from "~/icons/brand/linkedin";
import { MailLogo } from "~/icons/brand/mail";
import { XLogo } from "~/icons/brand/x";
import type { LogoProps } from "~/icons/LogoSvg";

/** Contact link kind → its logo, for the rail's social icons and the Contact section. */
export const contactLogos: Record<ContactLink["kind"], ComponentType<LogoProps>> = {
  email: MailLogo,
  github: GitHubLogo,
  linkedin: LinkedInLogo,
  x: XLogo,
};

/** Display name of each contact link kind, read before its handle. */
export const contactNames: Record<ContactLink["kind"], string> = {
  email: "Email",
  github: "GitHub",
  linkedin: "LinkedIn",
  x: "X",
};
