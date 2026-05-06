"use client";

import { useCallback, useState } from "react";
import { uid } from "@/utils/id";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "error" | "success";
}

let pushToast: ((toast: Omit<ToastItem, "id">) => void) | undefined;

export function useToastState() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  pushToast = useCallback((toast: Omit<ToastItem, "id">) => {
    const item = { ...toast, id: uid("toast") };
    setToasts((current) => [...current, item].slice(-4));
    window.setTimeout(() => setToasts((current) => current.filter((entry) => entry.id !== item.id)), 4200);
  }, []);
  return { toasts, dismiss: (id: string) => setToasts((current) => current.filter((entry) => entry.id !== id)) };
}

export function toast(toast: Omit<ToastItem, "id">) {
  pushToast?.(toast);
}
