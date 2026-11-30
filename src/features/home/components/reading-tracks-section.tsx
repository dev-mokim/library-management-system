"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { useState } from "react";
import { COVERS } from "@/features/home/home-data";
import { MOCK_BOOKS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import type { Book } from "@/types";

interface TrackStep {
  bookId: string;
  note: string;
}

interface ReadingTrack {
  id: string;
  label: string;
  steps: TrackStep[];
}

const TRACKS: ReadingTrack[] = [
  {
    id: "software-craftsmanship",
    label: "Software Craftsmanship",
    steps: [
      {
        bookId: "b1",
        note: "Start with readable code habits that make every later project easier to maintain.",
      },
      {
        bookId: "b4",
        note: "Turn good intentions into practical daily routines for modern engineering work.",
      },
      {
        bookId: "b7",
        note: "Learn to recognise recurring design problems and reuse proven object-oriented solutions.",
      },
    ],
  },
  {
    id: "algorithms-core-cs",
    label: "Algorithms & Core CS",
    steps: [
      {
        bookId: "b13",
        note: "Build the logic, sets, graphs, and combinatorics foundation algorithms depend on.",
      },
      {
        bookId: "b6",
        note: "Work through data structures, graph traversal, dynamic programming, and complexity.",
      },
      {
        bookId: "b12",
        note: "Strengthen the rigorous mathematical thinking behind proof and problem solving.",
      },
    ],
  },
  {
    id: "applied-science-cosmos",
    label: "Applied Science & Cosmos",
    steps: [
      {
        bookId: "b8",
        note: "Develop a problem-driven grasp of mechanics, heat, oscillations, and waves.",
      },
      {
        bookId: "b9",
        note: "Connect atomic structure, bonding, and thermodynamics to applied laboratory work.",
      },
      {
        bookId: "b2",
        note: "Zoom out from the lab to the Big Bang and black holes with an accessible classic.",
      },
    ],
  },
  {
    id: "history-classic-fiction",
    label: "History & Classic Fiction",
    steps: [
      {
        bookId: "b3",
        note: "Trace how biology and shared stories shaped human civilisation at scale.",
      },
      {
        bookId: "b10",
        note: "Add a broad chronological frame from the Renaissance to the modern world.",
      },
      {
        bookId: "b5",
        note: "Close with a Bengali classic that grounds big history in intimate human detail.",
      },
    ],
  },
];

const BOOK_BY_ID = new Map<string, Book>(
  MOCK_BOOKS.map((book) => [book._id, book] as const)
);

export function ReadingTracksSection() {
  const [activeTrackId, setActiveTrackId] = useState(TRACKS[0].id);
  const activeTrack = TRACKS.find((track) => track.id === activeTrackId) ?? TRACKS[0];

  return (
    <section className="bg-base-surface py-14 sm:px-6 lg:px-8">
      <div data-aos="fade-up" className="mx-auto w-full max-w-7xl px-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent-soft px-3 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-ink">
          <BookOpen className="h-3.5 w-3.5 text-primary-text" />
          Guided learning paths
        </span>
        <h2 className="mt-4 max-w-3xl font-serif text-3xl font-bold leading-tight text-ink sm:text-4xl">
          What to read next, by discipline
        </h2>
        <p className="mt-3 max-w-2xl font-sans text-sm leading-relaxed text-ink-muted sm:text-[1rem]">
          Three deliberate steps per track, chosen from the catalog to guide
          your next study session without the guesswork.
        </p>

        <div
          className="mt-7 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Curated reading tracks"
        >
          {TRACKS.map((track) => {
            const isActive = track.id === activeTrack.id;

            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTrackId(track.id)}
                className={cn(
                  "cursor-pointer rounded-full border px-4 py-2 font-sans text-xs font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 sm:text-sm",
                  isActive
                    ? "border-primary bg-primary text-on-primary shadow-sm"
                    : "border-base-border bg-base text-ink hover:border-primary/40 hover:bg-primary-soft/50"
                )}
              >
                {track.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-8 grid w-full max-w-7xl grid-cols-1 items-stretch gap-6 px-4 md:grid-cols-3">
        {activeTrack.steps.map((step, index) => {
          const book = BOOK_BY_ID.get(step.bookId);
          if (!book) return null;

          const isAvailable = book.availableCopies > 0;

          return (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={(index % 3) * 100}
              className="h-full"
            >
              <article className="flex h-full cursor-default flex-col rounded-2xl border border-base-border bg-base p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border border-accent bg-accent-soft px-2.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-ink">
                    Step 0{index + 1}
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                    {book.shelfNumber}
                  </span>
                </div>

                <div className="mt-5 flex min-w-0 gap-3">
                  <div className="relative h-[5.5rem] w-16 shrink-0 overflow-hidden rounded-lg bg-base-muted">
                    <Image
                      src={book.coverUrl ?? COVERS.shelf}
                      alt={`Cover of ${book.title}`}
                      fill
                      sizes="64px"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="line-clamp-2 font-serif text-lg font-bold leading-snug text-ink">
                      {book.title}
                    </h3>
                    <p className="mt-1 line-clamp-1 font-sans text-xs text-ink-muted">
                      {book.author}
                    </p>
                  </div>
                </div>

                <p className="mt-4 line-clamp-2 font-sans text-xs leading-relaxed text-ink-muted">
                  <span className="font-semibold text-ink">Why read this:</span>{" "}
                  {step.note}
                </p>

                <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-1 font-sans text-[10px] font-semibold",
                      isAvailable
                        ? "bg-primary-soft text-primary-text"
                        : "bg-base-muted text-ink-muted"
                    )}
                  >
                    {isAvailable
                      ? `${book.availableCopies} available`
                      : "On loan"}
                  </span>
                  <Link
                    href={`/books/${book._id}`}
                    className="group inline-flex cursor-pointer items-center gap-1 font-sans text-xs font-semibold text-primary-text transition-all duration-300 hover:gap-1.5 hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    Open Book
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}
