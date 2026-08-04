import {
  AutoStoriesOutlined,
  CottageOutlined,
  HeadphonesOutlined,
  VideogameAssetOutlined,
} from "@mui/icons-material";
import type { ActivityProps } from "../components/aboutSection";
import WaveIcon from "../components/wave/wave";
import { Box } from "@mui/material";

export const SUMMARY: (string | React.ReactNode)[] = [
  <>
    <WaveIcon className="mb-1" /> Hey there! I'm Jaden Castle. I build things
    that connect people to data.
  </>,
  `I'm a Full-Stack Engineer with 8 years of experience building secure
        backends, complex API integrations, and responsive frontends. I take
        pride in simplifying complexity—whether that's refactoring messy
        interfaces, migrating logic to the right layer, or just making sure
        authentication doesn't break when a microservice decides to go offline.`,
  `My journey started at Liveshopper Sassie building Angular Material
        interfaces and admin tools. From there, I spent four years at eFuse in
        esports, integrating Twitch, Discord, Riot, and Epic APIs so gamers
        could link accounts, share clips, and track their stats. Built a Discord
        bot too, because apparently monitoring a community channel is exactly my
        kind of problem to solve. Most recently, I worked on healthcare
        credentialing workflows and multi-platform data sync.`,
] as const;

export const ACTIVITIES: ActivityProps[] = [
  {
    interest: (
      <Box className="flex items-center gap-1">
        <VideogameAssetOutlined /> Gaming
      </Box>
    ),
    description:
      "grinding through the Souls series from Dark Souls 1 to Elden Ring, probably stuck on the same boss for the tenth time",
  },
  {
    interest: (
      <Box className="flex items-center gap-1">
        <AutoStoriesOutlined /> Reading
      </Box>
    ),
    description: "currently deep in Dungeon Crawler Carl (it's wild, read it)",
  },
  {
    interest: (
      <Box className="flex items-center gap-1">
        <HeadphonesOutlined /> Music
      </Box>
    ),
    description: "Rare Americans on repeat lately",
  },
  {
    interest: (
      <Box className="flex items-center gap-1">
        <CottageOutlined /> Home Projects
      </Box>
    ),
    description:
      "halfway through renovating my house, which means I've replaced joists, repiped plumbing, and rewired half the place. Turns out construction is just debugging in real life",
  },
] as const;
