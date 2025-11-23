export default function About() {
  return (
    <div className="page-container">
      <div className="container">
        <h1 className="title">About StudentMS</h1>
        <div className="muted">React + FastAPI • Modern Student Management</div>

        <div style={{ marginTop: 32 }}>
          <p style={{ fontSize: 16, lineHeight: 1.8 }}>
            This is a comprehensive Student Management System developed for the{" "}
            <strong>SMIT Hackathon</strong> by <strong>Muhammad Muneeb</strong>.
            The application demonstrates modern web development practices using
            cutting-edge technologies.
          </p>
        </div>
      </div>

      <div className="container">
        <h2 className="subtitle">🛠️ Technology Stack</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: 16,
            marginTop: 20,
          }}
        >
          <div className="stat">
            <div style={{ fontSize: 32, marginBottom: 8 }}>⚛️</div>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>
              React
            </div>
            <p className="muted">
              Modern UI library for building interactive interfaces
            </p>
          </div>

          <div className="stat">
            <div style={{ fontSize: 32, marginBottom: 8 }}>⚡</div>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>
              FastAPI
            </div>
            <p className="muted">High-performance Python web framework</p>
          </div>

          <div className="stat">
            <div style={{ fontSize: 32, marginBottom: 8 }}>🎨</div>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>
              CSS3
            </div>
            <p className="muted">Custom styling with modern design patterns</p>
          </div>

          <div className="stat">
            <div style={{ fontSize: 32, marginBottom: 8 }}>📊</div>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>
              Recharts
            </div>
            <p className="muted">Beautiful data visualization library</p>
          </div>
        </div>
      </div>

      <div className="container">
        <h2 className="subtitle">✨ Key Features</h2>
        <div style={{ marginTop: 20 }}>
          <ul style={{ paddingLeft: 24, lineHeight: 2.2, fontSize: 15 }}>
            <li>
              <strong>Full CRUD Operations:</strong> Create, read, update, and
              delete student records
            </li>
            <li>
              <strong>Real-time Analytics:</strong> Interactive dashboards with
              performance metrics
            </li>
            <li>
              <strong>Advanced Filtering:</strong> Search and filter students
              with ease
            </li>
            <li>
              <strong>Multiple Views:</strong> Toggle between table and card
              layouts
            </li>
            <li>
              <strong>Data Visualization:</strong> Beautiful charts showing GPA
              distribution and grade analysis
            </li>
            <li>
              <strong>Responsive Design:</strong> Works seamlessly on desktop
              and mobile devices
            </li>
            <li>
              <strong>Modern UI/UX:</strong> Clean, intuitive interface with
              smooth animations
            </li>
          </ul>
        </div>
      </div>

      <div className="container">
        <h2 className="subtitle">👨‍💻 Developer</h2>
        <div
          style={{
            marginTop: 20,
            padding: 24,
            background: "var(--bg)",
            borderRadius: "var(--radius)",
            border: "1px solid var(--border)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 32,
                fontWeight: 800,
              }}
            >
              MM
            </div>
            <div>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>
                Muhammad Muneeb
              </h3>
              <p className="muted">
                Full Stack Developer • SMIT Hackathon Participant
              </p>
              <p style={{ marginTop: 8, color: "var(--text-light)" }}>
                Passionate about building modern, scalable web applications with
                clean code and beautiful design.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        className="container"
        style={{
          textAlign: "center",
          background: "linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)",
        }}
      >
        <p style={{ fontSize: 14, color: "var(--muted)", margin: 0 }}>
          © 2025 StudentMS • Built with ❤️ for SMIT Hackathon
        </p>
      </div>
    </div>
  );
}
