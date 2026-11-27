"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  HelpCircle,
  Library,
  Search,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "All",
  "Borrowing & Limits",
  "Returns & Fines",
  "Account & Verification",
] as const;

type CategoryFilter = (typeof CATEGORIES)[number];
type FaqCategory = Exclude<CategoryFilter, "All">;

interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    category: "Borrowing & Limits",
    question: "How many books can I borrow at once?",
    answer:
      "Each student can borrow up to 3 books at a time. Once a copy is returned and marked complete, you are free to place another request from the catalog.",
  },
  {
    id: "faq-2",
    category: "Borrowing & Limits",
    question: "How long is the standard loan period?",
    answer:
      "The standard loan period is 14 days from the date the librarian issues the book. Your exact due date appears on the borrowed-books page as soon as the request is approved.",
  },
  {
    id: "faq-3",
    category: "Borrowing & Limits",
    question: "How do I request a book online?",
    answer:
      "Search for the title in the catalog, check the available copy count, and select Request to Borrow Book. A librarian reviews the request, confirms the copy, and prepares it for desk pickup.",
  },
  {
    id: "faq-4",
    category: "Borrowing & Limits",
    question: "Can I renew a book or cancel a pending request?",
    answer:
      "A pending request can be cancelled from your requests page while it is still awaiting approval. For an issued book, contact the issue desk before the due date to ask about a renewal.",
  },
  {
    id: "faq-5",
    category: "Returns & Fines",
    question: "What is the late fine policy?",
    answer:
      "Late returns are charged at BDT 10/day for each overdue book. The fine is calculated automatically from the due date until the book is returned.",
  },
  {
    id: "faq-6",
    category: "Returns & Fines",
    question: "Where do I pay my fines?",
    answer:
      "Your fines section shows the exact amount owed. Pay it at the Central Library Desk and the librarian will mark the fine as paid in your record.",
  },
  {
    id: "faq-7",
    category: "Returns & Fines",
    question: "What should I do if a book is lost or damaged?",
    answer:
      "Report a lost or damaged copy to the librarian immediately. The desk will record the issue and explain the replacement or assessment required for that edition.",
  },
  {
    id: "faq-8",
    category: "Returns & Fines",
    question: "Can I return a book before the due date?",
    answer:
      "Yes. Bring the book to the issue desk during library hours and the librarian will mark it returned. Your dashboard and fine status update as soon as it is processed.",
  },
  {
    id: "faq-9",
    category: "Account & Verification",
    question: "How do I create a library account?",
    answer:
      "Select Register, enter your student ID, name, email, and department, then confirm your identity at the library desk during verification.",
  },
  {
    id: "faq-10",
    category: "Account & Verification",
    question: "What do I need to collect an approved book?",
    answer:
      "Bring your student ID and your request reference to the issue desk. The librarian verifies your account, scans the copy, and records the issue date.",
  },
];

export default function FaqPage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] =
    useState<CategoryFilter>("All");
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory =
      activeCategory === "All" || faq.category === activeCategory;
    const searchableText =
      `${faq.question} ${faq.answer} ${faq.category}`.toLowerCase();
    return matchesCategory && searchableText.includes(normalizedQuery);
  });

  return (
    <div className="flex min-w-0 flex-col overflow-hidden">
      <section className="relative isolate overflow-hidden bg-ink text-base/95">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/30 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5">
            <HelpCircle className="h-3.5 w-3.5 text-accent" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
              Student support
            </p>
          </div>

          <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.1] text-base/100 sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-base/70 sm:text-[1rem]">
            Quick answers about borrowing limits, due dates, fines, and desk
            verification — written for LibraryHub students.
          </p>

          <div className="relative mt-7 max-w-2xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-base/60" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions, rules, or keywords..."
              aria-label="Search frequently asked questions"
              className="h-12 cursor-pointer border-base/20 bg-base/10 pl-11 text-sm text-base/100 placeholder:text-base/55 focus-visible:ring-accent/40"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2.5">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  isActive
                    ? "border-primary bg-primary text-base/100 shadow-md shadow-primary/20"
                    : "border-base-border bg-base-surface text-ink hover:border-primary/40 hover:bg-primary-soft/60"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p
          aria-live="polite"
          className="mt-5 text-xs font-medium text-ink-muted"
        >
          Showing {filteredFaqs.length} of {FAQS.length} questions
        </p>

        {filteredFaqs.length > 0 ? (
          <div className="mt-5 space-y-4">
            {filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              const panelId = `faq-answer-${faq.id}`;

              return (
                <div
                  key={faq.id}
                  className={cn(
                    "overflow-hidden rounded-2xl border bg-base-surface transition-all duration-300",
                    isOpen
                      ? "border-primary/40 shadow-md shadow-primary/10"
                      : "border-base-border hover:border-primary/30"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-300 hover:bg-primary-soft/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:px-6"
                  >
                    <span className="min-w-0">
                      <Badge
                        variant="accent"
                        className="px-2 py-0.5 text-[10px]"
                      >
                        {faq.category}
                      </Badge>
                      <span className="mt-2 block font-serif text-lg font-bold leading-snug text-ink sm:text-xl">
                        {faq.question}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300",
                        isOpen
                          ? "rotate-180 bg-primary text-base/100"
                          : "bg-primary-soft text-primary"
                      )}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>

                  <div
                    id={panelId}
                    className={cn(
                      "grid transition-all duration-300 ease-out",
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-7 text-ink-muted sm:px-6 sm:pb-6">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-5 rounded-2xl border border-base-border bg-base-surface p-8 text-center">
            <p className="font-serif text-xl font-bold text-ink">
              No matching questions
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              Try another keyword or switch back to all categories.
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setQuery("");
                setActiveCategory("All");
              }}
              className="mt-5 cursor-pointer transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.99]"
            >
              Clear filters
            </Button>
          </div>
        )}
      </section>

      <section className="mx-auto w-full max-w-5xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-10 text-base/95 sm:px-10 sm:py-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-primary/30 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
          />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-ink">
                <Library className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                  Still have questions?
                </p>
                <h2 className="mt-2 font-serif text-2xl font-bold leading-tight text-base/100">
                  Visit the Central Library Desk
                </h2>
                <p className="mt-2 max-w-xl text-sm text-base/65">
                  Our librarians can verify your account, explain a fine, or
                  help you find the right edition on the shelf.
                </p>
              </div>
            </div>
            <Button
              asChild
              variant="accent"
              size="lg"
              className="w-full cursor-pointer gap-2 transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.99] sm:w-auto"
            >
              <Link href="/books" className="cursor-pointer">
                Explore books <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
