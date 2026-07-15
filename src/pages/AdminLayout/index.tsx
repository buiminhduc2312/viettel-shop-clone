import { useEffect } from "react";
import { BarChart3, ClipboardList, LogOut, Smartphone } from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

import { useAuth } from "../../contexts/AuthContext";
import "../Admin/Admin.css";

const AdminLayout = () => {
  const navigate = useNavigate();
  const { handleLogout } = useAuth();

  useEffect(() => {
    const userStr = localStorage.getItem("user");
    if (!userStr) {
      navigate("/login");
      return;
    }

    const user = JSON.parse(userStr);
    if (user.role !== "admin" && user.role !== "root" && user.role !== 1) {
      navigate("/");
    }
  }, [navigate]);

  const handleAdminLogout = async () => {
    await handleLogout();
  };

  return (
    <div className="admin-container">
      <div className="admin-sidebar">
        <h2 className="admin-sidebar-title">Admin Panel</h2>
        <NavLink to="/admin/dashboard" className={({ isActive }) => `admin-menu-item${isActive ? " active" : ""}`}>
          <BarChart3 size={20} /> Dashboard
        </NavLink>
        <NavLink to="/admin/products" className={({ isActive }) => `admin-menu-item${isActive ? " active" : ""}`}>
          <Smartphone size={20} /> Products
        </NavLink>
        <NavLink to="/admin/orders" className={({ isActive }) => `admin-menu-item${isActive ? " active" : ""}`}>
          <ClipboardList size={20} /> Orders
        </NavLink>
      </div>

      <div className="admin-main-content">
        <div className="admin-header">
          <h2>Viettel Store Admin</h2>
          <button onClick={handleAdminLogout} className="btn-logout">
            Dang xuat <LogOut size={16} />
          </button>
        </div>

        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
