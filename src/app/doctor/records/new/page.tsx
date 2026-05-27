"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Alert } from "@/components/ui/Alert";

type Patient = { id: string; name: string };

export default function AddMedicalRecordPage() {
  const router = useRouter();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [form, setForm] = useState({
    patientId: "",
    diagnosis: "",
    treatment: "",
    notes: "",
    visitDate: new Date().toISOString().slice(0, 10),
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/patients")
      .then((r) => r.json())
      .then(setPatients);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/medical-records", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) setError(data.error || "Failed");
    else {
      router.push("/doctor/dashboard");
      router.refresh();
    }
    setLoading(false);
  }

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <h1 className="text-2xl font-bold">Add Medical Record</h1>
      <p className="text-slate-600">Add diagnosis and treatment for a patient</p>
      {error && <Alert message={error} />}
      <form onSubmit={handleSubmit} className="card space-y-4">
        <div>
          <label className="label">Patient</label>
          <select
            className="input-field"
            required
            value={form.patientId}
            onChange={(e) => setForm({ ...form, patientId: e.target.value })}
          >
            <option value="">Select patient</option>
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Diagnosis</label>
          <input
            className="input-field"
            required
            value={form.diagnosis}
            onChange={(e) => setForm({ ...form, diagnosis: e.target.value })}
          />
        </div>
        <div>
          <label className="label">Treatment</label>
          <textarea
            className="input-field"
            required
            rows={3}
            value={form.treatment}
            onChange={(e) => setForm({ ...form, treatment: e.target.value })}
          />
        </div>
        <div>
          <label className="label">Notes (optional)</label>
          <textarea
            className="input-field"
            rows={2}
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
        </div>
        <div>
          <label className="label">Visit date</label>
          <input
            type="date"
            className="input-field"
            value={form.visitDate}
            onChange={(e) => setForm({ ...form, visitDate: e.target.value })}
          />
        </div>
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? "Saving..." : "Save record"}
        </button>
      </form>
    </div>
  );
}
