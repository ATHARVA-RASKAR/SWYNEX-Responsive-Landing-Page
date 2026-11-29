import { useState } from "react";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import Stats from "./Stats";

function TaskSection() {

  const [tasks, setTasks] =useState([]);

  const addTask = (task) => {
    const newTask = {
      id: Date.now(),
      text: task,
      completed: false
    };

    setTasks([...tasks,newTask]);
  };

  const deleteTask = (id) => {
    setTasks(
      tasks.filter(
        task => task.id !== id
      )
    );
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map(
        task =>
          task.id === id
            ? {
                ...task,
                completed:
                  !task.completed
              }
            : task
      )
    );
  };

  return (
    <section className="task-section">
      <h2>
        Productivity Dashboard
      </h2>

      <TaskForm addTask={addTask}/>

      <Stats tasks={tasks} />

      <TaskList
        tasks={tasks}
        deleteTask={deleteTask}
        toggleTask={toggleTask}
      />
    </section>
  );
}
export default TaskSection;