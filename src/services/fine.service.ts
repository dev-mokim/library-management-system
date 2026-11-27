import { apiClient, IS_MOCK_MODE } from "./api-client";
import { MOCK_FINES } from "@/lib/mock-data";
import type { ApiResponse, Fine } from "@/types";

export const fineService = {
  async getFines(): Promise<Fine[]> {
    if (!IS_MOCK_MODE) {
      const { data } = await apiClient.get<ApiResponse<Fine[]>>("/fines");
      return data.data;
    }

    return MOCK_FINES;
  },
};
