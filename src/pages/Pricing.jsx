import { Link } from "react-router-dom";
import { Check, X, Rocket, Star, Crown, HelpCircle } from "lucide-react";
import PageNav from "../components/PageNav";
import styles from "./Pricing.module.css";

export default function Pricing() {
  return (
    <main className={styles.pricing}>
      <PageNav />
      
      <section className={styles.hero}>
        <span className={styles.badge}>
          <Rocket size={18} /> Pricing Plans
        </span>
        <h1>Simple, Transparent Pricing</h1>
        <p className={styles.subtitle}>
          Choose the plan that's right for you. All plans include full access to core features.
        </p>
      </section>

      <section className={styles.pricingCards}>
        <div className={styles.pricingCard}>
          <div className={styles.cardIcon}>
            <Star size={44} />
          </div>
          <div className={styles.cardHeader}>
            <h3>Free</h3>
            <div className={styles.price}>
              <span className={styles.currency}>$</span>
              <span className={styles.amount}>0</span>
              <span className={styles.period}>/forever</span>
            </div>
            <p className={styles.cardDescription}>Perfect for getting started</p>
          </div>
          <ul className={styles.features}>
            <li><Check className={styles.iconCheck} size={18} /> Track up to 10 cities</li>
            <li><Check className={styles.iconCheck} size={18} /> Interactive world map</li>
            <li><Check className={styles.iconCheck} size={18} /> Add notes and dates</li>
            <li><Check className={styles.iconCheck} size={18} /> Light & dark mode</li>
            <li><Check className={styles.iconCheck} size={18} /> Mobile responsive</li>
            <li><X className={styles.iconTimes} size={18} /> Unlimited cities</li>
            <li><X className={styles.iconTimes} size={18} /> Export data</li>
            <li><X className={styles.iconTimes} size={18} /> Priority support</li>
          </ul>
          <Link to="/login" className={styles.button}>
            Get Started Free
          </Link>
        </div>

        <div className={`${styles.pricingCard} ${styles.featured}`}>
          <div className={styles.badge}>Most Popular</div>
          <div className={styles.cardIcon}>
            <Rocket size={44} />
          </div>
          <div className={styles.cardHeader}>
            <h3>Pro</h3>
            <div className={styles.price}>
              <span className={styles.currency}>$</span>
              <span className={styles.amount}>9</span>
              <span className={styles.period}>/month</span>
            </div>
            <p className={styles.cardDescription}>Best for frequent travelers</p>
          </div>
          <ul className={styles.features}>
            <li><Check className={styles.iconCheck} size={18} /> Unlimited cities</li>
            <li><Check className={styles.iconCheck} size={18} /> Interactive world map</li>
            <li><Check className={styles.iconCheck} size={18} /> Add notes and dates</li>
            <li><Check className={styles.iconCheck} size={18} /> Light & dark mode</li>
            <li><Check className={styles.iconCheck} size={18} /> Mobile responsive</li>
            <li><Check className={styles.iconCheck} size={18} /> Export to JSON/CSV</li>
            <li><Check className={styles.iconCheck} size={18} /> Photo uploads</li>
            <li><Check className={styles.iconCheck} size={18} /> Priority support</li>
          </ul>
          <Link to="/login" className={`${styles.button} ${styles.buttonPrimary}`}>
            Start Pro Trial
          </Link>
        </div>

        <div className={styles.pricingCard}>
          <div className={styles.cardIcon}>
            <Crown size={44} />
          </div>
          <div className={styles.cardHeader}>
            <h3>Lifetime</h3>
            <div className={styles.price}>
              <span className={styles.currency}>$</span>
              <span className={styles.amount}>99</span>
              <span className={styles.period}>/once</span>
            </div>
            <p className={styles.cardDescription}>One-time payment, lifetime access</p>
          </div>
          <ul className={styles.features}>
            <li><Check className={styles.iconCheck} size={18} /> Everything in Pro</li>
            <li><Check className={styles.iconCheck} size={18} /> Lifetime access</li>
            <li><Check className={styles.iconCheck} size={18} /> No monthly fees</li>
            <li><Check className={styles.iconCheck} size={18} /> Future updates included</li>
            <li><Check className={styles.iconCheck} size={18} /> Early access to features</li>
            <li><Check className={styles.iconCheck} size={18} /> Dedicated support</li>
            <li><Check className={styles.iconCheck} size={18} /> Custom themes</li>
            <li><Check className={styles.iconCheck} size={18} /> API access</li>
          </ul>
          <Link to="/login" className={styles.button}>
            Buy Lifetime Access
          </Link>
        </div>
      </section>

      <section className={styles.faq}>
        <h2><HelpCircle size={36} /> Frequently Asked Questions</h2>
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
        <div className={styles.ctaContent}>
          <h2>Ready to Start Your Journey?</h2>
          <p>Join thousands of travelers tracking their adventures with WorldWise.</p>
          <Link to="/login" className={styles.ctaButton}>
            Start Tracking Now <Rocket size={20} />
          </Link>
        </div>
      </section>
    </main>
  );
}
