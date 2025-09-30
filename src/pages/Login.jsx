import { useEffect, useState } from "react";
import styles from "./Login.module.css";
import PageNav from "../components/PageNav";
import ThemeToggle from "../components/ThemeToggle";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
  const { isAuth, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("hamdi@example.com");
  const [password, setPassword] = useState("12345");

  function handleSubmit(e) {
    e.preventDefault();

    if (email && password) {
      login(email, password);
    }
  }

  useEffect(
    function () {
      if (isAuth) navigate("/app", { replace: true });
    },
    [isAuth, navigate]
  );

  return (
    <main className={styles.login}>
      <ThemeToggle />
      <PageNav />
      <div className={styles.loginContainer}>
        <div className={styles.loginHeader}>
          <h1>Welcome Back</h1>
          <p>Sign in to continue tracking your adventures</p>
        </div>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.row}>
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className={styles.row}>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              placeholder="Enter your password"
              required
            />
          </div>

          <div className={styles.actions}>
            <Button type="primary">Sign In</Button>
          </div>
          
          <div className={styles.demo}>
            <p>Demo Credentials:</p>
            <p><strong>Email:</strong> hamdi@example.com</p>
            <p><strong>Password:</strong> 12345</p>
          </div>
        </form>
      </div>
    </main>
  );
}
