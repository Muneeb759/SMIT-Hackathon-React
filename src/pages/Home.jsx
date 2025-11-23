// src/pages/Home.jsx
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <div className="hero">
        <div className="hero-content">
          <h1>Welcome to StudentMS</h1>
          <p>
            A modern, powerful student management system built with React and
            FastAPI. Manage students, track performance, and analyze data with
            beautiful visualizations.
          </p>

          <div className="hero-features">
            <div className="hero-feature">
              <h3>📊 Analytics</h3>
              <p>Real-time performance tracking and GPA analysis</p>
            </div>
            <div className="hero-feature">
              <h3>⚡ Fast</h3>
              <p>Lightning-fast operations with modern tech stack</p>
            </div>
            <div className="hero-feature">
              <h3>🎨 Beautiful</h3>
              <p>Clean, intuitive interface that's easy to use</p>
            </div>
          </div>
        </div>
      </div>

      <div className="stats">
        <div
          className="stat"
          onClick={() => navigate("/students")}
          style={{ cursor: "pointer" }}
        >
          <div className="num">👥</div>
          <div className="label">Student Management</div>
          <p className="muted mt-2">Add, edit, and manage student records</p>
        </div>

        <div
          className="stat"
          onClick={() => navigate("/")}
          style={{ cursor: "pointer" }}
        >
          <div className="num">📈</div>
          <div className="label">Performance Dashboard</div>
          <p className="muted mt-2">View analytics and insights</p>
        </div>

        <div
          className="stat"
          onClick={() => navigate("/about")}
          style={{ cursor: "pointer" }}
        >
          <div className="num">ℹ️</div>
          <div className="label">About System</div>
          <p className="muted mt-2">Learn more about this application</p>
        </div>
      </div>

      <div className="container">
        <h2 className="subtitle">Getting Started</h2>
        <p>
          Use the sidebar navigation to explore different sections of the
          application:
        </p>
        <ul style={{ marginTop: 16, paddingLeft: 24, lineHeight: 2 }}>
          <li>
            <strong>Dashboard:</strong> View key metrics and performance
            indicators
          </li>
          <li>
            <strong>Students:</strong> Manage student records with full CRUD
            operations
          </li>
          <li>
            <strong>About:</strong> Learn more about this project
          </li>
        </ul>
      </div>
    </div>
  );
}
