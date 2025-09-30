import { useContext } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import ThemeContext from "../contexts/ThemeContext";
import styles from "./ThemeToggle.module.css";

function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle color mode"
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className={styles.themeToggle}
    >
      {theme === "dark" ? <FaMoon /> : <FaSun />}
    </button>
  );
}

export default ThemeToggle;
