import { Link } from "react-router-dom";
import { Globe, Map, MapPin, Smartphone, ArrowRight } from "lucide-react";
import PageNav from "../components/PageNav";
import Testimonials from "../components/Testimonials";
import LiveStats from "../components/LiveStats";
import styles from "./Homepage.module.css";

export default function Homepage() {
  return (
    <main className={`${styles.homepage} homepage`}>
      <PageNav />
      
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.badge}>
            <Globe size={20} /> Track Your Adventures
          </span>
          <h1>
            You travel the world.
            <br />
            <span className={styles.highlight}>WorldWise</span> keeps track of your adventures.
          </h1>
          <h2>
            A world map that tracks your footsteps into every city you can think
            of. Never forget your wonderful experiences, and show your friends how
            you have wandered the world.
          </h2>
          <div className={styles.ctaGroup}>
            <Link to={"/login"} className={styles.ctaPrimary}>
              <span>Start Tracking Now</span>
              <ArrowRight className={styles.arrow} size={20} />
            </Link>
            <Link to={"/product"} className={styles.ctaSecondary}>
              Learn More
            </Link>
          </div>
          
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>10K+</span>
              <span className={styles.statLabel}>Active Users</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>150+</span>
              <span className={styles.statLabel}>Countries</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>500K+</span>
              <span className={styles.statLabel}>Cities Tracked</span>
            </div>
          </div>
        </div>
        
        <div className={styles.features}>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>
              <Map size={40} />
            </div>
            <h3>Interactive Maps</h3>
            <p>Explore your journey on beautiful world maps</p>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>
              <MapPin size={40} />
            </div>
            <h3>Pin Locations</h3>
            <p>Mark every city you visit with notes</p>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>
              <Smartphone size={40} />
            </div>
            <h3>Mobile Ready</h3>
            <p>Access your travels anywhere, anytime</p>
          </div>
        </div>
      </section>
      
      <LiveStats />
      <Testimonials />
    </main>
  );
}
