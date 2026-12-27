"use client";

import { useId, useState } from "react";
import { Box, Tabs, Typography } from "@mui/material";

import type { Project } from "@/data/projects";
import TabPanel, { tabProps } from "./TabPanel";
import ProjectCard from "./ProjectCard";
import BasicSpeedDial from "@/components/SpeedDial/SpeedDial";

import { StyledTab, StyledTabContainer } from "./styles";

const ProjectTab = ({ project }: { project: Project }) => {
  const { title, image, desc, desc2, code, link, stack } = project;
  const idPrefix = useId();
  const [value, setValue] = useState(0);

  const handleChange = (_event: unknown, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ my: 1 }}>
      <Typography
        gutterBottom
        component="h2"
        variant="subtitle2"
        align="center"
        sx={{
          fontWeight: 600,
          opacity: 0.7,
          transition: "all 0.5s ease-in-out",

          "&:hover": {
            opacity: 1,
          },
        }}
      >
        {title}
      </Typography>
      <StyledTabContainer
        elevation={0}
        variant="outlined"
        sx={{ height: { xs: 390, md: 440 }, overflow: "auto" }}
      >
        <Box sx={{ width: "100%", margin: "auto" }}>
          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <Tabs
              value={value}
              onChange={handleChange}
              variant="fullWidth"
              aria-label={`${title} details`}
              sx={{ pt: 0.5, mx: 0.5 }}
            >
              <StyledTab label="Preview" {...tabProps(idPrefix, 0)} />
              <StyledTab label="Description" {...tabProps(idPrefix, 1)} />
            </Tabs>
          </Box>
          <TabPanel value={value} index={0} idPrefix={idPrefix}>
            <ProjectCard title={title} image={image} />
            <BasicSpeedDial {...{ title, code, link }} />
          </TabPanel>
          <TabPanel value={value} index={1} idPrefix={idPrefix}>
            <Box>
              <Typography variant="subtitle2" gutterBottom>
                {desc}
              </Typography>
              <Typography variant="subtitle2" gutterBottom>
                {desc2}
              </Typography>
              <Typography
                sx={{
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: 2,
                  color: "primary.dark",
                }}
                variant="button"
              >
                {stack}
              </Typography>
            </Box>
          </TabPanel>
        </Box>
      </StyledTabContainer>
    </Box>
  );
};

export default ProjectTab;
