"use client";

import { useEffect, useState } from "react";
import { Alert } from "@/components/ui/Alert";

type Profile = {
  name: string;
  email: string;
  phone: string;
  address: string;
  dateOfBirth: string;
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", address: "", dateOfBirth: "" });
  const [passwords, setPasswords] = useState({ current: "", new: "", confirm: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"details" | "password">("details");

  useEffect(() => {
    fetch("/api/profile")
      .then((r) => r.json())
      .then((data) => {
        setProfile(data);
        setForm({
          name: data.name || "",
          phone: data.phone || "",
          address: data.address || "",
          dateOfBirth: data.dateOfBirth ? data.dateOfBirth.slice(0, 10) : "",
        });
      });
  }, []);

  async function saveDetails(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    setError("");
    const res = await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) setError(data.error);
    else setMessage("Profile updated successfully");
  }

  async function changePassword(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    setError("");
    if (passwords.new !== passwords.confirm) {
      setError("New passwords do not match");
      return;
    }
    const res = await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        currentPassword: passwords.current,
        newPassword: passwords.new,
      }),
    });
    const data = await res.json();
    if (!res.ok) setError(data.error);
    else {
      setMessage("Password changed successfully");
      setPasswords({ current: "", new: "", confirm: "" });
    }
  }

  if (!profile) return <p>Loading...</p>;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Profile</h1>
      <p className="text-slate-600">Update personal details and change password</p>

      {message && <Alert type="success" message={message} />}
      {error && <Alert message={error} />}

      <div className="flex gap-2 border-b border-slate-200">
        {(["details", "password"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium ${
              tab === t ? "border-b-2 border-primary-600 text-primary-600" : "text-slate-500"
            }`}
          >
            {t === "details" ? "Personal Details" : "Change Password"}
          </button>
        ))}
      </div>

      {tab === "details" ? (
        <form onSubmit={saveDetails} className="card space-y-4">
          <div>
            <label className="label">Email</label>
            <input className="input-field bg-slate-50" disabled value={profile.email} />
          </div>
          <div>
            <label className="label">Full name</label>
            <input
              className="input-field"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Phone</label>
            <input
              className="input-field"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Address</label>
            <input
              className="input-field"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Date of birth</label>
            <input
              type="date"
              className="input-field"
              value={form.dateOfBirth}
              onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
            />
          </div>
          <button type="submit" className="btn-primary">
            Save changes
          </button>
        </form>
      ) : (
        <form onSubmit={changePassword} className="card space-y-4">
          <div>
            <label className="label">Current password</label>
            <input
              type="password"
              className="input-field"
              required
              value={passwords.current}
              onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
            />
          </div>
          <div>
            <label className="label">New password</label>
            <input
              type="password"
              className="input-field"
              required
              minLength={8}
              value={passwords.new}
              onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Confirm new password</label>
            <input
              type="password"
              className="input-field"
              required
              value={passwords.confirm}
              onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
            />
          </div>
          <button type="submit" className="btn-primary">
            Update password
          </button>
        </form>
      )}
    </div>
  );
}
