/* eslint-disable react/prop-types */
import { Flag } from "lucide-react";
import styles from "./CountryItem.module.css";

function CountryItem({ country }) {
  const { countryName, emoji } = country;
  return (
    <li className={styles.countryItem}>
      <span className={styles.emoji}>{emoji}</span>
      <div className={styles.content}>
        <h3 className={styles.country}>
          <Flag className={styles.icon} size={16} />
          {countryName}
        </h3>
      </div>
    </li>
  );
}
export default CountryItem;
