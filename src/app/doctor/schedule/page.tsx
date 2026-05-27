import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function DoctorSchedulePage() {
  const session = await getSession();
  if (!session) return null;

  const schedule = await prisma.appointment.findMany({
    where: { doctorId: session.id, status: "SCHEDULED" },
    include: { patient: { select: { name: true } } },
    orderBy: { dateTime: "asc" },
  });

  const byDate = schedule.reduce<Record<string, typeof schedule>>((acc, appt) => {
    const key = new Date(appt.dateTime).toLocaleDateString();
    if (!acc[key]) acc[key] = [];
    acc[key].push(appt);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Doctor Schedule</h1>
      <p className="text-slate-600">Your upcoming appointment schedule</p>

      {Object.keys(byDate).length === 0 ? (
        <div className="card text-slate-500">No scheduled appointments.</div>
      ) : (
        Object.entries(byDate).map(([date, appts]) => (
          <section key={date} className="card">
            <h2 className="font-semibold text-primary-700">{date}</h2>
            <ul className="mt-3 space-y-2">
              {appts.map((a) => (
                <li key={a.id} className="flex justify-between rounded-lg bg-slate-50 p-3 text-sm">
                  <span>
                    {new Date(a.dateTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}{" "}
                    — {a.patient.name}
                  </span>
                  <span className="text-slate-500">{a.reason || "Visit"}</span>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
