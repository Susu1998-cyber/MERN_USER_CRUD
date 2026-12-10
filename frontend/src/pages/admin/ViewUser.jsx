import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../../services/api";

const ViewUser = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/users/${id}`)
      .then(({ data }) => setUser(data))
      .catch((err) => {
        setError(err.response?.data?.message || "Unable to load user");
      });
  }, [id]);

  if (error) return <p className="text-red-600">{error}</p>;
  if (!user) return <p>Loading user...</p>;

  return (
    <div className="max-w-xl">
      <h2 className="mb-6 text-2xl font-bold">User Details</h2>

      <div className="card space-y-4">
        <div>
          <p className="text-sm text-gray-500">Name</p>
          <p className="font-semibold">{user.name}</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Email</p>
          <p className="font-semibold">{user.email}</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Role</p>
          <p className="font-semibold capitalize">{user.role}</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Created At</p>
          <p>{new Date(user.createdAt).toLocaleDateString()}</p>
        </div>

        <div className="flex gap-3">
          <Link to={`/admin/users/edit/${user._id}`} className="btn-primary">
            Edit User
          </Link>
          <Link to="/admin/users" className="rounded-lg border px-4 py-2.5">
            Back
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ViewUser;