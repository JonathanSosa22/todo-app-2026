import styles from "./Footer.module.css";

export const Footer = ({ doneCount, onClearCompleted }) => {
  return (
    <footer className={styles.footerWrapper}>
      {/* Primera línea: Contador de tareas y botón de limpiar */}
      <div className={styles.statsRow}>
        <span>
          {doneCount} {doneCount === 1 ? "task" : "tasks"} completed
        </span>
        <button className={styles.clearBtn} onClick={onClearCompleted}>
          Clear completed
        </button>
      </div>

      {/* Segunda línea: Leyenda de categorías y prioridades */}
      <div className={styles.legendRow}>
        <div className={styles.legendGroup}>
          <span className={styles.legendItem}>
            <span className={`${styles.dot} ${styles.dotWork}`}></span> WORK
          </span>
          <span className={styles.legendItem}>
            <span className={`${styles.dot} ${styles.dotPersonal}`}></span>{" "}
            PERSONAL
          </span>
          <span className={styles.legendItem}>
            <span className={`${styles.dot} ${styles.dotHealth}`}></span> HEALTH
          </span>
          <span className={styles.legendItem}>
            <span className={`${styles.dot} ${styles.dotLearning}`}></span>{" "}
            LEARNING
          </span>
        </div>

        <div className={styles.legendGroup}>
          <span className={styles.prioHigh}>!!! high</span>
          <span className={styles.prioMedium}>!! medium</span>
          <span className={styles.prioLow}>! low</span>
        </div>
      </div>
    </footer>
  );
};
