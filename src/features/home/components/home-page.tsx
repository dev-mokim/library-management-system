"use client";

import { useState } from "react";
import { FadeInSection } from "@/components/shared/motion-primitives";
import { BorrowingCtaSection } from "@/features/home/components/borrowing-cta-section";
import { CategoryStrip } from "@/features/home/components/category-strip";
import { HeroSection } from "@/features/home/components/hero-section";
import { HomeFaqSection } from "@/features/home/components/home-faq-section";
import { HowItWorksSection } from "@/features/home/components/how-it-works-section";
import { NewArrivalsSection } from "@/features/home/components/new-arrivals-section";
import { PopularBooksSection } from "@/features/home/components/popular-books-section";
import { SpotlightSection } from "@/features/home/components/spotlight-section";
import { StatsBanner } from "@/features/home/components/stats-banner";
import { POPULAR_COUNTS } from "@/features/home/home-data";
import { useBooks, useCategories } from "@/hooks/use-books";
import { MOCK_BOOKS } from "@/lib/mock-data";

export function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const { data: categories = [] } = useCategories();
  const { data: books = [], isLoading } = useBooks({ category: selectedCategory });
  const { data: catalog = [] } = useBooks();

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

  return (
    <div className="flex min-w-0 flex-col overflow-hidden">
      <HeroSection />

      <FadeInSection className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <CategoryStrip
          categories={categories}
          bookCount={books.length}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        <NewArrivalsSection books={books} isLoading={isLoading} />
        <HowItWorksSection />
      </FadeInSection>

      <StatsBanner />
      <SpotlightSection featuredBook={featuredBook} />
      <PopularBooksSection books={popularBooks} />

      <FadeInSection className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <HomeFaqSection />
        <BorrowingCtaSection />
      </FadeInSection>
    </div>
  );
}
