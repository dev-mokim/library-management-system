"use client";

import { useQuery } from "@tanstack/react-query";
import { fineService } from "@/services/fine.service";

export function useFines() {
  return useQuery({
    queryKey: ["fines"],
    queryFn: () => fineService.getFines(),
  });
}
