import Link from "next/link";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function PrescriptionsPage() {
  const session = await getSession();
  if (!session) return null;

  const prescriptions = await prisma.prescription.findMany({
    where: { patientId: session.id },
    include: { doctor: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Prescriptions</h1>
          <p className="text-slate-600">Medicines and dosage details prescribed by your doctors</p>
        </div>
        <Link href="/patient/lab-reports" className="btn-primary">
          Next: Lab Reports →
        </Link>
      </div>

      {prescriptions.length === 0 ? (
        <div className="card text-center text-slate-500">No prescriptions on file.</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {prescriptions.map((rx) => (
            <article key={rx.id} className="card">
              <div className="flex items-start justify-between">
                <h2 className="text-lg font-semibold">{rx.medicine}</h2>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    rx.active ? "bg-green-100 text-green-800" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {rx.active ? "Active" : "Completed"}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-500">Prescribed by Dr. {rx.doctor.name}</p>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-slate-400">Dosage</dt>
                  <dd className="font-medium">{rx.dosage}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Frequency</dt>
                  <dd className="font-medium">{rx.frequency}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Duration</dt>
                  <dd className="font-medium">{rx.duration}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Start date</dt>
                  <dd className="font-medium">{new Date(rx.startDate).toLocaleDateString()}</dd>
                </div>
              </dl>
              {rx.instructions && (
                <p className="mt-3 rounded-lg bg-slate-50 p-2 text-sm text-slate-600">
                  {rx.instructions}
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
