import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      {/* Ícone do usuário */}
      <div className={styles.userIcon}>👤</div>
    </nav>
  );
}
