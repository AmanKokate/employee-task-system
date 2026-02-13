function FilterBar({ employees, setFilterEmployee }) {
  return (
    <div>
      <h3>Filter Tasks</h3>

      <select onChange={(e) => setFilterEmployee(e.target.value)}>
        <option value="">All Employees</option>
        {employees.map((emp) => (
          <option key={emp.id} value={emp.id}>
            {emp.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default FilterBar;

