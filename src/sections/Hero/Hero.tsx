"use client";

import { Box, Grid, Typography, useTheme } from "@mui/material";
import Image from "next/image";

import { stickerDark, stickerLight } from "@/assets";
import { StampedWord, StyledBigHeading } from "./styles";
import { FlexCenter } from "@/styles/globalStyles";

import SlideUp from "@/components/FramerAnimations/SlideUp";
import HeroAccordion from "@/components/HeroAccordion/HeroAccordion";
import ResumeBtn from "@/components/ResumeBtn/ResumeBtn";

const Hero = () => {
  const theme = useTheme();
  return (
    <Box>
      <StyledBigHeading variant="h1" align="center">
        <Box component="span" sx={{ display: "block", overflow: "hidden" }}>
          <SlideUp component="span">WEB APPS IN FRONT, SOLID DATA </SlideUp>
        </Box>
        <Box component="span" sx={{ display: "block", overflow: "hidden" }}>
          <SlideUp component="span">
            <StampedWord>BEHIND</StampedWord>
          </SlideUp>
        </Box>
      </StyledBigHeading>
      <Box sx={{ overflow: "hidden" }}>
        <SlideUp>
          <Typography align="center" sx={{ mx: { lg: 10, md: 7, xs: 3 } }}>
            I&apos;m a Software Developer who enjoys building clean,
            user-friendly interfaces and the data applications that power them.
          </Typography>
        </SlideUp>
      </Box>

      <ResumeBtn />

      <Grid
        container
        spacing={2}
        sx={{
          alignItems: "center",
        }}
      >
        <Grid
          sx={{ display: { xs: "none", sm: "flex" }, justifyContent: "center" }}
          size={{
            lg: 6,
            md: 6,
            sm: 12,
            xs: 12,
          }}
        >
          {theme.palette.mode === "light" ? (
            <Image
              src={stickerLight}
              alt="Software Developer, established 2020"
              preload
            />
          ) : (
            <Image
              src={stickerDark}
              alt="Software Developer, established 2020"
              preload
            />
          )}
        </Grid>
        <Grid
          size={{
            lg: 6,
            md: 6,
            sm: 12,
            xs: 12,
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <HeroAccordion />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Hero;
