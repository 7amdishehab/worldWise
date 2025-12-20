/* eslint-disable react/prop-types */
import { useEffect } from "react";
import ThemeContext from "./ThemeContext";

function ThemeProvider({ children }) {
  // Force dark mode always
  const theme = "dark";

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", "dark");
  }, []);

  return (
    <ThemeContext.Provider value={{ theme }}>{children}</ThemeContext.Provider>
  );
}

export default ThemeProvider;
