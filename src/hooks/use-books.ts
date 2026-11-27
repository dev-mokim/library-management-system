"use client";

import { useQuery } from "@tanstack/react-query";
import { bookService, type BookFilters } from "@/services/book.service";

export function useBooks(filters: BookFilters = {}) {
  const { search = "", category = "all", availableOnly = false } = filters;

  return useQuery({
    queryKey: ["books", search, category, availableOnly],
    queryFn: () => bookService.getBooks({ search, category, availableOnly }),
  });
}

export function useBook(id: string) {
  return useQuery({
    queryKey: ["book", id],
    queryFn: () => bookService.getBookById(id),
    enabled: Boolean(id),
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: () => bookService.getCategories(),
  });
}
