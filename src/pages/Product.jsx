import { FaMapMarkedAlt, FaMapPin, FaStickyNote, FaMoon, FaMobileAlt, FaLock } from "react-icons/fa";
import PageNav from "../components/PageNav";
import ThemeToggle from "../components/ThemeToggle";
import styles from "./Product.module.css";

export default function Product() {
  return (
    <main className={styles.product}>
      <ThemeToggle />
      <PageNav />
      <section>
        <img
          src="img-1.jpg"
          alt="person with dog overlooking mountain with sunset"
        />
        <div>
          <h2>Your Journey, Beautifully Mapped</h2>
          <p>
            WorldWise is more than just a travel tracker—it's your personal atlas 
            of adventures. Every city you visit becomes a pin on your interactive 
            world map, creating a visual story of your travels that grows with you.
          </p>
          <p>
            Whether you're a digital nomad, a weekend explorer, or planning your 
            next big adventure, WorldWise helps you remember where you've been and 
            inspires where you'll go next. Add photos, notes, and dates to each 
            location, creating a rich tapestry of memories.
          </p>
          <p>
            Built with modern technology and designed for travelers who value 
            simplicity and beauty, WorldWise works seamlessly across all your 
            devices. Your data stays private and secure, stored locally with 
            optional cloud backup.
          </p>
        </div>
      </section>
      
      <section className={styles.features}>
        <h2>Why Choose WorldWise?</h2>
        <div className={styles.featureGrid}>
          <div className={styles.featureCard}>
            <span className={styles.featureIcon}>
              <FaMapMarkedAlt />
            </span>
            <h3>Interactive Maps</h3>
            <p>Explore your travels on a beautiful, interactive world map powered by Leaflet</p>
          </div>
          <div className={styles.featureCard}>
            <span className={styles.featureIcon}>
              <FaMapPin />
            </span>
            <h3>Pin Your Adventures</h3>
            <p>Click anywhere on the map to add cities and create your personal travel history</p>
          </div>
          <div className={styles.featureCard}>
            <span className={styles.featureIcon}>
              <FaStickyNote />
            </span>
            <h3>Rich Notes</h3>
            <p>Add detailed notes, dates, and memories to each location you visit</p>
          </div>
          <div className={styles.featureCard}>
            <span className={styles.featureIcon}>
              <FaMoon />
            </span>
            <h3>Dark Mode</h3>
            <p>Beautiful light and dark themes that adapt to your preference</p>
          </div>
          <div className={styles.featureCard}>
            <span className={styles.featureIcon}>
              <FaMobileAlt />
            </span>
            <h3>Fully Responsive</h3>
            <p>Works perfectly on desktop, tablet, and mobile devices</p>
          </div>
          <div className={styles.featureCard}>
            <span className={styles.featureIcon}>
              <FaLock />
            </span>
            <h3>Privacy First</h3>
            <p>Your data is yours. Stored locally with optional cloud sync</p>
          </div>
        </div>
      </section>
    </main>
  );
}
