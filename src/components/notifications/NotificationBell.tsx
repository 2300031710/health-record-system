import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export async function NotificationBell() {
  const session = await getSession();
  if (!session) return null;

  const unread = await prisma.notification.count({
    where: { userId: session.id, read: false },
  });

  const base =
    session.role === "PATIENT"
      ? "/patient"
      : session.role === "DOCTOR"
        ? "/doctor"
        : "/admin";

  return (
    <Link
      href={`${base}/notifications`}
      className="relative rounded-lg p-2 text-slate-600 hover:bg-slate-100"
      title="Notifications"
    >
      <span className="text-xl">🔔</span>
      {unread > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
          {unread > 9 ? "9+" : unread}
        </span>
      )}
    </Link>
  );
}
