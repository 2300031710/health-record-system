import Link from "next/link";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function LabReportsPage() {
  const session = await getSession();
  if (!session) return null;

  const reports = await prisma.labReport.findMany({
    where: { patientId: session.id },
    include: { doctor: { select: { name: true } } },
    orderBy: { reportDate: "desc" },
  });

  const bloodTests = reports.filter((r) => r.reportType.toLowerCase().includes("blood"));
  const scans = reports.filter((r) => !r.reportType.toLowerCase().includes("blood"));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Lab Reports</h1>
        <p className="text-slate-600">Blood test reports and scan results</p>
      </div>

      <ReportSection title="Blood Test Reports" reports={bloodTests} />
      <ReportSection title="Scan Reports" reports={scans} />

      <div className="flex gap-3">
        <Link href="/patient/dashboard" className="btn-secondary">
          ← Back to Dashboard
        </Link>
        <Link href="/patient/appointments/book" className="btn-primary">
          Book Appointment
        </Link>
      </div>
    </div>
  );
}

function ReportSection({
  title,
  reports,
}: {
  title: string;
  reports: {
    id: string;
    title: string;
    reportType: string;
    results: string;
    reportDate: Date;
    doctor: { name: string } | null;
  }[];
}) {
  return (
    <section>
      <h2 className="mb-4 text-lg font-semibold">{title}</h2>
      {reports.length === 0 ? (
        <p className="text-sm text-slate-500">No reports in this category.</p>
      ) : (
        <div className="space-y-4">
          {reports.map((r) => (
            <article key={r.id} className="card">
              <div className="flex justify-between">
                <h3 className="font-semibold">{r.title}</h3>
                <span className="text-sm text-slate-500">{r.reportType}</span>
              </div>
              <p className="mt-1 text-sm text-slate-500">
                {new Date(r.reportDate).toLocaleDateString()}
                {r.doctor && ` · Dr. ${r.doctor.name}`}
              </p>
              <p className="mt-3 whitespace-pre-wrap text-slate-700">{r.results}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
