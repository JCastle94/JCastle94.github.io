import type { JSX } from "react";
import { Box, Typography, Chip, Link } from "@mui/material";

export interface ProjectEntry {
  name: string;
  tagline?: string;
  description: string;
  technologies: string[];
  url?: string;
  timeframe: string;
  company: string;
}

interface ProjectsSectionProps {
  id: string;
  projects: ProjectEntry[];
  title?: string;
}

export const ProjectsSection = ({
  id,
  projects,
  title = "Featured Projects",
}: ProjectsSectionProps): JSX.Element => {
  return (
    <Box id={id} sx={{ py: 4 }}>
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

      <Box className="grid grid-cols-1 gap-4">
        {projects.map(
          ({
            name,
            url,
            timeframe,
            company,
            tagline,
            description,
            technologies,
          }) => (
            <Link
              key={`${name}-${timeframe}`}
              href={url || "#"}
              target={url ? "_blank" : undefined}
              rel={url ? "noopener noreferrer" : undefined}
              underline="none"
              sx={{
                display: "block",
                cursor: url ? "pointer" : "default",
                p: 3,
                borderRadius: 3,
                border: "1px solid rgba(109, 76, 255, 0.1)",
                backgroundColor: "rgba(109, 76, 255, 0.02)",
                transition:
                  "border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease",
                ...(url && {
                  "&:hover": {
                    borderColor: "#6d4aff",
                    transform: "translateY(-2px)",
                    boxShadow: "0 4px 12px rgba(109, 76, 255, 0.15)",
                  },
                }),
              }}
            >
              <Box
                className="flex flex-wrap items-start justify-between gap-2 mb-2"
                sx={{ flexDirection: { xs: "column", sm: "row" } }}
              >
                <Box className="grow">
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {name}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="primary"
                    sx={{ fontWeight: 500, mt: 0.5 }}
                  >
                    {company}
                  </Typography>
                </Box>
                <Typography
                  variant="body2"
                  color="textDisabled"
                  sx={{ fontStyle: "italic" }}
                >
                  {timeframe}
                </Typography>
              </Box>

              {tagline && (
                <Typography
                  variant="body2"
                  color="textSecondary"
                  sx={{ fontStyle: "italic", mb: 1.5 }}
                >
                  {tagline}
                </Typography>
              )}

              <Typography
                variant="body2"
                color="textSecondary"
                sx={{
                  lineHeight: 1.7,
                  mb: 2,
                }}
              >
                {description}
              </Typography>

              <Box className="flex flex-wrap gap-1">
                {technologies.map((tech) => (
                  <Chip
                    key={tech}
                    label={tech}
                    size="small"
                    sx={{
                      fontSize: "0.7rem",
                      height: 24,
                      backgroundColor: "rgba(109, 76, 255, 0.1)",
                      "&:hover": {
                        backgroundColor: "rgba(109, 76, 255, 0.2)",
                      },
                      "& .MuiChip-label": {
                        paddingLeft: 1,
                        paddingRight: 1,
                      },
                    }}
                  />
                ))}
              </Box>
            </Link>
          ),
        )}
      </Box>
    </Box>
  );
};
