import { useEffect, useState } from "react";

import EmployeeForm from "./EmployeeForm";
import EmployeeList from "./EmployeeList";
import EmployeeStats from "./EmployeeStats";
import SearchBar from "./SearchBar";
import Toast from "./Toast";

function EmployeeSection() {

  // Load employees from localStorage on page refresh
  const [employees, setEmployees] = useState(() => {

    const savedEmployees =
      localStorage.getItem("employees");

    return savedEmployees
      ? JSON.parse(savedEmployees)
      : [];
  });

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  // Fetch API users when page loads
  useEffect(() => {

    // Only fetch API users first time
    if (employees.length > 0) {
      setLoading(false);
      return;
    }
    fetch(
      "https://jsonplaceholder.typicode.com/users"
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error(
            "Failed to fetch users"
          );
        }
        return res.json();
      })
      .then((data) => {
        setEmployees(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Save employees in localStorage
  useEffect(() => {

    if (employees.length > 0) {
      localStorage.setItem(
        "employees",
        JSON.stringify(employees)
      );
    }
  }, [employees]);

  // Add Employee
  const addEmployee = (employee) => {
    setEmployees([
      ...employees,

      {
        id: Date.now(),

        ...employee,

        company: {
          name: employee.company,
        },

        address: {
          city: employee.city,
        },
      },
    ]);

    // Success notification
    setToast(
      "✅ Employee Added Successfully"
    );

    setTimeout(() => {
      setToast("");
    }, 3000);
  };

  // Delete Employee
  const deleteEmployee = (id) => {

    setEmployees(
      employees.filter(
        (employee) =>employee.id !== id
      )
    );
  };

  // Search Employee
  const filteredEmployees =
    employees.filter(
      (employee) =>
        employee.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

  return (
    <section className="employee-section">

      <h2>Employee Directory</h2>

      {/* Success Message */}
      <Toast message={toast}/>

      {/* Add Employee Form */}
      <EmployeeForm addEmployee={addEmployee}/>

      {/* Search Employee */}
      <SearchBar setSearch={setSearch}/>

      {/* Employee Statistics */}
      <EmployeeStats employees={employees}
      />
      {/* Loading State */}
      {loading && (
        <h3>Loading Users...</h3>
      )}

      {/* Error State */}
      {error && (
        <h3 className="error">{error}</h3>
      )}

      {/* Employee Cards */}
      <EmployeeList
        employees={filteredEmployees}
        deleteEmployee={deleteEmployee}
      />
    </section>
  );
}
export default EmployeeSection;