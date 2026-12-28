import { NavLink, useNavigate } from "react-router-dom";
import {
  Database,
  House,
  BookOpen,
  Gamepad2,
  Trophy,
  User,
  Settings,
  LogOut,
  Moon,
  Sun,
} from "lucide-react";

import "./AppSidebar.css";
import { useTheme } from "../presentation/hooks/useTheme";
import { container } from "../di/container";

const menuItems = [
  { label: "Beranda", path: "/dashboard", icon: House },
  { label: "Belajar", path: "/learning", icon: BookOpen },
  { label: "Game", path: "/game", icon: Gamepad2 },
  { label: "Peringkat", path: "/leaderboard", icon: Trophy },
  { label: "Profil", path: "/profile", icon: User },
  { label: "Pengaturan", path: "/settings", icon: Settings },
];

function AppSidebar() {
  const navigate = useNavigate();
  const { isDark, toggleDarkMode } = useTheme();

  const handleLogout = () => {
    container.authRepository.clearSession();
    navigate("/login", { replace: true });
  };

  return (
    <aside className="app-sidebar" aria-label="Navigasi pengguna">
      <div className="app-sidebar-brand">
        <div className="app-sidebar-logo">
          <Database size={22} />
        </div>
        <div className="app-sidebar-brand-text">
          <h2>Byte Base</h2>
          <span>INTERACTIVE SQL LAB</span>
        </div>
      </div>

      <nav className="app-sidebar-navigation">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end
              className={({ isActive }) =>
                `app-sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="app-sidebar-footer">
        <button
          type="button"
          className="app-sidebar-theme-toggle"
          onClick={toggleDarkMode}
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
          <span>{isDark ? "Mode Terang" : "Mode Gelap"}</span>
        </button>

        <button
          type="button"
          className="app-sidebar-logout"
          onClick={handleLogout}
        >
          <LogOut size={18} />
          <span>Keluar Akun</span>
        </button>
      </div>
    </aside>
  );
}

export default AppSidebar;
