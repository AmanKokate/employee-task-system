import React, { useEffect, useState } from "react";
import API from "./services/api";
import EmployeeForm from "./components/EmployeeForm";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [filterEmployee, setFilterEmployee] = useState("");

  const fetchEmployees = async () => {
    const res = await API.get("employees/");
    setEmployees(res.data);
  };

  const fetchTasks = async (employeeId = "") => {
    let url = "tasks/";
    if (employeeId) {
      url += `?employee=${employeeId}`;
    }
    const res = await API.get(url);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchEmployees();
    fetchTasks();
  }, []);

  return (
    <div className="container">
      <h1>Employee Task System</h1>

      <EmployeeForm refreshEmployees={fetchEmployees} />

      <TaskForm
        employees={employees}
        refreshTasks={() => fetchTasks(filterEmployee)}
      />

      <FilterBar
        employees={employees}
        setFilterEmployee={(id) => {
          setFilterEmployee(id);
          fetchTasks(id);
        }}
      />

      <TaskList
        tasks={tasks}
        refreshTasks={() => fetchTasks(filterEmployee)}
      />
    </div>
  );
}

export default App;
