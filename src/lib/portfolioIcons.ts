import type { IconType } from "react-icons";
import { SiGithub, SiHuggingface, SiKaggle, SiLinkedin } from "react-icons/si";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

// Explicit imports keep the entire icon collection out of the mobile bundle.
// Custom icon names without a mapping still render their accessible text labels.
const icons: Record<string, IconType> = {
  SiGithub,
  SiHuggingface,
  SiKaggle,
  SiLinkedin,
  FaGithub,
  FaExternalLinkAlt,
};

export function portfolioIcon(name?: string): IconType | undefined {
  return name && Object.hasOwn(icons, name) ? icons[name] : undefined;
}
