import { Fragment } from "react";
import { Box, Grid, Toolbar, Typography } from "@mui/material";

import SectionHeader from "@/components/SectionHeader/SectionHeader";
import SideTitleText from "@/components/SideTitleText/SideTitleText";
import Skill from "./Skill";

const SkillsSection = () => {
  return (
    <Fragment>
      <Toolbar />
      <SectionHeader subTitle="skills" title="PROGRAMMING LANGUAGES & TOOLS" />

      <Grid container>
        <Grid
          size={{
            lg: 10,
            md: 10,
          }}
        >
          <Box sx={{ mb: 7 }}>
            <Typography sx={{ mb: 2 }} variant="body1" gutterBottom>
              I choose tools to suit the job. On the front end I mostly use
              React and Next.js with TypeScript, and Material UI for accessible,
              responsive components that I can shape to fit the design.
            </Typography>
            <Typography sx={{ mb: 2 }} variant="body1" gutterBottom>
              On the data side I work with C#, .NET and SQL Server. I build
              applications that collect data from many different sources, and
              write the queries that check it, organise it and get it ready for
              the people who use it.
            </Typography>
            <Typography sx={{ mb: 2 }} variant="body1" gutterBottom>
              Git keeps track of my changes and VS Code is my everyday editor.
              When a task keeps coming back, I automate it, often with a
              PowerShell script, so there is less manual work and less room for
              mistakes.
            </Typography>
          </Box>
          <Skill />
        </Grid>
        <Grid
          sx={{ display: { xs: "none", md: "block" } }}
          size={{
            lg: 2,
            md: 2,
          }}
        >
          <SideTitleText title="TOOLS" color="#82C3EC" />
        </Grid>
      </Grid>
    </Fragment>
  );
};

export default SkillsSection;
