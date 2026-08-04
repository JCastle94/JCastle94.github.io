import { Box, List, ListItem, ListItemText, Typography } from "@mui/material";

interface AboutSectionProps {
  id: string;
  summary: (string | React.ReactNode)[];
  activites: ActivityProps[];
}

export interface ActivityProps {
  interest: string | React.ReactNode;
  description: string;
}

export function AboutSection({ id, summary, activites }: AboutSectionProps) {
  return (
    <Box component="section" id={id} className="flex flex-col gap-4">
      {summary.map((info, index) => (
        <Typography key={index}>{info}</Typography>
      ))}

      <Typography>When I'm not working:</Typography>

      <List>
        {activites.map((activity, index) => (
          <ListItem key={index} disableGutters>
            <ListItemText
              primary={<strong>{activity.interest}</strong>}
              secondary={activity.description}
            />
          </ListItem>
        ))}
      </List>

      <Typography>
        I'm currently looking for my next challenge. Hit me up!
      </Typography>
    </Box>
  );
}
