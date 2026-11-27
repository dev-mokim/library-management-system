import { apiClient, IS_MOCK_MODE } from "./api-client";
import { MOCK_BORROWS } from "@/lib/mock-data";
import type { ApiResponse, BorrowRecord } from "@/types";

export const borrowService = {
  async getBorrows(): Promise<BorrowRecord[]> {
    if (!IS_MOCK_MODE) {
      const { data } = await apiClient.get<ApiResponse<BorrowRecord[]>>("/borrows");
      return data.data;
    }

    return MOCK_BORROWS;
  },

  async createBorrowRequest(bookId: string): Promise<ApiResponse<{ bookId: string }>> {
    if (!IS_MOCK_MODE) {
      const { data } = await apiClient.post<ApiResponse<{ bookId: string }>>("/borrows", {
        bookId,
      });
      return data;
    }

    return {
      success: true,
      message: "Borrow request submitted for Librarian verification.",
      data: { bookId },
    };
  },
};
