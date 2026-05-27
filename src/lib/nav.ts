import { NavItem } from "@/components/layout/Sidebar";

export const patientNav: NavItem[] = [
  { href: "/patient/dashboard", label: "Dashboard", icon: "🏠" },
  { href: "/patient/medical-records", label: "Medical Records", icon: "📋" },
  { href: "/patient/prescriptions", label: "Prescriptions", icon: "💊" },
  { href: "/patient/lab-reports", label: "Lab Reports", icon: "🔬" },
  { href: "/patient/appointments/book", label: "Book Appointment", icon: "📅" },
  { href: "/patient/appointments", label: "Appointment History", icon: "📆" },
  { href: "/patient/profile", label: "Profile", icon: "👤" },
];

export const doctorNav: NavItem[] = [
  { href: "/doctor/dashboard", label: "Dashboard", icon: "🏠" },
  { href: "/doctor/patients", label: "Patient List", icon: "👥" },
  { href: "/doctor/appointments", label: "Appointments", icon: "📅" },
  { href: "/doctor/records/new", label: "Add Medical Record", icon: "📝" },
  { href: "/doctor/prescriptions", label: "Prescriptions", icon: "💊" },
  { href: "/doctor/monitoring", label: "Patient Monitoring", icon: "📊" },
  { href: "/doctor/schedule", label: "My Schedule", icon: "🗓" },
];

export const adminNav: NavItem[] = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "🏠" },
  { href: "/admin/patients", label: "Manage Patients", icon: "👥" },
  { href: "/admin/doctors", label: "Manage Doctors", icon: "🩺" },
  { href: "/admin/reports", label: "System Reports", icon: "📊" },
];
