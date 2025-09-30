/* eslint-disable react/prop-types */
import styles from "./CountryItem.module.css";

function CountryItem({ country }) {
  const { countryName, emoji } = country;
  return (
    <li className={styles.countryItem}>
      <span className={styles.emoji}>{emoji}</span>
      <h3 className={styles.country}>{countryName}</h3>
    </li>
  );
}
export default CountryItem;
