"use client";

export function BookDetailSkeleton() {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={0}
      className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
    >
      <div data-aos="fade-up" data-aos-delay={100}>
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
