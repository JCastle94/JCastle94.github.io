import {
  Box,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";
import WaveIcon from "./components/wave/wave";
import { GitHub, LinkedIn } from "@mui/icons-material";
import { Nav } from "./components/nav";

export const App: React.FC = () => {
  return (
    <Grid container spacing={5} className="p-14 h-screen">
      <Grid size={6} className="justify-between flex flex-col">
        <Box className="flex flex-col gap-6">
          <Box className="flex flex-col gap-2">
            <Typography variant="h4" style={{ fontWeight: "bold" }}>
              Jaden Castle
            </Typography>
            <Typography variant="h5">Full-Stack Engineer</Typography>
          </Box>
          <Typography variant="h6" className="opacity-55">
            I build full-stack applications with Node.js, TypeScript, and React.
          </Typography>
        </Box>
        <Nav ids={["about", "projects", "contact"]} />
        <Box className="flex gap-2">
          <IconButton
            aria-label="github"
            href="https://github.com/JCastle94"
            target="_blank"
          >
            <GitHub />
          </IconButton>
          <IconButton
            color="default"
            aria-label="LinkedIn"
            href="https://www.linkedin.com/in/jaden-castle-a6483aa4/"
            target="_blank"
          >
            <LinkedIn />
          </IconButton>
        </Box>
      </Grid>

      <Grid size={6}>
        <Box className="flex flex-col gap-4">
          <Typography variant="body1">
            <WaveIcon className="mb-1" /> Hey there! I'm Jaden Castle. I build
            things that connect people to data.
          </Typography>

          <Typography variant="body1">
            I'm a Full-Stack Engineer with 8 years of experience building secure
            backends, complex API integrations, and responsive frontends. I take
            pride in simplifying complexity—whether that's refactoring messy
            interfaces, migrating logic to the right layer, or just making sure
            authentication doesn't break when a microservice decides to go
            offline.
          </Typography>

          <Typography variant="body1">
            My journey started at Liveshopper Sassie building Angular Material
            interfaces and admin tools. From there, I spent four years at eFuse
            in esports, integrating Twitch, Discord, Riot, and Epic APIs so
            gamers could link accounts, share clips, and track their stats.
            Built a Discord bot too, because apparently monitoring a community
            channel is exactly my kind of problem to solve. Most recently, I
            worked on healthcare credentialing workflows and multi-platform data
            sync.
          </Typography>

          <Typography variant="body1">When I'm not working:</Typography>

          <List disablePadding>
            <ListItem disableGutters>
              <ListItemText
                primary={<strong>Gaming</strong>}
                secondary="grinding through the Souls series from Dark Souls 1 to Elden Ring, probably stuck on the same boss for the tenth time"
              />
            </ListItem>
            <ListItem disableGutters>
              <ListItemText
                primary={<strong>Reading</strong>}
                secondary="currently deep in Dungeon Crawler Carl (it's wild, read it)"
              />
            </ListItem>
            <ListItem disableGutters>
              <ListItemText
                primary={<strong>Music</strong>}
                secondary="Rare Americans on repeat lately"
              />
            </ListItem>
            <ListItem disableGutters>
              <ListItemText
                primary={<strong>Home projects</strong>}
                secondary="halfway through renovating my house, which means I've replaced joists, repiped plumbing, and rewired half the place. Turns out construction is just debugging in real life"
              />
            </ListItem>
          </List>

          <Typography variant="body1" sx={{ mt: 2 }}>
            I'm currently looking for my next challenge. Hit me up!
          </Typography>
        </Box>
      </Grid>
    </Grid>
  );
};

export default App;
