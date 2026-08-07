import styles from "./Header.module.css";

export const Header = ({ remaining, done, progress, currentDate }) => {
  return (
    <header className={styles.headerContainer}>
      <div>
        <span className={styles.dateText}>{currentDate}</span>
        <h1 className={styles.title}>My Tasks</h1>

        {/* Barra de progreso de ancho completo con su relleno */}
        <div className={styles.progressTrack}>
          <div
            className={styles.progressBar}
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className={styles.counters}>
        <span className={styles.remaining}>{remaining} remaining</span>
        <span className={styles.done}>{done} done</span>
      </div>
    </header>
  );
};
