import { useState, useEffect } from "react";
import { TrendingUp, Users, MapPin, Globe2 } from "lucide-react";
import styles from "./LiveStats.module.css";

function LiveStats() {
  const [stats, setStats] = useState({
    users: 10234,
    cities: 523456,
    countries: 195,
    visits: 1234567,
  });

  useEffect(() => {
    // Simulate live updates
    const interval = setInterval(() => {
      setStats((prev) => ({
        users: prev.users + Math.floor(Math.random() * 3),
        cities: prev.cities + Math.floor(Math.random() * 10),
        countries: 195,
        visits: prev.visits + Math.floor(Math.random() * 50),
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const statItems = [
    {
      icon: Users,
      label: "Active Travelers",
      value: stats.users.toLocaleString(),
      color: "#8b5cf6",
      trend: "+9%",
    },
    {
      icon: MapPin,
      label: "Cities Tracked",
      value: stats.cities.toLocaleString(),
      color: "#06b6d4",
      trend: "+3%",
    },
    {
      icon: Globe2,
      label: "Countries Visited",
      value: stats.countries.toLocaleString(),
      color: "#10b981",
      trend: "+5%",
    },
    {
      icon: TrendingUp,
      label: "Total Check-ins",
      value: stats.visits.toLocaleString(),
      color: "#f59e0b",
      trend: "+10%",
    },
  ];

  return (
    <section className={styles.liveStats}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.pulseIndicator}>
            <span className={styles.pulse}></span>
            <span className={styles.liveText}>LIVE</span>
          </div>
          <h2>Real-Time Global Activity</h2>
        </div>
        
        <div className={styles.grid}>
          {statItems.map((stat, index) => (
            <div key={index} className={styles.statCard}>
              <div 
                className={styles.iconWrapper}
                style={{ '--stat-color': stat.color }}
              >
                <stat.icon size={28} />
              </div>
              <div className={styles.statContent}>
                <div className={styles.value}>{stat.value}</div>
                <div className={styles.label}>{stat.label}</div>
              </div>
              <div className={styles.trend}>
                <TrendingUp size={14} />
                <span>{stat.trend}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LiveStats;
