"use client";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { useAuth } from "@/providers/app-providers";

const LINKS = [
  { href: "/admin", label: "Executive Dashboard" },
  { href: "/admin/books", label: "Manage Books" },
  { href: "/admin/books/new", label: "Add New Book" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/users", label: "Users & Roles" },
  { href: "/admin/borrows", label: "All Borrow Records" },
  { href: "/admin/overdue", label: "Overdue Monitor" },
  { href: "/admin/fines", label: "Fine Ledger" },
  { href: "/admin/reports/borrowing", label: "Borrowing Report" },
  { href: "/admin/reports/fines", label: "Financial Report" },
  { href: "/admin/logs", label: "Activity Logs" },
  { href: "/admin/settings", label: "System Settings" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  return (
    <DashboardShell
      roleTitle="Admin Control"
      userName={user?.name || "Ashutosh Roy"}
      links={LINKS}
    >
      {children}
    </DashboardShell>
  );
}
