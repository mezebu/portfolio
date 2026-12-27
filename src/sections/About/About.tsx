"use client";

import { Fragment, useState } from "react";
import { Box, Grid, Typography } from "@mui/material";

import { data } from "./data";
import SideTitleText from "@/components/SideTitleText/SideTitleText";
import SectionHeader from "@/components/SectionHeader/SectionHeader";
import Accordion from "@/components/Accordion/Accordion";
import AboutTab from "./AboutTab";
import TypographyBlock from "./TypographyBlock";

const aboutText = [
  `Hi there! I'm Henry, a passionate Software Developer with over four years of experience in creating websites, web applications and data tools. I have a master's degree in computing from South East Technological
  University, and I love bringing creativity and technical skills to exciting projects.`,
  `I currently work as a Software Developer at CGM, where I build and maintain C#/.NET data applications for the education sector. Before that, at Shield Tech Hub, I worked with a fantastic team to build custom 
   eCommerce websites. I used tools like Commerce.js to make online shopping easier and more 
   enjoyable for users. Earlier, at PCCCZ Nigeria Company LTD, I helped improve web pages 
   using JavaScript and frameworks like Bootstrap and MUI, making them more interactive and user-friendly.`,
  `My journey in tech started at Font-IT Limited, where I managed office 
   tasks and provided administrative support, which helped me develop strong organizational 
   skills. Over the years, I’ve become skilled in HTML, CSS, JavaScript, React.js, Next.js, C#, .NET, SQL Server, and many other technologies. I also know how to 
   use Git for version control, AWS for cloud services, and MongoDB for databases.`,
  `During my master's program, I worked on projects like a Movie Web App and a Serverless Web API. 
   These projects helped me put my skills to the test and learn more about using ReactJS and AWS services to create efficient and scalable solutions.`,
  `Additionally, I have held roles as an IT Customer Support Analyst at Interswitch and a 1st/2nd 
   Line Customer Support Analyst at Font-IT Limited. These positions honed my skills in technical support, 
   system troubleshooting, and user interaction, which have been invaluable in my development career.`,
  ` When I'm not coding, I volunteer with The Brothers of Charity Services South East, where I 
    provide care and support to individuals with intellectual disabilities. This experience has 
    taught me the value of patience, empathy, and detailed documentation. I love working in team environments where I can contribute and grow professionally.
    I’m excited to bring my skills and passion to new challenges and opportunities.`,
];

const About = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <Fragment>
      <SectionHeader subTitle="about" title="A LITTLE ABOUT ME" />
      <Grid container spacing={2}>
        <Grid
          sx={{ display: { xs: "none", md: "block" } }}
          size={{
            xs: 12,
            md: 2,
          }}
        >
          <SideTitleText title="ABOUT" color="#497174" />
        </Grid>
        <Grid
          size={{
            xs: 12,
            md: 10,
          }}
        >
          <Box sx={{ mt: 2, px: { xs: 2, md: 0 } }}>
            {aboutText.map((text, index) => (
              <TypographyBlock key={index} content={text} />
            ))}

            <Box sx={{ mt: 5 }}>
              <Typography
                component="h3"
                sx={{ fontSize: 14, letterSpacing: 2, fontWeight: 700, py: 4 }}
              >
                WHERE I HAVE WORKED
              </Typography>
              <AboutTab />
            </Box>
          </Box>
          <Box sx={{ mt: 3 }}>
            <Typography
              component="h3"
              sx={{ fontSize: 14, letterSpacing: 2, fontWeight: 700, py: 4 }}
            >
              SERVICES I PROVIDE
            </Typography>
            <Typography variant="body1" sx={{ mb: 5 }}>
              I offer a variety of services as a software developer to assist
              companies and individuals in developing engaging and user-friendly
              websites...
            </Typography>
            {data.map(({ pos, title, content }) => (
              <Accordion
                key={title}
                title={title}
                content={content}
                pos={pos}
                selected={selected === pos}
                setSelected={setSelected}
              />
            ))}
          </Box>
        </Grid>
      </Grid>
    </Fragment>
  );
};

export default About;
