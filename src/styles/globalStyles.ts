"use client";

import { Box } from "@mui/material";
import { styled } from "@mui/material/styles";

export const FlexCenter = styled(Box)({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

export const FlexAlignCenter = styled(Box)({
  display: "flex",
  alignItems: "center",
}) as typeof Box; // keeps the component prop

export const FlexJustifyCenter = styled(Box)({
  display: "flex",
  justifyContent: "center",
});
