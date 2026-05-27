import { prisma } from "@/lib/prisma";

export default async function AdminDashboardPage() {
  const [patients, doctors, appointments, reports] = await Promise.all([
    prisma.user.count({ where: { role: "PATIENT" } }),
    prisma.user.count({ where: { role: "DOCTOR" } }),
    prisma.appointment.count(),
    prisma.systemReport.count(),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-slate-600">System overview and management</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Patients" value={patients} />
        <StatCard label="Total Doctors" value={doctors} />
        <StatCard label="Appointments" value={appointments} />
        <StatCard label="System Reports" value={reports} />
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="card">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 text-3xl font-bold text-primary-600">{value}</p>
    </div>
  );
}
