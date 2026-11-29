import EmployeeCard from "./EmployeeCard";

function EmployeeList({
  employees,
  deleteEmployee
}) {

  return (

    <div className="users-grid">
      {employees.map(
        (employee) => (

        <EmployeeCard
          key={employee.id}
          employee={employee}
          deleteEmployee={
            deleteEmployee
          }
        />
      ))}
    </div>
  );
}

export default EmployeeList;