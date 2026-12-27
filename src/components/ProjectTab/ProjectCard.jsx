import React from "react";
import { useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import SkipPreviousIcon from "@mui/icons-material/SkipPrevious";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import SkipNextIcon from "@mui/icons-material/SkipNext";
import { motion } from "motion/react";

import { CardMedia, Grid } from "@mui/material";
import Image from "next/image";

const ProjectCard = ({ image }) => {
  const theme = useTheme();

  return (
    <Box
      component={motion.div}
      initial={{ y: 10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -10, opacity: 0 }}
      transition={{ duration: 0.5 }}
      sx={{ height: "100%" }}
    >
      <Image src={image} alt="project-image" sizes="(max-width: 900px) 100vw, 560px" style={{ width: "100%", height: "auto" }} />
    </Box>
  );
};

export default ProjectCard;
