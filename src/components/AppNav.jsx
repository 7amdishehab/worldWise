import { NavLink } from "react-router-dom";
import { MapPin, Globe } from "lucide-react";
import styles from "./AppNav.module.css";

function AppNav() {
  return (
    <nav className={styles.nav}>
      <ul>
        <li>
          <NavLink to={"cities"}>
            <MapPin className={styles.icon} size={18} />
            <span>Cities</span>
          </NavLink>
        </li>
        <li>
          <NavLink to={"countries"}>
            <Globe className={styles.icon} size={18} />
            <span>Countries</span>
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default AppNav;
