"use client";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { useAuth } from "@/providers/app-providers";

const LINKS = [
  { href: "/student", label: "Dashboard Overview" },
  { href: "/student/requests", label: "My Requests" },
  { href: "/student/borrowed", label: "Active Borrows" },
  { href: "/student/history", label: "Borrow History" },
  { href: "/student/fines", label: "Fines & Dues" },
  { href: "/student/profile", label: "Profile & Alerts" },
];

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  return (
    <DashboardShell
      roleTitle="Student Portal"
      userName={user?.name || "Md. Abdul Mokim (802810)"}
      links={LINKS}
    >
      {children}
    </DashboardShell>
  );
}
