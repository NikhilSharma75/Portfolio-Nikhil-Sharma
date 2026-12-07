import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const ThemeContext = createContext({ theme: "light", toggle: () => {} });

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch (e) { /* storage unavailable */ }
  }, [theme]);

  // Switch with a circle that grows out of the button when the browser supports it
  const toggle = useCallback((origin) => {
    const next = theme === "dark" ? "light" : "dark";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce || !origin) return setTheme(next);
    const root = document.documentElement.style;
    root.setProperty("--tx", origin.x + "px");
    root.setProperty("--ty", origin.y + "px");
    document.startViewTransition(() => {
      document.documentElement.dataset.theme = next;
      setTheme(next);
    });
  }, [theme]);

  const value = useMemo(() => ({ theme, toggle }), [theme, toggle]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
