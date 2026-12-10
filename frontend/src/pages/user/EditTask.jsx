import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

const EditTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "pending",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const { data } = await api.get(`/tasks/${id}`);

        setForm({
          title: data.title,
          description: data.description || "",
          status: data.status,
        });
      } catch (err) {
        setError(err.response?.data?.message || "Task not found");
      }
    };

    fetchTask();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api.put(`/tasks/${id}`, form);

      alert("Task updated successfully");
      navigate("/user/tasks");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update task");
    }
  };

  return (
    <div className="max-w-2xl">
      <h2 className="mb-6 text-2xl font-bold">Edit Task</h2>

      {error && <p className="mb-4 text-red-600">{error}</p>}

      <form onSubmit={handleSubmit} className="card space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium">
            Task Title
          </label>

          <input
            className="input-field"
            required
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
          <button className="btn-primary">Update Task</button>

          <Link to="/user/tasks" className="rounded-lg border px-4 py-2.5">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

export default EditTask;