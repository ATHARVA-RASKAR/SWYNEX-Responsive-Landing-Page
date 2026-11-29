import { useState } from "react";

function TaskForm({ addTask }) {

  const [task, setTask] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if(task.trim() === ""){
      setError("Task cannot be empty");
      return;
    }

    addTask(task);

    setTask("");
    setError("");
  };

  return (
    <div className="task-form-container">

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter a task..."
          value={task}
          onChange={(e) =>
            setTask(e.target.value)
          }
        />

        <button type="submit">Add Task</button>
      </form>

      {error &&
        <p className="error">{error} </p>
      }
    </div>
  );
}

export default TaskForm;