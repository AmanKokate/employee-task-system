import React, { useState } from "react";
import API from "../services/api";

function TaskForm({ employees, refreshTasks }) {
  const [taskTitle, setTaskTitle] = useState("");
  const [employeeId, setEmployeeId] = useState("");

  const handleSubmit = async () => {
    if (!taskTitle || !employeeId) return;

    await API.post("tasks/", {
      task_title: taskTitle,
      employee: employeeId,
      status: "Pending",
    });

    setTaskTitle("");
    setEmployeeId("");
    refreshTasks();
  };

  return (
    <div>
      <h3>Assign Task</h3>

      <input
        type="text"
        placeholder="Task title"
        value={taskTitle}
        onChange={(e) => setTaskTitle(e.target.value)}
      />

      <select
        value={employeeId}
        onChange={(e) => setEmployeeId(e.target.value)}
      >
        <option value="">Select Employee</option>

        {employees.map((emp) => (
          <option key={emp.id} value={emp.id}>
            {emp.name}
          </option>
        ))}
      </select>

      <button onClick={handleSubmit}>Assign</button>
    </div>
  );
}

export default TaskForm;

