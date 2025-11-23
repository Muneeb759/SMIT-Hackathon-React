// src/pages/StudentsPage.jsx
import React, { useEffect, useState, useMemo } from "react";
import {
  fetchStudents,
  deleteStudent,
  createStudent,
  updateStudent,
} from "../api";
import StudentForm from "../components/StudentForm";
import StudentDrawer from "../components/StudentDrawer";
import FAB from "../components/FAB";
import { toast } from "react-toastify";

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [q, setQ] = useState("");
  const [view, setView] = useState("table"); // table | cards
  const [sortBy, setSortBy] = useState({ key: "name", dir: "asc" });
  const [selected, setSelected] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteModal, setDeleteModal] = useState(null);

  /* -------------------------------------------
   * LOAD STUDENTS
   * -------------------------------------------
   */
  const load = async () => {
    try {
      const data = await fetchStudents();
      setStudents(data);
    } catch (e) {
      console.error(e);
      toast.error("Failed to load students");
    }
  };

  useEffect(() => {
    load();
  }, []);

  /* -------------------------------------------
   * LISTEN FOR FAB CLICK → open add modal
   * -------------------------------------------
   */
  useEffect(() => {
    const handler = () => setEditing({});
    window.addEventListener("open-add-student", handler);
    return () => window.removeEventListener("open-add-student", handler);
  }, []);

  /* -------------------------------------------
   * FILTER + SORT RESULTS
   * -------------------------------------------
   */
  const filtered = useMemo(() => {
    const ql = q.trim().toLowerCase();

    let arr = students.filter(
      (s) =>
        !ql ||
        (s.name + s.student_id + (s.notes || "") + s.grade)
          .toLowerCase()
          .includes(ql)
    );

    arr.sort((a, b) => {
      const k = sortBy.key;
      const val = (a[k] ?? "")
        .toString()
        .localeCompare((b[k] ?? "").toString());
      return sortBy.dir === "asc" ? val : -val;
    });

    return arr;
  }, [students, q, sortBy]);

  /* -------------------------------------------
   * OPEN DRAWER
   * -------------------------------------------
   */
  const openDrawer = (s) => {
    setSelected(s);
    setDrawerOpen(true);
  };

  /* -------------------------------------------
   * DELETE STUDENT
   * -------------------------------------------
   */
  const handleDelete = async (id, name) => {
    setDeleteModal({ id, name });
  };

  const confirmDelete = async () => {
    if (!deleteModal) return;
    try {
      await deleteStudent(deleteModal.id);
      toast.success("Student deleted successfully");
      await load();
      setDeleteModal(null);
    } catch (e) {
      toast.error("Delete failed");
      console.error(e);
    }
  };

  /* -------------------------------------------
   * RENDER UI
   * -------------------------------------------
   */
  return (
    <div className="page-container">
      <div className="container">
        {/* PAGE HEADER */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 24,
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div>
            <h1 className="title">👥 Student Records</h1>
            <div className="muted">
              Manage and organize student information • {filtered.length}{" "}
              {filtered.length === 1 ? "student" : "students"} {q && "found"}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: 10,
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <input
              className="input"
              placeholder="🔍 Search students..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              style={{ minWidth: 220 }}
            />

            <button
              className="btn btn-ghost"
              onClick={() =>
                setView((v) => (v === "table" ? "cards" : "table"))
              }
              title={
                view === "table"
                  ? "Switch to Card View"
                  : "Switch to Table View"
              }
            >
              {view === "table" ? "🃏 Cards" : "📋 Table"}
            </button>

            <button
              className="btn btn-ghost"
              onClick={() =>
                setSortBy({
                  key: "name",
                  dir: sortBy.dir === "asc" ? "desc" : "asc",
                })
              }
              title="Sort by Name"
            >
              {sortBy.dir === "asc" ? "A→Z" : "Z→A"}
            </button>
          </div>
        </div>

        {/* -------------------------------------------
         * TABLE VIEW
         * -------------------------------------------
         */}
        {view === "table" && (
          <div className="table-card">
            {filtered.length === 0 ? (
              <div style={{ padding: 60, textAlign: "center" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 600,
                    marginBottom: 8,
                    color: "var(--text)",
                  }}
                >
                  No students found
                </div>
                <div className="muted">
                  {q
                    ? "Try adjusting your search"
                    : "Click the + button to add a student"}
                </div>
              </div>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Grade</th>
                    <th>GPA</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filtered.map((s) => (
                    <tr key={s.student_id}>
                      <td className="hint">{s.student_id}</td>
                      <td style={{ fontWeight: 600 }}>{s.name}</td>
                      <td>{s.age}</td>
                      <td>
                        <div className="pill">Grade {s.grade}</div>
                      </td>
                      <td>
                        <div
                          className={`pill ${
                            s.gpa >= 3.5
                              ? "success"
                              : s.gpa >= 2.5
                              ? ""
                              : "warning"
                          }`}
                        >
                          {s.gpa.toFixed(2)}
                        </div>
                      </td>
                      <td>
                        <div className="row-actions">
                          <button
                            className="btn btn-ghost"
                            onClick={() => openDrawer(s)}
                            style={{ fontSize: 12 }}
                          >
                            👁️ View
                          </button>
                          <button
                            className="btn btn-ghost"
                            onClick={() => setEditing(s)}
                            style={{ fontSize: 12 }}
                          >
                            ✏️ Edit
                          </button>
                          <button
                            className="btn btn-danger"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(s.student_id, s.name);
                            }}
                            style={{ fontSize: 12 }}
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* -------------------------------------------
         * CARD VIEW
         * -------------------------------------------
         */}
        {view === "cards" && (
          <div>
            {filtered.length === 0 ? (
              <div style={{ padding: 60, textAlign: "center" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 600,
                    marginBottom: 8,
                    color: "var(--text)",
                  }}
                >
                  No students found
                </div>
                <div className="muted">
                  {q
                    ? "Try adjusting your search"
                    : "Click the + button to add a student"}
                </div>
              </div>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
                  gap: 16,
                }}
              >
                {filtered.map((s) => (
                  <div
                    key={s.student_id}
                    className="stat"
                    style={{ cursor: "pointer" }}
                    onClick={() => openDrawer(s)}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        marginBottom: 12,
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontWeight: 700,
                            fontSize: 16,
                            marginBottom: 4,
                          }}
                        >
                          {s.name}
                        </div>
                        <div className="hint" style={{ fontSize: 12 }}>
                          ID: {s.student_id}
                        </div>
                      </div>
                      <div
                        className={`pill ${
                          s.gpa >= 3.5
                            ? "success"
                            : s.gpa >= 2.5
                            ? ""
                            : "warning"
                        }`}
                      >
                        {s.gpa.toFixed(2)}
                      </div>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        gap: 12,
                        fontSize: 13,
                        color: "var(--text-light)",
                      }}
                    >
                      <span>👤 Age {s.age}</span>
                      <span>📚 Grade {s.grade}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* -------------------------------------------
       * DRAWER (on View)
       * -------------------------------------------
       */}
      <StudentDrawer
        open={drawerOpen}
        student={selected}
        onClose={() => setDrawerOpen(false)}
        onEdit={(s) => {
          setEditing(s);
          setDrawerOpen(false);
        }}
      />

      {/* -------------------------------------------
       * FORM (Add or Edit)
       * -------------------------------------------
       */}
      {editing !== null && (
        <StudentForm
          initial={editing}
          onCancel={() => setEditing(null)}
          onCreate={async (payload) => {
            try {
              await createStudent(payload);
              await load();
              setEditing(null);
              toast.success("Student added");
            } catch (err) {
              toast.error("Failed to add student");
              console.error(err);
            }
          }}
          onUpdate={async (id, payload) => {
            try {
              await updateStudent(id, payload);
              await load();
              setEditing(null);
              toast.success("Student updated");
            } catch (err) {
              toast.error("Failed to update student");
              console.error(err);
            }
          }}
        />
      )}

      {/* -------------------------------------------
       * DELETE CONFIRMATION MODAL
       * -------------------------------------------
       */}
      {deleteModal && (
        <div className="modal">
          <div className="form" style={{ maxWidth: 450 }}>
            <h3>🗑️ Delete Student</h3>
            <p style={{ margin: "16px 0", fontSize: 15, color: "var(--text)" }}>
              Are you sure you want to delete{" "}
              <strong>{deleteModal.name}</strong>? This action cannot be undone.
            </p>
            <div className="form-actions">
              <button
                type="button"
                className="btn btn-danger"
                onClick={confirmDelete}
                style={{ flex: 1 }}
              >
                Delete
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setDeleteModal(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FAB - Add Student Button */}
      <FAB />
    </div>
  );
}
