import type { Entry } from "../components/entrySection";

export const PROJECTS_LIST: Entry[] = [
  {
    name: "Symplr Integration",
    tagline: "Bi-directional data synchronization platform",
    description: [
      "Architected data models, REST APIs, and orchestration workflows for seamless bi-directional data flow between Praos Health and Symplr systems. Partnered with the mobile team to ensure real-time synchronization across all platforms, delivering a consistent UX and eliminating data silos.",
    ],
    technologies: [
      "Node.js",
      "TypeScript",
      "Symplr API",
      "React Native",
      "AWS Lambda",
    ],
    url: "https://praoshealth.com",
    timeframe: "2025 — 2026",
    company: "Praos Health",
  },
  {
    name: "Serverless Notification System",
    tagline: "Scalable AWS-based notification pipeline",
    description: [
      "Migrated notification infrastructure from SNS to a serverless architecture using AWS Lambda and SQS. Implemented retry logic, dead-letter queues, and granular error handling—improving delivery reliability and providing full visibility into message processing pipelines.",
    ],
    technologies: ["AWS Lambda", "AWS SQS", "AWS SNS", "Node.js", "TypeScript"],
    url: "https://praoshealth.com",
    timeframe: "2025",
    company: "Praos Health",
  },
  {
    name: "Third-Party Account Linking",
    tagline: "Cross-platform API integrations",
    description: [
      "Built a dedicated microservice for third-party OAuth account linking across gaming and social platforms. Integrated Twitch, Discord, Epic Games, and Riot APIs to unify user profiles, reducing onboarding friction and improving cross-platform retention.",
    ],
    technologies: [
      "Node.js",
      "TypeScript",
      "Twitch API",
      "Discord API",
      "Epic API",
      "Riot API",
      "NestJS",
      "Microservices",
    ],
    url: "https://efuse.gg",
    timeframe: "2023",
    company: "eFuse",
  },
  {
    name: "Sidekick",
    tagline: "Esports community & engagement platform",
    description: [
      "Led a complete frontend rewrite, migrating complex state logic to the backend for improved security and maintainability. Built a custom Discord bot for real-time channel monitoring and community management. Integrated Twitch API to fetch user clips and enable automated posting to chat, increasing creator engagement by 30%.",
    ],
    technologies: [
      "React",
      "Node.js",
      "TypeScript",
      "Discord API",
      "Twitch API",
      "Express",
      "GraphQL",
      "PostgreSQL",
      "Comfy.JS",
      "NestJS",
    ],
    url: "https://heysidekick.gg/",
    timeframe: "2022 — 2024",
    company: "eFuse",
  },
  {
    name: "eFuse Pipeline",
    tagline: "Player ranking & stats for League of Legends & Valorant",
    description: [
      "Developed a real-time player statistics dashboard querying the Riot Games API. Implemented Redis caching to minimize rate limit hits while serving up-to-date match history and ranking data to thousands of concurrent users.",
    ],
    technologies: ["React", "Node.js", "Redis", "Riot API", "Typescript"],
    url: "https://efuse.gg",
    timeframe: "2021",
    company: "eFuse",
  },
];
