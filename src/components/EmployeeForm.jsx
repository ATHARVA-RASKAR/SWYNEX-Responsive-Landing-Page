import { useState } from "react";

function EmployeeForm({
  addEmployee,
}) {

  const [form, setForm] =
    useState({
      name:"",
      email:"",
      company:"",
      city:"",
    });

  const submitHandler =
    (e) => {
      e.preventDefault();

      if(!form.name ||!form.email) {
        return;
      }

      addEmployee(form);

      setForm({
        name:"",
        email:"",
        company:"",
        city:"",
      });
    };

  return (

    <form
      className="employee-form"
      onSubmit={submitHandler}
    >

      <input
        placeholder="Name"
        value={form.name}
        onChange={(e)=>
          setForm({
            ...form,
            name:e.target.value
          })
        }
      />

      <input
        placeholder="Email"
        value={form.email}
        onChange={(e)=>
          setForm({
            ...form,
            email:e.target.value
          })
        }
      />

      <input
        placeholder="Company"
        value={form.company}
        onChange={(e)=>
          setForm({
            ...form,
            company:e.target.value
          })
        }
      />

      <input
        placeholder="City"
        value={form.city}
        onChange={(e)=>
          setForm({
            ...form,
            city:e.target.value
          })
        }
      />

      <button>Add Employee</button>
    </form>
  );
}

export default EmployeeForm;