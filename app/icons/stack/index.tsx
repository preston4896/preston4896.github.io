import type { ComponentType } from "react";
import type { LogoProps } from "~/icons/LogoSvg";
import { CPlusPlusLogo } from "~/icons/stack/cplusplus";
import { DockerLogo } from "~/icons/stack/docker";
import { GitLogo } from "~/icons/stack/git";
import { GitHubActionsLogo } from "~/icons/stack/githubactions";
import { JavaScriptLogo } from "~/icons/stack/javascript";
import { RustLogo } from "~/icons/stack/rust";
import { SolidityLogo } from "~/icons/stack/solidity";
import { TypeScriptLogo } from "~/icons/stack/typescript";

/** Simple Icons slug → logo component, for the slugs used in `site.stack`. */
export const stackLogos: Record<string, ComponentType<LogoProps>> = {
  solidity: SolidityLogo,
  rust: RustLogo,
  typescript: TypeScriptLogo,
  javascript: JavaScriptLogo,
  cplusplus: CPlusPlusLogo,
  docker: DockerLogo,
  git: GitLogo,
  githubactions: GitHubActionsLogo,
};
