"use client";

import { Box, Grid, Typography } from "@mui/material";

import { StyledBox, StyledLinks } from "./styles";
import { data } from "./data";

const Socials = () => {
  return (
    <Grid container spacing={2}>
      {data.map(({ name, link, icon }) => (
        <Grid
          key={name}
          size={{
            xs: 4,
            md: 6,
          }}
        >
          <StyledLinks
            href={link}
            fullWidth
            size="large"
            target="_blank"
            rel="noreferrer"
          >
            <StyledBox>
              <Box>{icon}</Box>
              <Typography
                sx={{
                  color: "text.primary",
                  fontWeight: "500",
                }}
              >
                {name}
              </Typography>
            </StyledBox>
          </StyledLinks>
        </Grid>
      ))}
    </Grid>
  );
};

export default Socials;
