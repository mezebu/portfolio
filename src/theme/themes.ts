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
      components: {
        MuiTypography: {
          defaultProps: {
            // MUI renders these as h6, but here they are never headings
            variantMapping: { subtitle1: "p", subtitle2: "p" },
          },
        },
        MuiCssBaseline: {
          styleOverrides: {
            "@media (prefers-reduced-motion: reduce)": {
              "*, *::before, *::after": {
                transitionDuration: "0.01ms !important",
                transitionDelay: "0s !important",
              },
            },
          },
        },
      },
    }),
  ]),
) as Record<ThemeName, Theme>;

export default themes;
