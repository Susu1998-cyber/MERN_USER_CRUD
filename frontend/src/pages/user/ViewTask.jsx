import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../../services/api";

const ViewTask = () => {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/tasks/${id}`)
      .then(({ data }) => setTask(data))
      .catch((err) => {
        setError(err.response?.data?.message || "Task not found");
      });
  }, [id]);

  if (error) return <p className="text-red-600">{error}</p>;
  if (!task) return <p>Loading task...</p>;

  return (
    <div className="max-w-xl">
      <h2 className="mb-6 text-2xl font-bold">Task Details</h2>

      <div className="card space-y-4">
        <div>
          <p className="text-sm text-gray-500">Title</p>
          <p className="font-semibold">{task.title}</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Description</p>
          <p>{task.description || "No description"}</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Status</p>
          <p className="capitalize">{task.status}</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Created At</p>
          <p>{new Date(task.createdAt).toLocaleDateString()}</p>
        </div>

        <div className="flex gap-3">
          <Link to={`/user/tasks/edit/${task._id}`} className="btn-primary">
            Edit Task
          </Link>

          <Link to="/user/tasks" className="rounded-lg border px-4 py-2.5">
            Back
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ViewTask;