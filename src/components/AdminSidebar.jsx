import { NavLink, useNavigate } from "react-router-dom";
import {
  Database,
  LayoutDashboard,
  Users,
  BookOpen,
  ChartNoAxesCombined,
  Trophy,
  Bot,
  Settings,
  LogOut,
  Moon,
  Sun,
} from "lucide-react";

import "./AdminSidebar.css";
import { useTheme } from "../presentation/hooks/useTheme";
import { container } from "../di/container";

const adminMenuItems = [
  { label: "Dashboard", path: "/admin", icon: LayoutDashboard, end: true },
  { label: "Manajemen Pengguna", path: "/admin/users", icon: Users },
  { label: "Manajemen Pembelajaran", path: "/admin/learning", icon: BookOpen },
  { label: "Analitik Platform", path: "/admin/analytics", icon: ChartNoAxesCombined },
  { label: "Leaderboard", path: "/admin/leaderboard", icon: Trophy },
  { label: "Smart Admin Assistant", path: "/admin/assistant", icon: Bot },
  { label: "Pengaturan Admin", path: "/admin/settings", icon: Settings },
];

function AdminSidebar() {
  const navigate = useNavigate();
  const { isDark, toggleDarkMode } = useTheme();

  const handleLogout = () => {
    container.authRepository.clearSession();
    navigate("/login", { replace: true });
  };

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-brand">
        <div className="admin-sidebar-logo">
          <Database size={22} />
        </div>

        <div>
          <h2>Byte Base</h2>
          <span>ADMINISTRATION PANEL</span>
        </div>
      </div>

      <div className="admin-sidebar-label">ADMIN WORKSPACE</div>

      <nav className="admin-sidebar-navigation">
        {adminMenuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end || false}
              className={({ isActive }) =>
                `admin-sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="admin-sidebar-footer">
        <button
          type="button"
          className="admin-sidebar-theme"
          onClick={toggleDarkMode}
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
          <span>{isDark ? "Mode Terang" : "Mode Gelap"}</span>
        </button>

        <button
          type="button"
          className="admin-sidebar-logout"
          onClick={handleLogout}
        >
          <LogOut size={18} />
          <span>Keluar Akun</span>
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;
