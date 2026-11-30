"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight, Clock, Library, Search, ShieldCheck, Sparkles } from "lucide-react";
import { type FormEvent, useState } from "react";
import { ScrollReveal } from "@/components/shared/motion-primitives";
import { Button } from "@/components/ui/button";
import { COVERS, POPULAR_SEARCH_TERMS } from "@/features/home/home-data";

export function HeroSection() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const goToSearch = (term: string) => {
    router.push(`/books?search=${encodeURIComponent(term)}`);
  };

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    goToSearch(searchQuery);
  };

  return (
    <section className="relative isolate overflow-hidden bg-banner text-banner-ink">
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
          <ScrollReveal className="min-w-0 lg:col-span-7">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-accent" />
              <p className="truncate text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                LibraryHub · CST Central Library
              </p>
            </div>

            <h1 className="mt-5 font-serif text-[2.5rem] font-bold leading-[1.08] text-banner-ink sm:text-5xl lg:text-[4rem]">
              Your library,{" "}
              <span className="relative inline-block text-accent">
                beautifully
                <span className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-accent/40" />
              </span>{" "}
              within reach.
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-banner-muted sm:text-[1rem]">
              Explore the catalog, reserve the books you need, and keep every
              due date in view — all from one calm, organised place.
            </p>

            <form
              onSubmit={handleHeroSearch}
              className="mt-7 flex flex-col gap-3 sm:max-w-xl sm:flex-row"
            >
              <div className="relative min-w-0 flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-banner-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search title, author or ISBN"
                  aria-label="Search books"
                  className="h-12 w-full rounded-xl border border-banner-ink/15 bg-banner-ink/10 pl-11 pr-4 text-sm text-banner-ink placeholder:text-banner-ink focus:border-accent focus:bg-banner-ink/15 focus:outline-none focus:ring-2 focus:ring-accent/30"
                />
              </div>
              <Button
                type="submit"
                variant="accent"
                size="lg"
                className="w-full shrink-0 gap-2 focus-visible:ring-accent sm:w-auto"
              >
                Search <ArrowRight className="h-4 w-4" />
              </Button>
            </form>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs text-banner-muted">Popular:</span>
              {POPULAR_SEARCH_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => goToSearch(term)}
                  className="cursor-pointer rounded-full border border-banner-ink/15 bg-banner-ink/5 px-3 py-1.5 text-xs text-banner-ink transition-colors hover:border-accent hover:bg-accent/15 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
                >
                  {term}
                </button>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs text-banner-muted">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-accent" />
                Verified by librarians
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-accent" />
                Live due-date tracking
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal className="min-w-0 lg:col-span-5" delay={100}>
            <div className="relative mx-auto h-[330px] w-full max-w-[430px] sm:h-[420px]">
              <div
                aria-hidden
                className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/25 blur-3xl sm:h-72 sm:w-72"
              />

              <div className="absolute left-[3%] top-[52px] h-[220px] w-[136px] -rotate-6 overflow-hidden rounded-xl border border-banner-ink/20 bg-banner shadow-2xl sm:left-[2%] sm:top-[62px] sm:h-[280px] sm:w-[175px]">
                <Image
                  src={COVERS.pragmatic}
                  alt="Stack of programming books"
                  fill
                  sizes="175px"
                  className="object-cover"
                />
              </div>

              <div className="absolute left-1/2 top-[26px] z-10 h-[250px] w-[158px] -translate-x-1/2 rotate-2 overflow-hidden rounded-2xl border border-accent/50 bg-banner shadow-2xl sm:top-[32px] sm:h-[320px] sm:w-[200px]">
                <Image
                  src={COVERS.cleanCode}
                  alt="Clean Code reading edition"
                  fill
                  sizes="200px"
                  className="object-cover"
                />
              </div>

              <div className="absolute right-[3%] top-[66px] h-[210px] w-[132px] rotate-6 overflow-hidden rounded-xl border border-banner-ink/20 bg-banner shadow-2xl sm:right-[2%] sm:top-[78px] sm:h-[268px] sm:w-[170px]">
                <Image
                  src={COVERS.sapiens}
                  alt="History and civilisation edition"
                  fill
                  sizes="170px"
                  className="object-cover"
                />
              </div>

              <div className="absolute left-0 top-4 z-20 flex items-center gap-2.5 rounded-full border border-accent/30 bg-banner-surface/90 px-3 py-2 shadow-lg backdrop-blur sm:left-2 sm:top-8">
                <Library className="h-4 w-4 shrink-0 text-accent" />
                <div>
                  <p className="text-[10px] font-semibold text-banner-ink">
                    124+ catalogued volumes
                  </p>
                  <p className="text-[9px] text-banner-muted">
                    Ready this semester
                  </p>
                </div>
              </div>

              <div className="absolute bottom-5 right-0 z-20 flex items-center gap-2.5 rounded-full border border-banner-ink/15 bg-banner-surface/90 px-3 py-2 shadow-lg backdrop-blur sm:bottom-8">
                <Sparkles className="h-4 w-4 shrink-0 text-accent" />
                <div>
                  <p className="text-[10px] font-semibold text-banner-ink">
                    Instant digital request
                  </p>
                  <p className="text-[9px] text-banner-muted">
                    Approved at the desk
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
