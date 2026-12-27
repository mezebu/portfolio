import { useState } from "react";
import { Tabs, Box } from "@mui/material";
import { useMediaQuery, useTheme } from "@mui/material";
import { StyledTab } from "@/components/ProjectTab/styles";
import TabPanel, { tabProps } from "@/components/ProjectTab/TabPanel";
import TabContent from "./TabContent";
import { cgm, fontIT, interswitch, pcccz, shieldTech } from "./data";

const AboutTab = () => {
  const [value, setValue] = useState(0);

  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.up("md"));

  const handleChange = (_event: unknown, newValue: number) => {
    setValue(newValue);
  };

  const tabData = [
    {
      title: "Software Developer",
      link: "@ CGM",
      date: "(February 2025 – Present)",
      items: cgm,
      companyName: "CGM",
    },
    {
      title: "Frontend Developer",
      link: "@ShieldTechub",
      date: "(April 2021 – August 2023)",
      items: shieldTech,
      companyName: "ShieldTechub",
    },
    {
      title: "Software Developer - Junior",
      link: "@ PCCCZ",
      date: "(December 2020 – March 2021)",
      items: pcccz,
      companyName: "PCCCZ",
    },
    {
      title: "IT Customer Support Analyst",
      link: "@ Interswitch",
      date: "(July 2019 – November 2020)",
      items: interswitch,
      companyName: "Interswitch",
    },
    {
      title: "1st/2nd Line IT Support Analyst",
      link: "@ Font-IT Limited",
      date: "(October 2018 – June 2019)",
      items: fontIT,
      companyName: "Font-IT",
    },
  ];

  return (
    <Box
      sx={{ display: { xs: "block", md: "flex" }, alignItems: "flex-start" }}
    >
      <Tabs
        orientation={matches ? "vertical" : "horizontal"}
        value={value}
        onChange={handleChange}
        aria-label="Where I have worked"
        variant="scrollable"
        scrollButtons="auto"
        sx={{
          borderRight: { md: 1 },
          borderBottom: { xs: 1, md: 0 },
          borderColor: "divider",
          overflow: "visible",
          height: { md: "auto" },
        }}
      >
        {tabData.map((tab, index) => (
          <StyledTab
            key={index}
            label={tab.companyName}
            {...tabProps("jobs", index)}
          />
        ))}
      </Tabs>
      {tabData.map((tab, index) => (
        <TabPanel key={index} value={value} index={index} idPrefix="jobs">
          <TabContent
            title={tab.title}
            link={tab.link}
            date={tab.date}
            items={tab.items}
          />
        </TabPanel>
      ))}
    </Box>
  );
};

export default AboutTab;
