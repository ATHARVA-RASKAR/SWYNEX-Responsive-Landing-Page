function EmployeeStats({
  employees,
}) {

  return (

    <div className="stats">
      <div className="stat-card">
        <h3>{employees.length}</h3>

        <p>Total Employees</p>
      </div>
    </div>
  );
}

export default EmployeeStats;