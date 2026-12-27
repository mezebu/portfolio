import type { PaletteOptions } from "@mui/material/styles";

// Plain data, so the server layout can read it as well as the client theme
export const palettes = {
  default: {
    primary: {
      main: "#00a79c",
    },
    secondary: {
      main: "#ce93d8",
    },
    error: {
      main: "#ce93d8",
    },
    info: {
      main: "#00a79c",
    },
    background: {
      default: "rgb(234, 234, 234)",
    },
  },
  red: {
    primary: {
      main: "#FF4136",
    },
    background: {
      default: "rgb(255, 243, 226)",
      paper: "#fff",
    },
  },
  blue: {
    primary: {
      main: "#2196f3",
      light: "#64b5f6",
      dark: "#1976d2",
      contrastText: "#fff",
    },
    secondary: {
      main: "#f50057",
      light: "#ff4081",
      dark: "#c51162",
      contrastText: "#fff",
    },
    error: {
      main: "#f44336",
      light: "#e57373",
      dark: "#d32f2f",
      contrastText: "#fff",
    },
    warning: {
      main: "#ff9800",
      light: "#ffb74d",
      dark: "#f57c00",
      contrastText: "#fff",
    },
    info: {
      main: "#2196f3",
      light: "#64b5f6",
      dark: "#1976d2",
      contrastText: "#fff",
    },
    success: {
      main: "#4caf50",
      light: "#81c784",
      dark: "#388e3c",
      contrastText: "#fff",
    },
    text: {
      primary: "#212121",
      secondary: "#757575",
      disabled: "#bdbdbd",
    },
    background: {
      default: "#eaf6ff",
    },
  },
  green: {
    primary: {
      main: "#388e3c",
      light: "#4caf50",
      dark: "#1b5e20",
      contrastText: "#fff",
    },
    secondary: {
      main: "#689f38",
      light: "#8bc34a",
      dark: "#33691e",
      contrastText: "#fff",
    },
    success: {
      main: "#4caf50",
      light: "#8bc34a",
      dark: "#388e3c",
      contrastText: "#fff",
    },
    error: {
      main: "#f44336",
      light: "#e57373",
      dark: "#c62828",
      contrastText: "#fff",
    },
    warning: {
      main: "#ff9800",
      light: "#ffb74d",
      dark: "#f57c00",
      contrastText: "#fff",
    },
    info: {
      main: "#2196f3",
      light: "#64b5f6",
      dark: "#1976d2",
      contrastText: "#fff",
    },
    background: {
      default: "rgb(200, 230, 201)",
    },
  },
  dark: {
    mode: "dark",
    primary: {
      main: "#556cd6",
    },
    secondary: {
      main: "#19857b",
    },
    error: {
      main: "#ce93d8",
    },
    background: {
      default: "rgb(0, 30, 60)",
      paper: "rgb(10, 25, 41)",
    },
  },
  orange: {
    primary: {
      main: "#ffa726",
    },
    background: {
      default: "rgb(255, 234, 188)",
    },
  },
} satisfies Record<string, PaletteOptions>;

export type ThemeName = keyof typeof palettes;

export const isThemeName = (name: string): name is ThemeName =>
  Object.hasOwn(palettes, name);
