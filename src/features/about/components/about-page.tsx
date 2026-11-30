"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock3,
  Library,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const METRICS = [
  {
    value: "100%",
    label: "Digital Catalog & Live Stock",
    icon: Search,
  },
  {
    value: "14 Days",
    label: "Standard Student Loan Window",
    icon: Clock3,
  },
  {
    value: "3 Roles",
    label: "Student, Librarian & Admin Sync",
    icon: Users,
  },
  {
    value: "CST Dept",
    label: "Central Academic Archive",
    icon: Library,
  },
];

const LIFECYCLE = [
  {
    title: "Discover & Reserve",
    description:
      "Search the live catalog, confirm copy counts, and place a request from any device.",
  },
  {
    title: "Librarian Verification",
    description:
      "The issue desk checks the copy and approves the student request centrally.",
  },
  {
    title: "Desk Pickup & Issue",
    description:
      "Collect from Central Library Counter 01 with a valid Polytechnic Roll ID.",
  },
  {
    title: "Timely Return & Clearance",
    description:
      "Return before the 14-day due date and clear the loan from your dashboard.",
  },
];

const PILLARS = [
  {
    index: "01",
    title: "Live Availability",
    description:
      "See real copy counts and shelf codes before you walk to the library.",
    tag: "Search smarter",
    icon: Search,
    tone: "bg-primary-soft text-primary-text",
  },
  {
    index: "02",
    title: "Role-Based Workflow",
    description:
      "Student requests, librarian approvals, and admin oversight stay in one clean loop.",
    tag: "Three synced roles",
    icon: Users,
    tone: "bg-accent-soft text-ink",
  },
  {
    index: "03",
    title: "Transparent Fines",
    description:
      "Due dates and BDT 10/day charges are calculated automatically, not argued over.",
    tag: "No guesswork",
    icon: ShieldCheck,
    tone: "bg-primary-soft text-primary-text",
  },
  {
    index: "04",
    title: "Curated Archive",
    description:
      "A growing CST-led collection spanning science, history, fiction, and business.",
    tag: "Built for CST",
    icon: BookOpen,
    tone: "bg-accent-soft text-ink",
  },
];

const DESK_ROWS = [
  {
    label: "Library hours",
    value: "Sunday–Thursday · 09:00 AM – 04:00 PM",
    icon: Clock3,
  },
  {
    label: "Weekend",
    value: "Friday–Saturday · Closed",
    icon: Clock3,
  },
  {
    label: "Location",
    value: "Central Library, Dinajpur Govt Polytechnic Institute",
    icon: MapPin,
  },
  {
    label: "Desk hold window",
    value: "48 Hours",
    icon: Library,
  },
];

const BORROW_RULES = [
  "Max 3 books at once",
  "14-day borrowing duration",
  "BDT 10/day late fine",
  "Valid Polytechnic Roll ID required",
];

const IMPACT_ITEMS = [
  { value: "0", label: "Lost slips" },
  { value: "24/7", label: "Live stock" },
  { value: "Auto", label: "Fine calc" },
];

export function AboutPage() {
  return (
    <div className="flex min-w-0 flex-col overflow-hidden">
      <section className="relative isolate overflow-hidden bg-banner text-banner-ink">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/30 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div data-aos="fade-up" className="min-w-0 lg:col-span-7">
              <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">
                  ABOUT LIBRARYHUB • DINAJPUR GOVT POLYTECHNIC
                </span>
              </span>

              <h1 className="mt-5 max-w-3xl font-serif text-4xl font-bold leading-[1.1] text-banner-ink sm:text-5xl lg:text-6xl">
                A smarter library desk, built for serious campus reading.
              </h1>
              <p className="mt-5 max-w-2xl font-sans text-sm leading-relaxed text-banner-muted sm:text-[1rem]">
                LibraryHub connects a live catalog, role-based requests, and
                transparent due dates so every student can find a book, reserve
                it, and collect it without guesswork.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  variant="accent"
                  size="lg"
                  className="group w-full cursor-pointer gap-2 transition-all duration-300 hover:-translate-y-0.5 focus-visible:ring-accent active:scale-[0.99] sm:w-auto"
                >
                  <Link href="/books" className="cursor-pointer">
                    Explore Catalog
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outlineLight"
                  size="lg"
                  className="group w-full cursor-pointer font-sans transition-all duration-300 hover:-translate-y-0.5 focus-visible:ring-accent active:scale-[0.99] sm:w-auto"
                >
                  <Link href="/faq" className="cursor-pointer">
                    Borrowing FAQ
                  </Link>
                </Button>
              </div>
            </div>

            <div
              data-aos="fade-up"
              data-aos-delay={100}
              className="min-w-0 lg:col-span-5"
            >
              <div className="rounded-2xl border border-banner-ink/15 bg-banner-surface/70 p-5 backdrop-blur-sm">
                <div className="flex items-center justify-between gap-3 border-b border-banner-ink/15 pb-4">
                  <div className="min-w-0">
                    <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-banner-muted">
                      Campus identity
                    </p>
                    <p className="mt-1 truncate font-serif text-lg font-bold text-banner-ink">
                      Central Library, DGP
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-ink">
                    <Library className="h-5 w-5" />
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3.5">
                  {METRICS.map((metric) => {
                    const Icon = metric.icon;
                    return (
                      <div
                        key={metric.label}
                        className="flex h-full min-h-[6.5rem] flex-col justify-between rounded-xl border border-banner-ink/10 bg-banner-ink/5 p-3.5"
                      >
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-banner-ink/10 text-accent">
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-serif text-xl font-bold leading-tight text-banner-ink">
                            {metric.value}
                          </p>
                          <p className="mt-1 font-sans text-[10px] leading-snug text-banner-muted">
                            {metric.label}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div
            data-aos="fade-up"
            className="h-full rounded-2xl border border-base-border bg-base-surface p-6 sm:p-8 lg:col-span-6"
          >
            <div className="space-y-5">
              <div>
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-text">
                  Our mission
                </p>
                <h2 className="mt-3 font-serif text-2xl font-bold leading-tight text-ink sm:text-3xl">
                  Why We Built LibraryHub
                </h2>
                <p className="mt-3 font-sans text-sm leading-relaxed text-ink-muted sm:text-[1rem]">
                  Manual registers slowed students down and left the issue desk
                  guessing. LibraryHub replaces that friction with an instant
                  digital request and one transparent due-date system.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-base-border bg-base-muted/60 p-4">
                  <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                    Before · Manual register
                  </p>
                  <ul className="mt-3 space-y-2 font-sans text-xs leading-relaxed text-ink-muted">
                    <li>— Rushed signature lines</li>
                    <li>— Scattered due-date notes</li>
                    <li>— Unclear shelf availability</li>
                  </ul>
                </div>
                <div className="rounded-xl border border-primary/20 bg-primary-soft/60 p-4">
                  <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-text">
                    Now · LibraryHub
                  </p>
                  <ul className="mt-3 space-y-2 font-sans text-xs leading-relaxed text-ink">
                    <li className="flex gap-2">
                      <Check className="mt-0.5 h-3 w-3 shrink-0 text-primary-text" />
                      One searchable live catalog
                    </li>
                    <li className="flex gap-2">
                      <Check className="mt-0.5 h-3 w-3 shrink-0 text-primary-text" />
                      Instant borrow request
                    </li>
                    <li className="flex gap-2">
                      <Check className="mt-0.5 h-3 w-3 shrink-0 text-primary-text" />
                      Transparent due dates &amp; fines
                    </li>
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {IMPACT_ITEMS.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-base-border bg-base px-3 py-3 text-center"
                  >
                    <p className="font-serif text-lg font-bold text-primary-text">
                      {item.value}
                    </p>
                    <p className="mt-1 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <blockquote className="mt-5 rounded-r-xl border-l-4 border-primary bg-primary-soft/60 px-4 py-3 font-serif text-[0.95rem] font-semibold leading-snug text-ink">
              One shared source of truth — from shelf to issue desk to student
              dashboard.
            </blockquote>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay={100}
            className="h-full rounded-2xl border border-base-border bg-base-surface p-6 sm:p-8 lg:col-span-6"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-text">
                    Digital workflow
                  </p>
                  <h2 className="mt-3 font-serif text-2xl font-bold leading-tight text-ink sm:text-3xl">
                    End-to-End Circulation Lifecycle
                  </h2>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-ink">
                  <ShieldCheck className="h-5 w-5" />
                </span>
              </div>

              <ol className="mt-5 space-y-3">
                {LIFECYCLE.map((step, index) => (
                  <li key={step.title} className="relative flex gap-4">
                    {index < LIFECYCLE.length - 1 && (
                      <span
                        aria-hidden
                        className="absolute -bottom-3 left-[1.125rem] top-9 w-px bg-base-border"
                      />
                    )}
                    <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary-soft font-sans text-[11px] font-bold tabular-nums text-primary-text">
                      0{index + 1}
                    </span>
                    <div className="min-w-0 flex-1 rounded-xl border border-base-border bg-base p-3.5 transition-all duration-300 hover:border-primary/40">
                      <p className="font-serif text-[1rem] font-bold text-ink">
                        {step.title}
                      </p>
                      <p className="mt-1 font-sans text-xs leading-relaxed text-ink-muted">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <p className="mt-5 rounded-xl border border-accent/40 bg-accent-soft/60 p-3.5 font-sans text-xs leading-relaxed text-ink">
              Designed around the actual desk workflow — no duplicate entries,
              no lost slips, no manual due-date arithmetic.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div
          data-aos="fade-up"
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="min-w-0">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-text">
              Core pillars
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-ink sm:text-3xl">
              Built around how students actually borrow.
            </h2>
          </div>
          <p className="max-w-sm font-sans text-sm leading-relaxed text-ink-muted">
            Every feature removes one small delay between a student, a book, and
            the issue desk.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.index}
                data-aos="fade-up"
                data-aos-delay={(index % 4) * 100}
                className="h-full"
              >
                <article className="flex h-full flex-col justify-between rounded-2xl border border-base-border bg-base-surface p-6 transition-all duration-300 hover:border-primary/40">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-sans text-xs font-bold tabular-nums tracking-widest text-ink-muted">
                        {pillar.index}
                      </span>
                      <span
                        className={cn(
                          "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
                          pillar.tone
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>
                    <h3 className="mt-5 font-serif text-lg font-bold leading-snug text-ink">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-ink-muted">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="mt-auto border-t border-base-border/70 pt-4 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-text">
                    {pillar.tag}
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 sm:pb-12 lg:px-8">
        <div
          data-aos="fade-up"
          className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="min-w-0">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-text">
              Campus snapshot
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-ink sm:text-3xl">
              Plan your visit before you leave.
            </h2>
          </div>
          <p className="max-w-sm font-sans text-sm leading-relaxed text-ink-muted">
            Hours, desk rules, and borrowing limits in one compact view.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div
            data-aos="fade-up"
            className="flex h-full flex-col justify-between rounded-2xl border border-base-border bg-base-surface p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-text">
                  <Clock3 className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-text">
                    Library desk &amp; location
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-bold text-ink sm:text-2xl">
                    Campus Reading Desk
                  </h3>
                </div>
              </div>

              <div className="mt-6 divide-y divide-base-border/70 overflow-hidden rounded-xl border border-base-border bg-base px-4">
                {DESK_ROWS.map((row) => {
                  const Icon = row.icon;
                  return (
                    <div
                      key={row.label}
                      className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                    >
                      <span className="flex min-w-0 items-center gap-2 font-sans text-xs font-semibold text-ink">
                        <Icon className="h-3.5 w-3.5 shrink-0 text-primary-text" />
                        {row.label}
                      </span>
                      <span className="font-sans text-xs leading-relaxed text-ink-muted sm:text-right">
                        {row.value}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="mt-6 font-sans text-xs leading-relaxed text-ink-muted">
              Approved copies are held at Central Library Counter 01 until you
              arrive with a valid Polytechnic Roll ID.
            </p>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay={100}
            className="flex h-full flex-col justify-between rounded-2xl border border-accent/40 bg-accent-soft/60 p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-text">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-text">
                    Quick student rules
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-bold text-ink sm:text-2xl">
                    Borrowing Policy Snapshot
                  </h3>
                </div>
              </div>

              <ul className="mt-6 space-y-3">
                {BORROW_RULES.map((rule) => (
                  <li key={rule} className="flex gap-3 font-sans text-sm text-ink">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary-text">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/student"
              className="group mt-7 inline-flex w-fit cursor-pointer items-center gap-1.5 font-sans text-sm font-semibold text-primary-text transition-all duration-300 hover:gap-2 hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Go to Student Portal
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div
          data-aos="fade-up"
          data-aos-delay={100}
          className="mt-6 rounded-2xl bg-banner p-8 text-banner-ink sm:p-10"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="min-w-0">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                Start reading today
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold leading-tight text-banner-ink sm:text-3xl">
                Your next edition is already on the shelf.
              </h2>
              <p className="mt-2 max-w-xl font-sans text-sm leading-relaxed text-banner-muted">
                Browse the catalog, check live availability, and place a request
                in minutes.
              </p>
            </div>
            <Button
              asChild
              variant="accent"
              size="lg"
              className="group w-full cursor-pointer gap-2 transition-all duration-300 hover:-translate-y-0.5 focus-visible:ring-accent active:scale-[0.99] sm:w-auto"
            >
              <Link href="/books" className="cursor-pointer">
                Browse the Catalog
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
