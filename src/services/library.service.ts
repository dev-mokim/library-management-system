import { apiClient, IS_MOCK_MODE } from "./api-client";
import {
  MOCK_BOOKS,
  MOCK_BORROWS,
  MOCK_CATEGORIES,
  MOCK_FINES,
  MOCK_LOGS,
  MOCK_NOTIFICATIONS,
  MOCK_SETTINGS,
  MOCK_USERS,
} from "@/lib/mock-data";
import {
  ActivityLog,
  ApiResponse,
  AppNotification,
  Book,
  BorrowRecord,
  Category,
  Fine,
  SystemSettings,
  User,
} from "@/types";

export interface BookFilters {
  search?: string;
  category?: string;
  availableOnly?: boolean;
}

export const libraryService = {
  async getBooks(filters?: BookFilters): Promise<Book[]> {
    if (!IS_MOCK_MODE) {
      const { data } = await apiClient.get<ApiResponse<Book[]>>("/books", { params: filters });
      return data.data;
    }
    let list = [...MOCK_BOOKS].filter((b) => !b.isArchived);
    if (filters?.category && filters.category !== "all") {
      list = list.filter((b) => b.category.slug === filters.category);
    }
    if (filters?.availableOnly) {
      list = list.filter((b) => b.availableCopies > 0);
    }
    if (filters?.search?.trim()) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.isbn.toLowerCase().includes(q)
      );
    }
    return list;
  },

  async getBookById(id: string): Promise<Book | undefined> {
    if (!IS_MOCK_MODE) {
      const { data } = await apiClient.get<ApiResponse<Book>>(`/books/${id}`);
      return data.data;
    }
    return MOCK_BOOKS.find((b) => b._id === id);
  },

  async getCategories(): Promise<Category[]> {
    if (!IS_MOCK_MODE) {
      const { data } = await apiClient.get<ApiResponse<Category[]>>("/categories");
      return data.data;
    }
    return MOCK_CATEGORIES.filter((c) => !c.isArchived);
  },

  async getBorrows(): Promise<BorrowRecord[]> {
    if (!IS_MOCK_MODE) {
      const { data } = await apiClient.get<ApiResponse<BorrowRecord[]>>("/borrows");
      return data.data;
    }
    return MOCK_BORROWS;
  },

  async createBorrowRequest(bookId: string): Promise<ApiResponse<{ bookId: string }>> {
    if (!IS_MOCK_MODE) {
      const { data } = await apiClient.post<ApiResponse<{ bookId: string }>>("/borrows", { bookId });
      return data;
    }
    return {
      success: true,
      message: "Borrow request submitted for Librarian verification.",
      data: { bookId },
    };
  },

  async getFines(): Promise<Fine[]> {
    if (!IS_MOCK_MODE) {
      const { data } = await apiClient.get<ApiResponse<Fine[]>>("/fines");
      return data.data;
    }
    return MOCK_FINES;
  },

  async getNotifications(): Promise<AppNotification[]> {
    if (!IS_MOCK_MODE) {
      const { data } = await apiClient.get<ApiResponse<AppNotification[]>>("/notifications");
      return data.data;
    }
    return MOCK_NOTIFICATIONS;
  },

  async getUsers(): Promise<User[]> {
    if (!IS_MOCK_MODE) {
      const { data } = await apiClient.get<ApiResponse<User[]>>("/users");
      return data.data;
    }
    return MOCK_USERS;
  },

  async getSettings(): Promise<SystemSettings> {
    if (!IS_MOCK_MODE) {
      const { data } = await apiClient.get<ApiResponse<SystemSettings>>("/settings");
      return data.data;
    }
    return MOCK_SETTINGS;
  },

  async getActivityLogs(): Promise<ActivityLog[]> {
    if (!IS_MOCK_MODE) {
      const { data } = await apiClient.get<ApiResponse<ActivityLog[]>>("/logs");
      return data.data;
    }
    return MOCK_LOGS;
  },
};
