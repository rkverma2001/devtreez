// Light/dark theme. The inline script in index.html applies the saved choice (or the system
// setting) before first paint; this module lets the toggle read and change it.
export const THEME_KEY = "dtz-theme";
const META_COLORS = { dark: "#05070a", light: "#f4f6f5" };

export const getTheme = () =>
  typeof document === "undefined" ? "dark" : document.documentElement.dataset.theme === "light" ? "light" : "dark";

export function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", META_COLORS[theme]);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* storage unavailable: the choice lasts for this page view */
  }
  window.dispatchEvent(new Event("dtz-theme-change"));
}

export function subscribeTheme(onChange) {
  window.addEventListener("dtz-theme-change", onChange);
  return () => window.removeEventListener("dtz-theme-change", onChange);
}
