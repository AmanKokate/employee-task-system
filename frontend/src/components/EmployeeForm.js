import React, { useState } from "react";
import API from "../services/api";

function EmployeeForm({ refreshEmployees }) {
  const [name, setName] = useState("");

  const handleSubmit = async () => {
    if (!name) return;

    await API.post("employees/", { name });

    setName(""); // Clear input
    refreshEmployees(); // Reload employees
  };

  return (
    <div>
      <h3>Add Employee</h3>

      <input
        type="text"
        value={name}
        placeholder="Enter employee name"
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default EmployeeForm;