import { useEffect, useState } from "react";

import EmployeeForm from "./EmployeeForm";
import EmployeeList from "./EmployeeList";
import EmployeeStats from "./EmployeeStats";
import SearchBar from "./SearchBar";

function EmployeeSection() {

  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    fetch(
      "https://jsonplaceholder.typicode.com/users"
    ).then((res) => {

        if (!res.ok) {
          throw new Error(
            "Failed to fetch users"
          );
        }
        return res.json();

      }).then((data) => {
        setEmployees(data);
        setLoading(false);

      }).catch((err) => {
        setError(err.message);
        setLoading(false);
      });

  }, []);

  const addEmployee = (
    employee
  ) => {

    setEmployees([
      ...employees,
      {
        id: Date.now(),
        ...employee,
        company: {
          name:
            employee.company,
        },
        address: {
          city:
            employee.city,
        },
      },
    ]);
  };

  const deleteEmployee = (
    id
  ) => {

    setEmployees(
      employees.filter(
        (employee) =>
          employee.id !== id
      )
    );
  };

  const filteredEmployees =
    employees.filter(
      (employee) =>
        employee.name.toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

  return (
    <section className="employee-section">
      <h2>Employee Directory</h2>

      <EmployeeForm addEmployee={addEmployee}/>

      <SearchBar setSearch={setSearch}/>

      <EmployeeStats employees={employees}/>

      {loading &&
      <h3>Loading Users...</h3>
      }

      {error &&
      <h3>{error}</h3>}

      <EmployeeList
        employees={
          filteredEmployees
        }
        deleteEmployee={
          deleteEmployee
        }
      />
    </section>
  );
}

export default EmployeeSection;