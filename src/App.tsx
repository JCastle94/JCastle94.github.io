import { Box, Typography } from "@mui/material";
import { Socials } from "./components/socials";
import { AboutSection } from "./components/aboutSection";
import { Nav } from "./components/nav";
import { ACTIVITIES, SUMMARY } from "./data/aboutInfo";
import { SOCIAL_LINKS_LIST } from "./data/socialInfo";
import { WorkExperienceSection } from "./components/experienceSection";
import { JOBS_LIST } from "./data/experienceInfo";
import { PdfButton } from "./components/pdfButton";
import { ProjectsSection } from "./components/projectSection";
import { PROJECTS_LIST } from "./data/projectInfo";

export const App = () => {
  return (
    <Box className="md:flex px-12">
      <Box className="pt-18 md:py-18 md:w-1/2 md:sticky md:top-0 md:h-screen md:flex md:flex-col md:justify-between md:pr-4">
        <Box className="flex flex-col gap-2 mb-6">
          <Typography variant="h3" style={{ fontWeight: "bold" }}>
            Jaden Castle
          </Typography>
          <Typography variant="h5">Full-Stack Engineer</Typography>
          <Typography variant="h6" className="opacity-55 pt-4">
            I build full-stack applications with Node.js, TypeScript, and React.
          </Typography>
          <Nav
            ids={["about", "experience", "projects"]}
            className="pt-16"
            sx={{
              display: { xs: "none", md: "flex" },
            }}
          />
        </Box>
        <Socials socialList={SOCIAL_LINKS_LIST} />
      </Box>
      <Box className="pb-18 md:w-1/2 mt-12 md:pt-8 sm:pb-12 flex-col gap-24 flex">
        <AboutSection id="about" activites={ACTIVITIES} summary={SUMMARY} />
        <WorkExperienceSection id="experience" jobs={JOBS_LIST} />
        <Box className="-mt-22">
          <PdfButton />
        </Box>
        <ProjectsSection id="projects" projects={PROJECTS_LIST} />
      </Box>
    </Box>
  );
};

export default App;
