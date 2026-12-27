"use client";

import { Box } from "@mui/material";
import { keyframes, styled } from "@mui/material/styles";

const slideUp = keyframes({
  from: { transform: "translateY(100%)" },
  to: { transform: "none" },
});

/**
 * Slides its children up into view. Wrap in `overflow: hidden` to mask them.
 * Plain CSS, so it starts with the first paint instead of waiting for React.
 */
const SlideUp = styled(Box)({
  display: "block",
  animation: `${slideUp} 0.6s ease-out`,
  "@media (prefers-reduced-motion: reduce)": { animation: "none" },
}) as typeof Box;

export default SlideUp;
