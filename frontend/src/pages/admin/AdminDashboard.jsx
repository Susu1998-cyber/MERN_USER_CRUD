import { useEffect, useState } from "react";
import { Users, ShieldCheck } from "lucide-react";
import api from "../../services/api";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data } = await api.get("/users");
        setUsers(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load users");
      }
    };

    fetchUsers();
  }, []);

  const admins = users.filter((u) => u.role === "admin").length;

  const stats = [
    {
      title: "Total Users",
      value: users.length,
      icon: Users,
      color: "text-blue-600",
    },
    {
      title: "Administrators",
      value: admins,
      icon: ShieldCheck,
      color: "text-green-600",
    },
  ];

  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold">Admin Dashboard</h2>
      <p className="mb-6 text-gray-500">
        Manage your application users.
      </p>

      {error && <p className="mb-4 text-red-600">{error}</p>}

      <div className="grid gap-5 sm:grid-cols-2">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.title} className="card flex items-center gap-4">
              <div className={`rounded-xl bg-gray-100 p-4 ${item.color}`}>
                <Icon size={28} />
              </div>

              <div>
                <p className="text-sm text-gray-500">{item.title}</p>
                <h3 className="text-2xl font-bold">{item.value}</h3>
              </div>
            </div>
          );
        })}
      </div>

      <Link
        to="/admin/users"
        className="btn-primary mt-6 inline-block"
      >
        Manage Users
      </Link>
    </div>
  );
};

export default AdminDashboard;