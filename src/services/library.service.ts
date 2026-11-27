import { adminService } from "./admin.service";
import { bookService } from "./book.service";
import { borrowService } from "./borrow.service";
import { fineService } from "./fine.service";
import { notificationService } from "./notification.service";

export type { BookFilters } from "./book.service";

export const libraryService = {
  getBooks: (filters?: Parameters<typeof bookService.getBooks>[0]) => bookService.getBooks(filters),
  getBookById: (id: string) => bookService.getBookById(id),
  getCategories: () => bookService.getCategories(),
  getBorrows: () => borrowService.getBorrows(),
  createBorrowRequest: (bookId: string) => borrowService.createBorrowRequest(bookId),
  getFines: () => fineService.getFines(),
  getNotifications: () => notificationService.getNotifications(),
  getUsers: () => adminService.getUsers(),
  getSettings: () => adminService.getSettings(),
  getActivityLogs: () => adminService.getActivityLogs(),
};
