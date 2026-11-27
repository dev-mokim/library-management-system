"use client";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { useAuth } from "@/providers/app-providers";

const LINKS = [
  { href: "/librarian", label: "Desk Overview" },
  { href: "/librarian/requests", label: "Borrow Requests" },
  { href: "/librarian/issue", label: "Issue Book" },
  { href: "/librarian/return", label: "Return Book" },
  { href: "/librarian/overdue", label: "Overdue List" },
  { href: "/librarian/fines", label: "Fine Collection" },
  { href: "/librarian/inventory", label: "Book Stock" },
];

export default function LibrarianLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  return (
    <DashboardShell
      roleTitle="Librarian Desk"
      userName={user?.name || "Diba Rahman"}
      links={LINKS}
    >
      {children}
    </DashboardShell>
  );
}
