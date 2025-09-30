import Map from "../components/Map";
import Sidebar from "../components/Sidebar";
import User from "../components/User";
import ThemeToggle from "../components/ThemeToggle";
import styles from "./AppLayout.module.css";

function AppLayout() {
  return (
    <div className={styles.app}>
      <ThemeToggle />
      <Sidebar />
      <Map />
      <User />
    </div>
  );
}

export default AppLayout;
