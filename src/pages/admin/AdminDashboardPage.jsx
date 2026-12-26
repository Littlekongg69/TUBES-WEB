import { Navigate } from "react-router-dom";
import {
  Users,
  BookOpen,
  Activity,
  Trophy,
  ShieldCheck,
  Bot,
  ArrowUpRight,
} from "lucide-react";

import AppSidebar from "../../components/AppSidebar";
import { container } from "../../di/container";

import "./AdminDashboardPage.css";

const statistics = [
  {
    label: "Total Pengguna",
    value: "—",
    description: "Data menunggu integrasi backend",
    icon: Users,
  },
  {
    label: "Modul Pembelajaran",
    value: "—",
    description: "Data menunggu integrasi backend",
    icon: BookOpen,
  },
  {
    label: "Aktivitas Pengguna",
    value: "—",
    description: "Data menunggu integrasi backend",
    icon: Activity,
  },
  {
    label: "Peringkat Aktif",
    value: "—",
    description: "Data menunggu integrasi backend",
    icon: Trophy,
  },
];

function AdminDashboardPage() {
  const currentUser = container.authLocalDataSource.getActiveSession();

  if (!currentUser || currentUser.accessRole !== "ADMIN") {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="dashboard-layout">
      <AppSidebar />

      <div className="dashboard-main">
        <main className="admin-dashboard">
          <header className="admin-header">
            <div>
              <span className="admin-eyebrow">
                BYTEBASE ADMINISTRATION
              </span>
              <h1>Dashboard Admin</h1>
              <p>
                Pantau dan kelola aktivitas platform ByteBase dari satu
                tempat.
              </p>
            </div>

            <div className="admin-account">
              <div className="admin-account-icon">
                <ShieldCheck size={21} />
              </div>
              <div>
                <strong>{currentUser.name}</strong>
                <span>Administrator</span>
              </div>
            </div>
          </header>

          <section className="admin-welcome">
            <div>
              <span className="admin-welcome-label">
                ADMINISTRATOR WORKSPACE
              </span>
              <h2>Selamat datang, Administrator!</h2>
              <p>
                Kelola ekosistem pembelajaran SQL ByteBase dan pantau
                perkembangan pengguna melalui dashboard administrasi.
              </p>
            </div>

            <div className="admin-welcome-icon">
              <ShieldCheck size={58} strokeWidth={1.4} />
            </div>
          </section>

          <section className="admin-statistics">
            <div className="admin-section-heading">
              <div>
                <h2>Ringkasan Platform</h2>
                <p>Informasi umum aktivitas ByteBase.</p>
              </div>
            </div>

            <div className="admin-stat-grid">
              {statistics.map((item) => {
                const Icon = item.icon;

                return (
                  <article className="admin-stat-card" key={item.label}>
                    <div className="admin-stat-top">
                      <div className="admin-stat-icon">
                        <Icon size={21} />
                      </div>
                      <ArrowUpRight size={17} />
                    </div>

                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                    <p>{item.description}</p>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="admin-assistant-card">
            <div className="admin-assistant-icon">
              <Bot size={28} />
            </div>

            <div className="admin-assistant-content">
              <span>COMING NEXT</span>
              <h2>Smart Admin Assistant</h2>
              <p>
                Asisten AI untuk membantu administrator memahami statistik
                platform, aktivitas belajar, modul populer, dan informasi
                operasional ByteBase.
              </p>
            </div>

            <span className="admin-assistant-status">
              Tahap pengembangan
            </span>
          </section>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboardPage;