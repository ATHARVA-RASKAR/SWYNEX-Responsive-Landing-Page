function TaskItem({
  task,
  deleteTask,
  toggleTask
}) {

  return (
    <div className="task-item">
      <div>
        <h4
          className={
            task.completed
            ? "completed"
            : ""
          }
        >
          {task.text}
        </h4>
      </div>

      <div className="task-buttons">
        <button
          className="complete-btn"
          onClick={() =>
            toggleTask(task.id)
          }
        >
          {
            task.completed
            ? "Undo"
            : "Complete"
          }
        </button>

        <button
          className="delete-btn"
          onClick={() =>
            deleteTask(task.id)
          }
        >
          Delete
        </button>
      </div>
    </div>
  );
}
export default TaskItem;