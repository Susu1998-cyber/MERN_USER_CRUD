import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";

const CreateTask = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "pending",
  });

  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api.post("/tasks", form);

      alert("Task created successfully");
      navigate("/user/tasks");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create task");
    }
  };

  return (
    <div className="max-w-2xl">
      <h2 className="mb-6 text-2xl font-bold">Create Task</h2>

      {error && <p className="mb-4 text-red-600">{error}</p>}

      <form onSubmit={handleSubmit} className="card space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium">
            Task Title
          </label>

          <input
            className="input-field"
            required
            placeholder="Enter task title"
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Description
          </label>

          <textarea
            rows="4"
            className="input-field"
            placeholder="Enter task description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Status
          </label>

          <select
            className="input-field"
            value={form.status}
            onChange={(e) =>
              setForm({ ...form, status: e.target.value })
            }
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="flex gap-3">
          <button className="btn-primary">Create Task</button>

          <Link to="/user/tasks" className="rounded-lg border px-4 py-2.5">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;