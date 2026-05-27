import { DashboardShell } from "@/components/layout/DashboardShell";
import { patientNav } from "@/lib/nav";

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell title="Patient Portal" navItems={patientNav}>
      {children}
    </DashboardShell>
  );
}
