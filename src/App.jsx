import {
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

// USER PAGES
import DashboardPage from "./pages/DashboardPage";
import LearningPage from "./pages/LearningPage";
import GamePage from "./pages/GamePage";
import LeaderboardPage from "./pages/LeaderboardPage";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";

// USER SETTINGS PAGES
import SecuritySettingsPage from "./pages/settings/SecuritySettingsPage";
import AppearanceSettingsPage from "./pages/settings/AppearanceSettingsPage";
import NotificationsSettingsPage from "./pages/settings/NotificationsSettingsPage";
import PrivacySettingsPage from "./pages/settings/PrivacySettingsPage";

// AUTHENTICATION
import AuthPage from "./pages/AuthPage";

// ADMIN LAYOUT
import AdminLayout from "./layouts/admin/AdminLayout";

// ADMIN PAGES
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import AdminModulePage from "./pages/admin/AdminModulePage";
import SmartAdminAssistantPage from "./pages/admin/SmartAdminAssistantPage";

// THEME AND DEPENDENCIES
import { useTheme } from "./presentation/hooks/useTheme";
import { container } from "./di/container";

// GET CURRENT USER
function getCurrentUser() {
  return container.authLocalDataSource.getActiveSession();
}

// REDIRECT BASED ON ROLE
function RoleHomeRedirect() {
  const currentUser = getCurrentUser();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Navigate
      to={currentUser.accessRole === "ADMIN" ? "/admin" : "/dashboard"}
      replace
    />
  );
}

// USER ROUTE PROTECTION
function UserOnly({ children }) {
  const currentUser = getCurrentUser();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (currentUser.accessRole === "ADMIN") {
    return <Navigate to="/admin" replace />;
  }

  return children;
}

// ADMIN ROUTE PROTECTION
function AdminOnly({ children }) {
  const currentUser = getCurrentUser();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (currentUser.accessRole !== "ADMIN") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

// MAIN APP
function App() {
  useTheme();

  return (
    <Routes>
      {/* MAIN ROUTE */}
      <Route path="/" element={<RoleHomeRedirect />} />

      {/* AUTHENTICATION */}
      <Route
        path="/login"
        element={<AuthPage key="login" initialMode="login" />}
      />

      <Route
        path="/register"
        element={<AuthPage key="register" initialMode="register" />}
      />

      {/* ================= USER WORKSPACE ================= */}

      <Route
        path="/dashboard"
        element={
          <UserOnly>
            <DashboardPage />
          </UserOnly>
        }
      />

      <Route
        path="/learning"
        element={
          <UserOnly>
            <LearningPage />
          </UserOnly>
        }
      />

      <Route
        path="/game"
        element={
          <UserOnly>
            <GamePage />
          </UserOnly>
        }
      />

      <Route
        path="/leaderboard"
        element={
          <UserOnly>
            <LeaderboardPage />
          </UserOnly>
        }
      />

      <Route
        path="/profile"
        element={
          <UserOnly>
            <ProfilePage />
          </UserOnly>
        }
      />

      <Route
        path="/settings"
        element={
          <UserOnly>
            <SettingsPage />
          </UserOnly>
        }
      >
        <Route index element={<Navigate to="security" replace />} />
        <Route path="security" element={<SecuritySettingsPage />} />
        <Route path="appearance" element={<AppearanceSettingsPage />} />
        <Route path="notifications" element={<NotificationsSettingsPage />} />
        <Route path="privacy" element={<PrivacySettingsPage />} />
      </Route>

      {/* ================= ADMIN WORKSPACE ================= */}

      <Route
        path="/admin"
        element={
          <AdminOnly>
            <AdminLayout />
          </AdminOnly>
        }
      >
        {/* ADMIN DASHBOARD */}
        <Route index element={<AdminDashboardPage />} />

        {/* USER MANAGEMENT */}
        <Route
          path="users"
          element={
            <AdminModulePage
              title="Manajemen Pengguna"
              description="Kelola akun, status, dan informasi pengguna ByteBase."
            />
          }
        />

        {/* LEARNING MANAGEMENT */}
        <Route
          path="learning"
          element={
            <AdminModulePage
              title="Manajemen Pembelajaran"
              description="Kelola modul, materi, dan konten pembelajaran SQL."
            />
          }
        />

        {/* ANALYTICS */}
        <Route
          path="analytics"
          element={
            <AdminModulePage
              title="Analitik & Aktivitas"
              description="Pantau statistik penggunaan dan aktivitas pengguna ByteBase."
            />
          }
        />

        {/* LEADERBOARD */}
        <Route
          path="leaderboard"
          element={
            <AdminModulePage
              title="Leaderboard"
              description="Pantau dan kelola peringkat serta pencapaian pengguna."
            />
          }
        />

        {/* SMART ADMIN ASSISTANT */}
        <Route
          path="assistant"
          element={<SmartAdminAssistantPage />}
        />

        {/* ADMIN SETTINGS */}
        <Route
          path="settings"
          element={
            <AdminModulePage
              title="Pengaturan Admin"
              description="Kelola konfigurasi dan preferensi administrasi ByteBase."
            />
          }
        />
      </Route>

      {/* PAGE NOT FOUND */}
      <Route path="*" element={<RoleHomeRedirect />} />
    </Routes>
  );
}

export default App;
