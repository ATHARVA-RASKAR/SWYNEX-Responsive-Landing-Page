import TaskItem from "./TaskItem";

function TaskList({
  tasks,
  deleteTask,
  toggleTask
}) {
  return (
    <div className="task-list">

      {
        tasks.length === 0
        ? (
          <p className="empty">
            No tasks added yet.
          </p>
        )
        : (
          tasks.map((task) => (

            <TaskItem
              key={task.id}
              task={task}
              deleteTask={deleteTask}
              toggleTask={toggleTask}
            />
          ))
        )
      }
    </div>
  );
}

export default TaskList;
