import { apiClient, IS_MOCK_MODE } from "./api-client";
import { MOCK_BOOKS, MOCK_CATEGORIES } from "@/lib/mock-data";
import type { ApiResponse, Book, Category } from "@/types";

export interface BookFilters {
  search?: string;
  category?: string;
  availableOnly?: boolean;
}

export const bookService = {
  async getBooks(filters?: BookFilters): Promise<Book[]> {
    if (!IS_MOCK_MODE) {
      const { data } = await apiClient.get<ApiResponse<Book[]>>("/books", { params: filters });
      return data.data;
    }

    let list = [...MOCK_BOOKS].filter((book) => !book.isArchived);

    if (filters?.category && filters.category !== "all") {
      list = list.filter((book) => book.category.slug === filters.category);
    }

    if (filters?.availableOnly) {
      list = list.filter((book) => book.availableCopies > 0);
    }

    if (filters?.search?.trim()) {
      const query = filters.search.toLowerCase();
      list = list.filter(
        (book) =>
          book.title.toLowerCase().includes(query) ||
          book.author.toLowerCase().includes(query) ||
          book.isbn.toLowerCase().includes(query)
      );
    }

    return list;
  },

  async getBookById(id: string): Promise<Book | undefined> {
    if (!IS_MOCK_MODE) {
      const { data } = await apiClient.get<ApiResponse<Book>>(`/books/${id}`);
      return data.data;
    }

    return MOCK_BOOKS.find((book) => book._id === id);
  },

  async getCategories(): Promise<Category[]> {
    if (!IS_MOCK_MODE) {
      const { data } = await apiClient.get<ApiResponse<Category[]>>("/categories");
      return data.data;
    }

    return MOCK_CATEGORIES.filter((category) => !category.isArchived);
  },
};
