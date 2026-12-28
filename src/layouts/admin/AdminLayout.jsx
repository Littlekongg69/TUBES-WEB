import { Navigate, Outlet } from "react-router-dom";
import { container } from "../../di/container";
import AdminSidebar from "../../components/AdminSidebar";
import "./AdminLayout.css";

function AdminLayout() {
  const currentUser = container.authLocalDataSource.getActiveSession();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (currentUser.accessRole !== "ADMIN") {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-layout-main">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
