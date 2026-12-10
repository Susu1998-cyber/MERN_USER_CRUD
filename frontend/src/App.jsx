import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";

import { useAuth } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/auth/Login";

import AdminDashboard from "./pages/admin/AdminDashboard";
import UserList from "./pages/admin/UserList";
import CreateUser from "./pages/admin/CreateUser";
import EditUser from "./pages/admin/EditUser";
import ViewUser from "./pages/admin/ViewUser";

import UserDashboard from "./pages/user/UserDashboard";
import TaskList from "./pages/user/TaskList";
import CreateTask from "./pages/user/CreateTask";
import EditTask from "./pages/user/EditTask";
import ViewTask from "./pages/user/ViewTask";

const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="flex">
        <Sidebar />

        <main className="min-w-0 flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

const HomeRedirect = () => {
  const { user } = useAuth();

  if (!user || !localStorage.getItem("token")) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Navigate
      to={user.role === "admin" ? "/admin/dashboard" : "/user/dashboard"}
      replace
    />
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            {/* Admin Routes */}
            <Route element={<ProtectedRoute allowedRole="admin" />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />

              <Route path="/admin/users" element={<UserList />} />
              <Route path="/admin/users/create" element={<CreateUser />} />
              <Route path="/admin/users/edit/:id" element={<EditUser />} />
              <Route path="/admin/users/:id" element={<ViewUser />} />
            </Route>

            {/* User Routes */}
            <Route element={<ProtectedRoute allowedRole="user" />}>
              <Route path="/user/dashboard" element={<UserDashboard />} />

              <Route path="/user/tasks" element={<TaskList />} />
              <Route path="/user/tasks/create" element={<CreateTask />} />
              <Route path="/user/tasks/edit/:id" element={<EditTask />} />
              <Route path="/user/tasks/:id" element={<ViewTask />} />
            </Route>
          </Route>
        </Route>

        <Route path="/" element={<HomeRedirect />} />

        <Route
          path="*"
          element={
            <div className="p-10 text-center">
              <h1 className="text-3xl font-bold">404 - Page Not Found</h1>
              <a href="/" className="mt-4 inline-block text-blue-600">
                Go Home
              </a>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;