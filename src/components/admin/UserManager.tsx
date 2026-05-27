"use client";

import { useEffect, useState } from "react";
import { Alert } from "@/components/ui/Alert";

type User = { id: string; name: string; email: string; phone: string | null; specialty?: string | null };

export function UserManager({ role, title }: { role: "PATIENT" | "DOCTOR"; title: string }) {
  const [users, setUsers] = useState<User[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "password123",
    phone: "",
    specialty: "",
  });

  async function load() {
    const res = await fetch(`/api/admin/users/list?role=${role}`);
    setUsers(await res.json());
  }

  useEffect(() => {
    load();
  }, [role]);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, role }),
    });
    const data = await res.json();
    if (!res.ok) setError(data.error);
    else {
      setMessage(`${role === "PATIENT" ? "Patient" : "Doctor"} added`);
      setShowForm(false);
      load();
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this user? This cannot be undone.")) return;
    await fetch(`/api/admin/users?id=${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{title}</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? "Cancel" : `Add ${role === "PATIENT" ? "Patient" : "Doctor"}`}
        </button>
      </div>

      {message && <Alert type="success" message={message} />}
      {error && <Alert message={error} />}

      {showForm && (
        <form onSubmit={handleAdd} className="card grid gap-4 sm:grid-cols-2">
          <input
            className="input-field"
            placeholder="Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            className="input-field"
            placeholder="Email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            className="input-field"
            placeholder="Password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <input
            className="input-field"
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          {role === "DOCTOR" && (
            <input
              className="input-field sm:col-span-2"
              placeholder="Specialty"
              required
              value={form.specialty}
              onChange={(e) => setForm({ ...form, specialty: e.target.value })}
            />
          )}
          <button type="submit" className="btn-primary sm:col-span-2">
            Save
          </button>
        </form>
      )}

      <div className="overflow-hidden rounded-xl border bg-white">
        <table className="w-full text-sm">
          <thead className="border-b bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left">Name</th>
              <th className="px-4 py-3 text-left">Email</th>
              {role === "DOCTOR" && <th className="px-4 py-3 text-left">Specialty</th>}
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b">
                <td className="px-4 py-3 font-medium">{u.name}</td>
                <td className="px-4 py-3">{u.email}</td>
                {role === "DOCTOR" && <td className="px-4 py-3">{u.specialty || "—"}</td>}
                <td className="px-4 py-3">
                  <button
                    onClick={() => handleDelete(u.id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
