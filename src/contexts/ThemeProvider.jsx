/* eslint-disable react/prop-types */
import { useEffect, useMemo, useState } from "react";
import ThemeContext from "./ThemeContext";

const THEME_KEY = "worldwise_theme";

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const persisted = localStorage.getItem(THEME_KEY);
    if (persisted === "light" || persisted === "dark") return persisted;
    const prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    return prefersDark ? "dark" : "light";
  });

  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme);
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
  }, [theme]);

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme: () => setTheme((t) => (t === "dark" ? "light" : "dark")),
    }),
    [theme]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export default ThemeProvider;
