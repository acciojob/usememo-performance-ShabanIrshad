import React, { useState, useMemo } from "react";
import "../styles/App.css";

// 🔹 Utility: Generate 50 tasks
const generateTasks = () => {
  const tasks = [];
  for (let i = 1; i <= 50; i++) {
    tasks.push({
      id: i,
      title: `Todo ${i}`,
      completed: i <= 25 ? false : true
    });
  }
  return tasks;
};

// 🔹 Artificial slow function
const slowFunction = (num) => {
  console.log("Slow function running...");
  let result = 0;
  for (let i = 0; i < 100000000; i++) {
    result += num;
  }
  return result;
};

export default function App() {
  const [tasks] = useState(generateTasks());
  const [filter, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(false);

  // 🔥 useMemo optimization
  const filteredTasks = useMemo(() => {
    console.log("Filtering tasks...");

    if (filter === "active") {
      return tasks.filter((task) => !task.completed);
    } else if (filter === "completed") {
      return tasks.filter((task) => task.completed);
    }
    return tasks;
  }, [filter, tasks]);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <h1>Todo App (useMemo Demo)</h1>

      {/* 🔹 Filter Buttons */}
      <div className="buttons">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>

      {/* 🔹 Dark Mode Toggle */}
      <button onClick={() => setDarkMode((prev) => !prev)}>
        Toggle Dark Mode
      </button>

      {/* 🔹 Task List */}
      <TaskList tasks={filteredTasks} />
    </div>
  );
}

// 🔹 Task List Component
const TaskList = ({ tasks }) => {
  // Artificial slow render
  slowFunction(10);

  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          {task.title} - {task.completed ? "✅ Completed" : "⏳ Active"}
        </li>
      ))}
    </ul>
  );
};