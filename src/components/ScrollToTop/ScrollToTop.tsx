"use client";

import { Box, Fab, Fade, useScrollTrigger } from "@mui/material";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

const scrollToTop = () => {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
};

const ScrollToTop = () => {
  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 100 });

  return (
    <Fade in={trigger}>
      <Box sx={{ position: "fixed", bottom: 16, right: 16 }}>
        <Fab
          size="small"
          color="primary"
          aria-label="scroll back to top"
          onClick={scrollToTop}
        >
          <KeyboardArrowUpIcon />
        </Fab>
      </Box>
    </Fade>
  );
};

export default ScrollToTop;
