// src/components/Dashboard.jsx
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

export default function Dashboard({ students }) {
  // derived stats
  const total = students.length;
  const avgGpa = (
    students.reduce((s, a) => s + (a.gpa || 0), 0) / Math.max(1, total)
  ).toFixed(2);
  const top = [...students].sort((a, b) => b.gpa - a.gpa).slice(0, 5);

  // students per grade
  const gradeMap = {};
  students.forEach((s) => {
    gradeMap[s.grade] = (gradeMap[s.grade] || 0) + 1;
  });
  const gradeData = Object.keys(gradeMap)
    .sort()
    .map((k) => ({ grade: k, count: gradeMap[k] }));

  // gpa buckets
  const gpaBuckets = [0, 1, 2, 3, 4];
  const gpaData = gpaBuckets.map((g, i) => {
    const count = students.filter((s) => Math.floor(s.gpa || 0) === g).length;
    return { bucket: `${g}–${g + 1}`, count };
  });

  const COLORS = ["#6366f1", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981"];

  return (
    <div>
      <div className="stats">
        <div className="stat">
          <div className="num">{total}</div>
          <div className="label">Total Students</div>
        </div>
        <div className="stat">
          <div className="num">{avgGpa}</div>
          <div className="label">Average GPA</div>
        </div>
        <div className="stat">
          <div className="num">
            {students.filter((s) => s.gpa >= 3.5).length}
          </div>
          <div className="label">Top Performers</div>
          <p className="hint mt-1">GPA ≥ 3.5</p>
        </div>
        <div className="stat">
          <div className="num">{Object.keys(gradeMap).length}</div>
          <div className="label">Distinct Grades</div>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
          gap: 20,
          marginBottom: 24,
        }}
      >
        <div className="panel">
          <h3 className="subtitle" style={{ marginBottom: 16 }}>
            Students per Grade
          </h3>
          <div style={{ height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gradeData}>
                <XAxis dataKey="grade" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    background: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                  }}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {gradeData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel">
          <h3 className="subtitle" style={{ marginBottom: 16 }}>
            GPA Distribution
          </h3>
          <div style={{ height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gpaData}>
                <XAxis dataKey="bucket" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    background: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                  }}
                />
                <Bar dataKey="count" fill="#6366f1" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="panel">
        <h3 className="subtitle" style={{ marginBottom: 16 }}>
          🏆 Top Performers
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {top.map((s, idx) => (
            <div
              key={s.student_id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "16px 20px",
                borderRadius: "var(--radius-sm)",
                background:
                  idx === 0
                    ? "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)"
                    : idx === 1
                    ? "linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%)"
                    : idx === 2
                    ? "linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%)"
                    : "var(--bg)",
                border: "1px solid var(--border)",
                transition: "all 0.2s ease",
              }}
              className="top-performer-card"
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background:
                      idx === 0
                        ? "#f59e0b"
                        : idx === 1
                        ? "#6366f1"
                        : idx === 2
                        ? "#ec4899"
                        : "#6b7280",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 800,
                    fontSize: 18,
                  }}
                >
                  {idx + 1}
                </div>
                <div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: 16,
                      color: "var(--text)",
                    }}
                  >
                    {s.name}
                  </div>
                  <div className="hint">
                    ID: {s.student_id} • Grade {s.grade}
                  </div>
                </div>
              </div>
              <div
                className="pill success"
                style={{ fontSize: 16, fontWeight: 700 }}
              >
                {s.gpa} GPA
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
