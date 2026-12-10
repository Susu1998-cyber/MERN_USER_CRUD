import { useEffect, useState } from "react";
import { ClipboardList, Clock, CheckCircle } from "lucide-react";
import api from "../../services/api";
import { Link } from "react-router-dom";

const UserDashboard = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    api.get("/tasks")
      .then(({ data }) => setTasks(data))
      .catch((err) => {
        console.error(err.response?.data?.message || err.message);
      });
  }, []);

  const stats = [
    {
      title: "Total Tasks",
      value: tasks.length,
      icon: ClipboardList,
    },
    {
      title: "Pending",
      value: tasks.filter((t) => t.status === "pending").length,
      icon: Clock,
    },
    {
      title: "Completed",
      value: tasks.filter((t) => t.status === "completed").length,
      icon: CheckCircle,
    },
  ];

  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold">User Dashboard</h2>
      <p className="mb-6 text-gray-500">Overview of your tasks.</p>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.title} className="card flex items-center gap-4">
              <Icon size={28} className="text-blue-600" />

              <div>
                <p className="text-sm text-gray-500">{item.title}</p>
                <h3 className="text-2xl font-bold">{item.value}</h3>
              </div>
            </div>
          );
        })}
      </div>

      <Link to="/user/tasks" className="btn-primary mt-6 inline-block">
        Manage Tasks
      </Link>
    </div>
  );
};

export default UserDashboard;