import { Link } from "react-router-dom";
import PageNav from "../components/PageNav";
import ThemeToggle from "../components/ThemeToggle";
import styles from "./Pricing.module.css";

export default function Pricing() {
  return (
    <main className={styles.pricing}>
      <ThemeToggle />
      <PageNav />
      
      <section className={styles.hero}>
        <h1>Simple, Transparent Pricing</h1>
        <p className={styles.subtitle}>
          Choose the plan that's right for you. All plans include full access to all features.
        </p>
      </section>

      <section className={styles.pricingCards}>
        <div className={styles.pricingCard}>
          <div className={styles.cardHeader}>
            <h3>Free</h3>
            <div className={styles.price}>
              <span className={styles.currency}>$</span>
              <span className={styles.amount}>0</span>
              <span className={styles.period}>/forever</span>
            </div>
          </div>
          <ul className={styles.features}>
            <li>✓ Track up to 10 cities</li>
            <li>✓ Interactive world map</li>
            <li>✓ Add notes and dates</li>
            <li>✓ Light & dark mode</li>
            <li>✓ Mobile responsive</li>
            <li>✗ Unlimited cities</li>
            <li>✗ Export data</li>
            <li>✗ Priority support</li>
          </ul>
          <Link to="/login" className={styles.button}>
            Get Started Free
          </Link>
        </div>

        <div className={`${styles.pricingCard} ${styles.featured}`}>
          <div className={styles.badge}>Most Popular</div>
          <div className={styles.cardHeader}>
            <h3>Pro</h3>
            <div className={styles.price}>
              <span className={styles.currency}>$</span>
              <span className={styles.amount}>9</span>
              <span className={styles.period}>/month</span>
            </div>
          </div>
          <ul className={styles.features}>
            <li>✓ Unlimited cities</li>
            <li>✓ Interactive world map</li>
            <li>✓ Add notes and dates</li>
            <li>✓ Light & dark mode</li>
            <li>✓ Mobile responsive</li>
            <li>✓ Export to JSON/CSV</li>
            <li>✓ Photo uploads</li>
            <li>✓ Priority support</li>
          </ul>
          <Link to="/login" className={`${styles.button} ${styles.buttonPrimary}`}>
            Start Pro Trial
          </Link>
        </div>

        <div className={styles.pricingCard}>
          <div className={styles.cardHeader}>
            <h3>Lifetime</h3>
            <div className={styles.price}>
              <span className={styles.currency}>$</span>
              <span className={styles.amount}>99</span>
              <span className={styles.period}>/once</span>
            </div>
          </div>
          <ul className={styles.features}>
            <li>✓ Everything in Pro</li>
            <li>✓ Lifetime access</li>
            <li>✓ No monthly fees</li>
            <li>✓ Future updates included</li>
            <li>✓ Early access to features</li>
            <li>✓ Dedicated support</li>
            <li>✓ Custom themes</li>
            <li>✓ API access</li>
          </ul>
          <Link to="/login" className={styles.button}>
            Buy Lifetime Access
          </Link>
        </div>
      </section>

      <section className={styles.faq}>
        <h2>Frequently Asked Questions</h2>
        <div className={styles.faqGrid}>
          <div className={styles.faqItem}>
            <h3>Is there a free trial?</h3>
            <p>
              Yes! The Free plan is available forever with no credit card required. 
              Pro plan includes a 14-day free trial.
            </p>
          </div>
          <div className={styles.faqItem}>
            <h3>Can I cancel anytime?</h3>
            <p>
              Absolutely. Cancel your subscription at any time with no questions asked. 
              Your data remains accessible even after cancellation.
            </p>
          </div>
          <div className={styles.faqItem}>
            <h3>What payment methods do you accept?</h3>
            <p>
              We accept all major credit cards, PayPal, and Apple Pay. 
              All payments are processed securely through Stripe.
            </p>
          </div>
          <div className={styles.faqItem}>
            <h3>Is my data safe?</h3>
            <p>
              Your data is stored locally in your browser with optional cloud backup. 
              We never sell or share your personal information.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <h2>Ready to Start Your Journey?</h2>
        <p>Join thousands of travelers tracking their adventures with WorldWise.</p>
        <Link to="/login" className={styles.ctaButton}>
          Start Tracking Now
        </Link>
      </section>
    </main>
  );
}
