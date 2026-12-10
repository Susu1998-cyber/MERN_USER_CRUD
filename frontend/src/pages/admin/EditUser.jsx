import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await api.get(`/users/${id}`);

        setForm({
          name: data.name,
          email: data.email,
          password: "",
          role: data.role,
        });
      } catch (err) {
        setError(err.response?.data?.message || "User not found");
      }
    };

    fetchUser();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const payload = { ...form };

      if (!payload.password) {
        delete payload.password;
      }

      await api.put(`/users/${id}`, payload);

      alert("User updated successfully");
      navigate("/admin/users");
    } catch (err) {
      setError(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <div className="max-w-2xl">
      <h2 className="mb-6 text-2xl font-bold">Edit User</h2>

      {error && <p className="mb-4 text-red-600">{error}</p>}

      <form onSubmit={handleSubmit} className="card space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium">Name</label>
          <input
            className="input-field"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Email</label>
          <input
            type="email"
            className="input-field"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            New Password (Optional)
          </label>
          <input
            type="password"
            minLength={6}
            className="input-field"
            placeholder="Leave blank to keep existing password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Role</label>
          <select
            className="input-field"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <div className="flex gap-3">
          <button className="btn-primary">Update User</button>
          <Link to="/admin/users" className="rounded-lg border px-4 py-2.5">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

export default EditUser;