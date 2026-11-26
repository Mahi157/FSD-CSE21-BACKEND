import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const emptyForm = { name: "", email: "", course: "" };
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState("");
  const [error, setError] = useState("");

  async function loadStudents() {
    const response = await fetch("/api/students");
    if (!response.ok) throw new Error("Could not load student records");
    setStudents(await response.json());
  }

  useEffect(() => {
    loadStudents().catch((loadError) => setError(loadError.message));
  }, []);

  async function saveStudent(event) {
    event.preventDefault();
    setError("");
    try {
      const response = await fetch(
        editingId ? `/api/students/${editingId}` : "/api/students",
        {
          method: editingId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        },
      );
      const result = response.status === 204 ? null : await response.json();
      if (!response.ok) throw new Error(result?.message || "Could not save student");
      setForm(emptyForm);
      setEditingId("");
      await loadStudents();
    } catch (saveError) {
      setError(saveError.message);
    }
  }

  function editStudent(student) {
    setEditingId(student._id);
    setForm({
      name: student.name,
      email: student.email,
      course: student.course,
    });
  }

  async function deleteStudent(id) {
    setError("");
    try {
      const response = await fetch(`/api/students/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Could not delete student");
      await loadStudents();
    } catch (deleteError) {
      setError(deleteError.message);
    }
  }

  return (
    <main>
      <h1>Student Management System</h1>
      <form onSubmit={saveStudent}>
        <label>
          Name
          <input
            required
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
          />
        </label>
        <label>
          Email
          <input
            required
            type="email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
          />
        </label>
        <label>
          Course
          <input
            required
            value={form.course}
            onChange={(event) => setForm({ ...form, course: event.target.value })}
          />
        </label>
        <button type="submit">{editingId ? "Update student" : "Add student"}</button>
        {editingId && (
          <button
            type="button"
            onClick={() => {
              setEditingId("");
              setForm(emptyForm);
            }}
          >
            Cancel
          </button>
        )}
      </form>
      {error && <p role="alert">{error}</p>}
      <ul>
        {students.map((student) => (
          <li key={student._id}>
            <strong>{student.name}</strong> — {student.email} — {student.course}
            <button type="button" onClick={() => editStudent(student)}>
              Edit
            </button>
            <button type="button" onClick={() => deleteStudent(student._id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
