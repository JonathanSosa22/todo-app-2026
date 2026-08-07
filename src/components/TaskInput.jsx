import { useState } from "react";
import styles from "./TaskInput.module.css";

export const TaskInput = ({ onAddTask }) => {
  // Estados locales para los campos del formulario
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("personal");
  const [priority, setPriority] = useState("high");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return; // Si está vacío, no hace nada

    // datos al componente principal
    onAddTask({
      title,
      category,
      priority,
    });

    // Limpiamos el input de texto después de agregar
    setTitle("");
  };

  return (
    <>
      <form className={styles.inputContainer} onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Add a new task..."
          className={styles.textInput}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <div className={styles.controlsRow}>
          {/* Botones de Categorías */}
          <div className={styles.categoriesGroup}>
            <button
              type="button"
              className={`${styles.categoryBtn} ${category === "work" ? styles.categoryActive : ""}`}
              onClick={() => setCategory("work")}
            >
              Work
            </button>
            <button
              type="button"
              className={`${styles.categoryBtn} ${category === "personal" ? styles.categoryActive : ""}`}
              onClick={() => setCategory("personal")}
            >
              Personal
            </button>
            <button
              type="button"
              className={`${styles.categoryBtn} ${category === "health" ? styles.categoryActive : ""}`}
              onClick={() => setCategory("health")}
            >
              Health
            </button>
            <button
              type="button"
              className={`${styles.categoryBtn} ${category === "learning" ? styles.categoryActive : ""}`}
              onClick={() => setCategory("learning")}
            >
              Learning
            </button>
          </div>

          {/* Botones de Prioridad y Agregar */}
          <div className={styles.btnContainerPriorityAdd}>
            <div className={styles.prioritiesGroup}>
              <button
                type="button"
                className={`${styles.priorityBtn} ${priority === "high" ? styles.priorityActiveHigh : ""}`}
                onClick={() => setPriority("high")}
              >
                !!!
              </button>
              <button
                type="button"
                className={`${styles.priorityBtn} ${priority === "medium" ? styles.priorityActiveMedium : ""}`}
                onClick={() => setPriority("medium")}
              >
                !!
              </button>
              <button
                type="button"
                className={`${styles.priorityBtn} ${priority === "low" ? styles.priorityActiveLow : ""}`}
                onClick={() => setPriority("low")}
              >
                !
              </button>
            </div>
            <button type="submit" className={styles.addBtn}>
              Add
            </button>
          </div>
        </div>
      </form>
    </>
  );
};
