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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const WORKFLOW = [
  {
    title: "Discover",
    description:
      "Search one clean catalog by title, author, ISBN, category, or live shelf availability.",
  },
  {
    title: "Request",
    description:
      "Send a digital borrow request from any device instead of waiting at the issue desk.",
  },
  {
    title: "Verify",
    description:
      "Librarians confirm the copy, approve the request, and record the issue date centrally.",
  },
  {
    title: "Track",
    description:
      "Students see due dates and fine calculations automatically in their dashboards.",
  },
];

const PILLARS = [
  {
    title: "Real-Time Shelf Availability",
    description:
      "See how many copies are on the shelf before you walk to the library.",
    icon: Search,
    tone: "bg-primary-soft text-primary",
  },
  {
    title: "Role-Based Workflow",
    description:
      "Distinct student, librarian, and admin views keep every step accountable.",
    icon: Users,
    tone: "bg-accent-soft text-ink",
  },
  {
    title: "Transparent Fine Calculation",
    description:
      "Late returns are calculated automatically at BDT 10/day with no guesswork.",
    icon: ShieldCheck,
    tone: "bg-primary-soft text-primary",
  },
  {
    title: "Curated Academic Archive",
    description:
      "A growing CST-focused collection across science, history, fiction, and business.",
    icon: BookOpen,
    tone: "bg-accent-soft text-ink",
  },
];

const INFO_CARDS = [
  {
    title: "Library Desk Hours",
    value: "Sunday – Thursday",
    detail: "9:00 AM – 4:00 PM",
    icon: Clock3,
  },
  {
    title: "Campus Location",
    value: "Central Library",
    detail: "Dinajpur Govt Polytechnic Institute",
    icon: MapPin,
  },
  {
    title: "Issue Desk Support",
    value: "Student ID verification",
    detail: "Collect approved copies from the counter",
    icon: ShieldCheck,
  },
];

export default function AboutPage() {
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

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-8">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-accent" />
                <p className="truncate text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                  About LibraryHub
                </p>
              </div>

              <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.1] text-base/100 sm:text-5xl lg:text-6xl">
                Modernising Academic Knowledge &amp; Campus Reading
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-base/70 sm:text-[1rem]">
                LibraryHub is the digital heart of the Central Library at
                Dinajpur Govt Polytechnic Institute — built with the Department
                of Computer Science &amp; Technology to make every book easier
                to find, request, and return.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  variant="accent"
                  size="lg"
                  className="w-full cursor-pointer gap-2 transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.99] sm:w-auto"
                >
                  <Link href="/books" className="cursor-pointer">
                    Explore the catalog <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full cursor-pointer border-base/25 text-base/90 transition-all duration-300 hover:-translate-y-0.5 hover:bg-base/10 active:scale-[0.99] sm:w-auto"
                >
                  <Link href="/faq" className="cursor-pointer">
                    Read the FAQ
                  </Link>
                </Button>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-4">
              <div className="rounded-3xl border border-base/15 bg-base/10 p-6 backdrop-blur-sm sm:p-7">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-ink">
                    <Library className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold leading-snug text-base/95">
                      Dinajpur Govt Polytechnic Institute
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-base/60">
                      Department of Computer Science &amp; Technology
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-base/15 pt-6">
                  <div>
                    <p className="font-serif text-2xl font-bold text-accent">20+</p>
                    <p className="mt-1 text-[11px] text-base/60">Curated titles</p>
                  </div>
                  <div>
                    <p className="font-serif text-2xl font-bold text-accent">24/7</p>
                    <p className="mt-1 text-[11px] text-base/60">Catalog access</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 rounded-3xl border border-base-border bg-base-surface p-6 sm:p-10 lg:grid-cols-2 lg:gap-12">
          <div className="min-w-0">
            <Badge variant="available" className="px-3 py-1 text-[10px]">
              Our mission
            </Badge>
            <h2 className="mt-4 font-serif text-2xl font-bold leading-tight text-ink sm:text-3xl lg:text-4xl">
              From register logs to a clearer reading culture.
            </h2>
            <p className="mt-4 text-sm leading-7 text-ink-muted sm:text-[1rem]">
              LibraryHub replaces manual borrow registers and scattered due-date
              notes with one transparent online workflow. Students discover
              what is actually on the shelf, request it instantly, and see
              exactly when it is due back.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "One searchable catalog for every catalogue edition.",
                "Instant borrow requests with librarian verification.",
                "Automated due-date and fine tracking in every dashboard.",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-sm text-ink-muted">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 rounded-2xl border border-base-border bg-base p-5 sm:p-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
              Digital workflow
            </p>
            <div className="mt-5 space-y-4">
              {WORKFLOW.map((step, index) => (
                <div
                  key={step.title}
                  className="flex gap-4 rounded-xl border border-base-border bg-base-surface p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary">
                    0{index + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="font-serif text-[1rem] font-bold text-ink">
                      {step.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
              Core pillars
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-ink sm:text-3xl">
              Built around how students actually borrow.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-ink-muted">
            Every feature reduces friction between a student, a book, and the
            library desk.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-base-border bg-base-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 sm:p-6"
            >
              <span
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${pillar.tone}`}
              >
                <pillar.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-serif text-lg font-bold leading-snug text-ink">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {INFO_CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-base-border bg-base-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-ink">
                <card.icon className="h-5 w-5" />
              </span>
              <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                {card.title}
              </p>
              <p className="mt-2 font-serif text-xl font-bold text-ink">
                {card.value}
              </p>
              <p className="mt-1 text-sm text-ink-muted">{card.detail}</p>
            </div>
          ))}
        </div>

        <div className="relative mt-10 overflow-hidden rounded-3xl bg-ink px-6 py-10 sm:px-10 sm:py-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-primary/30 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
          />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                Start reading today
              </p>
              <h2 className="mt-3 font-serif text-2xl font-bold leading-tight text-base/100 sm:text-3xl">
                Your next edition is already on the shelf.
              </h2>
              <p className="mt-2 max-w-xl text-sm text-base/65">
                Browse the catalog, check live availability, and place a request
                in minutes.
              </p>
            </div>
            <Button
              asChild
              variant="accent"
              size="lg"
              className="w-full cursor-pointer gap-2 transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.99] sm:w-auto"
            >
              <Link href="/books" className="cursor-pointer">
                Browse the catalog <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
