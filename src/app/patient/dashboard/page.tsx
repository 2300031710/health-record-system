import Link from "next/link";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function PatientDashboardPage() {
  const session = await getSession();
  if (!session) return null;

  const [recentRecords, appointments, notifications] = await Promise.all([
    prisma.medicalRecord.findMany({
      where: { patientId: session.id },
      include: { doctor: { select: { name: true } } },
      orderBy: { visitDate: "desc" },
      take: 3,
    }),
    prisma.appointment.findMany({
      where: { patientId: session.id, status: "SCHEDULED" },
      include: { doctor: { select: { name: true, specialty: true } } },
      orderBy: { dateTime: "asc" },
      take: 5,
    }),
    prisma.notification.findMany({
      where: { userId: session.id, read: false },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Welcome, {session.name}</h1>
        <p className="mt-1 text-slate-600">Your health overview at a glance</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Link href="/patient/medical-records" className="card transition hover:border-primary-300 hover:shadow-md">
          <p className="text-sm text-slate-500">Medical Records</p>
          <p className="mt-1 text-2xl font-bold text-primary-600">View →</p>
        </Link>
        <Link href="/patient/prescriptions" className="card transition hover:border-primary-300 hover:shadow-md">
          <p className="text-sm text-slate-500">Prescriptions</p>
          <p className="mt-1 text-2xl font-bold text-primary-600">View →</p>
        </Link>
        <Link href="/patient/lab-reports" className="card transition hover:border-primary-300 hover:shadow-md">
          <p className="text-sm text-slate-500">Lab Reports</p>
          <p className="mt-1 text-2xl font-bold text-primary-600">View →</p>
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <section className="card">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Recent Records</h2>
            <Link href="/patient/medical-records" className="text-sm text-primary-600 hover:underline">
              View all
            </Link>
          </div>
          {recentRecords.length === 0 ? (
            <p className="text-sm text-slate-500">No medical records yet.</p>
          ) : (
            <ul className="space-y-3">
              {recentRecords.map((r) => (
                <li key={r.id} className="rounded-lg border border-slate-100 p-3">
                  <p className="font-medium">{r.diagnosis}</p>
                  <p className="text-sm text-slate-500">
                    Dr. {r.doctor.name} · {new Date(r.visitDate).toLocaleDateString()}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Upcoming Appointments</h2>
            <Link href="/patient/appointments/book" className="text-sm text-primary-600 hover:underline">
              Book new
            </Link>
          </div>
          {appointments.length === 0 ? (
            <p className="text-sm text-slate-500">No upcoming appointments.</p>
          ) : (
            <ul className="space-y-3">
              {appointments.map((a) => (
                <li key={a.id} className="rounded-lg border border-slate-100 p-3">
                  <p className="font-medium">Dr. {a.doctor.name}</p>
                  <p className="text-sm text-slate-500">
                    {new Date(a.dateTime).toLocaleString()} · {a.reason || "General visit"}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {notifications.length > 0 && (
        <section className="card">
          <h2 className="mb-4 text-lg font-semibold">Alerts</h2>
          <ul className="space-y-2">
            {notifications.map((n) => (
              <li key={n.id} className="flex gap-3 rounded-lg bg-slate-50 p-3 text-sm">
                <span>{n.type === "APPOINTMENT" ? "📅" : "💊"}</span>
                <div>
                  <p className="font-medium">{n.title}</p>
                  <p className="text-slate-600">{n.message}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link href="/patient/notifications" className="mt-3 inline-block text-sm text-primary-600">
            View all notifications
          </Link>
        </section>
      )}
    </div>
  );
}
