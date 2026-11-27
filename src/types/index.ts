export type UserRole = "student" | "librarian" | "admin";

export interface User {
  _id: string;
  name: string;
  email: string;
  studentId?: string;
  department?: string;
  phone?: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  bookCount: number;
  isArchived: boolean;
}

export interface Book {
  _id: string;
  title: string;
  author: string;
  isbn: string;
  category: Pick<Category, "_id" | "name" | "slug">;
  publisher?: string;
  publishedYear?: number;
  shelfNumber: string;
  totalCopies: number;
  availableCopies: number;
  coverUrl?: string;
  description?: string;
  isArchived: boolean;
  createdAt: string;
}

export type BorrowStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "issued"
  | "returned"
  | "overdue"
  | "cancelled";

export interface BorrowRecord {
  _id: string;
  book: Pick<Book, "_id" | "title" | "author" | "isbn" | "shelfNumber">;
  student: Pick<User, "_id" | "name" | "email" | "studentId" | "department">;
  status: BorrowStatus;
  requestDate: string;
  approvedDate?: string;
  issueDate?: string;
  dueDate?: string;
  returnDate?: string;
  rejectionReason?: string;
  processedBy?: Pick<User, "_id" | "name">;
}

export interface Fine {
  _id: string;
  borrowRecord: string;
  bookTitle: string;
  student: Pick<User, "_id" | "name" | "studentId">;
  lateDays: number;
  finePerDay: number;
  totalAmount: number;
  status: "unpaid" | "paid";
  paidDate?: string;
  createdAt: string;
}

export interface AppNotification {
  _id: string;
  title: string;
  message: string;
  type: "request" | "approval" | "issue" | "return" | "overdue" | "system";
  isRead: boolean;
  createdAt: string;
}

export interface SystemSettings {
  finePerDay: number;
  defaultBorrowDays: number;
  maxBooksPerStudent: number;
  libraryName: string;
  instituteName: string;
}

export interface ActivityLog {
  _id: string;
  actor: Pick<User, "_id" | "name" | "role">;
  action: string;
  target: string;
  timestamp: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: PaginationMeta;
}
