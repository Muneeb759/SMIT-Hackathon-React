import React, { useEffect, useState } from "react";
import StudentForm from "../components/StudentForm";
import { fetchStudents, createStudent, updateStudent, deleteStudent } from "../api";
import StudentTable from "../components/StudentTable";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [editing, setEditing] = useState(null);
  const [filters, setFilters] = useState({
    q: "", grade: "", min_age: "", max_age: "",
    min_gpa: "", max_gpa: ""
  });

  const load = async () => {
    const query = new URLSearchParams(filters).toString();
    const data = await fetchStudents(query);
    setStudents(data);
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (payload) => {
    await createStudent(payload);
    setEditing(null);
    load();
  };

  const handleUpdate = async (id, payload) => {
    await updateStudent(id, payload);
    setEditing(null);
    load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    await deleteStudent(id);
    load();
  };

  return (
    <div className="container">
      <h1 className="title">Students</h1>

      {/* Filters */}
      <div className="controls">
        <input className="input" placeholder="Search"
          value={filters.q}
          onChange={(e)=>setFilters({...filters,q:e.target.value})} />

        <input className="input" placeholder="Grade"
          value={filters.grade}
          onChange={(e)=>setFilters({...filters,grade:e.target.value})} />

        <button className="btn btn-primary" onClick={load}>Apply</button>
        <button className="btn btn-ghost"
          onClick={()=>{setFilters({q:"",grade:""}); load();}}>
          Reset
        </button>

        <button className="btn btn-accent" onClick={()=>setEditing({})}>
          Add Student
        </button>
      </div>

      <StudentTable
        students={students}
        onEdit={setEditing}
        onDelete={handleDelete}
      />

      {editing !== null && (
        <StudentForm
          initial={editing}
          onCancel={() => setEditing(null)}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
        />
      )}
    </div>
  );
}
