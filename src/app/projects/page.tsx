import type { Metadata } from "next";
import { Box, Grid, Toolbar, Typography } from "@mui/material";

import ProjectTab from "@/components/ProjectTab/ProjectTab";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Personal projects by Henry Ezeigwe, with live demos and source code.",
};

export default function ProjectsPage() {
  return (
    <Box>
      <Box
        sx={{
          display: {
            xs: "flex",
            alignItems: "center",
            flexDirection: "column",
            md: "block",
          },
        }}
      >
        <Typography
          variant="button"
          sx={{
            color: "text.secondary",
            fontSize: 11,
            letterSpacing: 3,
          }}
        >
          Projects
        </Typography>
        <Typography
          component="h1"
          sx={{ fontWeight: 700, letterSpacing: 3 }}
          variant="h6"
        >
          PERSONAL PROJECTS
        </Typography>
      </Box>

      <Toolbar />
      <Typography variant="body1" gutterBottom>
        In my spare time, I enjoy creating personal projects that give me the
        opportunity to experiment with new technologies and programming
        languages, which helps improve my skills and stay up-to-date with the
        latest trends in software development.
      </Typography>

      <Typography variant="body1" gutterBottom>
        Having creative freedom is another benefit of working on personal
        projects. This freedom allows me to design projects that are in line
        with my interests and hobbies, which can be inspiring and fun.
      </Typography>

      <Typography variant="body1" gutterBottom>
        Overall, building personal projects as a software developer can be a
        rewarding experience that helps me improve my skills, build my
        portfolio, and solve real-world problems. It is also a fun and creative
        way I explore my interests and passions while learning new things. Here
        are some of the projects I have worked on:
      </Typography>
      <Toolbar />
      <Grid container spacing={1}>
        {projects.map((project) => (
          <Grid key={project.title} size={{ xs: 12, md: 6 }}>
            <ProjectTab project={project} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
