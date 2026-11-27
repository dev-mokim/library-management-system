"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  BookOpen,
  BookmarkCheck,
  Check,
  ChevronRight,
  Clock3,
  Copy,
  Hash,
  Info,
  Layers,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuth } from "@/providers/app-providers";
import { libraryService } from "@/services/library.service";

export default function BookDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();
  const [feedback, setFeedback] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [copied, setCopied] = useState(false);

  const { data: book, isLoading } = useQuery({
    queryKey: ["book", id],
    queryFn: () => libraryService.getBookById(id),
  });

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
      const res = await libraryService.createBorrowRequest(book._id);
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
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="animate-in fade-in duration-500">
          <div className="h-4 w-44 animate-pulse rounded bg-base-muted" />
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-5">
              <div className="aspect-[3/4] w-full animate-pulse rounded-2xl border border-base-border bg-base-muted" />
            </div>
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="h-6 w-40 animate-pulse rounded-full bg-base-muted" />
              <div className="h-12 w-full animate-pulse rounded-lg bg-base-muted" />
              <div className="h-5 w-52 animate-pulse rounded bg-base-muted" />
              <div className="h-24 w-full animate-pulse rounded-xl bg-base-muted" />
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div
                    key={n}
                    className="h-20 animate-pulse rounded-xl bg-base-muted"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl rounded-3xl border border-base-border bg-base-surface p-8 text-center shadow-lg animate-in fade-in duration-500 sm:p-10">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft text-primary">
            <BookOpen className="h-5 w-5" />
          </div>
          <h1 className="mt-5 font-serif text-2xl font-bold text-ink">
            Book not found
          </h1>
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

  const isAvailable = book.availableCopies > 0;
  const hasCover = Boolean(book.coverUrl) && !imageFailed;

  const metadata = [
    { label: "ISBN", value: book.isbn, icon: Hash },
    { label: "Shelf Location", value: book.shelfNumber, icon: MapPin },
    { label: "Publisher", value: book.publisher || "Academic Press", icon: Layers },
    {
      label: "Published Year",
      value: book.publishedYear ? String(book.publishedYear) : "N/A",
      icon: BookOpen,
    },
    { label: "Total Copies", value: `${book.totalCopies} copies`, icon: BookmarkCheck },
    { label: "Loan Period", value: "14 Days", icon: Clock3 },
  ];

  const actionLabel = !isAvailable
    ? "Out of Stock"
    : !user
      ? "Login as Student to Borrow"
      : submitting
        ? "Submitting Request..."
        : "Request to Borrow Book";

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 border-b border-base-border pb-6 sm:flex-row sm:items-center sm:justify-between">
        <nav aria-label="Breadcrumb" className="min-w-0">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
            <li>
              <Link
                href="/books"
                className="inline-flex cursor-pointer items-center rounded-md px-1 py-0.5 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Books
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li className="max-w-[9rem] truncate sm:max-w-xs">
              {book.category.name}
            </li>
            <li aria-hidden>
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li className="max-w-[10rem] truncate font-medium text-ink sm:max-w-sm">
              {book.title}
            </li>
          </ol>
        </nav>

        <Link
          href="/books"
          className="inline-flex cursor-pointer items-center gap-2 self-start text-sm font-semibold text-primary transition-all duration-300 hover:-translate-x-0.5 hover:text-primary-hover active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Catalog
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div className="group relative rounded-2xl border border-base-border bg-base-surface p-3 shadow-lg sm:p-4">
              <div
                aria-hidden
                className="absolute -left-3 top-8 hidden h-20 w-10 rounded-l-xl border border-r-0 border-base-border bg-accent-soft sm:block"
              />
              <div
                aria-hidden
                className="absolute -right-3 bottom-10 hidden h-24 w-10 rounded-r-xl border border-l-0 border-base-border bg-primary-soft sm:block"
              />

              <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-base-muted">
                {hasCover && book.coverUrl ? (
                  <img
                    src={book.coverUrl}
                    alt={`Cover of ${book.title}`}
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between bg-primary p-7 text-base/95">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-accent">
                        {book.category.name}
                      </p>
                      <h2 className="mt-5 font-serif text-3xl font-bold leading-tight text-base/100 sm:text-4xl">
                        {book.title}
                      </h2>
                    </div>
                    <div className="border-t border-base/20 pt-5">
                      <p className="text-xs uppercase tracking-[0.18em] text-base/65">
                        Author
                      </p>
                      <p className="mt-1 font-serif text-xl text-accent">
                        {book.author}
                      </p>
                    </div>
                  </div>
                )}

                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-base/15"
                />
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-base/20 bg-ink/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-base/95 shadow-lg backdrop-blur-sm">
                  <MapPin className="h-3.5 w-3.5 text-accent" />
                  {book.shelfNumber}
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-base-border bg-base-surface px-4 py-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  {isAvailable && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                  )}
                  <span
                    className={cn(
                      "relative inline-flex h-2.5 w-2.5 rounded-full",
                      isAvailable ? "bg-primary" : "bg-ink-muted"
                    )}
                  />
                </span>
                <span className="truncate text-xs font-medium text-ink-muted">
                  Shelf availability
                </span>
              </div>
              <p className="shrink-0 text-xs font-semibold text-ink">
                {book.availableCopies} of {book.totalCopies} copies
              </p>
            </div>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <div className="animate-in fade-in duration-500">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="accent" className="px-3 py-1 text-[11px]">
                {book.category.name}
              </Badge>
              <Badge
                variant={isAvailable ? "available" : "outline"}
                className="px-3 py-1 text-[11px]"
              >
                {isAvailable
                  ? `${book.availableCopies} copies available`
                  : "Currently unavailable"}
              </Badge>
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

            <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {metadata.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-base-border bg-base-surface p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm"
                >
                  <div className="flex items-center gap-2">
                    <item.icon className="h-4 w-4 shrink-0 text-primary" />
                    <dt className="truncate text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                      {item.label}
                    </dt>
                  </div>
                  <dd className="mt-2 break-words text-sm font-semibold text-ink">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 rounded-2xl border border-base-border bg-base-surface p-5 sm:p-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                    Borrow this edition
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {isAvailable
                      ? "Reserve your copy in one step. The issue desk will verify availability."
                      : "All copies are currently on loan. Please check back soon."}
                  </p>
                </div>

                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                  <Button
                    size="lg"
                    variant={isAvailable ? "primary" : "outline"}
                    disabled={!isAvailable || submitting}
                    onClick={handleBorrowRequest}
                    className="w-full cursor-pointer transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.99] disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:active:scale-100 sm:w-auto"
                  >
                    {actionLabel}
                  </Button>
                  <Button
                    type="button"
                    size="lg"
                    variant="outline"
                    onClick={handleCopyIsbn}
                    aria-live="polite"
                    className="w-full cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 active:scale-[0.99] sm:w-auto"
                  >
                    {copied ? (
                      <Check className="mr-2 h-4 w-4 text-primary" />
                    ) : (
                      <Copy className="mr-2 h-4 w-4" />
                    )}
                    {copied ? "Copied!" : "Copy ISBN"}
                  </Button>
                </div>
              </div>

              {feedback && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-primary/20 bg-primary-soft px-4 py-3 text-sm font-medium text-primary transition-all duration-300 animate-in fade-in slide-in-from-top-2"
                >
                  <Info className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}
            </div>

            <div className="mt-6 rounded-2xl border border-base-border bg-accent-soft/60 p-5">
              <div className="flex items-center gap-2">
                <Info className="h-4 w-4 text-ink" />
                <h2 className="font-serif text-lg font-bold text-ink">
                  Library Borrowing Rules
                </h2>
              </div>
              <ul className="mt-4 grid grid-cols-1 gap-4 text-xs leading-relaxed text-ink-muted sm:grid-cols-3">
                <li className="flex gap-2.5">
                  <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>Standard loan period is 14 days from the issue date.</span>
                </li>
                <li className="flex gap-2.5">
                  <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>Late returns are charged at BDT 10/day per book.</span>
                </li>
                <li className="flex gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>Collect your copy at the desk with student ID verification.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
