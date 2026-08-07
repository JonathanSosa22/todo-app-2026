import { Header } from "./components/Header.jsx";
import { TaskInput } from "./components/TaskInput.jsx";
import { FilterBar } from "./components/FilterBar.jsx";
import { TaskList } from "./components/TaskList.jsx";
import { Footer } from "./components/Footer.jsx";
import { useState, useEffect } from "react";

export const App = () => {
  // Estado principal que almacena las tareas con localStorage
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("my_tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // Estados para los filtros
  const [currentFilter, setCurrentFilter] = useState("all"); // 'all', 'active', 'completed'
  const [selectedCategory, setSelectedCategory] = useState(null); // null (todas), 'work', 'personal', etc.

  useEffect(() => {
    localStorage.setItem("my_tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Fecha del header
  const getCurrentHeaderDate = () => {
    const today = new Date();
    const weekday = today
      .toLocaleDateString("en-US", { weekday: "long" })
      .toUpperCase();
    const month = today
      .toLocaleDateString("en-US", { month: "long" })
      .toUpperCase();
    const day = today.getDate();

    return `${weekday}, ${month} ${day}`;
  };

  const currentDateString = getCurrentHeaderDate();

  // Función para obtener la fecha actual formateada
  const getCurrentFormattedDate = () => {
    const options = { month: "short", day: "numeric" };
    return new Date().toLocaleDateString("en-US", options);
  };
  // Función para cambiar el estado completed de una tarea específica
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  // Función para eliminar todas las tareas que ya fueron completadas
  const clearCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed));
  };

  // Lógica combinada: filtra por estado Y por categoría simultáneamente
  const filteredTasks = tasks.filter((task) => {
    // 1. Filtro por estado (ALL, ACTIVE, COMPLETED)
    const matchesStatus =
      currentFilter === "active"
        ? !task.completed
        : currentFilter === "completed"
          ? task.completed
          : true;
    // 2. Filtro por categoría (si hay una seleccionada)
    const matchesCategory = selectedCategory
      ? task.category === selectedCategory
      : true;

    return matchesStatus && matchesCategory;
  });

  // Cálculos dinámicos para los contadores y la barra de progreso
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const remainingTasks = totalTasks - completedTasks;
  const progressPercentage =
    totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  // Función para agregar una nueva tarea
  const addTask = (newTaskData) => {
    const newTask = {
      id: Date.now(),
      title: newTaskData.title,
      category: newTaskData.category,
      priority: newTaskData.priority,
      completed: false,
      date: getCurrentFormattedDate(),
    };

    setTasks([newTask, ...tasks]);
  };

  return (
    <>
      <div className="app-container">
        <Header
          remaining={remainingTasks}
          done={completedTasks}
          progress={progressPercentage}
          currentDate={currentDateString}
        />
        <TaskInput onAddTask={addTask} />
        <FilterBar
          currentFilter={currentFilter}
          onFilterChange={setCurrentFilter}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
        <TaskList tasks={filteredTasks} onToggleTask={toggleTask} />
        <Footer doneCount={completedTasks} onClearCompleted={clearCompleted} />
      </div>
    </>
  );
};
