"use client";

import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";

export function BookNotFound() {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={0}
      className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div
        data-aos="fade-up"
        data-aos-delay={100}
        className="mx-auto max-w-xl rounded-3xl border border-base-border bg-base-surface p-8 text-center shadow-lg sm:p-10"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft text-primary-text">
          <BookOpen className="h-5 w-5" />
        </div>
        <PageHeader
          title="Book not found"
          description="This edition may have been moved or removed from the catalog."
          titleClassName="mt-5 text-2xl"
          subtitleClassName="mt-2 leading-relaxed"
        />
        <Button
          asChild
          variant="primary"
          className="mt-6 cursor-pointer transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.99]"
        >
          <Link href="/books" className="cursor-pointer">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Catalog
          </Link>
        </Button>
      </div>
    </div>
  );
}
