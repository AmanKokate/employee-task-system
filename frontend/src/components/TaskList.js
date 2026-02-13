import API from "../services/api";
import { useState } from "react";

function TaskList({ tasks, refreshTasks }) {
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editedTitle, setEditedTitle] = useState("");

  const deleteTask = async (id) => {
    await API.delete(`tasks/${id}/`);
    refreshTasks();
  };

  const updateStatus = async (task) => {
    const newStatus =
      task.status === "Pending" ? "Completed" : "Pending";

    await API.put(`tasks/${task.id}/`, {
      ...task,
      status: newStatus,
    });

    refreshTasks();
  };

  const saveEdit = async (task) => {
    await API.put(`tasks/${task.id}/`, {
      ...task,
      task_title: editedTitle,
    });

    setEditingTaskId(null);
    refreshTasks();
  };

  return (
    <div>
      <h3>Task List</h3>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {editingTaskId === task.id ? (
              <>
                <input
                  value={editedTitle}
                  onChange={(e) =>
                    setEditedTitle(e.target.value)
                  }
                />
                <button
                  className="edit-btn"
                  onClick={() => saveEdit(task)}
                >
                  Save
                </button>
              </>
            ) : (
              <>
                {task.task_title} - {task.status}

                <button
                  className="status-btn"
                  onClick={() => updateStatus(task)}
                >
                  Toggle Status
                </button>

                <button
                  className="edit-btn"
                  onClick={() => {
                    setEditingTaskId(task.id);
                    setEditedTitle(task.task_title);
                  }}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
