import React, { useState } from "react";
import "./index.css";

function App() {
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [tasks, setTasks] = useState([]);

  // Add Task
  const addTask = () => {
    if (task === "" || date === "" || time === "") {
      alert("Please fill all fields");
      return;
    }

    const newTask = {
      id: Date.now(),
      text: task,
      date: date,
      time: time,
      completed: false,
    };

    setTasks([...tasks, newTask]);

    setTask("");
    setDate("");
    setTime("");
  };

  // Remove Task
  const removeTask = (id) => {
    setTasks(tasks.filter((item) => item.id !== id));
  };

  // Toggle Completed
  const toggleComplete = (id) => {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  return (
    <div className="container">
      <h1>Todo App</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <button onClick={addTask}>Add</button>
      </div>

      <div className="task-list">
        {tasks.length === 0 ? (
          <p>No Tasks Added</p>
        ) : (
          tasks.map((item) => (
            <div className="task-card" key={item.id}>
              <div>
                <h3
                  style={{
                    textDecoration: item.completed
                      ? "line-through"
                      : "none",
                  }}
                >
                  {item.text}
                </h3>

                <p>Date: {item.date}</p>
                <p>Time: {item.time}</p>

                <p>
                  Status:{" "}
                  <span
                    className={
                      item.completed ? "completed" : "pending"
                    }
                  >
                    {item.completed ? "Completed" : "Pending"}
                  </span>
                </p>
              </div>

              <div className="btn-group">
                <button
                  className="complete-btn"
                  onClick={() => toggleComplete(item.id)}
                >
                  {item.completed ? "Undo" : "Complete"}
                </button>

                <button
                  className="delete-btn"
                  onClick={() => removeTask(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;