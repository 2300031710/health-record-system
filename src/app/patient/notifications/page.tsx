import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { MarkReadButton } from "@/components/notifications/MarkReadButton";

export default async function PatientNotificationsPage() {
  const session = await getSession();
  if (!session) return null;

  const notifications = await prisma.notification.findMany({
    where: { userId: session.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Notifications</h1>
      <p className="text-slate-600">Appointment alerts and prescription reminders</p>

      {notifications.length === 0 ? (
        <div className="card text-slate-500">No notifications.</div>
      ) : (
        <ul className="space-y-3">
          {notifications.map((n) => (
            <li
              key={n.id}
              className={`card flex items-start justify-between gap-4 ${!n.read ? "border-primary-200 bg-primary-50/30" : ""}`}
            >
              <div className="flex gap-3">
                <span className="text-2xl">
                  {n.type === "APPOINTMENT" ? "📅" : n.type === "PRESCRIPTION" ? "💊" : "ℹ️"}
                </span>
                <div>
                  <p className="font-semibold">{n.title}</p>
                  <p className="text-sm text-slate-600">{n.message}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    {new Date(n.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
              {!n.read && <MarkReadButton id={n.id} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
