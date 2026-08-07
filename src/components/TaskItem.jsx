import styles from "./TaskItem.module.css";

export const TaskItem = ({ task, onToggleTask }) => {
  // Función auxiliar para mapear la categoría con su clase de borde y texto
  const getCategoryClass = (cat) => {
    switch (cat) {
      case "work":
        return { border: styles.borderWork, text: styles.catWork };
      case "personal":
        return { border: styles.borderPersonal, text: styles.catPersonal };
      case "health":
        return { border: styles.borderHealth, text: styles.catHealth };
      case "learning":
        return { border: styles.borderLearning, text: styles.catLearning };
      default:
        return { border: "", text: "" };
    }
  };

  // Función para determinar la clase de color según la prioridad
  const getPriorityClass = (prio) => {
    switch (prio) {
      case "high":
        return styles.priorityHigh;
      case "medium":
        return styles.priorityMedium;
      case "low":
        return styles.priorityLow;
      default:
        return "";
    }
  };

  const catStyle = getCategoryClass(task.category);
  const priorityClass = getPriorityClass(task.priority);

  return (
    <div className={`${styles.taskCard} ${catStyle.border}`}>
      <div className={styles.leftContent}>
        <input
          type="checkbox"
          className={styles.checkbox}
          checked={task.completed}
          onChange={() => onToggleTask(task.id)}
        />
        <div className={styles.taskInfo}>
          <span
            className={`${styles.taskTitle} ${task.completed ? styles.completedText : ""}`}
          >
            {task.title}
          </span>
          <div className={styles.taskDetails}>
            <span className={catStyle.text}>{task.category.toUpperCase()}</span>
            <span className={priorityClass}>
              {task.priority === "high"
                ? "!!!"
                : task.priority === "medium"
                  ? "!!"
                  : "!"}
            </span>
          </div>
        </div>
      </div>
      <span className={styles.taskDate}>{task.date}</span>
    </div>
  );
};
