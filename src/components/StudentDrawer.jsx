// src/components/StudentDrawer.jsx
import React from "react";
import { motion } from "framer-motion";

export default function StudentDrawer({ open, student, onClose, onEdit }) {
  if (!open) return null;

  return (
    <>
      <motion.div
        className="drawer-backdrop"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />
      <motion.aside
        className="drawer"
        initial={{ x: 420 }}
        animate={{ x: 0 }}
        exit={{ x: 420 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="drawer-header">
          <div>
            <h3 style={{ margin: 0 }}>{student?.name || "Student Details"}</h3>
            <div className="muted" style={{ marginTop: 4 }}>
              ID: {student?.student_id}
            </div>
          </div>
          <button className="drawer-close" onClick={onClose} title="Close">
            ✕
          </button>
        </div>

        <div className="drawer-body">
          <div
            style={{
              padding: 20,
              background: "var(--accent-light)",
              borderRadius: "var(--radius)",
              marginBottom: 20,
              border: "1px solid rgba(99, 102, 241, 0.2)",
            }}
          >
            <div
              style={{
                fontSize: 12,
                color: "var(--text-light)",
                marginBottom: 4,
              }}
            >
              Current GPA
            </div>
            <div
              style={{ fontSize: 32, fontWeight: 800, color: "var(--accent)" }}
            >
              {student?.gpa}
            </div>
          </div>

          <div style={{ marginBottom: 24 }}>
            <div className="panel-row">
              <div className="label">👤 Age</div>
              <div className="value">{student?.age} years</div>
            </div>
            <div className="panel-row">
              <div className="label">📚 Grade</div>
              <div className="value">{student?.grade}</div>
            </div>
            <div className="panel-row">
              <div className="label">🎯 Performance</div>
              <div className="value">
                <span
                  className={`pill ${
                    student?.gpa >= 3.5
                      ? "success"
                      : student?.gpa >= 2.5
                      ? ""
                      : "warning"
                  }`}
                >
                  {student?.gpa >= 3.5
                    ? "Excellent"
                    : student?.gpa >= 2.5
                    ? "Good"
                    : "Needs Improvement"}
                </span>
              </div>
            </div>
          </div>

          <div
            style={{
              padding: 16,
              background: "var(--bg)",
              borderRadius: "var(--radius-sm)",
              marginBottom: 24,
            }}
          >
            <div className="label" style={{ marginBottom: 8 }}>
              📝 Notes
            </div>
            <div
              style={{
                whiteSpace: "pre-wrap",
                color: "var(--text)",
                fontSize: 14,
                lineHeight: 1.6,
              }}
            >
              {student?.notes || "No notes available."}
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: "auto" }}>
            <button
              className="btn btn-primary"
              onClick={() => onEdit(student)}
              style={{ flex: 1 }}
            >
              ✏️ Edit Student
            </button>
            <button className="btn btn-ghost" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
