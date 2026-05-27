import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { MarkReadButton } from "@/components/notifications/MarkReadButton";

export default async function DoctorNotificationsPage() {
  const session = await getSession();
  if (!session) return null;

  const notifications = await prisma.notification.findMany({
    where: { userId: session.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Notifications</h1>
      <ul className="space-y-3">
        {notifications.map((n) => (
          <li key={n.id} className={`card flex justify-between ${!n.read ? "border-primary-200" : ""}`}>
            <div>
              <p className="font-semibold">{n.title}</p>
              <p className="text-sm text-slate-600">{n.message}</p>
            </div>
            {!n.read && <MarkReadButton id={n.id} />}
          </li>
        ))}
      </ul>
    </div>
  );
}
