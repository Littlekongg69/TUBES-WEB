import { Construction } from "lucide-react";

function AdminModulePage({ title, description }) {
  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "36px",
        color: "var(--settings-text)",
      }}
    >
      <span
        style={{
          color: "var(--settings-primary)",
          fontFamily: "var(--font-mono)",
          fontSize: "11px",
          fontWeight: 700,
          letterSpacing: "0.09em",
        }}
      >
        BYTEBASE ADMINISTRATION
      </span>

      <h1 style={{ margin: "10px 0", fontSize: "30px" }}>
        {title}
      </h1>

      <p style={{ color: "var(--settings-muted)", fontSize: "14px" }}>
        {description}
      </p>

      <section
        style={{
          marginTop: "30px",
          padding: "36px 24px",
          background: "var(--settings-surface)",
          border: "1px solid var(--settings-border)",
          borderRadius: "16px",
          textAlign: "center",
        }}
      >
        <Construction
          size={38}
          color="var(--settings-primary)"
          style={{ marginBottom: "14px" }}
        />

        <h2 style={{ fontSize: "18px", marginBottom: "8px" }}>
          Fitur dalam tahap pengembangan
        </h2>

        <p style={{ color: "var(--settings-muted)", fontSize: "13px" }}>
          Halaman ini sudah terhubung dengan workspace Admin.
          Fitur pengelolaannya akan dikembangkan pada tahap berikutnya.
        </p>
      </section>
    </main>
  );
}

export default AdminModulePage;
