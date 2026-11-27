"use client";

import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BookNotFound() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-xl rounded-3xl border border-base-border bg-base-surface p-8 text-center shadow-lg animate-in fade-in duration-500 sm:p-10">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft text-primary">
          <BookOpen className="h-5 w-5" />
        </div>
        <h1 className="mt-5 font-serif text-2xl font-bold text-ink">Book not found</h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          This edition may have been moved or removed from the catalog.
        </p>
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
