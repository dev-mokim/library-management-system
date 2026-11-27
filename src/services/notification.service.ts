import { apiClient, IS_MOCK_MODE } from "./api-client";
import { MOCK_NOTIFICATIONS } from "@/lib/mock-data";
import type { ApiResponse, AppNotification } from "@/types";

export const notificationService = {
  async getNotifications(): Promise<AppNotification[]> {
    if (!IS_MOCK_MODE) {
      const { data } = await apiClient.get<ApiResponse<AppNotification[]>>("/notifications");
      return data.data;
    }

    return MOCK_NOTIFICATIONS;
  },
};
