const BASE = "http://127.0.0.1:8000";

export async function fetchStudents(query = "") {
  const url = `${BASE}/students${query ? "?" + query : ""}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch students");
  return res.json();
}

export async function createStudent(payload) {
  const res = await fetch(`${BASE}/students`, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const err = await res.json().catch(()=>({detail:res.statusText}));
    throw new Error(err.detail || "Create failed");
  }
  return res.json();
}

export async function updateStudent(id, payload) {
  const res = await fetch(`${BASE}/students/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const err = await res.json().catch(()=>({detail:res.statusText}));
    throw new Error(err.detail || "Update failed");
  }
  return res.json();
}

export async function deleteStudent(id) {
  const res = await fetch(`${BASE}/students/${encodeURIComponent(id)}`, {
    method: "DELETE"
  });
  if (res.status !== 204) {
    const err = await res.json().catch(()=>({detail:res.statusText}));
    throw new Error(err.detail || "Delete failed");
  }
  return true;
}
