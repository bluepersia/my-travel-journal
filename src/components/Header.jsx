import styles from "./header.module.css";
import globeImg from "../assets/globe.png";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <img
          className={styles.logoImg}
          alt="MyTravelJournal logo"
          src={globeImg}
        />
        <h1 className={styles.logoText}>mytraveljournal</h1>
      </div>
    </header>
  );
}
