/* eslint-disable react/prop-types */
import styles from "./CityItem.module.css";
import { Link } from "react-router-dom";
import { MapPin, X } from "lucide-react";
import useCities from "../hooks/useCities";

const formatDate = (date) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));

function CityItem({ city }) {
  const { currentCity, deleteCity } = useCities();
  const { cityName, emoji, date, id, position } = city;

  function handleDelete(e) {
    e.preventDefault();
    deleteCity(id);
  }

  return (
    <li>
      <Link
        className={`${styles.cityItem} ${
          id === currentCity.id ? styles["cityItem--active"] : ""
        }`}
        to={`${id}?lat=${position.lat}&lng=${position.lng}`}
      >
        <span className={styles.emoji}>{emoji}</span>
        <div className={styles.content}>
          <h3 className={styles.name}>
            <MapPin className={styles.icon} size={16} />
            {cityName}
          </h3>
          <time className={styles.date}>{formatDate(date)}</time>
        </div>
        <button className={styles.deleteBtn} onClick={handleDelete} aria-label="Delete city">
          <X size={16} />
        </button>
      </Link>
    </li>
  );
}
export default CityItem;
