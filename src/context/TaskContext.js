import { createContext, useContext, useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

const TaskContext = createContext();

const COLUMNS = ["To Do", "In Progress", "Done"];

const INITIAL_TASKS = [
  {
    id: uuidv4(),
    title: "Design system audit",
    description: "Review all UI components and flag inconsistencies across the product.",
    status: "To Do",
    priority: "high",
    tags: ["design", "ux"],
    deadline: "2025-08-01",
  },
  {
    id: uuidv4(),
    title: "API rate limiting",
    description: "Implement token-bucket rate limiting for public endpoints.",
    status: "In Progress",
    priority: "high",
    tags: ["backend", "security"],
    deadline: "2025-07-28",
  },
  {
    id: uuidv4(),
    title: "Write unit tests",
    description: "Cover all utility functions with jest tests, aim for 90% coverage.",
    status: "In Progress",
    priority: "medium",
    tags: ["testing"],
    deadline: "",
  },
  {
    id: uuidv4(),
    title: "Update README",
    description: "Document setup, env variables, and deployment steps.",
    status: "Done",
    priority: "low",
    tags: ["docs"],
    deadline: "",
  },
];

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem("kanban_tasks");
      return saved ? JSON.parse(saved) : INITIAL_TASKS;
    } catch {
      return INITIAL_TASKS;
    }
  });

  useEffect(() => {
    localStorage.setItem("kanban_tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks((prev) => [...prev, { ...task, id: uuidv4() }]);
  };

  const updateTask = (id, updates) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const moveTask = (taskId, newStatus) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );
  };

  const getTasksByStatus = (status) =>
    tasks.filter((t) => t.status === status);

  return (
    <TaskContext.Provider
      value={{ tasks, COLUMNS, addTask, updateTask, deleteTask, moveTask, getTasksByStatus }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTask() {
  return useContext(TaskContext);
}