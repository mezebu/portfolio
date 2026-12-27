import themes from "./themes";

const STORAGE_KEY = "selectedTheme";
const STYLE_ID = "initial-theme-background";

// localStorage can throw when the browser blocks site data
export const getSavedTheme = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return Object.hasOwn(themes, saved) ? saved : "default";
  } catch {
    return "default";
  }
};

export const saveTheme = (name) => {
  try {
    localStorage.setItem(STORAGE_KEY, name);
  } catch {
    // The theme still applies for this visit
  }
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
