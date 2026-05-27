import Link from "next/link";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function AppointmentHistoryPage() {
  const session = await getSession();
  if (!session) return null;

  const appointments = await prisma.appointment.findMany({
    where: { patientId: session.id },
    include: { doctor: { select: { name: true, specialty: true } } },
    orderBy: { dateTime: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Appointment History</h1>
          <p className="text-slate-600">Past and upcoming appointments</p>
        </div>
        <Link href="/patient/appointments/book" className="btn-primary">
          Book new
        </Link>
      </div>

      {appointments.length === 0 ? (
        <div className="card text-center text-slate-500">No appointments yet.</div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3">Doctor</th>
                <th className="px-4 py-3">Date & Time</th>
                <th className="px-4 py-3">Reason</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a) => (
                <tr key={a.id} className="border-b last:border-0">
                  <td className="px-4 py-3 font-medium">
                    Dr. {a.doctor.name}
                    <span className="block text-xs text-slate-500">{a.doctor.specialty}</span>
                  </td>
                  <td className="px-4 py-3">{new Date(a.dateTime).toLocaleString()}</td>
                  <td className="px-4 py-3">{a.reason || "—"}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={a.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    SCHEDULED: "bg-blue-100 text-blue-800",
    COMPLETED: "bg-green-100 text-green-800",
    CANCELLED: "bg-red-100 text-red-800",
  };
  return (
    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${styles[status] || ""}`}>
      {status}
    </span>
  );
}
