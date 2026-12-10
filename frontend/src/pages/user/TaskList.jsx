import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Pencil, Trash2, Eye } from "lucide-react";
import api from "../../services/api";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    try {
      const { data } = await api.get("/tasks");
      setTasks(data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const deleteTask = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    try {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">My Tasks</h2>
          <p className="text-gray-500">Manage your tasks.</p>
        </div>

        <Link to="/user/tasks/create" className="btn-primary flex items-center gap-2">
          <Plus size={18} /> Add Task
        </Link>
      </div>

      {error && <p className="mb-4 text-red-600">{error}</p>}

      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="p-4">Title</th>
              <th className="p-4">Description</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task) => (
              <tr key={task._id} className="border-t">
                <td className="p-4 font-medium">{task.title}</td>
                <td className="max-w-xs truncate p-4">
                  {task.description || "-"}
                </td>
                <td className="p-4">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs capitalize text-blue-700">
                    {task.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex gap-3">
                    <Link to={`/user/tasks/${task._id}`} title="View">
                      <Eye size={18} className="text-green-600" />
                    </Link>

                    <Link to={`/user/tasks/edit/${task._id}`} title="Edit">
                      <Pencil size={18} className="text-blue-600" />
                    </Link>

                    <button onClick={() => deleteTask(task._id)} title="Delete">
                      <Trash2 size={18} className="text-red-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {tasks.length === 0 && (
              <tr>
                <td colSpan="4" className="p-6 text-center text-gray-500">
                  No tasks found. Create your first task.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TaskList;