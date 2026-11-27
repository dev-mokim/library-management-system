"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { StatusBadge } from "@/components/ui/status-badge";
import { useBook } from "@/hooks/use-books";
import { useCreateBorrowRequest } from "@/hooks/use-borrows";
import { useAuth } from "@/providers/app-providers";
import { BookBreadcrumbs } from "@/features/books/components/book-breadcrumbs";
import { BookCoverShowcase } from "@/features/books/components/book-cover-showcase";
import { BookDetailSkeleton } from "@/features/books/components/book-detail-skeleton";
import { BookMetaGrid } from "@/features/books/components/book-meta-grid";
import { BookNotFound } from "@/features/books/components/book-not-found";
import { BorrowActionPanel } from "@/features/books/components/borrow-action-panel";
import { BorrowingRules } from "@/features/books/components/borrowing-rules";

export function BookDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();
  const [feedback, setFeedback] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const createBorrowRequest = useCreateBorrowRequest();
  const { data: book, isLoading } = useBook(id);

  useEffect(() => {
    setImageFailed(false);
    setFeedback(null);
    setCopied(false);
  }, [id, book?.coverUrl]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleBorrowRequest = async () => {
    if (!user) {
      router.push("/login");
      return;
    }
    if (!book) return;

    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await createBorrowRequest.mutateAsync(book._id);
      setFeedback(res.message);
    } catch {
      setFeedback("We could not submit your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyIsbn = async () => {
    if (!book) return;

    try {
      await navigator.clipboard.writeText(book.isbn);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  if (isLoading) {
    return <BookDetailSkeleton />;
  }

  if (!book) {
    return <BookNotFound />;
  }

  const isAvailable = book.availableCopies > 0;

  const actionLabel = !isAvailable
    ? "Out of Stock"
    : !user
      ? "Login as Student to Borrow"
      : submitting
        ? "Submitting Request..."
        : "Request to Borrow Book";

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={0}
      className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
    >
      <BookBreadcrumbs categoryName={book.category.name} title={book.title} />

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <BookCoverShowcase
          book={book}
          isAvailable={isAvailable}
          imageFailed={imageFailed}
          onImageError={() => setImageFailed(true)}
        />

        <div className="min-w-0 lg:col-span-7">
          <div data-aos="fade-up" data-aos-delay={100}>
            <div className="flex flex-wrap items-center gap-2.5">
              <StatusBadge
                status={book.category.name}
                variant="accent"
                className="px-3 py-1 text-[11px]"
              />
              <StatusBadge
                status={
                  isAvailable
                    ? `${book.availableCopies} copies available`
                    : "Currently unavailable"
                }
                variant={isAvailable ? "available" : "outline"}
                className="px-3 py-1 text-[11px]"
              />
            </div>

            <h1 className="mt-5 break-words font-serif text-3xl font-bold leading-[1.1] text-ink sm:text-4xl lg:text-5xl">
              {book.title}
            </h1>
            <p className="mt-3 text-lg text-ink-muted">
              by <span className="font-medium text-ink">{book.author}</span>
            </p>

            <div className="mt-7 flex items-center gap-3">
              <div className="h-px flex-1 bg-base-border" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent-hover">
                About this edition
              </p>
              <div className="h-px flex-1 bg-base-border" />
            </div>
            <p className="mt-4 text-sm leading-7 text-ink-muted sm:text-[1rem]">
              {book.description ||
                "A standard academic library edition available for student borrowing and reference."}
            </p>

            <BookMetaGrid book={book} />

            <BorrowActionPanel
              isAvailable={isAvailable}
              submitting={submitting}
              feedback={feedback}
              actionLabel={actionLabel}
              copied={copied}
              onBorrow={handleBorrowRequest}
              onCopyIsbn={handleCopyIsbn}
            />

            <BorrowingRules />
          </div>
        </div>
      </div>
    </div>
  );
}
