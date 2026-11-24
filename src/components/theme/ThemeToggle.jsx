import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { getTheme, setTheme, subscribeTheme } from "../../lib/theme";

/** Switches between the light and dark themes. */
export default function ThemeToggle({ className = "" }) {
  // Pre-rendered HTML assumes dark; the real theme is read after hydration.
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => "dark");
  const next = theme === "light" ? "dark" : "light";
  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-gray-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer ${className}`}
    >
      {theme === "light" ? <Moon size={19} aria-hidden="true" /> : <Sun size={19} aria-hidden="true" />}
    </button>
  );
}
