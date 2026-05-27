import { DashboardShell } from "@/components/layout/DashboardShell";
import { adminNav } from "@/lib/nav";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell title="Admin Portal" navItems={adminNav}>
      {children}
    </DashboardShell>
  );
}
