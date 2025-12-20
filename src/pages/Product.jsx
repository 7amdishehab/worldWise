import { Map, MapPin, StickyNote, Smartphone, Lock, Cloud, TrendingUp, Users, Globe, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import PageNav from "../components/PageNav";
import styles from "./Product.module.css";

export default function Product() {
  return (
    <main className={styles.product}>
      <PageNav />
      
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.badge}>
            <Globe size={18} /> Premium Travel Tracker
          </span>
          <h1>Your Journey, Beautifully Mapped</h1>
          <p className={styles.heroDescription}>
            WorldWise is more than just a travel tracker—it's your personal atlas 
            of adventures. Every city you visit becomes a pin on your interactive 
            world map, creating a visual story of your travels that grows with you.
          </p>
        </div>
        <div className={styles.heroImage}>
          <img
            src="img-1.jpg"
            alt="person with dog overlooking mountain with sunset"
          />
        </div>
      </section>
      
      <section className={styles.aboutSection}>
        <div className={styles.aboutContent}>
          <h2>Why Travelers Love WorldWise</h2>
          <div className={styles.aboutGrid}>
            <div className={styles.aboutCard}>
              <Globe className={styles.checkIcon} size={24} />
              <p>
                Whether you're a digital nomad, a weekend explorer, or planning your 
                next big adventure, WorldWise helps you remember where you've been and 
                inspires where you'll go next.
              </p>
            </div>
            <div className={styles.aboutCard}>
              <MapPin className={styles.checkIcon} size={24} />
              <p>
                Add photos, notes, and dates to each location, creating a rich tapestry 
                of memories that you can revisit anytime, anywhere.
              </p>
            </div>
            <div className={styles.aboutCard}>
              <Lock className={styles.checkIcon} size={24} />
              <p>
                Built with modern technology and designed for travelers who value 
                simplicity and beauty. Your data stays private and secure.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      <section className={styles.features}>
        <h2>Powerful Features for Modern Travelers</h2>
        <div className={styles.featureGrid}>
          <div className={styles.featureCard}>
            <span className={styles.featureIcon}>
              <Map size={44} />
            </span>
            <h3>Interactive Maps</h3>
            <p>Explore your travels on a beautiful, interactive world map powered by Leaflet</p>
          </div>
          <div className={styles.featureCard}>
            <span className={styles.featureIcon}>
              <MapPin size={44} />
            </span>
            <h3>Pin Your Adventures</h3>
            <p>Click anywhere on the map to add cities and create your personal travel history</p>
          </div>
          <div className={styles.featureCard}>
            <span className={styles.featureIcon}>
              <StickyNote size={44} />
            </span>
            <h3>Rich Notes</h3>
            <p>Add detailed notes, dates, and memories to each location you visit</p>
          </div>
          <div className={styles.featureCard}>
            <span className={styles.featureIcon}>
              <Smartphone size={44} />
            </span>
            <h3>Mobile Responsive</h3>
            <p>Access your travel map on any device - desktop, tablet, or smartphone</p>
          </div>
          <div className={styles.featureCard}>
            <span className={styles.featureIcon}>
              <Shield size={44} />
            </span>
            <h3>Premium Dark Theme</h3>
            <p>Beautiful and professional dark theme designed for extended usage</p>
          </div>
          <div className={styles.featureCard}>
            <span className={styles.featureIcon}>
              <Lock size={44} />
            </span>
            <h3>Private & Secure</h3>
            <p>Your travel data is stored securely with optional cloud backup</p>
          </div>
          <div className={styles.featureCard}>
            <span className={styles.featureIcon}>
              <TrendingUp size={44} />
            </span>
            <h3>Travel Stats</h3>
            <p>Track your travel statistics and see how far you've explored</p>
          </div>
          <div className={styles.featureCard}>
            <span className={styles.featureIcon}>
              <Cloud size={44} />
            </span>
            <h3>Cloud Sync</h3>
            <p>Keep your data in sync across all your devices with cloud storage</p>
          </div>
          <div className={styles.featureCard}>
            <span className={styles.featureIcon}>
              <Users size={44} />
            </span>
            <h3>Share Your Journey</h3>
            <p>Share your travel map and inspire others with your adventures</p>
          </div>
        </div>
      </section>
      
      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <h2>Ready to Start Your Journey?</h2>
          <p>Join thousands of travelers who are already using WorldWise</p>
          <Link to="/login" className={styles.ctaButton}>
            Start Tracking Now <Map size={20} />
          </Link>
        </div>
      </section>
    </main>
  );
}
