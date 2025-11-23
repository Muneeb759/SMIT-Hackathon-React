import React from "react";

export default function StudentTable({ students, loading, onEdit, onDelete }) {
  if (loading) return <div>Loading...</div>;
  if (!students || students.length === 0) return <div>No students found.</div>;

  return (
    <table className="students">
      <thead>
        <tr>
          <th>ID</th><th>Name</th><th>Age</th><th>Grade</th><th>GPA</th><th>Notes</th><th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {students.map(s => (
          <tr key={s.student_id}>
            <td>{s.student_id}</td>
            <td>{s.name}</td>
            <td>{s.age}</td>
            <td>{s.grade}</td>
            <td>{s.gpa}</td>
            <td>{s.notes}</td>
            <td>
              <button className="btn btn-ghost" onClick={() => onEdit(s)}>Edit</button>
              <button className="btn btn-danger" onClick={() => onDelete(s.student_id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
