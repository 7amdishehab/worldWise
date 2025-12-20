import { Star, Quote } from "lucide-react";
import styles from "./Testimonials.module.css";

const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Digital Nomad",
    image: "👩‍💼",
    rating: 5,
    text: "WorldWise has completely transformed how I track my travels. The interface is beautiful and intuitive. I can't imagine traveling without it!",
  },
  {
    id: 2,
    name: "Alex Thompson",
    role: "Adventure Blogger",
    image: "🧑‍✈️",
    rating: 5,
    text: "As someone who visits 20+ countries a year, this tool is invaluable. The map visualization helps me share my journey with my audience.",
  },
  {
    id: 3,
    name: "Maria Garcia",
    role: "Travel Photographer",
    image: "👩‍🎨",
    rating: 5,
    text: "Perfect for keeping track of all the amazing places I've photographed. The notes feature is fantastic for remembering location details!",
  },
];

function Testimonials() {
  return (
    <section className={styles.testimonials}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.badge}>
            <Star size={18} /> Testimonials
          </span>
          <h2>Loved by Travelers Worldwide</h2>
          <p>Join thousands of adventurers tracking their journeys</p>
        </div>
        
        <div className={styles.grid}>
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className={styles.card}>
              <Quote className={styles.quoteIcon} size={40} />
              <div className={styles.rating}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>
              <p className={styles.text}>{testimonial.text}</p>
              <div className={styles.author}>
                <span className={styles.avatar}>{testimonial.image}</span>
                <div>
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
