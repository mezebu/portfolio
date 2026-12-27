import { Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { wornTexture } from "@/assets";

export const StyledBigHeading = styled(Typography)({
  fontSize: "clamp(35px, 7vw, 65px)",
  fontWeight: 700,
});

// Same colours as the stamp image, with its scratches cut out of the letters
export const StampedWord = styled("span")(({ theme }) => ({
  display: "inline-block",
  fontWeight: 900,
  letterSpacing: "0.02em",
  color: theme.palette.mode === "light" ? "#00a79c" : "#556cd6",
  maskImage: `url("${wornTexture.src}")`,
  maskSize: "100% 100%",
  maskRepeat: "no-repeat",
}));
