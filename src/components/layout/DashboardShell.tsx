import { getSession } from "@/lib/auth";
import { Sidebar, NavItem } from "./Sidebar";
import { NotificationBell } from "../notifications/NotificationBell";

export async function DashboardShell({
  title,
  navItems,
  children,
}: {
  title: string;
  navItems: NavItem[];
  children: React.ReactNode;
}) {
  const session = await getSession();

  return (
    <div className="flex min-h-screen">
      <Sidebar title={title} navItems={navItems} />
      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-8 py-4">
          <div />
          <div className="flex items-center gap-4">
            <NotificationBell />
            <div className="text-right">
              <p className="text-sm font-medium text-slate-900">{session?.name}</p>
              <p className="text-xs text-slate-500">{session?.email}</p>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-8">{children}</main>
      </div>
    </div>
  );
}
