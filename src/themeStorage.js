import themes from "./themes";

const STORAGE_KEY = "selectedTheme";
const STYLE_ID = "initial-theme-background";

const listeners = new Set();
// Used when the browser blocks site data and localStorage throws
let fallbackTheme = "default";

export const getSavedTheme = () => {
  let saved = fallbackTheme;
  try {
    saved = localStorage.getItem(STORAGE_KEY) ?? fallbackTheme;
  } catch {}
  return Object.hasOwn(themes, saved) ? saved : "default";
};

export const saveTheme = (name) => {
  fallbackTheme = name;
  try {
    localStorage.setItem(STORAGE_KEY, name);
  } catch {}
  listeners.forEach((listener) => listener());
};

export const subscribeToTheme = (listener) => {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
};

export const clearInitialBackground = () => {
  document.getElementById(STYLE_ID)?.remove();
};

const backgrounds = Object.fromEntries(
  Object.entries(themes).map(([name, theme]) => [
    name,
    theme.palette.background.default,
  ])
);

// Page content fades in after hydration, so only the background needs
// setting before the first paint.
export const initialBackgroundScript = `(function () {
  try {
    var color = ${JSON.stringify(backgrounds)}[localStorage.getItem("${STORAGE_KEY}")];
    if (!color) return;
    var style = document.createElement("style");
    style.id = "${STYLE_ID}";
    style.textContent = "body{background-color:" + color + " !important}";
    document.head.appendChild(style);
  } catch (e) {}
})();`;
