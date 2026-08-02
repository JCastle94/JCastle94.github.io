import { Box, Button, Typography } from "@mui/material";

interface NavProps {
  ids: string[];
}

export function Nav({ ids }: NavProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Box className="flex flex-col gap-2">
      {ids.map((id) => (
        <Button key={id} onClick={() => scrollToSection(id)}>
          <Typography variant="body1">{id}</Typography>
        </Button>
      ))}
    </Box>
  );
}
