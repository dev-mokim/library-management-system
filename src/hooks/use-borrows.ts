"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { borrowService } from "@/services/borrow.service";

export function useBorrows() {
  return useQuery({
    queryKey: ["borrows"],
    queryFn: () => borrowService.getBorrows(),
  });
}

export function useCreateBorrowRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (bookId: string) => borrowService.createBorrowRequest(bookId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["borrows"] });
      queryClient.invalidateQueries({ queryKey: ["books"] });
    },
  });
}
