// components/experienceSection.tsx
import type { JSX } from "react";
import { Box, Typography, Chip, Link } from "@mui/material";

export interface JobEntry {
  company: string;
  title: string;
  period: string;
  url: string;
  description: string[];
  technologies: string[];
}

interface WorkExperienceSectionProps {
  id: string;
  jobs: JobEntry[];
}

export const WorkExperienceSection = ({
  id,
  jobs,
}: WorkExperienceSectionProps): JSX.Element => {
  return (
    <Box id={id}>
      {jobs.map((job) => (
        <Link
          key={`${job.company}-${job.period}`}
          href={job.url}
          target="_blank"
          rel="noopener noreferrer"
          underline="none"
          sx={{
            display: "block",
            cursor: "pointer",
            p: 3,
            borderRadius: 2,
            transition: "background-color 0.2s ease",
            "&:hover": {
              bgcolor: "rgba(109, 76, 255, 0.04)",
            },
          }}
        >
          <Box className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
            <Box>
              <Typography variant="h6">{job.title}</Typography>
              <Typography
                variant="body1"
                color="secondary"
                className="font-medium"
              >
                {job.company}
              </Typography>
            </Box>
            <Typography variant="body2" color="textDisabled">
              {job.period}
            </Typography>
          </Box>

          {job.description[0] && (
            <Typography variant="body2" color="textDisabled" className="mt-2">
              {job.description[0]}
            </Typography>
          )}

          <Box className="mt-3 flex flex-wrap gap-1">
            {job.technologies.map((tech, i) => (
              <Chip
                key={i}
                label={tech}
                size="small"
                sx={{
                  fontSize: "0.7rem",
                  height: 22,
                }}
              />
            ))}
          </Box>
        </Link>
      ))}
    </Box>
  );
};
