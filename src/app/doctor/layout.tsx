import { DashboardShell } from "@/components/layout/DashboardShell";
import { doctorNav } from "@/lib/nav";

export default function DoctorLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell title="Doctor Portal" navItems={doctorNav}>
      {children}
    </DashboardShell>
  );
}
