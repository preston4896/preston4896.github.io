// Filled envelope, drawn for this site to match the weight of the Simple Icons brand marks.
import { LogoSvg, type LogoProps } from "~/icons/LogoSvg";

export function MailLogo(props: LogoProps) {
  return (
    <LogoSvg {...props}>
      <path d="M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v.53l-10 6.25L2 6.53V6Z" />
      <path d="M2 8.89l9.47 5.92a1 1 0 0 0 1.06 0L22 8.89V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.89Z" />
    </LogoSvg>
  );
}
