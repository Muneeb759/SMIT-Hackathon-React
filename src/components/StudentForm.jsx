import React, { useState, useEffect } from "react";

export default function StudentForm({
  initial = {},
  onCreate,
  onUpdate,
  onCancel,
}) {
  const isEdit =
    !!initial && Object.keys(initial).length > 0 && initial.student_id;

  const [form, setForm] = useState({
    student_id: "",
    name: "",
    age: 16,
    grade: "",
    gpa: 0.0,
    notes: "",
  });

  const [errors, setErrors] = useState("");

  // Load initial data into form
  useEffect(() => {
    if (isEdit) {
      setForm({
        student_id: initial.student_id || "",
        name: initial.name || "",
        age: initial.age || 16,
        grade: initial.grade || "",
        gpa: initial.gpa || 0.0,
        notes: initial.notes || "",
      });
    } else {
      setForm({
        student_id: "",
        name: "",
        age: 16,
        grade: "",
        gpa: 0.0,
        notes: "",
      });
    }
  }, [initial, isEdit]);

  // Validate fields
  function validate() {
    if (
      !isEdit &&
      (!form.student_id || !/^[A-Za-z0-9\-_]+$/.test(form.student_id))
    ) {
      return "Invalid student ID (alphanumeric, - or _ allowed)";
    }
    if (!form.name || form.name.length < 2)
      return "Name must be at least 2 characters";
    if (!Number.isInteger(Number(form.age)) || form.age < 3 || form.age > 120)
      return "Age must be between 3 and 120";
    if (!form.grade || form.grade.trim().length === 0)
      return "Grade is required";
    const g = Number(form.gpa);
    if (isNaN(g) || g < 0 || g > 4) return "GPA must be between 0.0 and 4.0";
    return "";
  }

  // Submit form (create/edit)
  async function submit(e) {
    e.preventDefault();
    const err = validate();
    if (err) {
      setErrors(err);
      return;
    }
    setErrors("");

    const payload = {
      ...form,
      age: Number(form.age),
      gpa: Number(form.gpa),
    };

    try {
      if (isEdit) {
        await onUpdate(form.student_id, payload);
      } else {
        await onCreate(payload);
      }
    } catch (e) {
      setErrors(e.message || "Failed to save student");
    }
  }

  return (
    <div className="modal">
      <form className="form" onSubmit={submit}>
        <h3>{isEdit ? `✏️ Edit Student` : "➕ Add New Student"}</h3>

        {errors && <div className="errors">⚠️ {errors}</div>}

        {!isEdit && (
          <div style={{ marginBottom: 16 }}>
            <label
              style={{
                display: "block",
                marginBottom: 6,
                fontWeight: 600,
                fontSize: 13,
                color: "var(--text-light)",
              }}
            >
              Student ID *
            </label>
            <input
              placeholder="e.g., STU-2024-001"
              value={form.student_id}
              onChange={(e) => setForm({ ...form, student_id: e.target.value })}
              required
            />
          </div>
        )}

        {isEdit && (
          <div
            style={{
              marginBottom: 16,
              padding: 12,
              background: "var(--accent-light)",
              borderRadius: "var(--radius-sm)",
              border: "1px solid rgba(99, 102, 241, 0.2)",
            }}
          >
            <div
              style={{
                fontSize: 13,
                color: "var(--text-light)",
                marginBottom: 4,
              }}
            >
              Student ID
            </div>
            <div style={{ fontWeight: 700, color: "var(--accent)" }}>
              {form.student_id}
            </div>
          </div>
        )}

        <div style={{ marginBottom: 16 }}>
          <label
            style={{
              display: "block",
              marginBottom: 6,
              fontWeight: 600,
              fontSize: 13,
              color: "var(--text-light)",
            }}
          >
            Full Name *
          </label>
          <input
            placeholder="e.g., John Doe"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
            marginBottom: 16,
          }}
        >
          <div>
            <label
              style={{
                display: "block",
                marginBottom: 6,
                fontWeight: 600,
                fontSize: 13,
                color: "var(--text-light)",
              }}
            >
              Age *
            </label>
            <input
              placeholder="Age"
              type="number"
              min="3"
              max="120"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
              required
            />
          </div>

          <div>
            <label
              style={{
                display: "block",
                marginBottom: 6,
                fontWeight: 600,
                fontSize: 13,
                color: "var(--text-light)",
              }}
            >
              GPA *
            </label>
            <input
              placeholder="GPA (0.0 - 4.0)"
              type="number"
              step="0.01"
              min="0"
              max="4"
              value={form.gpa}
              onChange={(e) => setForm({ ...form, gpa: e.target.value })}
              required
            />
          </div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <label
            style={{
              display: "block",
              marginBottom: 6,
              fontWeight: 600,
              fontSize: 13,
              color: "var(--text-light)",
            }}
          >
            Grade *
          </label>
          <input
            placeholder="e.g., 10th, 11th, 12th"
            value={form.grade}
            onChange={(e) => setForm({ ...form, grade: e.target.value })}
            required
          />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label
            style={{
              display: "block",
              marginBottom: 6,
              fontWeight: 600,
              fontSize: 13,
              color: "var(--text-light)",
            }}
          >
            Notes (Optional)
          </label>
          <textarea
            placeholder="Additional notes or comments..."
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            rows="4"
          />
        </div>

        <div className="form-actions">
          <button type="submit">
            {isEdit ? "💾 Update Student" : "➕ Create Student"}
          </button>
          <button type="button" onClick={onCancel}>
            ✕ Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
