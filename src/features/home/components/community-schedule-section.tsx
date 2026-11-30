"use client";

import Link from "next/link";
import { ArrowRight, Check, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ReaderReview {
  quote: string;
  book: string;
  name: string;
  initials: string;
  meta: string;
}

const REVIEWS: ReaderReview[] = [
  {
    quote:
      "I reserved Clean Code before our software engineering exam and collected it on the first day. No queue, no guesswork.",
    book: "Clean Code",
    name: "Md. Abdul Mokim",
    initials: "AM",
    meta: "CST · 6th Semester",
  },
  {
    quote:
      "Sapiens was on my watch list for months. The library alert told me the copy was back, and I picked it up after class.",
    book: "Sapiens",
    name: "Nusrat Jahan",
    initials: "NJ",
    meta: "English · 4th Semester",
  },
  {
    quote:
      "The catalogue made it easy to find Introduction to Algorithms on the RR shelf. The whole group used it for our lab viva.",
    book: "Introduction to Algorithms",
    name: "Rahim Uddin",
    initials: "RU",
    meta: "CSE · 5th Semester",
  },
];

export function CommunityScheduleSection() {
  return (
    <section className="bg-base py-14 sm:px-6 lg:px-8">
      <div data-aos="fade-up" className="mx-auto w-full max-w-7xl px-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent-soft px-3 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-ink">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          Campus readers
        </span>
        <h2 className="mt-4 max-w-3xl font-serif text-3xl font-bold leading-tight text-ink sm:text-4xl">
          Voices from the reading room
        </h2>
        <p className="mt-3 max-w-2xl font-sans text-sm leading-relaxed text-ink-muted sm:text-[1rem]">
          Real notes from students who reserve early, read deeply, and return
          on time.
        </p>
      </div>

      <div className="mx-auto mt-8 grid w-full max-w-7xl grid-cols-1 items-stretch gap-6 px-4 md:grid-cols-3">
        {REVIEWS.map((review, index) => (
          <div
            key={review.name}
            data-aos="fade-up"
            data-aos-delay={(index % 3) * 100}
            className="h-full"
          >
            <article className="flex h-full flex-col rounded-2xl border border-base-border bg-base-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-md">
              <div className="flex items-start justify-between gap-3">
                <span
                  aria-hidden="true"
                  className="font-serif text-5xl leading-none text-accent-hover"
                >
                  &ldquo;
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-text">
                  <Check className="h-3 w-3" />
                  Verified Reader
                </span>
              </div>

              <blockquote className="mt-4 font-serif text-[1.05rem] leading-relaxed text-ink">
                &ldquo;{review.quote}&rdquo;
              </blockquote>

              <div className="mt-4">
                <span className="inline-flex max-w-full truncate rounded-full bg-accent-soft px-2.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
                  Borrowed: {review.book}
                </span>
              </div>

              <footer className="mt-auto flex items-center gap-3 border-t border-base-border pt-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-soft font-serif font-bold text-primary-text">
                  {review.initials}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-sans text-sm font-semibold text-ink">
                    {review.name}
                  </p>
                  <p className="truncate font-sans text-xs text-ink-muted">
                    Verified Student · {review.meta}
                  </p>
                </div>
              </footer>
            </article>
          </div>
        ))}
      </div>

      <div
        data-aos="fade-up"
        data-aos-delay={100}
        className="mx-auto mt-8 grid w-full max-w-7xl grid-cols-1 gap-6 rounded-2xl bg-banner p-6 text-banner-ink sm:p-8 md:grid-cols-3"
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-accent">
            <Clock className="h-4 w-4" />
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em]">
              Circulation desk hours
            </p>
          </div>
          <p className="mt-3 font-serif text-xl font-bold text-banner-ink sm:text-2xl">
            Sunday – Thursday
          </p>
          <p className="mt-1 font-sans text-sm text-banner-muted">09:00 AM – 04:00 PM</p>
          <p className="mt-2 font-sans text-xs text-banner-muted">
            Closed Friday &amp; Saturday
          </p>
        </div>

        <div className="min-w-0 md:border-l md:border-banner-ink/15 md:pl-6">
          <div className="flex items-center gap-2 text-accent">
            <MapPin className="h-4 w-4" />
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em]">
              Pickup &amp; return rule
            </p>
          </div>
          <p className="mt-3 font-serif text-lg leading-snug text-banner-ink sm:text-xl">
            Approved requests held for{" "}
            <span className="font-bold text-accent">48 hours</span> at Central
            Library Counter 01.
          </p>
          <p className="mt-2 font-sans text-xs text-banner-muted">
            Return at the same counter before closing.
          </p>
        </div>

        <div className="min-w-0 md:border-l md:border-banner-ink/15 md:pl-6">
          <div className="flex items-center gap-2 text-accent">
            <ArrowRight className="h-4 w-4" />
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em]">
              Quick action
            </p>
          </div>
          <p className="mt-3 font-serif text-lg leading-snug text-banner-ink sm:text-xl">
            Ready for your next borrow?
          </p>
          <Button
            asChild
            variant="accent"
            size="lg"
            className={cn("group mt-4 w-fit cursor-pointer gap-2 focus-visible:ring-accent")}
          >
            <Link href="/books" className="cursor-pointer">
              Check Available Books
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
