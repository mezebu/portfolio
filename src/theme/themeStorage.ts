import { useSyncExternalStore } from "react";
import { INITIAL_STYLE_ID, STORAGE_KEY } from "./constants";
import { isThemeName, type ThemeName } from "./palettes";

const listeners = new Set<() => void>();
// Used when the browser blocks site data and localStorage throws
let fallbackTheme: ThemeName = "default";

export const getSavedTheme = (): ThemeName => {
  let saved: string = fallbackTheme;
  try {
    saved = localStorage.getItem(STORAGE_KEY) ?? fallbackTheme;
  } catch {}
  return isThemeName(saved) ? saved : "default";
};

export const saveTheme = (name: ThemeName) => {
  fallbackTheme = name;
  try {
    localStorage.setItem(STORAGE_KEY, name);
  } catch {}
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
};

const getServerTheme = (): ThemeName => "default";

/** "default" while rendering on the server, then the visitor's saved theme */
export const useSelectedTheme = () =>
  useSyncExternalStore(subscribe, getSavedTheme, getServerTheme);

export const clearInitialStyle = () => {
  document.getElementById(INITIAL_STYLE_ID)?.remove();
};
