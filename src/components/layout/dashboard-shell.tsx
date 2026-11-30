"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";

export interface SidebarLink {
  href: string;
  label: string;
}

interface DashboardShellProps {
  roleTitle: string;
  userName: string;
  links: SidebarLink[];
  children: ReactNode;
}

export function DashboardShell({
  roleTitle,
  userName,
  links,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <div className="rounded-2xl border border-base-border bg-base-surface p-5">
            <div className="border-b border-base-border pb-4">
              <Badge variant="accent">{roleTitle}</Badge>
              <h2 className="mt-2 font-serif text-lg font-bold text-ink">
                {userName}
              </h2>
            </div>

            <nav className="mt-4 flex flex-row gap-1.5 overflow-x-auto lg:flex-col">
              {links.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`whitespace-nowrap rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-primary text-on-primary"
                        : "text-ink-muted hover:bg-primary-soft/60 hover:text-ink"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>

        <div className="lg:col-span-9">{children}</div>
      </div>
    </div>
  );
}
