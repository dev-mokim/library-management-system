import axios from "axios";

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.message || error.message || "Unexpected API error";
    return Promise.reject(new Error(message));
  }
);

export const IS_MOCK_MODE = process.env.NEXT_PUBLIC_USE_MOCK !== "false";
