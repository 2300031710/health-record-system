import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function DoctorAppointmentsPage() {
  const session = await getSession();
  if (!session) return null;

  const appointments = await prisma.appointment.findMany({
    where: { doctorId: session.id },
    include: { patient: { select: { name: true, email: true, phone: true } } },
    orderBy: { dateTime: "asc" },
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Appointments</h1>
      <div className="overflow-hidden rounded-xl border bg-white">
        <table className="w-full text-sm">
          <thead className="border-b bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left">Patient</th>
              <th className="px-4 py-3 text-left">Date & Time</th>
              <th className="px-4 py-3 text-left">Reason</th>
              <th className="px-4 py-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a) => (
              <tr key={a.id} className="border-b">
                <td className="px-4 py-3">
                  <p className="font-medium">{a.patient.name}</p>
                  <p className="text-xs text-slate-500">{a.patient.email}</p>
                </td>
                <td className="px-4 py-3">{new Date(a.dateTime).toLocaleString()}</td>
                <td className="px-4 py-3">{a.reason || "—"}</td>
                <td className="px-4 py-3">{a.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
