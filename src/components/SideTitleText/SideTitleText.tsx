"use client";

import { Box, Typography } from "@mui/material";
import { motion } from "motion/react";

interface SideTitleTextProps {
  title: string;
  color: string;
}

const SideTitleText = ({ title, color }: SideTitleTextProps) => {
  return (
    <Box
      component={motion.div}
      whileInView={{ y: 0 }}
      initial={{ y: 200 }}
      viewport={{ once: true }}
      transition={{ duration: 1.5, type: "tween" }}
      sx={{
        position: { md: "sticky", top: 80 },
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Typography
        sx={{
          fontWeight: 700,
          color: color,
          fontSize: { xs: "2rem", md: "7vw" },
          textAlign: "right",
          fontFamily: "var(--font-montserrat), sans-serif",
          writingMode: { md: "vertical-rl" },
          textOrientation: { md: "upright" },
          opacity: 0.3,
          transition: "all 0.5s ease-in-out",
          "&:hover": {
            opacity: 1,
          },
        }}
      >
        {title}
      </Typography>
    </Box>
  );
};

export default SideTitleText;
