import type { ReactNode } from "react";
import { PageHeader } from "@/components/shared/page-header";

interface AuthCardProps {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}

export function AuthCard({ eyebrow, title, description, children }: AuthCardProps) {
  return (
    <div
      data-aos="fade-up"
      className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-center px-4 py-12"
    >
      <div className="rounded-2xl border border-base-border bg-base-surface p-8 shadow-sm">
        <PageHeader
          eyebrow={eyebrow}
          title={title}
          description={description}
          titleClassName="mt-1"
        />

        {children}
      </div>
    </div>
  );
}
