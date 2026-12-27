"use client";

import LaunchIcon from "@mui/icons-material/Launch";
import GitHubIcon from "@mui/icons-material/GitHub";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Toolbar from "@mui/material/Toolbar";
import Grid from "@mui/material/Grid";
import Image from "next/image";
import Box from "@mui/material/Box";

import SectionHeader from "@/components/SectionHeader/SectionHeader";

import { projects } from "@/data/projects";

const Works = () => {
  return (
    <Box>
      <Toolbar />
      <SectionHeader subTitle="my work" title="PERSONAL PROJECTS" />
      {projects
        .filter(({ featured }) => featured)
        .map(({ desc, title, stack, link, code, desc2, image }) => (
          <Grid container key={title} spacing={3} sx={{ my: 2 }}>
            <Grid
              size={{
                lg: 6,
                md: 6,
                sm: 12,
                xs: 12,
              }}
            >
              <Box
                sx={{
                  opacity: 0.8,
                  transition: "all 0.5s ease-in-out",
                  "&:hover": { opacity: 1 },
                }}
              >
                <Image
                  src={image}
                  alt={`${title} screenshot`}
                  sizes="(max-width: 1200px) 100vw, 600px"
                  style={{ borderRadius: 7, width: "100%", height: "auto" }}
                />
              </Box>
            </Grid>
            <Grid
              size={{
                lg: 6,
                md: 6,
                sm: 12,
                xs: 12,
              }}
            >
              <Box>
                <Typography
                  variant="button"
                  sx={{
                    color: "text.secondary",
                    fontSize: 10,
                    letterSpacing: 2,
                  }}
                >
                  Project Name
                </Typography>
                <Typography
                  gutterBottom
                  component="h3"
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                  }}
                >
                  {title}
                </Typography>

                <Typography gutterBottom variant="body2">
                  {desc}
                </Typography>
                <Typography variant="body2">{desc2}</Typography>
              </Box>

              <Box sx={{ my: 1 }}>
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

              <Box>
                <IconButton
                  sx={{
                    "&:hover": { color: "primary.light" },
                  }}
                  aria-label={`${title} source code on GitHub`}
                  href={code}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Tooltip title="Github">
                    <GitHubIcon />
                  </Tooltip>
                </IconButton>
                <IconButton
                  aria-label={`${title} live site`}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Tooltip title="External Link">
                    <LaunchIcon
                      sx={{
                        "&:hover": {
                          color: "primary.light",
                        },
                      }}
                    />
                  </Tooltip>
                </IconButton>
              </Box>
            </Grid>
          </Grid>
        ))}
    </Box>
  );
};

export default Works;
