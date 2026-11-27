"use client";

import { useQuery } from "@tanstack/react-query";
import { adminService } from "@/services/admin.service";
import { notificationService } from "@/services/notification.service";

export function useUsers() {
  return useQuery({ queryKey: ["users"], queryFn: () => adminService.getUsers() });
}

export function useSettings() {
  return useQuery({ queryKey: ["settings"], queryFn: () => adminService.getSettings() });
}

export function useActivityLogs() {
  return useQuery({ queryKey: ["logs"], queryFn: () => adminService.getActivityLogs() });
}

export function useNotifications() {
  return useQuery({ queryKey: ["notifications"], queryFn: () => notificationService.getNotifications() });
}
