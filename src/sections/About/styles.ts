import { styled } from "@mui/material/styles";
import { Box } from "@mui/material";

export const StyledIcon = styled(Box)({
  display: "flex",
  justifyContent: "flex-start",
  marginTop: 3,
}) as typeof Box; // keeps the component prop
