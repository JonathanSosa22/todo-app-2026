import { TaskItem } from "./TaskItem";

export const TaskList = ({ tasks, onToggleTask }) => {
  return (
    <section>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggleTask={onToggleTask} />
      ))}
    </section>
  );
};
