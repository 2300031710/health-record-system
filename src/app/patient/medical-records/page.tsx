import Link from "next/link";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function MedicalRecordsPage() {
  const session = await getSession();
  if (!session) return null;

  const records = await prisma.medicalRecord.findMany({
    where: { patientId: session.id },
    include: { doctor: { select: { name: true, specialty: true } } },
    orderBy: { visitDate: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Medical Records</h1>
          <p className="text-slate-600">View your complete health history and diagnosis details</p>
        </div>
        <Link href="/patient/prescriptions" className="btn-primary">
          Next: Prescriptions →
        </Link>
      </div>

      {records.length === 0 ? (
        <div className="card text-center text-slate-500">No medical records on file.</div>
      ) : (
        <div className="space-y-4">
          {records.map((r) => (
            <article key={r.id} className="card">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">{r.diagnosis}</h2>
                  <p className="text-sm text-slate-500">
                    Dr. {r.doctor.name} ({r.doctor.specialty || "General"}) ·{" "}
                    {new Date(r.visitDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <h3 className="text-xs font-semibold uppercase text-slate-400">Treatment</h3>
                  <p className="mt-1 text-slate-700">{r.treatment}</p>
                </div>
                {r.notes && (
                  <div>
                    <h3 className="text-xs font-semibold uppercase text-slate-400">Notes</h3>
                    <p className="mt-1 text-slate-700">{r.notes}</p>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
