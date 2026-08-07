import styles from "./FilterBar.module.css";

export const FilterBar = ({
  currentFilter,
  onFilterChange,
  selectedCategory,
  onCategoryChange,
}) => {
  return (
    <>
      <div className={styles.filterContainer}>
        {/* Pestañas de Estado (ALL, ACTIVE, COMPLETED) */}
        <div className={styles.statusGroup}>
          <button
            className={`${styles.statusBtn} ${currentFilter === "all" ? styles.statusActive : ""}`}
            onClick={() => onFilterChange("all")}
          >
            ALL
          </button>
          <button
            className={`${styles.statusBtn} ${currentFilter === "active" ? styles.statusActive : ""}`}
            onClick={() => onFilterChange("active")}
          >
            ACTIVE
          </button>
          <button
            className={`${styles.statusBtn} ${currentFilter === "completed" ? styles.statusActive : ""}`}
            onClick={() => onFilterChange("completed")}
          >
            COMPLETED
          </button>
        </div>

        {/* Filtros rápidos por puntos de color / Categorías */}
        <div className={styles.categoryDotsGroup}>
          <button
            className={`${styles.dotFilterAll} ${selectedCategory === null ? styles.statusActive : ""}`}
            onClick={() => onCategoryChange(null)}
          >
            ALL
          </button>

          <span
            className={`${styles.colorDot} ${styles.dotWork} ${selectedCategory === "work" ? styles.dotActive : ""}`}
            title="Work"
            onClick={() => onCategoryChange("work")}
          ></span>

          <span
            className={`${styles.colorDot} ${styles.dotPersonal} ${selectedCategory === "personal" ? styles.dotActive : ""}`}
            title="Personal"
            onClick={() => onCategoryChange("personal")}
          ></span>

          <span
            className={`${styles.colorDot} ${styles.dotHealth} ${selectedCategory === "health" ? styles.dotActive : ""}`}
            title="Health"
            onClick={() => onCategoryChange("health")}
          ></span>

          <span
            className={`${styles.colorDot} ${styles.dotLearning} ${selectedCategory === "learning" ? styles.dotActive : ""}`}
            title="Learning"
            onClick={() => onCategoryChange("learning")}
          ></span>
        </div>
      </div>
    </>
  );
};
