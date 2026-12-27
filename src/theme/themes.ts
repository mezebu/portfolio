import { createTheme, type Theme } from "@mui/material/styles";
import { palettes, type ThemeName } from "./palettes";

const themes = Object.fromEntries(
  Object.entries(palettes).map(([name, palette]) => [
    name,
    createTheme({
      palette,
      typography: {
        fontFamily: "var(--font-work-sans), sans-serif",
        fontWeightBold: 700,
      },
    }),
  ]),
) as Record<ThemeName, Theme>;

export default themes;
