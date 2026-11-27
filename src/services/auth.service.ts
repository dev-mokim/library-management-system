import { apiClient, IS_MOCK_MODE } from "./api-client";
import { MOCK_USERS } from "@/lib/mock-data";
import type { ApiResponse, User } from "@/types";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export const authService = {
  async login(payload: LoginPayload): Promise<ApiResponse<{ user: User; token: string }>> {
    if (!IS_MOCK_MODE) {
      const { data } = await apiClient.post<ApiResponse<{ user: User; token: string }>>(
        "/auth/login",
        payload
      );
      return data;
    }

    return {
      success: true,
      message: "Signed in with mock account.",
      data: { user: MOCK_USERS[0], token: "mock-token" },
    };
  },

  async register(payload: RegisterPayload): Promise<ApiResponse<User>> {
    if (!IS_MOCK_MODE) {
      const { data } = await apiClient.post<ApiResponse<User>>("/auth/register", payload);
      return data;
    }

    return {
      success: true,
      message: "Account created in mock mode.",
      data: MOCK_USERS[0],
    };
  },

  async logout(): Promise<ApiResponse<null>> {
    if (!IS_MOCK_MODE) {
      const { data } = await apiClient.post<ApiResponse<null>>("/auth/logout");
      return data;
    }

    return { success: true, message: "Signed out.", data: null };
  },
};
