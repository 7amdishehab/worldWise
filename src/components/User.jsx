import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import styles from "./User.module.css";
import { CiLogout } from "react-icons/ci";

function User() {
  const { user, logout } = useAuth();
  const { avatar, name } = user;
  const navigate = useNavigate();

  function handleClick() {
    logout();
    navigate("/");
  }

  return (
    <div className={styles.user}>
      <img src={avatar} alt={name} />
      <span>Welcome, {name}</span>
      <button onClick={handleClick}><CiLogout />
      </button>
    </div>
  );
}

export default User;
