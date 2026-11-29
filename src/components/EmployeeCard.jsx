function EmployeeCard({
  employee,
  deleteEmployee,
}) {

  return (

    <div className="user-card">
      <h3>{employee.name}</h3>

      <p>📧 {employee.email}</p>

      <p>🏢 {employee.company.name}</p>

      <p>📍 {employee.address.city}</p>

      <button
        className="delete-btn"
        onClick={() =>
          deleteEmployee(
            employee.id
          )
        }
      >
        Delete
      </button>

    </div>
  );
}

export default EmployeeCard;