import React, { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    const trimmedTask = task.trim();

    if (trimmedTask === "") return; // prevent empty tasks

    const updatedTasks = [...tasks, trimmedTask];

    // Sort in ascending order (case insensitive)
    updatedTasks.sort((a, b) =>
      a.toLowerCase().localeCompare(b.toLowerCase())
    );

    setTasks(updatedTasks);
    setTask(""); // clear input field
  };

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Todo List</h2>

      <input
        type="text"
        value={task}
        placeholder="Enter a task"
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={handleKeyPress}
      />

      <button onClick={addTask} disabled={!task.trim()}>
        Add
      </button>

      <ul>
        {tasks.length === 0 && <p>No tasks added</p>}

        {tasks.map((t, index) => (
          <li key={index}>
            {t}{" "}
            <button onClick={() => deleteTask(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;