import React, { useEffect, useState } from "react";
import Dashboard from "../components/Dashboard";
import { fetchStudents } from "../api";

export default function DashboardPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      setLoading(true);
      const data = await fetchStudents();
      setStudents(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="page-container">
      <div className="container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <h1 className="title">📊 Analytics Dashboard</h1>
            <div className="muted">Real-time student performance metrics</div>
          </div>
          {!loading && (
            <div className="pill success" style={{ fontSize: 14 }}>
              ✓ {students.length} Students Loaded
            </div>
          )}
        </div>
      </div>

      <div className="container">
        {loading ? (
          <div style={{ textAlign: "center", padding: 60 }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>⏳</div>
            <div className="muted">Loading dashboard data...</div>
          </div>
        ) : (
          <Dashboard students={students} />
        )}
      </div>
    </div>
  );
}
