import { GitHub, LinkedIn } from "@mui/icons-material";
import type { SocialLink } from "../components/socials";

interface SocialLinksConfig {
  github: SocialLink;
  linkedIn: SocialLink;
}

export const SOCIAL_LINKS: SocialLinksConfig = {
  github: {
    Icon: GitHub,
    url: "https://github.com/JCastle94",
    ariaLabel: "github (opens new tab)",
  },
  linkedIn: {
    Icon: LinkedIn,
    url: "https://www.linkedin.com/in/jaden-castle-a6483aa4/",
    ariaLabel: "linkedIn (opens new tab)",
  },
} as const;

export const SOCIAL_LINKS_LIST: SocialLink[] = [
  SOCIAL_LINKS.github,
  SOCIAL_LINKS.linkedIn,
];
