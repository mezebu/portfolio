"use client";

import { styled } from "@mui/material/styles";

/** Off screen until it is reached with the Tab key */
export const SkipLink = styled("a")(({ theme }) => ({
  position: "fixed",
  top: 8,
  left: 8,
  zIndex: theme.zIndex.tooltip,
  padding: theme.spacing(1, 2),
  borderRadius: theme.shape.borderRadius,
  background: theme.palette.background.paper,
  color: theme.palette.text.primary,
  transform: "translateY(-200%)",
  "&:focus": { transform: "none" },
}));
