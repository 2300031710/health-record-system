import Link from "next/link";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function DoctorDashboardPage() {
  const session = await getSession();
  if (!session) return null;

  const [patientCount, todayAppts, recentRecords] = await Promise.all([
    prisma.user.count({ where: { role: "PATIENT" } }),
    prisma.appointment.count({
      where: {
        doctorId: session.id,
        status: "SCHEDULED",
        dateTime: { gte: new Date(new Date().setHours(0, 0, 0, 0)) },
      },
    }),
    prisma.medicalRecord.findMany({
      where: { doctorId: session.id },
      include: { patient: { select: { name: true } } },
      orderBy: { visitDate: "desc" },
      take: 5,
    }),
  ]);

  const upcoming = await prisma.appointment.findMany({
    where: { doctorId: session.id, status: "SCHEDULED" },
    include: { patient: { select: { name: true } } },
    orderBy: { dateTime: "asc" },
    take: 5,
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Welcome, {session.name}</h1>
        <p className="text-slate-600">Manage patients and monitor their progress</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card">
          <p className="text-sm text-slate-500">Total Patients</p>
          <p className="text-3xl font-bold text-primary-600">{patientCount}</p>
        </div>
        <div className="card">
          <p className="text-sm text-slate-500">Today&apos;s Appointments</p>
          <p className="text-3xl font-bold text-primary-600">{todayAppts}</p>
        </div>
        <Link href="/doctor/records/new" className="card transition hover:border-primary-300">
          <p className="text-sm text-slate-500">Quick action</p>
          <p className="text-lg font-bold text-primary-600">Add Medical Record →</p>
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <section className="card">
          <h2 className="mb-4 text-lg font-semibold">Upcoming Appointments</h2>
          {upcoming.length === 0 ? (
            <p className="text-sm text-slate-500">No upcoming appointments.</p>
          ) : (
            <ul className="space-y-2">
              {upcoming.map((a) => (
                <li key={a.id} className="rounded-lg border p-3 text-sm">
                  <p className="font-medium">{a.patient.name}</p>
                  <p className="text-slate-500">{new Date(a.dateTime).toLocaleString()}</p>
                </li>
              ))}
            </ul>
          )}
          <Link href="/doctor/appointments" className="mt-3 inline-block text-sm text-primary-600">
            View all
          </Link>
        </section>

        <section className="card">
          <h2 className="mb-4 text-lg font-semibold">Recent Records Added</h2>
          <ul className="space-y-2">
            {recentRecords.map((r) => (
              <li key={r.id} className="rounded-lg border p-3 text-sm">
                <p className="font-medium">{r.patient.name}</p>
                <p className="text-slate-500">{r.diagnosis}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
