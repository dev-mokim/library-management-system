"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Clock,
  Layers,
  Library,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { BookCard } from "@/features/books/components/book-card";
import { MOCK_BOOKS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { libraryService } from "@/services/library.service";

const COVERS = {
  cleanCode:
    "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=85",
  history:
    "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=85",
  sapiens:
    "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=900&q=85",
  pragmatic:
    "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=900&q=85",
  pather:
    "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=900&q=85",
  algorithms:
    "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=900&q=85",
  reading:
    "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=85",
  shelf:
    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=85",
} as const;

const POPULAR_SEARCH_TERMS = ["Clean Code", "Algorithms", "Sapiens", "Fiction"];

const POPULAR_COUNTS: Record<string, number> = {
  b1: 128,
  b4: 96,
  b3: 81,
  b2: 64,
  b6: 52,
  b5: 38,
};

const POPULAR_FALLBACK_COVERS = [
  COVERS.cleanCode,
  COVERS.pragmatic,
  COVERS.sapiens,
  COVERS.history,
];

const IMPACT_STATS = [
  {
    label: "Total books",
    value: "12,480",
    detail: "catalogued editions",
    icon: Library,
  },
  {
    label: "Active readers",
    value: "3,260",
    detail: "students this year",
    icon: Users,
  },
  {
    label: "Departments",
    value: "04",
    detail: "knowledge streams",
    icon: Layers,
  },
  {
    label: "On-time returns",
    value: "98%",
    detail: "smooth circulation",
    icon: TrendingUp,
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Search & Request",
    description:
      "Filter by title, author, ISBN, or shelf availability and place a digital borrow request in one click.",
    icon: Search,
    tone: "bg-primary-soft text-primary",
  },
  {
    step: "02",
    title: "Librarian Verification",
    description:
      "Librarians verify copy availability, approve requests, and issue books with automated due dates.",
    icon: ShieldCheck,
    tone: "bg-accent-soft text-ink",
  },
  {
    step: "03",
    title: "Transparent Fine Tracking",
    description:
      "Receive due-date reminders and view exact late-return calculations directly from your student dashboard.",
    icon: Clock,
    tone: "bg-primary-soft text-primary",
  },
];

const GUIDELINES = [
  "Keep your student ID ready when collecting a book from the issue desk.",
  "Return editions on or before the due date shown in your dashboard.",
  "Check your notification tray for approval and due-date reminders.",
];

const FAQS = [
  {
    question: "How long can I keep a borrowed book?",
    answer:
      "The standard loan period is 14 days from the date of issue. The exact due date is displayed on your borrowed-books page as soon as the librarian approves your request.",
  },
  {
    question: "How many books can I borrow at once?",
    answer:
      "Each student can borrow up to 3 books at a time. You may place a new request once one of your current books has been returned and marked complete.",
  },
  {
    question: "What happens if I return a book late?",
    answer:
      "A late fine of BDT 10/day is charged for each overdue book. The amount is calculated automatically and shown in your fines section until it is paid at the library desk.",
  },
  {
    question: "How do I collect books from the desk?",
    answer:
      "After a librarian approves your request, visit the issue desk with your student ID and the request reference. The librarian will scan the copy and hand it to you.",
  },
];

function categoryButtonClass(active: boolean) {
  return cn(
    "rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 sm:px-5 sm:text-sm",
    active
      ? "border-primary bg-primary text-base/100 shadow-md shadow-primary/20"
      : "border-base-border bg-base text-ink hover:border-accent hover:bg-accent-soft"
  );
}

export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: () => libraryService.getCategories(),
  });

  const { data: books = [], isLoading } = useQuery({
    queryKey: ["books", selectedCategory],
    queryFn: () => libraryService.getBooks({ category: selectedCategory }),
  });

  const { data: catalog = [] } = useQuery({
    queryKey: ["books", "catalog"],
    queryFn: () => libraryService.getBooks(),
  });

  const catalogBooks = catalog.length > 0 ? catalog : MOCK_BOOKS;
  const featuredBook =
    catalogBooks.find((book) => book._id === "b1") ??
    catalogBooks[0] ??
    MOCK_BOOKS[0];
  const popularBooks = [...catalogBooks]
    .sort(
      (a, b) => (POPULAR_COUNTS[b._id] ?? 0) - (POPULAR_COUNTS[a._id] ?? 0)
    )
    .slice(0, 4);

  const goToSearch = (term: string) => {
    router.push(`/books?search=${encodeURIComponent(term)}`);
  };

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    goToSearch(searchQuery);
  };

  return (
    <div className="flex min-w-0 flex-col overflow-hidden">
      <section className="relative isolate overflow-hidden bg-ink text-base/95">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/30 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-36 left-1/4 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="min-w-0 lg:col-span-7">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-accent" />
                <p className="truncate text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                  LibraryHub · CST Central Library
                </p>
              </div>

              <h1 className="mt-5 font-serif text-[2.5rem] font-bold leading-[1.08] text-base/100 sm:text-5xl lg:text-[4rem]">
                Your library,{" "}
                <span className="relative inline-block text-accent">
                  beautifully
                  <span className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-accent/40" />
                </span>{" "}
                within reach.
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-base/70 sm:text-[1rem]">
                Explore the catalog, reserve the books you need, and keep every
                due date in view — all from one calm, organised place.
              </p>

              <form
                onSubmit={handleHeroSearch}
                className="mt-7 flex flex-col gap-3 sm:max-w-xl sm:flex-row"
              >
                <div className="relative min-w-0 flex-1">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-base/60" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search title, author or ISBN"
                    aria-label="Search books"
                    className="h-12 w-full rounded-xl border border-base/15 bg-base/10 pl-11 pr-4 text-sm text-base/100 placeholder:text-base/55 focus:border-accent focus:bg-base/15 focus:outline-none focus:ring-2 focus:ring-accent/30"
                  />
                </div>
                <Button
                  type="submit"
                  variant="accent"
                  size="lg"
                  className="w-full shrink-0 gap-2 sm:w-auto"
                >
                  Search <ArrowRight className="h-4 w-4" />
                </Button>
              </form>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs text-base/60">Popular:</span>
                {POPULAR_SEARCH_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => goToSearch(term)}
                    className="rounded-full border border-base/15 bg-base/5 px-3 py-1.5 text-xs text-base/80 transition-colors hover:border-accent hover:bg-accent/15 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
                  >
                    {term}
                  </button>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs text-base/60">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-accent" />
                  Verified by librarians
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-accent" />
                  Live due-date tracking
                </span>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <div className="relative mx-auto h-[330px] w-full max-w-[430px] sm:h-[420px]">
                <div
                  aria-hidden
                  className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/25 blur-3xl sm:h-72 sm:w-72"
                />

                <div className="absolute left-[3%] top-[52px] h-[220px] w-[136px] -rotate-6 overflow-hidden rounded-xl border border-base/20 bg-ink shadow-2xl sm:left-[2%] sm:top-[62px] sm:h-[280px] sm:w-[175px]">
                  <Image
                    src={COVERS.pragmatic}
                    alt="Stack of programming books"
                    fill
                    sizes="175px"
                    className="object-cover"
                  />
                </div>

                <div className="absolute left-1/2 top-[26px] z-10 h-[250px] w-[158px] -translate-x-1/2 rotate-2 overflow-hidden rounded-2xl border border-accent/50 bg-ink shadow-2xl sm:top-[32px] sm:h-[320px] sm:w-[200px]">
                  <Image
                    src={COVERS.cleanCode}
                    alt="Clean Code reading edition"
                    fill
                    sizes="200px"
                    className="object-cover"
                  />
                </div>

                <div className="absolute right-[3%] top-[66px] h-[210px] w-[132px] rotate-6 overflow-hidden rounded-xl border border-base/20 bg-ink shadow-2xl sm:right-[2%] sm:top-[78px] sm:h-[268px] sm:w-[170px]">
                  <Image
                    src={COVERS.sapiens}
                    alt="History and civilisation edition"
                    fill
                    sizes="170px"
                    className="object-cover"
                  />
                </div>

                <div className="absolute left-0 top-4 z-20 flex items-center gap-2.5 rounded-full border border-accent/30 bg-ink-light/90 px-3 py-2 shadow-lg backdrop-blur sm:left-2 sm:top-8">
                  <Library className="h-4 w-4 shrink-0 text-accent" />
                  <div>
                    <p className="text-[10px] font-semibold text-base/95">
                      124+ catalogued volumes
                    </p>
                    <p className="text-[9px] text-base/60">
                      Ready this semester
                    </p>
                  </div>
                </div>

                <div className="absolute bottom-5 right-0 z-20 flex items-center gap-2.5 rounded-full border border-base/15 bg-ink-light/90 px-3 py-2 shadow-lg backdrop-blur sm:bottom-8">
                  <Sparkles className="h-4 w-4 shrink-0 text-accent" />
                  <div>
                    <p className="text-[10px] font-semibold text-base/95">
                      Instant digital request
                    </p>
                    <p className="text-[9px] text-base/60">
                      Approved at the desk
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-base-border bg-base-surface p-5 sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                Explore the shelves
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-ink sm:text-3xl">
                Browse by category
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                Find the right section before you reach the stack.
              </p>
            </div>
            <span className="self-start rounded-full bg-primary-soft px-3 py-1.5 text-xs font-semibold text-primary">
              {books.length} titles
            </span>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={categoryButtonClass(selectedCategory === "all")}
            >
              All books
            </button>
            {categories.map((cat) => (
              <button
                key={cat._id}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={categoryButtonClass(selectedCategory === cat.slug)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-hover">
                Fresh on the shelves
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-ink sm:text-3xl">
                New arrivals
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                Recently catalogued editions ready for student borrowing.
              </p>
            </div>
            <Link
              href="/books"
              className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
            >
              View full catalog <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {isLoading ? (
            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="h-[380px] animate-pulse rounded-2xl border border-base-border bg-base-muted"
                />
              ))}
            </div>
          ) : books.length > 0 ? (
            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {books.slice(0, 8).map((book, idx) => (
                <BookCard key={book._id} book={book} index={idx} />
              ))}
            </div>
          ) : (
            <div className="mt-7 rounded-2xl border border-base-border bg-base-surface p-8 text-center text-sm text-ink-muted">
              No books found in this category yet.
            </div>
          )}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 rounded-3xl border border-base-border bg-base-surface p-6 sm:p-10 md:grid-cols-3">
          {HOW_IT_WORKS.map((item) => (
            <div key={item.step} className="space-y-3">
              <div
                className={cn(
                  "inline-flex h-11 w-11 items-center justify-center rounded-xl",
                  item.tone
                )}
              >
                <item.icon className="h-5 w-5" />
              </div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                Step {item.step}
              </p>
              <h3 className="font-serif text-lg font-bold text-ink">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-ink shadow-xl shadow-ink/10">
          <div className="grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr]">
            <div className="border-b border-base/10 p-7 sm:p-10 md:border-b-0 md:border-r">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                Library impact
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-base/100 sm:text-4xl">
                A quiet space for ambitious minds.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-base/65">
                Every borrow, return, and reservation keeps our CST learning
                community moving forward.
              </p>
            </div>
            <div className="grid grid-cols-2">
              {IMPACT_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="border-b border-r border-base/10 p-5 sm:p-7"
                >
                  <stat.icon className="h-5 w-5 text-accent" />
                  <p className="mt-4 font-serif text-2xl font-bold text-base/100 sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-base/85">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-[11px] text-base/55">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-base-border bg-base-surface lg:grid-cols-2">
          <div className="relative min-h-[360px] overflow-hidden bg-ink p-7 sm:min-h-[460px] sm:p-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -left-16 top-10 h-64 w-64 rounded-full bg-primary/25 blur-3xl"
            />
            <div className="relative mx-auto aspect-[3/4] h-full max-h-[360px] w-full max-w-[290px] overflow-hidden rounded-2xl border border-base/15 shadow-2xl sm:max-h-[400px] sm:max-w-[320px]">
              <Image
                src={featuredBook.coverUrl ?? COVERS.cleanCode}
                alt={`Cover of ${featuredBook.title}`}
                fill
                sizes="(max-width: 1024px) 80vw, 320px"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-6 left-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-ink-light/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              Editor&apos;s pick
            </div>
          </div>

          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">
              Featured edition
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-ink sm:text-4xl">
              {featuredBook.title}
            </h2>
            <p className="mt-2 text-sm font-medium text-accent-hover">
              by {featuredBook.author}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-[1rem]">
              {featuredBook.description ??
                "A carefully selected edition from the CST collection, ready for your next study session."}
            </p>

            <dl className="mt-7 grid grid-cols-1 gap-4 border-y border-base-border py-5 sm:grid-cols-3">
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  ISBN
                </dt>
                <dd className="mt-1 text-xs font-medium text-ink">
                  {featuredBook.isbn}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Shelf location
                </dt>
                <dd className="mt-1 font-mono text-xs font-medium text-ink">
                  {featuredBook.shelfNumber}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Available copies
                </dt>
                <dd className="mt-1 text-xs font-medium text-ink">
                  {featuredBook.availableCopies} of {featuredBook.totalCopies}
                </dd>
              </div>
            </dl>

            <Button asChild variant="primary" size="lg" className="mt-7 w-fit gap-2">
              <Link href={`/books/${featuredBook._id}`}>
                Borrow This Edition <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">
              <TrendingUp className="h-3.5 w-3.5" />
              Most requested
            </div>
            <h2 className="mt-3 font-serif text-2xl font-bold text-ink sm:text-3xl">
              Popular on campus
            </h2>
            <p className="mt-1.5 text-sm text-ink-muted">
              The titles CST students keep coming back for.
            </p>
          </div>
          <Link
            href="/books"
            className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
          >
            See all books <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {popularBooks.map((book, index) => (
            <Link
              key={book._id}
              href={`/books/${book._id}`}
              className="group flex min-w-0 gap-4 rounded-2xl border border-base-border bg-base-surface p-3 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <div className="relative h-28 w-20 shrink-0 overflow-hidden rounded-lg bg-base-muted">
                <Image
                  src={book.coverUrl ?? POPULAR_FALLBACK_COVERS[index % 4]}
                  alt={`Cover of ${book.title}`}
                  fill
                  sizes="80px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-semibold text-ink">
                    {POPULAR_COUNTS[book._id] ?? 40 - index * 6} borrows
                  </span>
                  <span className="font-serif text-lg font-bold text-accent-hover">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-[1rem] font-bold leading-snug text-ink transition-colors group-hover:text-primary line-clamp-2">
                  {book.title}
                </h3>
                <p className="mt-1 truncate text-xs text-ink-muted">
                  {book.author}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-primary">
                  Quick view <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-3xl border border-base-border bg-base-surface p-7 sm:p-9">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <BookOpen className="h-5 w-5" />
            </div>
            <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">
              Borrowing 101
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold leading-tight text-ink sm:text-3xl">
              Know the rules before you borrow.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              A few simple habits keep every copy moving and every student
              covered.
            </p>

            <ul className="mt-6 space-y-3">
              {GUIDELINES.map((rule) => (
                <li key={rule} className="flex gap-3 text-sm text-ink-muted">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-ink">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-base-border bg-base-surface p-4 sm:p-6">
            <h3 className="sr-only">Frequently asked questions</h3>
            <div className="divide-y divide-base-border">
              {FAQS.map((faq, index) => {
                const panelId = `faq-panel-${index}`;
                const isOpen = openFaq === index;

                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 px-2 py-4 text-left transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <span className="font-serif text-[1rem] font-semibold leading-snug text-ink">
                        {faq.question}
                      </span>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform duration-300",
                            isOpen && "rotate-180"
                          )}
                        />
                      </span>
                    </button>
                    <div
                      id={panelId}
                      hidden={!isOpen}
                      className="px-2 pb-4 pr-10 text-sm leading-relaxed text-ink-muted"
                    >
                      {faq.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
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
          <div className="relative flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                Ready when you are
              </p>
              <h2 className="mt-3 font-serif text-2xl font-bold leading-tight text-base/100 sm:text-3xl">
                Your next great read is one click away.
              </h2>
              <p className="mt-2 max-w-xl text-sm text-base/65">
                Create your library account or browse the full catalog to
                request your next edition today.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
              <Button
                asChild
                variant="accent"
                size="lg"
                className="w-full gap-2 sm:w-auto"
              >
                <Link href="/register">
                  Create library account <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full border-base/25 text-base/90 hover:bg-base/10 sm:w-auto"
              >
                <Link href="/books">Explore full catalog</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
