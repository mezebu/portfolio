import { palettes } from "./palettes";
import { INITIAL_STYLE_ID, STORAGE_KEY } from "./constants";

const backgrounds = Object.fromEntries(
  Object.entries(palettes).map(([name, palette]) => [
    name,
    palette.background.default,
  ]),
);

// Runs before first paint. Pages are prerendered in the default theme, so when
// a visitor has saved another one, show only its background until React has
// applied it. The timeout reveals the page anyway if React never loads.
export const initialThemeScript = `(function () {
  try {
    var name = localStorage.getItem("${STORAGE_KEY}");
    var color = ${JSON.stringify(backgrounds)}[name];
    if (!color || name === "default") return;
    var style = document.createElement("style");
    style.id = "${INITIAL_STYLE_ID}";
    style.textContent = "body{background-color:" + color + " !important}body>*{visibility:hidden}";
    document.head.appendChild(style);
    setTimeout(function () { style.remove(); }, 4000);
  } catch (e) {}
})();`;
