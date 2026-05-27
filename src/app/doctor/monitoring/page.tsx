import Link from "next/link";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function PatientMonitoringPage({
  searchParams,
}: {
  searchParams: { patientId?: string };
}) {
  const session = await getSession();
  if (!session) return null;

  const patientId = searchParams.patientId;

  if (!patientId) {
    const patients = await prisma.user.findMany({
      where: { role: "PATIENT" },
      select: { id: true, name: true },
    });
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Patient Monitoring</h1>
        <p className="text-slate-600">Select a patient to view their progress</p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {patients.map((p) => (
            <li key={p.id}>
              <Link
                href={`/doctor/monitoring?patientId=${p.id}`}
                className="card block hover:border-primary-300"
              >
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const patient = await prisma.user.findUnique({
    where: { id: patientId, role: "PATIENT" },
  });
  if (!patient) {
    return <p className="text-red-600">Patient not found.</p>;
  }

  const [records, prescriptions, labs] = await Promise.all([
    prisma.medicalRecord.findMany({
      where: { patientId },
      include: { doctor: { select: { name: true } } },
      orderBy: { visitDate: "desc" },
    }),
    prisma.prescription.findMany({
      where: { patientId },
      orderBy: { createdAt: "desc" },
    }),
    prisma.labReport.findMany({
      where: { patientId },
      orderBy: { reportDate: "desc" },
    }),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <Link href="/doctor/monitoring" className="text-sm text-primary-600">
          ← All patients
        </Link>
        <h1 className="mt-2 text-2xl font-bold">{patient.name}</h1>
        <p className="text-slate-600">Progress overview</p>
      </div>

      <section className="card">
        <h2 className="font-semibold">Medical History ({records.length})</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {records.map((r) => (
            <li key={r.id} className="border-b pb-2">
              <strong>{r.diagnosis}</strong> — {r.treatment}
              <span className="block text-slate-500">
                {new Date(r.visitDate).toLocaleDateString()} · Dr. {r.doctor.name}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2 className="font-semibold">Active Prescriptions</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {prescriptions.filter((p) => p.active).map((rx) => (
            <li key={rx.id}>
              {rx.medicine} {rx.dosage} — {rx.frequency}
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2 className="font-semibold">Lab Reports ({labs.length})</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {labs.map((l) => (
            <li key={l.id}>
              {l.title} ({l.reportType}) — {new Date(l.reportDate).toLocaleDateString()}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
