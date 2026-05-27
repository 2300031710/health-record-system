"use client";

import { useEffect, useState } from "react";
import { Alert } from "@/components/ui/Alert";

type Patient = { id: string; name: string };
export default function DoctorPrescriptionsPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [tab, setTab] = useState<"add" | "update">("add");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [addForm, setAddForm] = useState({
    patientId: "",
    medicine: "",
    dosage: "",
    frequency: "",
    duration: "",
    instructions: "",
  });
  const [updateForm, setUpdateForm] = useState({
    id: "",
    medicine: "",
    dosage: "",
    frequency: "",
    duration: "",
    active: true,
  });
  useEffect(() => {
    fetch("/api/patients")
      .then((r) => r.json())
      .then(setPatients);
  }, []);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/prescriptions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(addForm),
    });
    const data = await res.json();
    if (!res.ok) setError(data.error);
    else {
      setMessage("Prescription added");
      setAddForm({ patientId: "", medicine: "", dosage: "", frequency: "", duration: "", instructions: "" });
    }
  }

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/prescriptions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updateForm),
    });
    const data = await res.json();
    if (!res.ok) setError(data.error);
    else setMessage("Prescription updated");
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Prescription Management</h1>
      {message && <Alert type="success" message={message} />}
      {error && <Alert message={error} />}

      <div className="flex gap-2">
        {(["add", "update"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              tab === t ? "bg-primary-600 text-white" : "bg-slate-100 text-slate-600"
            }`}
          >
            {t === "add" ? "Add Medicine" : "Update Prescription"}
          </button>
        ))}
      </div>

      {tab === "add" ? (
        <form onSubmit={handleAdd} className="card space-y-4">
          <select
            className="input-field"
            required
            value={addForm.patientId}
            onChange={(e) => setAddForm({ ...addForm, patientId: e.target.value })}
          >
            <option value="">Patient</option>
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          <input
            className="input-field"
            placeholder="Medicine"
            required
            value={addForm.medicine}
            onChange={(e) => setAddForm({ ...addForm, medicine: e.target.value })}
          />
          <input
            className="input-field"
            placeholder="Dosage"
            required
            value={addForm.dosage}
            onChange={(e) => setAddForm({ ...addForm, dosage: e.target.value })}
          />
          <input
            className="input-field"
            placeholder="Frequency"
            required
            value={addForm.frequency}
            onChange={(e) => setAddForm({ ...addForm, frequency: e.target.value })}
          />
          <input
            className="input-field"
            placeholder="Duration"
            required
            value={addForm.duration}
            onChange={(e) => setAddForm({ ...addForm, duration: e.target.value })}
          />
          <textarea
            className="input-field"
            placeholder="Instructions"
            value={addForm.instructions}
            onChange={(e) => setAddForm({ ...addForm, instructions: e.target.value })}
          />
          <button type="submit" className="btn-primary">
            Add prescription
          </button>
        </form>
      ) : (
        <form onSubmit={handleUpdate} className="card space-y-4">
          <input
            className="input-field"
            placeholder="Prescription ID"
            required
            value={updateForm.id}
            onChange={(e) => setUpdateForm({ ...updateForm, id: e.target.value })}
          />
          <input
            className="input-field"
            placeholder="Medicine"
            value={updateForm.medicine}
            onChange={(e) => setUpdateForm({ ...updateForm, medicine: e.target.value })}
          />
          <input
            className="input-field"
            placeholder="Dosage"
            value={updateForm.dosage}
            onChange={(e) => setUpdateForm({ ...updateForm, dosage: e.target.value })}
          />
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={updateForm.active}
              onChange={(e) => setUpdateForm({ ...updateForm, active: e.target.checked })}
            />
            Active prescription
          </label>
          <button type="submit" className="btn-primary">
            Update prescription
          </button>
        </form>
      )}
    </div>
  );
}
