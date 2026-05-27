import { prisma } from "@/lib/prisma";

export default async function AdminReportsPage() {
  const reports = await prisma.systemReport.findMany({
    orderBy: { reportDate: "desc" },
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Reports Management</h1>
      <p className="text-slate-600">View system reports and analytics</p>

      {reports.length === 0 ? (
        <div className="card text-slate-500">No reports available.</div>
      ) : (
        <div className="space-y-4">
          {reports.map((r) => (
            <article key={r.id} className="card">
              <div className="flex justify-between">
                <h2 className="text-lg font-semibold">{r.title}</h2>
                <span className="text-sm text-slate-500">
                  {new Date(r.reportDate).toLocaleDateString()}
                </span>
              </div>
              <p className="mt-2 text-slate-600">{r.description}</p>
              {r.data && (
                <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-50 p-3 text-xs">
                  {JSON.stringify(JSON.parse(r.data), null, 2)}
                </pre>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
