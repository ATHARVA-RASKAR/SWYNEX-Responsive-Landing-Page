function Stats({ tasks }) {

  const completed =
    tasks.filter(
      task => task.completed
    ).length;

  return (
    <div className="stats">

      <div className="stat-card">
        <h3>{tasks.length}</h3>
        <p>Total Tasks</p>
      </div>

      <div className="stat-card">
        <h3>{completed}</h3>
        <p>Completed</p>
      </div>

      <div className="stat-card">
        <h3>
          {tasks.length - completed}
        </h3>
        <p>Pending</p>
      </div>

    </div>
  );
}

export default Stats;