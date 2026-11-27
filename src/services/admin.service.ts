import { apiClient, IS_MOCK_MODE } from "./api-client";
import { MOCK_LOGS, MOCK_SETTINGS, MOCK_USERS } from "@/lib/mock-data";
import type { ActivityLog, ApiResponse, SystemSettings, User } from "@/types";

export const adminService = {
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

  async updateSettings(settings: SystemSettings): Promise<ApiResponse<SystemSettings>> {
    if (!IS_MOCK_MODE) {
      const { data } = await apiClient.put<ApiResponse<SystemSettings>>("/settings", settings);
      return data;
    }

    return { success: true, message: "Settings saved in mock mode.", data: settings };
  },

  async getActivityLogs(): Promise<ActivityLog[]> {
    if (!IS_MOCK_MODE) {
      const { data } = await apiClient.get<ApiResponse<ActivityLog[]>>("/logs");
      return data.data;
    }

    return MOCK_LOGS;
  },
};
