"use client";

import { useEffect, type ReactNode } from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import themes from "./themes";
import {
  clearInitialStyle,
  getSavedTheme,
  useSelectedTheme,
} from "./themeStorage";

const ThemeRegistry = ({ children }: { children: ReactNode }) => {
  const selectedTheme = useSelectedTheme();

  // Reveal the page once the saved theme is on screen
  useEffect(() => {
    if (selectedTheme === getSavedTheme()) clearInitialStyle();
  }, [selectedTheme]);

  return (
    <ThemeProvider theme={themes[selectedTheme]}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

export default ThemeRegistry;
