import type { JSX } from "react";
import { Box, Typography, Chip, Link } from "@mui/material";

export interface Entry {
  company: string;
  name: string;
  timeframe: string;
  url?: string;
  tagline?: string;
  description: string[];
  technologies: string[];
}

interface ExperienceSectionProps {
  id: string;
  entries: Entry[];
  title?: string;
}

export const EntrySection = ({
  id,
  entries,
  title = "Work History",
}: ExperienceSectionProps): JSX.Element => {
  return (
    <Box id={id}>
      <Typography
        variant="h5"
        sx={{
          fontWeight: 700,
          mb: 4,
          background: "linear-gradient(135deg, #6d4aff 0%, #a088ff 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {title}
      </Typography>
      {entries.map(
        ({
          company,
          description,
          name,
          technologies,
          timeframe,
          tagline,
          url,
        }) => (
          <Link
            key={`${company}-${timeframe}`}
            href={url || "#"}
            target={url ? "_blank" : undefined}
            rel={url ? "noopener noreferrer" : undefined}
            underline="none"
            sx={{
              display: "block",
              cursor: url ? "pointer" : "default",
              p: 3,
              borderRadius: 2,
              transition: "background-color 0.2s ease",
              ...(url && {
                "&:hover": {
                  bgcolor: "rgba(109, 76, 255, 0.04)",
                },
              }),
            }}
          >
            <Box className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <Box>
                <Typography variant="h6">{name}</Typography>
                <Typography variant="body1" className="font-medium">
                  {company}
                </Typography>
              </Box>
              <Typography variant="body2" color="textDisabled">
                {timeframe}
              </Typography>
            </Box>

            {tagline && (
              <Typography
                variant="body2"
                color="textSecondary"
                sx={{ fontStyle: "italic", mb: 1 }}
              >
                {tagline}
              </Typography>
            )}

            {description[0] && (
              <Typography variant="body2" color="textDisabled" className="mt-2">
                {description[0]}
              </Typography>
            )}

            <Box className="mt-3 flex flex-wrap gap-1">
              {technologies.map((tech, i) => (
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
        ),
      )}
    </Box>
  );
};
