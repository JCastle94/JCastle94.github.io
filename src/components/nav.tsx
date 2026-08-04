import { useEffect, useState } from "react";
import { Box, Button, Typography, type BoxProps } from "@mui/material";

interface NavProps {
  ids: string[];
}

export const Nav: React.FC<BoxProps & NavProps> = (props) => {
  const { ids, className, ...boxProps } = props;
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [ids]);

  const scrollToSection = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Box
      {...boxProps}
      className={className ? `flex flex-col ${className}` : "flex flex-col"}
    >
      {ids.map((id) => {
        const isActive = activeId === id;

        return (
          <Button
            key={id}
            onClick={() => scrollToSection(id)}
            disableRipple
            className="w-fit"
            sx={{
              textTransform: "none",
              px: 0,
              minWidth: 0,
              "&:hover": { backgroundColor: "transparent" },
            }}
          >
            <Typography
              className="capitalize"
              sx={{
                transition: "opacity 0.2s ease",
                opacity: isActive ? 1 : 0.4,
                "&:hover": { opacity: 0.7 },
                ...(isActive && { fontWeight: 500 }),
              }}
            >
              {id}
            </Typography>
          </Button>
        );
      })}
    </Box>
  );
};
